# ALP Connect — Official Release & Status Portal

Official public download portal, referral launcher (`?ref=`), live app showcase, and honest build-completion tracker for **ALP Connect** (`com.alpastrology.alpconnect`), developed by **[Santhosh A](https://a-santhosh-hub.github.io/in/)**.

> **Note:** This repository hosts only the public GitHub Pages release portal (`index.html`, `styles.css`, `app.js`, `version.json`, `assets/`, and the signed `ALP-Connect.apk`). Core Android source code and signing keys are kept private.

---

## Live Portal & Latest Build

- **GitHub Repository:** https://github.com/A-Santhosh-Hub/alp-connect
- **Git Clone URL:** `https://github.com/A-Santhosh-Hub/alp-connect.git`
- **Live Portal URL:** https://a-santhosh-hub.github.io/alp-connect/
- **Latest Release:** `v2.24` (`versionCode: 35`) — Released `2026-12-10`
- **APK File:** `./ALP-Connect.apk` (`15.1 MB`, signed for in-place updates over `v2.0 – v2.23`)
- **Overall Status:** `86%` Core Built (`5%` QA Testing + `9%` Code & Speed Optimization remaining)
- **iOS Port Status:** `Planned · Not started yet (0%)` — iPhone & iPad expansion planned next after Android launch (shares the same Supabase backend & ALP ID login architecture)
- **Build Window:** `5 Days` (`2026-12-04` → `2026-12-10`, `24` releases shipped)
- **Zero-Cost Server & Native Stack:**
  - **Backend Server:** Supabase (`Auth`, `Postgrest RPC`, `Realtime`, `Storage`) — ₹0 free tier
  - **Android UI:** Native Kotlin, Jetpack Compose, Material 3, Coil
  - **Push & Offline Sync:** Firebase Cloud Messaging (`FCM`), Ktor OkHttp, LocalStore JSON
  - **Security & Hosting:** Android KeyStore (`AES-256 GCM`), `alp-release.jks` signing, GitHub Pages

---

## Before → After Changes (`v2.23 → v2.24`)

| Area | Before (`v2.23`) | After (`v2.24`) |
| :--- | :--- | :--- |
| **Assign Studio Layout & Data** | Sticky top controls left half a screen; only showed one mentor badge per row with no coverage stats or export | Fluid single-scroll **Assign Studio** with live coverage progress bar, clickable **Total / Unassigned / Assigned** KPIs, Zoom cohort + dual **Ref** & **Coach / Study Group** chips, **Pick Next 5**, and CSV export |
| **Excel Sheet & Mentor Workload** | No Excel table view, no Mentor workload summary, and no quick per-student switch actions | 3-way view (**Checklist** · **6-Col Excel Sheet** · **Mentors** with `+ Assign Next 5 Unassigned`) + tap-to-inspect **Student Actions Sheet** |

---

## Before → After Changes (`v2.22 → v2.23`)

| Area | Before (`v2.22`) | After (`v2.23`) |
| :--- | :--- | :--- |
| **ALP IDs Cards & Alignment** | Long IDs (`ALP2026SA001/003`) crushed role tags vertically and showed "Unassigned" on registered IDs | Fixed non-colliding **ID + Status** header + single-line **Role + Batch** chips + live holder name lookup |
| **ALP IDs & Batches Excel Studio** | ALP IDs & Batches had no CSV export card, no Excel table grid, and no ID quick actions sheet | Added People's Excel-style **Total/Free/Registered** tiles, **Cards ↔ 7-column Excel Sheet** toggle, series filters, **Download/Save/Share CSV** for both **ALP IDs** & **Batches**, and tap-to-act **ID Quick Actions** |

---

## Before → After Changes (`v2.21 → v2.22`)

| Area | Before (`v2.21`) | After (`v2.22`) |
| :--- | :--- | :--- |
| **Public Members Excel UI** | Export buttons squished `Open` vertically and only showed 3 narrow columns | Full-width **Download Excel CSV**, 50/50 **Save Server / Share**, and balanced **7-column swipeable spreadsheet** (`#`, `Name`, `Mobile`, `Status`, `Invited By`, `Joined`, `Batches`) |
| **Lead Registry Quick Actions** | Tapping a row only copied mobile number with no filter pills or follow-up actions | Added **Waiting / Admitted / No Referrer** filter pills, **Copy All Numbers**, and row tap sheet (**Call**, **WhatsApp**, **Message**, **Admit to Batch**, **Assign Referrer**) |

---

## Before → After Changes (`v2.20 → v2.21`)

| Area | Before (`v2.20`) | After (`v2.21`) |
| :--- | :--- | :--- |
| **Simple 200-ID Flow & Switcher** | Referrer links couldn't easily be switched after pickup without admin DB edits | Generate 200 Universal IDs cleanly; **first student** choosing a Referrer auto-creates **`<ZoomBatch> · <Teacher>`**, subsequent students auto-join, and wrong taps can be **switched from Profile → Referred by** (`schema_v33.sql`) |
| **Super Admin `Assign` + Coach Study Groups** | Unassigned students and small 3–5 student personal Coach study groups required manual tracking | New **Super Admin → `Assign`** tab toggles **Referrer & Batch** vs **Coach Study Group**, filters **Unassigned / Assigned**, checks students → **Next** → picks Coach/Teacher to auto-create isolated batches |

---

## Before → After Changes (`v2.19 → v2.20`)

| Area | Before (`v2.19`) | After (`v2.20`) |
| :--- | :--- | :--- |
| **Multi-Referrer 200-Student Batches** | One permanent referral batch risked mixing different months or excluding Coaches | **Scoped Mentor Batches (`<ZoomBatch> · <Referrer>`)**: inside one 200-person Zoom batch, each **Teacher, Coach, or Admin** gets an isolated sub-batch automatically (`referrer_batch_links`, `schema_v32.sql`) |
| **Split IDs Range Assignment** | Assigning 5 or 3 IDs out of a 200-ID batch required tapping IDs one by one | New **Split IDs** tab lets Super Admin pick any Teacher / Coach / Admin and enter IDs or ranges (`2626ALPBZ001-005`) for both **Free** IDs and **already-active** students |

---

## Before → After Changes (`v2.18 → v2.19`)

| Area | Before (`v2.18`) | After (`v2.19`) |
| :--- | :--- | :--- |
| **Teacher-Linked Universal IDs & Auto Batch** | If a student forgot their teacher's name and the teacher didn't track admissions manually, they stayed unlinked in the Zoom batch | **ALP IDs Studio & Excel Paste** now tag a **Referring Teacher** upfront; on student activation, PostgreSQL (`schema_v31.sql`) auto-links the teacher and **auto-creates & joins** their personal **`Teacher · Students`** batch |
| **Course Upgrades & Rejoin IDs** | Changing IDs for Advanced / Vastu / Rejoins only lived in Users tab without option to rotate out of the previous Zoom prefix batch | Super Admin can change/re-issue Universal IDs directly from **Batch Info → Member Menu**, optionally leaving the old Zoom prefix batch while keeping Teacher Referral & chats intact |

---

## Before → After Changes (`v2.17 → v2.18`)

| Area | Before (`v2.17`) | After (`v2.18`) |
| :--- | :--- | :--- |
| **Per-Chat Message Drafts (`messagedrafts`)** | Switching away from a chat discarded unsent typed text | Auto-saves typed message drafts per chat locally and shows a green **`Draft:`** preview on Home Chats, Archived Chats & Search (`ChatViewModel.setDraft`) |
| **ALP Class Events & 1-Tap Calendar (`eventsv2`)** | No dedicated event card; students had to manually copy class dates & meeting links into their calendar | Staff can create **Class events** via `+` Attach (date, time, duration, Meet/Zoom link, notes) with 1-tap **Add to calendar** (`CalendarContract`) & **Join** buttons |
| **Batch Info Scheduled View (`ScheduledMessagesInfoView`)** | Scheduled messages were only visible when opening the chat window | Added a **Scheduled messages** row with live count & next send time directly inside **Batch Info** |

---

## Before → After Changes (`v2.16 → v2.17`)

| Area | Before (`v2.16`) | After (`v2.17`) |
| :--- | :--- | :--- |
| **Universal Web & Social Previews** | Only YouTube links displayed preview cards | Any pasted/sent URL (Instagram, Facebook, X, GitHub, websites) fetches OpenGraph title/description/thumbnail + shows live Composer preview (`WebMetaCache`) |
| **WhatsApp Rich Text Formatting** | `*bold*`, `_italic_`, `~strike~` rendered raw markers | Native WhatsApp parser renders **bold**, *italic*, ~~strikethrough~~, `code` & ```monospace``` cleanly while keeping URLs clickable |
| **Schedule Message (`+`) & Archive** | No timed/daily message scheduling; no chat Archive folder | `+` Attach opens **Schedule message** (presets, Date/Time picker & daily morning repeat via `AlarmManager`) + long-press **Archive** chats on Home |

---

## Before → After Changes (`v2.15 → v2.16`)

| Area | Before (`v2.15`) | After (`v2.16`) |
| :--- | :--- | :--- |
| **Composer Emoji & `+` Bar** | Plain typing bar with paperclip icon; no in-chat emoji picker | WhatsApp-style Smiley/Keyboard toggle beside **Message** + crisp `+` Attach tools button + 4-category Emoji picker with Backspace |
| **ALP Stickers & Short Emojis** | No sticker tray; single-emoji chats rendered at normal `16sp` | 12 lightweight ALP Astrology & greeting sticker cards (`1-tap` send, `0 KB` image bloat) + jumbo WhatsApp-style pure-emoji messages |

---

## Before → After Changes (`v2.14 → v2.15`)

| Area | Before (`v2.14`) | After (`v2.15`) |
| :--- | :--- | :--- |
| **Batch Info & Add Members** | Home Chats & People showed profile pictures, while Batch Info members & Add Students fell back to letter initials | Restored `avatar_path` in `batch_members()` + unified WhatsApp-style user photo cache + searchable Add Members photo picker (`schema_v30.sql`) |
| **Message Info & Sub-Screens** | Reader rows showed no timestamps or missing photos across Message Info, Reactions, Class List, and Batch Pickers | Message Info renders circular avatars, Role badges & read times; Class List, Starred, Leaderboard & By Batch reuse the unified photo cache |

---

## Before → After Changes (`v2.13 → v2.14`)

| Area | Before (`v2.13`) | After (`v2.14`) |
| :--- | :--- | :--- |
| **Shared Join-Code Access** | Coaches/Admins stayed strictly isolated with no code entry path inside the Batches UI | Only **Super Admin** auto-joins all batches automatically; **Admins, Coaches & Teachers** join a specific group when given its copied 6-character **Join Code** (`schema_v29.sql`) |
| **Portal Tracker & iOS Roadmap** | `75%` Android build status without an explicit iOS platform indicator | Raised portal to **`78%`** Android completion (`12%` QA + `10%` Optimization) and added an **iOS Port · Not started yet** roadmap card next to `78%` |

---

## Before → After Changes (`v2.12 → v2.13`)

| Area | Before (`v2.12`) | After (`v2.13`) |
| :--- | :--- | :--- |
| **Multi-Group Access** | Teachers/Admins could view all institute batches or join via code | Only **Super Admin** can join all groups; Admins, Teachers & Coaches cannot join or access other people's groups (`schema_v28.sql`) |
| **Role Creation Controls** | Fixed batch creation permissions in code | **Super Admin → Batches** live switches toggle group creation **ON / OFF** per role (**Coaches**, **Teachers / Admins**, **Students**, and **All Roles**) |

---

## Before → After Changes (`v2.11 → v2.12`)

| Area | Before (`v2.11`) | After (`v2.12`) |
| :--- | :--- | :--- |
| **People Row Layout** | Inline role badge clipped names & zigzagged horizontally | Clean WhatsApp-style 3-line structure: full-width name, vertically aligned Role + monospace ALP ID pills, deduplicated batch summary |
| **Section Grouping** | Flat mixed list of staff/members | Clean grouped role section headers (`Super Admins`, `Teachers`, `Coaches`, `Students`) with inset hairline dividers |

---

## Before → After Changes (`v2.10 → v2.11`)

| Area | Before (`v2.10`) | After (`v2.11`) |
| :--- | :--- | :--- |
| **Super Admin Batch Auto-Join** | Batches created by Teachers or Admins did not automatically add Super Admin to `chat_members` | PostgreSQL trigger (`schema_v27.sql`) auto-joins every Super Admin as Batch Admin to every batch (new & existing) |
| **Coach Batch Creation** | Coaches could not create batches on the Batches tab | Coaches, Teachers & Admins can create batches, and Super Admin automatically joins with full management rights |

---

## Before → After Changes (`v2.9 → v2.10`)

| Area | Before (`v2.9`) | After (`v2.10`) |
| :--- | :--- | :--- |
| **Role-Based ALP IDs** | Generated & pasted IDs defaulted to Student slots only | Super Admin assigns **Student**, **Coach**, **Teacher / Admin**, **Super Admin**, or **Public** on ID creation, Excel paste (`4`th column), and unused IDs |
| **Auto Role Switch** | Needed manual **Users → Change role** after activation or ID upgrade | Account role switches automatically on ID activation & `admin_change_alp_id` upgrades (`schema_v26.sql`) |
| **Local Profile Avatar** | Default ALP logo flashed 1–2s after re-login | Per-account (`uid`) local cache loads each account's photo immediately without leaking across account switches |

---

## Before → After Changes (`v2.8 → v2.9`)

| Area | Before (`v2.8`) | After (`v2.9`) |
| :--- | :--- | :--- |
| **In-App Updates** | Update banner opened browser URL; no dedicated Settings update screen | **Settings → App updates** downloads APK inside the app (`0% → 100%`) & opens Android Package Installer directly |
| **Update Sources** | Single manual Supabase setting push | Dual auto-check from **GitHub `version.json`** + **Supabase `app_settings`** (picks highest version) |
| **Referral Deep-Link** | Website `?ref=` passed intent without app-side receiver | `alpconnect://join?ref=CODE` auto-captures and applies referral inside ALP Connect |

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

## Module Completion Status (`82% Core Built · 18% Testing & Optimization · iOS Planned`)

| Module | Completed | Remaining Focus |
| :--- | :---: | :--- |
| Auth & Session Auto-Restore | **90%** | Multi-account switch QA & edge-case checks (`10%`) |
| Batches, People & FCM Push | **88%** | Shared Join Code entry & People UI live; media compression remaining (`12%`) |
| ALP Office & Excel Tools | **80%** | Tamil i18n sweep & large-sheet speed optimization (`20%`) |
| Teacher Referrals (`v25`) | **62%** | `schema_v25.sql` DB activation & end-to-end QA (`38%`) |
| GitHub Release Portal | **80%** | Includes live build status & iOS roadmap view; cross-browser mobile QA remaining (`20%`) |
| In-App Updater & Speed | **68%** | Android 11–15 OEM testing & APK size/speed optimization (`32%`) |

> **Split Summary (`100%` Total Scope):** `82%` Core Android Features Built (`5 Days`) + `9%` QA & Device Testing + `9%` Performance & Code Optimization. **Upcoming:** `iOS Port (Not started yet)`.

---

## Referral Link Usage (`?ref=`)

Share this portal URL with an optional teacher referral code attached:

```text
https://a-santhosh-hub.github.io/alp-connect/?ref=DRSP418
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
