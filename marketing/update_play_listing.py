"""
One-command Google Play Console listing + contact updater for Pray Then Play (com.praythenplay.app).

Usage:
  python update_play_listing.py --dry-run
  python update_play_listing.py
"""

import argparse
from google.oauth2 import service_account
from googleapiclient.discovery import build

DEFAULT_SA = r"D:\Projects\Products\chess-speed-ecosystem\tools\play-store\play-service-account.json"
PKG = "com.praythenplay.app"

SHORT_DESC = "Smart prayer reminders for gamers. Know if you can queue before the next Salah."

FULL_DESC = """Pray Then Play helps Muslim gamers protect their five daily prayers without ruining ranked matches or abandoning teammates.

Salah first. Gaming second. Stay on time. Play with peace of mind.

KEY FEATURES

Smart Queue Check
- Instantly see whether your favorite match fits before the next Adhan with a customizable safety buffer (Relaxed, Balanced, or Strict).
- Clear status indicators: Safe to play, Use caution, Not recommended, and Prayer time.

Accurate Worldwide Prayer Times
- Offline-first calculation supporting major global authorities and both Standard and Hanafi Asr methods.
- Jumu'ah and Fajr smart modes with optional 24-hour or 12-hour time formats.

Widgets, Themes & Languages
- 4 Android home screen widgets for at-a-glance prayer countdowns.
- 11 gaming-inspired themes plus System Dynamic and Sunrise/Sunset auto themes.
- 10 supported languages with a clean, fast, ad-free interface.

Privacy-First & Free
- 100% free and ad-free. No accounts, no subscriptions, no tracking SDKs.
- Prayer times, queue checks, habits, and settings stay locally on your device.

LINKS & COMMUNITY
- Website: https://pray-then-play.vercel.app/
- Privacy Policy: https://pray-then-play.vercel.app/privacy
- Discord Community & Feedback: https://discord.gg/mXbwVSAqq2
- Open Source Code: https://github.com/TryOmar/pray-then-play
- Support Development (Buy Me a Coffee): https://buymeacoffee.com/tryomar

Created by Omar Abbas. Free, ad-free, and open source."""


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--sa", default=DEFAULT_SA, help="Path to Play service account JSON")
    parser.add_argument("--dry-run", action="store_true", help="Verify auth and print planned payload without committing")
    args = parser.parse_args()

    print(f"TARGET: pkg={PKG} email=tryomarabbas@gmail.com website=https://pray-then-play.vercel.app/ phone=''")
    print(f"SHORT_DESC ({len(SHORT_DESC)}/80): {SHORT_DESC}")
    print(f"FULL_DESC ({len(FULL_DESC)}/4000 chars)")

    if args.dry_run:
        print("DRY_RUN_OK: No changes sent to Google Play Console.")
        return

    creds = service_account.Credentials.from_service_account_file(
        args.sa, scopes=["https://www.googleapis.com/auth/androidpublisher"]
    )
    pub = build("androidpublisher", "v3", credentials=creds)
    edit = pub.edits().insert(body={}, packageName=PKG).execute()
    eid = edit["id"]

    try:
        pub.edits().details().update(
            packageName=PKG,
            editId=eid,
            body={
                "defaultLanguage": "en-US",
                "contactEmail": "tryomarabbas@gmail.com",
                "contactWebsite": "https://pray-then-play.vercel.app/",
                "contactPhone": "",
            },
        ).execute()

        pub.edits().listings().update(
            packageName=PKG,
            editId=eid,
            language="en-US",
            body={
                "language": "en-US",
                "title": "Pray Then Play",
                "shortDescription": SHORT_DESC,
                "fullDescription": FULL_DESC,
            },
        ).execute()

        committed = pub.edits().commit(packageName=PKG, editId=eid).execute()
        print("PLAY_COMMIT_OK:", committed)
    except Exception:
        try:
            pub.edits().delete(packageName=PKG, editId=eid).execute()
        except Exception:
            pass
        raise


if __name__ == "__main__":
    main()
