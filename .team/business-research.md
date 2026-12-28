# Real Business Research Report — Varnam Kitchen & Family Restaurant (`.team/business-research.md`)

> **Coordinated by:** Chief Orchestrator (`ramesh-team`) with **Scout** (`170e7727-7dd0-4f54-94a8-95fbdee6730b`), **Reviewer** (`36bbeba0-6e34-4a46-8d0a-36bbeba0-6e34`), and Web Research (`search_web` + Playwright redirect check).  
> **Project Boundary Preserved:** Zero application files (`src/`, `index.html`, `public/`) were modified; the workspace remains the **Periyar London** reconstruction until you confirm whether to rebrand to **Varnam Kitchen & Family Restaurant**.

---

## 1. Verified Business Identity
- **Google Share Link (`https://share.google/ARwuJI9q2KzHcoxkl`) Redirect Observation (`FACT`)**:
  - Redirected to `https://www.google.com/sorry/index?continue=https://www.google.com/search?...kgmid=/g/11nqlvcs80&q=Varnam+Kitchen+and+Family+Restaurant...`
  - **Knowledge Graph ID**: `/g/11nqlvcs80`
  - **Query Name**: **`Varnam Kitchen and Family Restaurant`**
  - **Block**: Google's anti-bot verification page (`google.com/sorry/index`) gated the live Search/GBP panel (not bypassed).
- **Identity Mismatch Notice (`FACT`)**:
  - The current codebase in `c:\Users\ramesh\OneDrive\Desktop\varnam kitchen` is the **Periyar London** reconstruction (`https://kuriwood.com/sites/periyar/`), whereas the supplied Google link identifies **Varnam Kitchen and Family Restaurant** in Gollapudi, Vijayawada.

---

## 2. Real Business Information (Third-Party Aggregators — NOT GBP / Unconfirmed by Owner)
| Field | Value Observed | Source(s) | Retrieval Method | Status / Confidence |
|---|---|---|---|---|
| **Business Name** | Varnam Kitchen and Family Restaurant | Google redirect `q=`, Magicpin, Swiggy, EazyDiner, Justdial | Playwright redirect + `search_web` | **Medium–High** (consistent across redirect & 4 aggregators) |
| **Address** | Mylurai Centre, 10-22, Y-Junction, Gollapudi, Vijayawada, Andhra Pradesh 521225 | Magicpin, Eli.business | `search_web` | **Medium** (`NOT GBP / UNCONFIRMED BY OWNER`) |
| **Phone** | `+91 85002 51351` *(conflicts with earlier demo `+91 84990 31656`)* | Magicpin | `search_web` | **Low / Conflicting** (`NEEDS OWNER CONFIRMATION`) |
| **Opening Hours** | `11:00 AM – 9:00 PM / 10:30 PM` (daily) | Eli.business, EazyDiner | `search_web` | **Low–Medium** (`NOT GBP / UNCONFIRMED BY OWNER`) |
| **Official Website** | None indexed / not found | `search_web` | `search_web` | **UNAVAILABLE** |
| **Social Profiles** | No standalone indexed official handles found | `search_web` | `search_web` | **UNAVAILABLE** |
| **Cuisines / Cost** | Andhra, South Indian tiffins, biryanis, Chinese; `~₹800 for two` | Swiggy, Magicpin, Eli.business | `search_web` | **Medium** (`NOT GBP / UNCONFIRMED BY OWNER`) |

---

## 3. Available Genuine Photographs & Authorized Usage Methods
- **Google Business Profile Photos**: **UNAVAILABLE** (blocked by `google.com/sorry/index`; no Google Places API key configured; scraping/unofficial downloading prohibited).
- **Authorized Path**:
  1. **Owner-supplied photography** (recommended: zero API cost, zero watermark/licensing ambiguity), OR
  2. **Official Google Places API (New) Place Details + Place Photos** via a backend/server-side proxy with required Google attribution.

---

## 4. Available Customer Reviews & Original Sources
- **Individual Google Reviews (Text, Author, Rating, Date)**: **UNAVAILABLE** (blocked by `google.com/sorry/index`; no Places API key configured).
- **Third-Party Aggregator Sentiment Summary (NOT Google Reviews)**:
  - Swiggy, Magicpin, EazyDiner, and Justdial snippets mention prompt food preparation, Andhra/South Indian flavors, tiffins (e.g., Ghee Karam Dosa, Butter Dosa), biryanis, and portion sizes.
  - **Restriction**: Individual review quotes, reviewer names, and dates were not retrieved from Google and must **not** be fabricated or misattributed as Google reviews.

---

## 5. Verified Google Rating & Review Count
- **Google Rating**: **UNAVAILABLE** (blocked by `google.com/sorry/index`).
- **Google Review Count**: **UNAVAILABLE** (blocked by `google.com/sorry/index`).
- **Third-Party Aggregator Ratings (Strictly Non-Google)**:
  - **Swiggy**: `~4.0`
  - **Magicpin**: `4.5 / 5`
  - **EazyDiner**: `4.0`
  - **Justdial**: `~4.4 / 5`

---

## 6. Connected Skills & Integrations Actually Used
| Tool / Skill / Agent | Used For | Outcome |
|---|---|---|
| **Playwright (`chrome.exe`)** | Resolved `https://share.google/ARwuJI9q2KzHcoxkl` redirects | Extracted `kgmid=/g/11nqlvcs80` & `Varnam Kitchen and Family Restaurant`; stopped at `google.com/sorry/index`. |
| **`search_web`** | Cross-checked business details across public directories | Retrieved third-party address, phone, hours, cuisines, and aggregator ratings (`magicpin.in`, `swiggy.com`, `eazydiner.com`, `justdial.com`, `eli.business`). |
| **`list_plugin_accounts`** | Checked connected OAuth accounts | Only `github` (`ramesh0505-alt`) connected; no Google account. |
| **`scout`** (`170e7727`) | Audited `google-maps-platform`, `agent-reach`, `.env*`, env vars, and `mcp_config.json` | Confirmed `GOOGLE_MAPS_API_KEY` / `GOOGLE_PLACES_API_KEY` / `VITE_GOOGLE_MAPS_API_KEY` are `NOT SET`; no Google Places/GBP MCP configured. |
| **`reviewer`** (`36bbeba0`) | Verified attribution rules, phone conflict, and Periyar project boundary | **PASS** — confirmed zero `src/` edits and strict third-party vs GBP separation. |

---

## 7. Sources & Confidence Assessment
- **Google Redirect Target**: `https://www.google.com/search?...kgmid=/g/11nqlvcs80&q=Varnam+Kitchen+and+Family+Restaurant...` (`High` confidence for business name & Knowledge Graph ID).
- **Third-Party Listings** (`magicpin.in`, `swiggy.com`, `eazydiner.com`, `justdial.com`, `eli.business` via `search_web` grounding redirects): `Medium` confidence for Gollapudi location/cuisines; `Low` confidence for phone/hours due to `+91 85002 51351` vs `+91 84990 31656` conflict and aggregator variance.

---

## 8. Missing Information (Requires Owner Confirmation or Places API)
1. Confirmed phone number (`+91 85002 51351` vs `+91 84990 31656`).
2. Confirmed opening hours (`11:00 AM – 9:00 PM / 10:30 PM` variance).
3. Official Google rating, total Google review count, and authorized Google reviews.
4. Genuine, owner-authorized exterior, interior, and dish photographs.
5. Owner-confirmed menu categories, dish list, and INR (`₹`) prices.
6. Official social links / Swiggy & Zomato Gollapudi direct outlet URLs.

---

## 9. API Requirements & Potential Costs
- **Google Places API (New)** (`Place Details` + `Place Photos`) is required to fetch live Google rating, up to 5 Google reviews, and authorized Google photo references.
  - **Requirements**: Google Cloud project with billing enabled, Places API (New) enabled, an API key kept off the frontend (via a lightweight server/edge proxy), and mandatory Google attribution.
  - **Cost**: Billed per request under Google Maps Platform pricing (subject to Google Cloud monthly free-tier credit); **not enabled without your explicit approval**.
  - **Note on `google-maps-platform` Demo Key**: Intended for prototyping only (daily limits, non-production) and not suitable for production deployment.

---

## 10. Recommended Next Implementation Steps
1. **Confirm Project Direction**: Decide whether to keep the workspace as **Periyar London** or rebrand/replace it for **Varnam Kitchen & Family Restaurant** (Gollapudi, Vijayawada).
2. **Confirm Owner Data**: Confirm the active phone number, exact opening hours, and whether you will supply genuine photos/menu prices directly or authorize a **Google Places API (New)** setup.
3. **Integrate Only After Approval**: Once confirmed, create `src/data/business.ts`, `src/data/reviews.ts`, and `src/data/gallery.ts` with proper source attribution and run full multi-viewport QA.
