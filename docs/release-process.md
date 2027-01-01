# Release process

Each app has two files with the same code. The file name decides which one it is. Only the install details at the top differ (web manifest, icon and name on the home screen), because a phone may read those before any script runs.

| | Live | Beta |
|---|---|---|
| Korf Log | `Korf Log.html` | `Korf Log beta.html` |
| Korf Lab | `Korf Lab.html` | `Korf Lab beta.html` |
| Who it is for | Everyone | Testing new features |
| Saved matches and settings | As always | Kept apart, so testing never changes the live ones |
| Name and icon | Korf Log, Korf Lab | With a yellow BETA label |

## Steps

1. **Change:** every change is made in the beta file. Run `node i18n/build.js`, which only writes to the beta files.
2. **"Approved to beta":** the beta file is committed and merged to `main`. The live files do not change. The change is listed under **Being tested** in the README.
3. **"Approved to production":** the last beta file that was committed becomes the live file, with the install details of the live app and no other change. Do not copy the file by hand, or the live app would install as the beta:

   ```
   node i18n/promote.js "Korf Log" "Korf Lab"
   ```

   Only the app that was approved is copied; without a name, every app with changes in its beta. The change moves from **Being tested** to **Latest features** in the README, and the user guides are updated.

## Good to know

- After a promotion the two files are the same except for those three lines (`diff` shows them) until the next beta change.
- A promotion includes everything in that beta file. To leave a feature out, take it out of the beta first.
- An urgent fix for the live app is made in the live file and in the beta file, so the next promotion does not undo it.
- To undo a promotion, revert its commit: the previous live file comes back.
- `sw.js`, the web manifests, `icons/`, `ball/` and `tutorials/` are shared or live straight away, so a change to them needs extra care.
