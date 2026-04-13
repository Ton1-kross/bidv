"""
setup_jsonbin.py – Tạo JSONbin và tự động điền vào app.js
Chạy: python setup_jsonbin.py
"""

import urllib.request
import urllib.error
import json
import re
import os

APP_JS = os.path.join(os.path.dirname(__file__), "app.js")


def create_bin(api_key: str) -> dict:
    """Gọi JSONbin API để tạo bin mới với nội dung rỗng {}"""
    url  = "https://api.jsonbin.io/v3/b"
    body = b"{}"

    req = urllib.request.Request(
        url,
        data=body,
        method="POST",
        headers={
            "Content-Type":  "application/json",
            "X-Master-Key":  api_key,
            "X-Bin-Name":    "bidv-resources",
            "X-Bin-Private": "false",          # public read – ai cũng get được, chỉ PUT cần key
        },
    )

    with urllib.request.urlopen(req, timeout=15) as resp:
        result = json.loads(resp.read().decode())

    return result  # { record: {}, metadata: { id: "...", ... } }


def patch_app_js(bin_id: str, api_key: str):
    """Tự động thay PASTE_YOUR_BIN_ID_HERE / PASTE_YOUR_API_KEY_HERE trong app.js"""
    with open(APP_JS, "r", encoding="utf-8") as f:
        content = f.read()

    content = re.sub(r"BIN_ID\s*:\s*'[^']*'",  f"BIN_ID:  '{bin_id}'",  content)
    content = re.sub(r"API_KEY\s*:\s*'[^']*'", f"API_KEY: '{api_key}'", content)

    with open(APP_JS, "w", encoding="utf-8") as f:
        f.write(content)


def main():
    print("=" * 55)
    print("  BIDV Portal – Thiết lập JSONbin")
    print("=" * 55)
    print()
    print("1. Vào https://jsonbin.io → đăng ký miễn phí")
    print("2. Vào tab  'API Keys'  → copy Master Key")
    print()

    api_key = input("Dán Master Key vào đây rồi nhấn Enter:\n> ").strip()

    if not api_key:
        print("❌ Chưa nhập API Key. Thoát.")
        return

    print("\n⏳ Đang tạo bin trên JSONbin.io...")

    try:
        result = create_bin(api_key)
    except urllib.error.HTTPError as e:
        body = e.read().decode()
        print(f"\n❌ Lỗi HTTP {e.code}: {body}")
        print("   Kiểm tra lại API Key và thử lại.")
        return
    except Exception as e:
        print(f"\n❌ Lỗi kết nối: {e}")
        return

    bin_id = result["metadata"]["id"]

    print(f"\n✅ Tạo bin thành công!")
    print(f"   BIN ID  : {bin_id}")
    print(f"   URL     : https://api.jsonbin.io/v3/b/{bin_id}")

    # Ghi vào app.js
    print(f"\n⏳ Đang ghi vào app.js...")
    try:
        patch_app_js(bin_id, api_key)
        print(f"✅ app.js đã được cập nhật tự động!")
    except Exception as e:
        print(f"⚠️  Không tự động sửa được app.js: {e}")
        print(f"   Hãy tự điền thủ công:")
        print(f"     BIN_ID:  '{bin_id}'")
        print(f"     API_KEY: '{api_key}'")

    print()
    print("=" * 55)
    print("  Xong! Bước tiếp theo:")
    print("  1. Kiểm tra app.js – BIN_ID và API_KEY đã điền chưa")
    print("  2. Mở http://localhost:5000 để test thử")
    print("  3. Push lên GitHub và bật GitHub Pages")
    print("=" * 55)


if __name__ == "__main__":
    main()
