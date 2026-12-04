# Korf tools

Two free, single-file web apps for korfball, created by Eric Van Looy. They run in your browser: nothing to install and nothing uploaded.

| | |
|---|---|
| <a href="https://ericvl-korf.github.io/korf-tools/Korf%20Log.html"><img src="logos/korf-log.svg" alt="Korf Log logo" width="110"></a> | **Korf Log**<br>Record a match live, one click at a time: passes, shots, turnovers, substitutions. Exports an event log (CSV or JSON).<br><br>**[Open Korf Log](https://ericvl-korf.github.io/korf-tools/Korf%20Log.html)** · [User guide](docs/Korf-Log-user-guide.md) · [Video tutorial](tutorials/korf-log-tutorial.mp4) |
| <a href="https://ericvl-korf.github.io/korf-tools/Korf%20Lab.html"><img src="logos/korf-lab.svg" alt="Korf Lab logo" width="110"></a> | **Korf Lab**<br>Reads the event logs and builds team and player dashboards, shot maps, attack replays and printable PDF reports.<br><br>**[Open Korf Lab](https://ericvl-korf.github.io/korf-tools/Korf%20Lab.html)** · [User guide](docs/Korf-Lab-user-guide.md) · [Video tutorial](tutorials/korf-lab-tutorial.mp4) |

> ### Need your matches tracked?
> Short on time? I can track your club's matches for you, from a video of the match, and send you the event log ready for Korf Lab.
>
> | Service | Price | What you get |
> |---|---|---|
> | **Basic match tracking** | **£5 per match*** | Line-ups, shots and goals, without passes and shot types |
> | **Full match tracking** | **£10 per match*** | Line-ups, shots and goals, every pass and the type of each shot |
>
> \* 20% off on season agreement (min. 10 matches).
>
> To get started, [email me](mailto:eric.vanlooy1982@gmail.com?subject=Korf%20match%20tracking%20request&body=Hi%20Eric%2C%0A%0AI%27d%20like%20to%20book%20match%20tracking.%0A%0ATracking%20option%20%28basic%20%C2%A35%20or%20full%20%C2%A310%29%3A%0ASingle%20match%20or%20season%20agreement%20%28min.%2010%20matches%2C%2020%25%20off%29%3F%0AClub%3A%0ALeague%3A%0ATeam%20name%3A%0AOpponent%20name%3A%0AMatch%20date%3A%0A%0APlayer%20names%20%28line-up%20and%20subs%29%2C%20our%20team%3A%0A%0APlayer%20names%20%28line-up%20and%20subs%29%2C%20opponent%20%28if%20known%29%3A%0A%0AYouTube%20link%28s%29%20to%20the%20match%20video%20%28one%20per%20half%20if%20it%20is%20split%29%3A%0A%0AThanks%21): the email is pre-filled with what I need (player names for the line-up and subs, and the YouTube link to the match video).

## Latest features

- **2026-12-04** **Korf Log:** the substitution popup now lists the substitutions already made for the chosen team (time and who came off and on). **Korf Lab:** the passing heat map has a **Timeline**: snapshots every 1, 2 or 5 minutes, for that period only, cumulative, or a rolling window (the last 5, 10, 15, 20 or 30 minutes until then). **Korf Lab:** the shot map has the same **Timeline** (snapshots every 1, 2 or 5 minutes; that period only, everything so far, or the last 5 to 30 minutes). **Korf Lab:** now uses the full width of the screen (it was limited to a 1100 px column). **Korf Lab:** the shot map shows one map per team when *Shots by* is Both, and one map per division with the new *Division (shooter)* option **Both (Compare)** (single team only). **Korf Lab:** "Second chances and tempo" is replaced by **Attack types**: attacks with no shot, one shot and several shots compared on volume, share, average length, how they end, shots, goal %, attacking and defensive rebounds. **Korf Lab:** new **Player files (anonymised)** export (Print menu): one standalone Korf Lab page per player, zipped, with every chart and timeline. Other players are grouped by team, gender and division, with no names or numbers. Player files also get **Only my shots** (shot map) and **Only attacks involving me** (attack replay) tick boxes. **Korf Lab:** each card's description now sits in a **?** tooltip next to its title (still printed in PDF reports). **Korf Lab:** Team and Division dropdowns now sit on each card instead of the filter bar, and Print lists teams under Team report and Coach report. Headline numbers show Division 1 / Division 2 side by side in Both (Compare). Teams with no named players: the division in their first attack is assumed to be Division 1, so divisional stats work for them. Rebound % and Defensive rebound % now also work per division (headline numbers and head to head). Over passes must now be at least 8 m long; passes from close to the post back outwards in the same direction no longer count. **Korf Lab:** block passes may be up to 2 m long but only count straight after an attacking rebound; passes played as part of a free pass are ignored for both block and over passes. **Korf Lab:** walking the block now also counts when the block pass is followed by a goal. **Korf Lab:** extra time is now used and shown: all time-based stats and timelines run past 60:00, the last block shows as 60+ (extra time), charts mark the end of regular time, and the match header mentions the extra time. **Korf Lab:** the attack replay can show the match video next to the court (tick **Show video**) and the replay follows the video; a Replay lead setting (default 1.5 s) fine-tunes the sync.
- **2026-12-03** **Korf Log:** the **Esc** key now works as Undo (it still closes an open popup first).
- **2026-12-02** **Korf Log:** **Clock stop / Clock restart** is now also available inside the shot, penalty, substitution and card popups, the space bar works while a popup is open, the match-and-video rewind buttons also move the video in extra time, and the clock-only buttons are gone. **Korf Lab:** the ball-following crop in portrait highlight clips now glides: stray detections are ignored and the ball's path is smoothed, instead of changing direction at every detection. **Korf Log:** click outside the court after a pass to log that it went out, then choose **Ball out · attack** or **Ball out · defence** as for shots (ball out to the defence asks for a forced or unforced error turnover); **Korf Lab** restarts the attack when the attack keeps the ball.
- **2026-12-01** **Korf Lab:** the **Shot map** has new views next to Shots and Density: **Filled contours** (the new default), **Hexbin** and **Zones**. **Korf Log:** a division may start with **3 players** when the team ticks that it plays a boy or girl short, and **yellow and red cards** can be logged for players on court or on the bench (the carded player is replaced by a substitute of the same gender, or goes off without replacement; a second yellow also logs a red).
- **2026-11-30** **Korf Log:** the orange **Time out start / end** buttons are now **Clock stop / Clock restart**, since the match clock stops for injuries and discussions as well as time outs (Dutch: Klok stop / Klok start). After a goal you can now name the **assist** from the shooter's teammates (or choose No assist); it shows in the event log and is saved in backups. **Korf Lab:** a new **Assists** card (when the log has assists) and a **Division** control that limits the shot visuals to one shooting division (when divisions were logged). Korf Lab also has a **Possession** card (overall, in attack and in transfer, as a share of match time) and a **Division** selector between Team and Match: Div 1 or Div 2 against the full opponent, Both, or Both (Compare) for Div 1 against Div 2. Each relevant card also has its own Division dropdown (the one beside Team sets them all), and a new **Rebounds** card compares attacking and defensive rebounds by division. The selector replaces the earlier Division control on the shot visuals. The top summary now shows overall **possession %**. New **passing** cards: average pass length, pass length histogram, pass length over time, and pass accuracy (passes not followed by a forced or unforced error), also in the top summary and splittable by division. A **Passing heat map** shows where on the court passes are received, played from, or travel through, split by division and by half (or 1st half against 2nd half), in four styles (Smooth, Filled contours, Hexbin, Zones); a half with no passes is left out. A new **Custom passes** card (speciale passes) counts **over passes** (diagonale passes: played to the opposite quarter around the post, both ends at least 3 m from it) with volume and accuracy, and **block passes** (1 m or less, within 3 m of the post) with volume and how often the team walks the block (a block pass followed by a shot whose rebound the attackers collect).
- **2026-11-23** **Korf Log:** match setup can restrict the ball finder to **goals only**, so it finishes sooner and uses your computer less. **Korf Lab:** the Highlights tab says how many clips already have ball positions saved by Korf Log (and when they are for goals only).
- **2026-11-22** **Korf Log and Korf Lab:** a **Dutch interface**, switched with the EN / NL buttons at the top of each app (the choice is remembered, and Dutch browsers start in Dutch; league names stay as written). The Dutch translations are still under review.
- **2026-11-16** Korf Log match setup has a **Country** dropdown (England, Netherlands, Belgium) that shortens the league list, with Dutch (Korfbal League to 3e klasse) and Belgian (all indoor and outdoor series) leagues and their team names added (Belgian cup "Beker van België" entries left out).
- **2026-11-09**: **Korf Log:** **Check times** is now one button that finds the exact time of each shot and shows the changes before you apply them; the Time out buttons are orange so they are not missed, which keeps the log in step with the video. a separate 2nd half video file now starts at 0:00, so the Check times shot checks and the exported 2nd half start time are right when each half has its own video file. Check times also reports its results for each half, and says when a half's start time is past the end of its video or has no saved ball positions. The background ball finding no longer gets stuck on a shot or video that will not read: it skips it and says so. **Find the ball while I track** is now an option in step 2 (Video) of the match setup (off by default) with an explanation. The ball finder scans 8 seconds around each shot instead of 15 (a graphics-chip version was tried and switched off because it made the video stutter). The Korf Log video tutorial is re-recorded (3:00) for these changes, and both user guides are updated. In the tracker view the ball finding tick box is replaced by a note, because the option now lives in the match setup.
- **2026-11-08**: **Korf Log:** video size buttons (+10% steps, court gets smaller as the video grows) in the tracker and in Maximise; saved matches can be deleted from Continue a previous match; Find the video offset and Look for shot times show a progress bar, running timer and a Finished message; −1 s at extra time +00:00 returns to regular time.
- **2026-11-07**: **Tutorials:** both video tutorials are re-recorded for the latest features (start screen and logo link, setup with a video preview, tap sync with the half switch, always-visible file checks, Korf Lab shared stats, Best clips and Crop follows the ball).
- **2026-11-05**: **Korf Log:** the logo goes back to the start screen; Check times always offers the video file choosers and the automatic checks (even with a YouTube link); tap sync can switch between the 1st and 2nd half video.
- **2026-11-03**: **Korf Log:** the Match + video ±1 s buttons sit beside Start/Pause, with a Pause / Resume button in the Transfer panel and pop-ups, and an export prompt after times are corrected. **Korf Lab:** with several matches selected, only stats every match logged are shown.
- **2026-11-02**: **Korf Log:** injured players can go off without a replacement and new players can come on later. Both video tutorials have background music and run 2:45.
- **2026-11-01**: **Korf Log:** setup step 2 has a preview player to find the start of each half and set the video offset straight away.
- **2026-10-31**: **Korf Log:** a step-by-step start and setup, tap sync for YouTube videos, flagging of mistimed shots, ball finding while you track, and a re-recorded tutorial. **Korf Lab:** it opens with a question about which files to load, dropdown filters and a print menu, best clips, and tighter ball-following in highlight clips.
- **2026-10-25**: **Korf Log:** Check times against the video re-times the log. **Korf Lab:** a ball finder for your video, portrait and ball-following highlight videos, penalty and free pass clips, and a step checklist for making a highlight reel.
- **2026-10-24**: **Korf Lab:** hover a greyed-out button to see what is missing.
- **2026-10-22**: **Korf Log:** Both −1 s / +1 s buttons move video and clock together, and the Speed buttons set the video speed too.
- **2026-10-21**: **Video support:** video tutorials, a match video at setup (YouTube or file) in Korf Log, Time out start / end buttons, and the Highlights page and highlight reel in Korf Lab.

## Download

### GitHub link or saved copy?

| | Open from GitHub | Locally saved copy |
|:---|:---:|:---:|
| Always the latest version | ✔ | ✖ |
| Saved matches stay put (one fixed address) | ✔ | ✖ (tied to where the file is saved) |
| Works with no internet connection | ✖ | ✔ |
| Korf Lab ball finder | ✔ | ✔ (needs internet, it loads from GitHub) |
| Your match data stays in your browser, nothing uploaded | ✔ | ✔ |

### Keeping a saved copy

To keep a copy and open it offline in any browser:

- **Direct download:** right-click a link and choose **Save link as…** (on a phone, long-press and choose Download link):
  [Korf Log.html](https://raw.githubusercontent.com/ericvl-korf/korf-tools/main/Korf%20Log.html) · [Korf Lab.html](https://raw.githubusercontent.com/ericvl-korf/korf-tools/main/Korf%20Lab.html)
- **From GitHub:** open the file in this repository and use the download icon at the top right of the file view.
- **Everything:** choose **Code → Download ZIP** on the repository home page.

Then double-click the saved file to open it. Matches are stored per browser and per file location, so a downloaded copy starts empty. Export a backup before moving between the web version and a downloaded copy.

## Notes

- Everything runs in your browser; nothing is uploaded. Matches are stored in the browser on the page's address, so export a backup before switching address or device.
- Korf Lab has a **Sample file** option to try it without data.
- Both apps are plain HTML files: save the file and open it locally if you prefer.

**Privacy.** This site counts anonymous page visits and file downloads (no cookies, no personal data). Your match data never leaves your browser.

## Contact

Want something added or changed, found a problem, or have another request? [Contact](mailto:eric.vanlooy1982@gmail.com?subject=Korf%20tools%20request&body=Hi%20Eric%2C%0A%0AWhich%20app%20is%20this%20about%20%28Korf%20Log%20or%20Korf%20Lab%29%3F%0A%0AWhat%20would%20you%20like%20%28a%20new%20feature%2C%20a%20change%2C%20a%20fix%20or%20something%20else%29%3F%0A%0AAny%20details%2C%20examples%20or%20screenshots%3A%0A%0AThanks%21) me.
