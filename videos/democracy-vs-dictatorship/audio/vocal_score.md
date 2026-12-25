# PHASE 0 — REAL WHISPER AUDIO ALIGNMENT & VOCAL SCORE

- **Audio Source:** `/home/phyroosh/anymyn4/videos/democracy-vs-dictatorship/audio/voiceover_gemini_original.mp3`
- **Model:** `openai-whisper-small-word-timestamps`
- **FPS:** `60` | **Audio Duration:** `24.060s` (`1444` frames)
- **Total Spoken Words:** `50` | **Speech End:** `23.920s`
- **Detected Breath Pauses (>=200ms):** `10` | **Emphasis RMS Threshold:** `-20.28 dBFS`

## Annotated Vocal Score (Temporal Skeleton)

```text
[P][S][!]Democracy [S]versus [P][S]dictatorship.[~] [▮▮]
[S]One [S]simple [P][S]difference.[~] [▮]
[!]In [!]a [P][S][!]democracy, [▮] [P][S][!]power [P][S][!]belongs [P]to [P]the [P]people.[~] [▮▮]
You [!]vote.[~] [▮▮]
[!]In [!]a [P]dictatorship, [▮▮] [!]one ruler holds all [P]the [P][S]power.[~] [▮▮▮]
[P][S]Democracies [S]follow [S]laws and share [S]control.[~] [▮▮]
[P][S]Dictators [S]silence critics [S]and [S]stay as long [!]as [P]they want.[~] [▮▮]
[S]One is ruled [P]by many.[~] [▮▮]
[P]The other [P][S]by one.[~]
```

## Breath Pause Transition Windows (`>= 200ms`)

| After Word | Before Word | Start–End (s) | Frame Window | Gap (ms) | Marker |
|:---|:---|:---|:---|:---:|:---:|
| dictatorship. | One | 1.880s – 2.640s | f0113 – f0158 | 760ms | `[▮▮]` |
| difference. | In | 4.340s – 4.680s | f0260 – f0281 | 340ms | `[▮]` |
| democracy, | power | 5.400s – 5.780s | f0324 – f0347 | 380ms | `[▮]` |
| people. | You | 7.200s – 7.780s | f0432 – f0467 | 580ms | `[▮▮]` |
| vote. | In | 8.360s – 8.920s | f0502 – f0535 | 560ms | `[▮▮]` |
| dictatorship, | one | 9.620s – 10.120s | f0577 – f0607 | 500ms | `[▮▮]` |
| power. | Democracies | 11.980s – 12.920s | f0719 – f0775 | 940ms | `[▮▮▮]` |
| control. | Dictators | 15.660s – 16.240s | f0940 – f0974 | 580ms | `[▮▮]` |
| want. | One | 19.940s – 20.400s | f1196 – f1224 | 460ms | `[▮▮]` |
| many. | The | 22.020s – 22.480s | f1321 – f1349 | 460ms | `[▮▮]` |

## Word-Level Timestamp & Acoustic Table

| # | Word | Start–End (s) | Frames | RMS (dBFS) | Markers | Pause After |
|---:|:---|:---|:---|---:|:---|---:|
| 1 | Democracy | 0.000s – 0.560s | f0000–f0034 | -18.4 | [P] [S] [!] | - |
| 2 | versus | 0.560s – 1.280s | f0034–f0077 | -25.6 | [S] | - |
| 3 | dictatorship. | 1.280s – 1.880s | f0077–f0113 | -26.2 | [P] [S] [~] | 760ms [▮▮] |
| 4 | One | 2.640s – 3.140s | f0158–f0188 | -21.7 | [S] | - |
| 5 | simple | 3.140s – 3.820s | f0188–f0229 | -24.9 | [S] | - |
| 6 | difference. | 3.820s – 4.340s | f0229–f0260 | -27.4 | [P] [S] [~] | 340ms [▮] |
| 7 | In | 4.680s – 4.860s | f0281–f0292 | -17.3 | [!] | - |
| 8 | a | 4.860s – 4.940s | f0292–f0296 | -18.5 | [!] | - |
| 9 | democracy, | 4.940s – 5.400s | f0296–f0324 | -18.9 | [P] [S] [!] | 380ms [▮] |
| 10 | power | 5.780s – 6.100s | f0347–f0366 | -19.8 | [P] [S] [!] | - |
| 11 | belongs | 6.100s – 6.540s | f0366–f0392 | -19.1 | [P] [S] [!] | - |
| 12 | to | 6.540s – 6.800s | f0392–f0408 | -25.5 | [P] | - |
| 13 | the | 6.800s – 6.900s | f0408–f0414 | -28.9 | [P] | - |
| 14 | people. | 6.900s – 7.200s | f0414–f0432 | -31.5 | [P] [~] | 580ms [▮▮] |
| 15 | You | 7.780s – 8.060s | f0467–f0484 | -21.7 | - | - |
| 16 | vote. | 8.060s – 8.360s | f0484–f0502 | -20.2 | [!] [~] | 560ms [▮▮] |
| 17 | In | 8.920s – 9.140s | f0535–f0548 | -19.9 | [!] | - |
| 18 | a | 9.140s – 9.240s | f0548–f0554 | -19.1 | [!] | - |
| 19 | dictatorship, | 9.240s – 9.620s | f0554–f0577 | -21.8 | [P] | 500ms [▮▮] |
| 20 | one | 10.120s – 10.420s | f0607–f0625 | -19.3 | [!] | - |
| 21 | ruler | 10.420s – 10.820s | f0625–f0649 | -20.3 | - | - |
| 22 | holds | 10.820s – 11.200s | f0649–f0672 | -22.5 | - | - |
| 23 | all | 11.200s – 11.500s | f0672–f0690 | -21.3 | - | - |
| 24 | the | 11.500s – 11.660s | f0690–f0700 | -20.9 | [P] | - |
| 25 | power. | 11.660s – 11.980s | f0700–f0719 | -27.0 | [P] [S] [~] | 940ms [▮▮▮] |
| 26 | Democracies | 12.920s – 13.600s | f0775–f0816 | -20.6 | [P] [S] | - |
| 27 | follow | 13.600s – 14.000s | f0816–f0840 | -22.1 | [S] | - |
| 28 | laws | 14.000s – 14.460s | f0840–f0868 | -20.4 | [S] | - |
| 29 | and | 14.460s – 14.740s | f0868–f0884 | -26.6 | - | - |
| 30 | share | 14.740s – 15.080s | f0884–f0905 | -21.9 | - | - |
| 31 | control. | 15.080s – 15.660s | f0905–f0940 | -26.7 | [S] [~] | 580ms [▮▮] |
| 32 | Dictators | 16.240s – 16.740s | f0974–f1004 | -21.9 | [P] [S] | - |
| 33 | silence | 16.740s – 17.560s | f1004–f1054 | -22.0 | [S] | - |
| 34 | critics | 17.560s – 17.960s | f1054–f1078 | -30.0 | - | - |
| 35 | and | 17.960s – 18.460s | f1078–f1108 | -28.7 | [S] | - |
| 36 | stay | 18.460s – 18.780s | f1108–f1127 | -20.4 | [S] | - |
| 37 | as | 18.780s – 19.040s | f1127–f1142 | -21.0 | - | - |
| 38 | long | 19.040s – 19.380s | f1142–f1163 | -20.5 | - | - |
| 39 | as | 19.380s – 19.540s | f1163–f1172 | -19.7 | [!] | - |
| 40 | they | 19.540s – 19.680s | f1172–f1181 | -24.5 | [P] | - |
| 41 | want. | 19.680s – 19.940s | f1181–f1196 | -30.2 | [~] | 460ms [▮▮] |
| 42 | One | 20.400s – 20.960s | f1224–f1258 | -22.9 | [S] | - |
| 43 | is | 20.960s – 21.220s | f1258–f1273 | -25.2 | - | - |
| 44 | ruled | 21.220s – 21.500s | f1273–f1290 | -23.2 | - | - |
| 45 | by | 21.500s – 21.740s | f1290–f1304 | -23.1 | [P] | - |
| 46 | many. | 21.740s – 22.020s | f1304–f1321 | -25.7 | [~] | 460ms [▮▮] |
| 47 | The | 22.480s – 22.740s | f1349–f1364 | -34.4 | [P] | - |
| 48 | other | 22.740s – 22.980s | f1364–f1379 | -20.3 | - | - |
| 49 | by | 22.980s – 23.640s | f1379–f1418 | -35.7 | [P] [S] | - |
| 50 | one. | 23.640s – 23.920s | f1418–f1435 | -30.6 | [~] | - |
