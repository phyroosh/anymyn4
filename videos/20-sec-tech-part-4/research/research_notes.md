# Research Notes — 20-Sec Tech Part 4
**Title:** Why Force-Closing Apps Actually Drains Battery
**Slug:** `20-sec-tech-part-4`
**Series:** 20-Sec Tech (`20-sec-tech`, Part 4)
**Channel:** Tech Things (`techthingsxd`)

## Core Technical Facts
1. **Both Apple (iOS) and Google (Android) Advise Against Habitually Force-Closing Apps:**
   - Apple's official support docs and Craig Federighi's famous email confirmation state that closing apps in the app switcher does not save battery life — it actually wastes energy when you reopen them.
   - Google's Android engineering guidance likewise confirms that modern Android freezes background apps in RAM so they consume virtually zero CPU cycles.
2. **What "Background" Actually Means:**
   - An app sitting in your app switcher isn't running a marathon. The operating system snapshots its state in RAM and **freezes** it.
   - Holding data in RAM uses a tiny trickle of power whether the slot is full or empty.
3. **Why Force-Closing Costs More Battery:**
   - When you swipe an app away, the phone wipes it from memory.
   - Next time you tap that icon, the CPU and storage have to load the entire app from scratch — using a burst of power and taking longer to open.
4. **When You *Should* Force-Close:**
   - Only when an app is frozen, glitched, or misbehaving.

## Key Numbers (Verified)
- Idle frozen app CPU usage: ~0%.
- Script length: ~74 words (~27–30 seconds spoken).

## Sources
- Apple Support: "Close an app on your iPhone or iPod touch" (only close if unresponsive).
- Android Developers: Application Lifecycle & Memory Management documentation.
