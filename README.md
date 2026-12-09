# ALP Connect — Official Release & Status Portal

Official public download portal, referral launcher (`?ref=`), live app showcase, and honest build-completion tracker for **ALP Connect** (`com.alpastrology.alpconnect`), developed by **[Santhosh A](https://a-santhosh-hub.github.io/in/)**.

> **Note:** This repository hosts only the public GitHub Pages release portal (`index.html`, `styles.css`, `app.js`, `version.json`, `assets/`, and the signed `ALP-Connect.apk`). Core Android source code and signing keys are kept private.

---

## Live Portal & Latest Build

- **Latest Release:** `v2.8` (`versionCode: 19`) — Released `2026-12-09`
- **APK File:** `./ALP-Connect.apk` (`14.8 MB`, signed for in-place updates over `v2.0 – v2.7`)
- **Overall Status:** `92%` Production Readiness (`Live Testing DB`)
- **Build Window:** `5 Days` (`2026-12-04` → `2026-12-09`, `17` releases shipped)
- **Zero-Cost Server & Native Stack:**
  - **Backend Server:** Supabase (`Auth`, `Postgrest RPC`, `Realtime`, `Storage`) — ₹0 free tier
  - **Android UI:** Native Kotlin, Jetpack Compose, Material 3, Coil
  - **Push & Offline Sync:** Firebase Cloud Messaging (`FCM`), Ktor OkHttp, LocalStore JSON
  - **Security & Hosting:** Android KeyStore (`AES-256 GCM`), `alp-release.jks` signing, GitHub Pages

---

## Before → After Changes (`v2.7 → v2.8`)

| Area | Before (`v2.7`) | After (`v2.8`) |
| :--- | :--- | :--- |
| **APK Updates & Login** | Updating or expired session could bounce users back to the Login screen | Silent session auto-restore from AES-encrypted Keep-Login keeps users signed in |
| **Update Alerts** | Manual APK forwarding on WhatsApp | In-App Update banner on Home + Super Admin update publisher + GitHub `version.json` hub |
| **Teacher Referrals** | Manual batch sorting across monthly classes | 1-tap Active Referral Batch picker in ALP Office + 1-tap student Referrer popup |
| **ALP ID Upgrades** | Changing Basic → Advanced ID risked splitting user history | In-place ALP ID upgrade (`schema_v25.sql`) preserves chats, password & teacher referral |
| **Batch Management** | Fixed batch title/category after creation | Rename batch & course stage anytime without affecting members |

---

## Module Completion Status (`92%`)

| Module | Status | Notes |
| :--- | :--- | :--- |
| Auth & Session Auto-Restore | **100%** | 1-step ALP ID activate, Keep-Login auto-restore, 0% → 100% profile meter |
| Batches, Chat & FCM Push | **100%** | Realtime groups & DMs, polls, reactions, media limits, offline cache |
| ALP Office & Excel Tools | **100%** | ID series generator, prefix auto-batches, coach groups, YouTube feed, Tamil UI |
| Teacher Referrals (`v25`) | **90%** | Android `v2.8` UI complete; run `schema_v25.sql` in Supabase SQL Editor |
| GitHub Release Portal | **100%** | Mobile-first portal, `version.json`, swipeable footages & `?ref=` links |
| In-App Installer & Play Store | **65%** | Banner live; next phase wires in-app APK package installer & deep links |

---

## Referral Link Usage (`?ref=`)

Share this portal URL with an optional teacher referral code attached:

```text
https://<your-github-username>.github.io/<repo-name>/?ref=DRSP418
```

- **1. I have ALP Connect:** Passes `ref=DRSP418` straight into the installed app (`intent://join?ref=...`).
- **2. I don't have the app:** Copies the code, downloads `./ALP-Connect.apk`, and guides users to select **Update** (never uninstall) if already on `v2.0 – v2.7`.
- **No referral link?** Users can select their teacher directly inside the app after login, or tap **Add code +** on the page.

---

## Quick GitHub Pages Setup

1. Create a public repository (recommended name: `alp-connect`) and upload all files from the `website/` folder.
2. Open **Settings → Pages → Build and deployment → Deploy from a branch (`main` / `/root`) → Save**.
3. Wait ~1 minute for GitHub Pages to publish your permanent link.
4. For future releases: replace `ALP-Connect.apk`, update `version.json`, and update the **Before → After** notes in `index.html` and `README.md`.

---

## Developer

Built & maintained by **[Santhosh A](https://a-santhosh-hub.github.io/in/)**.
