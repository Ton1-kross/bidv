"""
BIDV Study Portal – Backend Server
Run: python server.py
Truy cập: http://localhost:5000
"""

import json
import os
import uuid
from datetime import datetime
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS

app = Flask(__name__, static_folder=".")
CORS(app)

RESOURCES_FILE = os.path.join(os.path.dirname(__file__), "resources.json")


# ─── Helpers ─────────────────────────────────────────────────────────────────

def load_resources():
    if not os.path.exists(RESOURCES_FILE):
        return {}
    with open(RESOURCES_FILE, "r", encoding="utf-8") as f:
        return json.load(f)


def save_resources(data):
    with open(RESOURCES_FILE, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)


# ─── Static files ─────────────────────────────────────────────────────────────

@app.route("/")
def index():
    return send_from_directory(".", "index.html")


@app.route("/<path:filename>")
def static_files(filename):
    return send_from_directory(".", filename)


# ─── API: Get resources for a lesson ─────────────────────────────────────────

@app.route("/api/resources/<path:lesson_key>", methods=["GET"])
def get_resources(lesson_key):
    data = load_resources()
    return jsonify(data.get(lesson_key, []))


# ─── API: Add a resource to a lesson ─────────────────────────────────────────

@app.route("/api/resources/<path:lesson_key>", methods=["POST"])
def add_resource(lesson_key):
    body = request.get_json()
    if not body or not body.get("name") or not body.get("url"):
        return jsonify({"error": "Thiếu name hoặc url"}), 400

    data = load_resources()
    if lesson_key not in data:
        data[lesson_key] = []

    resource = {
        "id": str(uuid.uuid4()),
        "name": body["name"].strip(),
        "url": body["url"].strip(),
        "type": body.get("type", "link"),  # link | file | note
        "note": body.get("note", "").strip(),
        "session_id": body.get("session_id", ""),  # browser-level owner identity
        "created_at": datetime.now().isoformat(),
    }
    data[lesson_key].append(resource)
    save_resources(data)
    return jsonify(resource), 201


# ─── API: Delete a resource ───────────────────────────────────────────────────

@app.route("/api/resources/<path:lesson_key>/<resource_id>", methods=["DELETE"])
def delete_resource(lesson_key, resource_id):
    body = request.get_json(silent=True) or {}
    caller_session = body.get("session_id", "")

    data = load_resources()
    if lesson_key not in data:
        return jsonify({"error": "Không tìm thấy"}), 404

    # Find the target resource
    target = next((r for r in data[lesson_key] if r["id"] == resource_id), None)
    if target is None:
        return jsonify({"error": "Không tìm thấy resource"}), 404

    # Ownership check: session_id must match (skip check for legacy resources without session_id)
    if target.get("session_id") and target["session_id"] != caller_session:
        return jsonify({"error": "Bạn không có quyền xóa tài liệu này!"}), 403

    before = len(data[lesson_key])
    data[lesson_key] = [r for r in data[lesson_key] if r["id"] != resource_id]

    if len(data[lesson_key]) == before:
        return jsonify({"error": "Không tìm thấy resource"}), 404

    save_resources(data)
    return jsonify({"ok": True})


# ─── API: Get all lessons that have resources (for badge display) ─────────────

@app.route("/api/resources", methods=["GET"])
def get_all_keys():
    data = load_resources()
    # Return {lesson_key: count}
    return jsonify({k: len(v) for k, v in data.items() if v})


# ─── Run ──────────────────────────────────────────────────────────────────────

if __name__ == "__main__":
    print("=" * 55)
    print("  BIDV Study Portal – Backend đang chạy")
    print("  Truy cập: http://localhost:5000")
    print("=" * 55)
    app.run(debug=True, port=5000)
