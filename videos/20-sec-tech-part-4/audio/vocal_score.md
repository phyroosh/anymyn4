# PHASE 0 — REAL WHISPER AUDIO ALIGNMENT & VOCAL SCORE

- **Audio Source:** `/home/phyroosh/anymyn4/videos/20-sec-tech-part-4/audio/voiceover_gemini_original.mp3`
- **Model:** `openai-whisper-base-word-timestamps`
- **FPS:** `60` | **Audio Duration:** `25.500s` (`1530` frames)
- **Total Spoken Words:** `80` | **Speech End:** `25.260s`
- **Detected Breath Pauses (>=200ms):** `8` | **Emphasis RMS Threshold:** `-17.73 dBFS`

## Annotated Vocal Score (Temporal Skeleton)

```text
Swiping [!]your apps closed [P]to save [P][S]battery [S]actually [P][S]drains it [S]faster.[~] [▮▮]
[P][!]Those apps sitting [!]in [P]the [P][S]background aren't [S]running.[~] [▮]
Your [P]phone [S]freezes [P]them like a [P][!]paused [!]movie using almost zero [P][S]power.[~] [▮▮]
When [!]you [!]swipe [!]an [!]app [S]away, [▮] [!]you [P][!]dump it [!]out of memory.[~] [▮▮]
Next [P]time you open [!]it, [!]your chip has [P]to rebuild everything from [S]scratch.[~] [▮]
[P]That heavy [S]reload [P][!]burns [S]extra [P]battery and [S]feels [S]slower.[~] [▮▮]
[!]Only force -close an app when it [S]freezes or [P][S]glitches.[~]
[!]Otherwise, [▮] just [S]leave [!]it alone.[~]
```

## Breath Pause Transition Windows (`>= 200ms`)

| After Word | Before Word | Start–End (s) | Frame Window | Gap (ms) | Marker |
|:---|:---|:---|:---|:---:|:---:|
| faster. | Those | 3.640s – 4.240s | f0218 – f0254 | 600ms | `[▮▮]` |
| running. | Your | 6.480s – 6.840s | f0389 – f0410 | 360ms | `[▮]` |
| power. | When | 10.440s – 10.920s | f0626 – f0655 | 480ms | `[▮▮]` |
| away, | you | 12.100s – 12.340s | f0726 – f0740 | 240ms | `[▮]` |
| memory. | Next | 13.400s – 13.880s | f0804 – f0833 | 480ms | `[▮▮]` |
| scratch. | That | 16.940s – 17.320s | f1016 – f1039 | 380ms | `[▮]` |
| slower. | Only | 20.600s – 21.260s | f1236 – f1276 | 660ms | `[▮▮]` |
| Otherwise, | just | 24.280s – 24.480s | f1457 – f1469 | 200ms | `[▮]` |

## Word-Level Timestamp & Acoustic Table

| # | Word | Start–End (s) | Frames | RMS (dBFS) | Markers | Pause After |
|---:|:---|:---|:---|---:|:---|---:|
| 1 | Swiping | 0.000s – 0.400s | f0000–f0024 | -18.2 | - | - |
| 2 | your | 0.400s – 0.620s | f0024–f0037 | -16.4 | [!] | - |
| 3 | apps | 0.620s – 0.800s | f0037–f0048 | -21.3 | - | - |
| 4 | closed | 0.800s – 1.180s | f0048–f0071 | -22.3 | - | - |
| 5 | to | 1.180s – 1.440s | f0071–f0086 | -19.5 | [P] | - |
| 6 | save | 1.440s – 1.620s | f0086–f0097 | -19.8 | - | - |
| 7 | battery | 1.620s – 2.040s | f0097–f0122 | -18.5 | [P] [S] | - |
| 8 | actually | 2.040s – 2.640s | f0122–f0158 | -23.2 | [S] | - |
| 9 | drains | 2.640s – 3.020s | f0158–f0181 | -20.1 | [P] [S] | - |
| 10 | it | 3.020s – 3.220s | f0181–f0193 | -21.9 | - | - |
| 11 | faster. | 3.220s – 3.640s | f0193–f0218 | -24.5 | [S] [~] | 600ms [▮▮] |
| 12 | Those | 4.240s – 4.440s | f0254–f0266 | -16.9 | [P] [!] | - |
| 13 | apps | 4.440s – 4.760s | f0266–f0286 | -21.9 | - | - |
| 14 | sitting | 4.760s – 5.080s | f0286–f0305 | -21.4 | - | - |
| 15 | in | 5.080s – 5.220s | f0305–f0313 | -17.2 | [!] | - |
| 16 | the | 5.220s – 5.300s | f0313–f0318 | -19.6 | [P] | - |
| 17 | background | 5.300s – 5.700s | f0318–f0342 | -21.0 | [P] [S] | - |
| 18 | aren't | 5.700s – 6.060s | f0342–f0364 | -25.3 | - | - |
| 19 | running. | 6.060s – 6.480s | f0364–f0389 | -22.8 | [S] [~] | 360ms [▮] |
| 20 | Your | 6.840s – 6.920s | f0410–f0415 | -18.2 | - | - |
| 21 | phone | 6.920s – 7.160s | f0415–f0430 | -19.0 | [P] | - |
| 22 | freezes | 7.160s – 7.720s | f0430–f0463 | -20.5 | [S] | - |
| 23 | them | 7.720s – 7.960s | f0463–f0478 | -23.1 | [P] | - |
| 24 | like | 7.960s – 8.140s | f0478–f0488 | -27.7 | - | - |
| 25 | a | 8.140s – 8.260s | f0488–f0496 | -25.1 | - | - |
| 26 | paused | 8.260s – 8.660s | f0496–f0520 | -17.3 | [P] [!] | - |
| 27 | movie | 8.660s – 9.060s | f0520–f0544 | -17.5 | [!] | - |
| 28 | using | 9.060s – 9.360s | f0544–f0562 | -22.8 | - | - |
| 29 | almost | 9.360s – 9.580s | f0562–f0575 | -20.4 | - | - |
| 30 | zero | 9.580s – 9.940s | f0575–f0596 | -18.3 | - | - |
| 31 | power. | 9.940s – 10.440s | f0596–f0626 | -22.1 | [P] [S] [~] | 480ms [▮▮] |
| 32 | When | 10.920s – 11.140s | f0655–f0668 | -20.3 | - | - |
| 33 | you | 11.140s – 11.260s | f0668–f0676 | -15.1 | [!] | - |
| 34 | swipe | 11.260s – 11.520s | f0676–f0691 | -17.6 | [!] | - |
| 35 | an | 11.520s – 11.660s | f0691–f0700 | -17.2 | [!] | - |
| 36 | app | 11.660s – 11.800s | f0700–f0708 | -16.8 | [!] | - |
| 37 | away, | 11.800s – 12.100s | f0708–f0726 | -18.6 | [S] | 240ms [▮] |
| 38 | you | 12.340s – 12.400s | f0740–f0744 | -17.6 | [!] | - |
| 39 | dump | 12.400s – 12.660s | f0744–f0760 | -17.7 | [P] [!] | - |
| 40 | it | 12.660s – 12.780s | f0760–f0767 | -18.2 | - | - |
| 41 | out | 12.780s – 12.960s | f0767–f0778 | -16.7 | [!] | - |
| 42 | of | 12.960s – 13.040s | f0778–f0782 | -21.4 | - | - |
| 43 | memory. | 13.040s – 13.400s | f0782–f0804 | -22.6 | [~] | 480ms [▮▮] |
| 44 | Next | 13.880s – 14.060s | f0833–f0844 | -19.0 | - | - |
| 45 | time | 14.060s – 14.240s | f0844–f0854 | -22.5 | [P] | - |
| 46 | you | 14.240s – 14.340s | f0854–f0860 | -20.2 | - | - |
| 47 | open | 14.340s – 14.560s | f0860–f0874 | -18.4 | - | - |
| 48 | it, | 14.560s – 14.740s | f0874–f0884 | -15.7 | [!] | - |
| 49 | your | 14.840s – 14.920s | f0890–f0895 | -17.4 | [!] | - |
| 50 | chip | 14.920s – 15.200s | f0895–f0912 | -20.9 | - | - |
| 51 | has | 15.200s – 15.360s | f0912–f0922 | -18.0 | - | - |
| 52 | to | 15.360s – 15.520s | f0922–f0931 | -24.5 | [P] | - |
| 53 | rebuild | 15.520s – 15.820s | f0931–f0949 | -18.9 | - | - |
| 54 | everything | 15.820s – 16.180s | f0949–f0971 | -19.2 | - | - |
| 55 | from | 16.180s – 16.440s | f0971–f0986 | -25.9 | - | - |
| 56 | scratch. | 16.440s – 16.940s | f0986–f1016 | -23.7 | [S] [~] | 380ms [▮] |
| 57 | That | 17.320s – 17.600s | f1039–f1056 | -22.5 | [P] | - |
| 58 | heavy | 17.600s – 17.860s | f1056–f1072 | -20.4 | - | - |
| 59 | reload | 17.860s – 18.380s | f1072–f1103 | -17.7 | [S] | - |
| 60 | burns | 18.380s – 18.700s | f1103–f1122 | -16.0 | [P] [!] | - |
| 61 | extra | 18.700s – 19.200s | f1122–f1152 | -21.9 | [S] | - |
| 62 | battery | 19.200s – 19.600s | f1152–f1176 | -18.3 | [P] | - |
| 63 | and | 19.600s – 19.840s | f1176–f1190 | -22.1 | - | - |
| 64 | feels | 19.840s – 20.140s | f1190–f1208 | -21.9 | [S] | - |
| 65 | slower. | 20.140s – 20.600s | f1208–f1236 | -25.3 | [S] [~] | 660ms [▮▮] |
| 66 | Only | 21.260s – 21.580s | f1276–f1295 | -17.6 | [!] | - |
| 67 | force | 21.580s – 21.880s | f1295–f1313 | -20.7 | - | - |
| 68 | -close | 21.880s – 22.180s | f1313–f1331 | -18.1 | - | - |
| 69 | an | 22.180s – 22.300s | f1331–f1338 | -19.4 | - | - |
| 70 | app | 22.300s – 22.480s | f1338–f1349 | -19.7 | - | - |
| 71 | when | 22.480s – 22.600s | f1349–f1356 | -22.4 | - | - |
| 72 | it | 22.600s – 22.720s | f1356–f1363 | -21.4 | - | - |
| 73 | freezes | 22.720s – 23.240s | f1363–f1394 | -21.2 | [S] | - |
| 74 | or | 23.240s – 23.420s | f1394–f1405 | -34.1 | - | - |
| 75 | glitches. | 23.420s – 23.900s | f1405–f1434 | -26.1 | [P] [S] [~] | - |
| 76 | Otherwise, | 24.040s – 24.280s | f1442–f1457 | -17.2 | [!] | 200ms [▮] |
| 77 | just | 24.480s – 24.600s | f1469–f1476 | -21.8 | - | - |
| 78 | leave | 24.600s – 24.940s | f1476–f1496 | -22.4 | [S] | - |
| 79 | it | 24.940s – 25.040s | f1496–f1502 | -16.8 | [!] | - |
| 80 | alone. | 25.040s – 25.260s | f1502–f1516 | -18.1 | [~] | - |
