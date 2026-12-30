# Research Notes — Hidden Privacy Traps Part 5

**Title:** Why Simple Apps Secretly Ask for Contacts  
**Slug:** `hidden-privacy-traps-part-5`  
**Channel:** Tech Things (`techthingsxd`)

## Core Facts (US Primary Sources)
- Modern iOS and Android gate sensitive resources (Contacts, Location, Call Logs, Microphone, Camera) behind runtime permission prompts.
- Simple utility apps (flashlight, calculator, wallpaper) only need hardware access relevant to their task — e.g., camera flash LED or screen rendering — not your contacts or location.
- US Federal Trade Commission (FTC) consumer guidance and enforcement history note that free utility apps have requested excessive permissions to harvest and monetize personal data through brokers/advertisers.
- Revoking unused permissions via Settings (`Privacy & Security` on iOS, `Apps -> Permissions` on Android) keeps the core utility working while blocking extra data access.

## ELI10 Toy-First Translation Table
| Technical Term | Toy-First Everyday Metaphor | Actionable Takeaway |
| :--- | :--- | :--- |
| Excessive Runtime Permissions | Handing a store clerk your whole house key ring just to borrow a pen | Tap "Don't allow" for extras |
| Principle of Least Privilege | Give each app only the one key it actually needs | Check Settings once a month |
| Data Broker Monetization | The "free" app sells extra info about you to make money | Free apps aren't always free |
