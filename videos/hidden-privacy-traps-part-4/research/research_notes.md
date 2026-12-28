# Research Notes — Hidden Privacy Traps Part 4
**Title:** Why Random QR Codes Can Hijack Your Phone
**Slug:** `hidden-privacy-traps-part-4`
**Series:** Hidden Privacy Traps (`hidden-privacy-traps`, Part 4)
**Channel:** Tech Things (`techthingsxd`)

## Core Technical Facts
1. **What QR Code Phishing ("Quishing") Is:**
   - A QR code is simply a 2D barcode encoding plain text — most often a web URL.
   - Attackers print fake QR code stickers and physically paste them over legitimate QR codes on parking meters, restaurant table tents, flyers, and EV chargers.
   - Multiple US cities (including Austin, San Antonio, and Atlanta) and the FBI (IC3 PSA, Jan 2022) have issued warnings about tampered QR codes on parking meters and menus leading to fake payment portals.
2. **Why Your Camera Cannot Tell Real From Fake:**
   - A phone's built-in camera app only decodes black-and-white pixel squares into a text string. It cannot visually inspect whether a sticker was glued on top of an original sign or verify the business behind the link.
   - Unlike typing a familiar URL, a human cannot read a QR matrix at a glance.
3. **What Happens When You Tap Blindly:**
   - The fake link opens a convincing lookalike checkout page, login screen, or malicious redirect designed to steal credit card numbers, passwords, or install unwanted profiles/apps.
4. **The 2-Second URL Preview Check:**
   - Modern iOS and Android camera apps display a small URL preview banner *before* opening the browser.
   - Checking the **root domain** (e.g. `pay.cityparking.gov` vs `cityparking-pay-now.xyz`), feeling for a raised sticker edge, and typing the official site/app directly eliminates almost all physical QR hijacks.

## Key Numbers (Verified)
- Camera decode time: < 0.2 seconds (automatic).
- Human QR readability: 0% (cannot read domain visually before scan).
- Safe check time: ~2 seconds (pause to read the domain banner before tapping).
- Sticker swap cost to scammer: pennies per sheet.

## Sources
- FBI Internet Crime Complaint Center (IC3) Public Service Announcement on Malicious QR Codes (Jan 2022).
- FTC Consumer Advice: "Scammers hide harmful links in QR codes to steal your information" (Dec 2023).
