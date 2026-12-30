# Research Notes — 20-Sec Tech Part 5

**Title:** Why Deleting a File Doesn't Erase It  
**Slug:** `20-sec-tech-part-5`  
**Channel:** Tech Things (`techthingsxd`)

## Core Facts (US Primary Sources)
- Per NIST SP 800-88 Rev. 1, normal deletion only removes the file's directory/index pointer and marks those storage blocks as free for reuse.
- On older spinning hard drives (HDDs), the underlying bits sit on the disk until new files overwrite them.
- On modern solid-state drives (SSDs), the operating system issues a `TRIM` hint so the drive's controller can wipe those freed blocks during background cleanup later.

## ELI10 Toy-First Translation Table
| Technical Term | Toy-First Everyday Metaphor | Honest Nuance |
| :--- | :--- | :--- |
| File Table / Inode Entry | A book's table of contents | Delete rips out the line, not the pages |
| Overwrite on Reuse | Writing new stories onto old pages | Older HDDs keep bits longer |
| SSD TRIM Command | A cleanup crew clearing marked pages later | Modern SSDs clear freed blocks in the background |
