# Research Notes — Incognito Mode Doesn't Hide You at All

**Series:** Hidden Privacy Traps — Part 2  
**Channel:** Tech Things (`techthingsxd`)  
**Angle:** The Tinted-Window Trick — incognito erases footprints inside your own room, while the curtains facing the street stay wide open.  

---

## Primary Sources (Official Browser Documentation & EFF)

1. **Google Chrome Help — How Incognito mode works** (`support.google.com/chrome/answer/95464`)
   - Clears on close: browsing history, cookies and site data, information entered in forms.
   - Kept locally: downloaded files and bookmarks you create.
   - **Still visible to:** websites you visit, your employer or school, and your internet service provider (ISP).

2. **Mozilla Firefox Support — Private Browsing** (`support.mozilla.org/en-US/kb/private-browsing-use-firefox-without-history`)
   - Does not save browsing history, search history, cookies, or temporary files after closing all private windows.
   - Explicitly warns that Private Browsing does **not** make you anonymous on the internet.

3. **Apple Support — Use Private Browsing in Safari** (`support.apple.com/guide/safari/browse-privately-ibrw1069/mac`)
   - Does not remember visited pages, search history, or AutoFill info in private tabs.
   - Does not prevent network operators or websites from seeing activity.

4. **EFF — Surveillance Self-Defense** (`ssd.eff.org`)
   - Private browsing protects against *local* device snooping (e.g., sharing a computer), not network surveillance or website tracking.

---

## Zero-Invented-Stats Check
- No fabricated percentages or clickbait numbers are used.
- Every claim maps directly to the 3 official browser disclosures:
  1. **Websites you visit** (especially when signed into an account)
  2. **School or office Wi-Fi** (network admin / router logs)
  3. **Internet provider** (ISP)

---

## ELI10 Translation Table (Technical → Plain Spoken English)

| Technical Term | Spoken ELI10 Version | Why It Works |
| :--- | :--- | :--- |
| Local session storage | "footprints inside your own room" | Kids immediately picture cleaning up their own floor |
| External network visibility | "curtains facing the street wide open" | Contrasts local cleanup vs. outside watchers |
| Internet Service Provider (ISP) | "your internet provider" | Clear without acronym clutter |
| Local network administrator / router logs | "your school or office Wi-Fi" | Concrete, relatable real-world place |
| Cookies, form data, browsing history | "history, cookies, and saved logins" | Accurate and brief |
| Client-side privacy vs. anonymity | "only cleans up your own device" | Memorable takeaway with zero jargon |

---

## Series Distinction (vs. Part 1)
- **Part 1** covered **Free VPN apps** (third-party trackers, selling browsing data, renting bandwidth — the "free taxi" analogy).
- **Part 2** covers **Private / Incognito browser mode** (local device cleanup vs. external network/site visibility — the "tinted-window / bedroom curtains" analogy). Zero overlap.
