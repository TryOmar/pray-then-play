# Privacy Policy for Pray Then Play (PTP)

*Last updated: December 19, 2026*

**Pray Then Play** ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how the **Pray Then Play** app handles your information.

---

### 1. No Accounts, Ads, or Tracking
**Pray Then Play does not require accounts, contain ads, sell personal data, or embed analytics/tracking SDKs.** We do not operate a backend database that stores your profile or prayer history.

---

### 2. Device Permissions
- **Location (`ACCESS_FINE_LOCATION`, `ACCESS_COARSE_LOCATION`):** Optional. Used to calculate accurate astronomical prayer times. You can also select a city manually from the built-in list without granting location permission.
- **Notifications (`POST_NOTIFICATIONS`):** Used to deliver prayer reminder alerts locally on your device.
- **Exact Alarms (`SCHEDULE_EXACT_ALARM`):** Optional, user-grantable permission so prayer reminders trigger accurately before and at prayer times.
- **Boot Completed (`RECEIVE_BOOT_COMPLETED`):** Re-schedules your daily prayer reminders after a device restart.

---

### 3. Optional External Network Requests
Core prayer calculations and habit tracking run locally on your device. In limited fallback cases, the app may make standard HTTPS requests to third-party services:
- **IP Geolocation Fallback (`ipapi.co`):** Used only if GPS is unavailable and you request automatic location detection.
- **Reverse Geocoding Fallback (`nominatim.openstreetmap.org`):** Used only when the platform geocoder cannot resolve a city name from coordinates (primarily on desktop/web).
- **Google Fonts (`fonts.googleapis.com`):** Used to fetch the Outfit UI font when not cached locally.

---

### 4. Local Storage & Data Deletion
All preferences, selected games, themes, prayer logs, and saved coordinates are stored strictly on your device using local app storage. Clearing the app's storage or uninstalling the app permanently deletes all local data.

---

### 5. Children's Privacy
We do not knowingly collect personal information from children under 13.

---

### 6. Contact Us
- **Email:** `tryomarabbas@gmail.com`
- **Website:** https://pray-then-play.vercel.app
- **Privacy Policy URL:** https://pray-then-play.vercel.app/privacy
- **Application ID:** `com.praythenplay.app`
