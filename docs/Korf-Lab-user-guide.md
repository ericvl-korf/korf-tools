<img src="images/banner-lab.png" alt="Korf Lab" width="500">

# Korf Lab: user guide

Korf Lab reads the event logs saved by Korf Log (and shot exports from Yellow Bucket) and builds team and player dashboards. It also makes highlight reels, prints PDF reports and creates a personal, anonymised stats page for every player. Everything runs in your browser: your match data never leaves your computer.

**Video tutorial:** watch a short walkthrough with music (1 minute 40): [Korf Lab tutorial](https://ericvl-korf.github.io/korf-tools/tutorials/korf-lab-tutorial.mp4). It is also behind the **Video tutorial** button at the top of the page.

**Contents:** 1 Load your data · 2 Filters and pages · 3 The Team page · 4 The Players page · 5 Highlight reels · 6 Print reports · 7 Player files (anonymised) · 8 Colours · 9 Convert a Yellow Bucket export

## 1. Load your data

- Korf Lab opens with the question **Which files do you want to load?** Choose one of three options:
  - **Korf Log files:** press **Load file(s)** and pick one or more event logs (CSV, or the JSON backups saved from Korf Log). A JSON file is converted when it loads, with the same results as its CSV. Load each match once, as either CSV or JSON, or it is counted twice.
  - **Yellow Bucket files:** press **Load file(s)** and pick one or more Shot Location exports (CSV). Each is converted into an event log in turn (see section 9).
  - **Sample file:** loads a made-up match (Team A v Team B) straight away, to try Korf Lab without any data. It is not real data and may contain slight mistakes. Remove it from the list when you are done.
- Files you load are kept in this browser for next time. Each file shows its number of events. Reload or remove a file from its row, and press **Load more files** to add others.
- **Language:** the **EN / NL** switch at the top right changes the whole page between English and Dutch. Your choice is remembered.
- **Full width:** Korf Lab uses the whole width of the window, and the charts rearrange themselves when the window is narrower.

![Figure 1. The opening question: Korf Log files, Yellow Bucket files or Sample file. Korf Log files is chosen, with its Load file(s) button.](images/lab-1.png)

**Extra time:** when a Korf Log match went into extra time (events logged as e.g. 60:00 +01:11), Korf Lab uses it everywhere time matters. Possession and minutes in attack or defence, the timelines, the 5-minute blocks and the shot map and heat map snapshots all run on past full time. The last block shows as *60+ · extra time*, the score progression and substitution charts mark the end of regular time with an orange dashed line and show the extra time at the end of the axis (for example *60′ +01:11*), and the match header and match table mention it (*+01:11 extra time*). Extra time at half time shifts the second half accordingly.

## 2. Filters and pages

The filter bar sits under the data sources and applies to every page.

- **Team and Division (on each card):** there is no Team or Division choice in the filter bar. Instead every card that can be split by team has its own multi-select **Team** slicer in its header (tick one or more teams; with exactly two ticked, choose **Both** to add them together or **Both (Compare)** to show them side by side, like Div 1 / Div 2; Both (Compare) is the default), and every card that can be split by division has its own **Division** dropdown next to it, so you can show Team A's shot map beside Team B's passing map. Cards start on **All teams**, or on **Both (Compare)** when there are only two teams. With one match the Team dropdown lists the two teams and All teams. With several matches it lists the team found in every match (for example Team A only), **Opponents only** (all of that team's opponents together, compared with the team) and All teams. If the matches share no team, every team is listed. Division choices are Div 1, Div 2, **Both** or **Both (Compare)**, and work once a card is set to one team. Hover a Division dropdown for a reminder of where divisions come from. For a team with no named players (for example an opponent you did not set up), Korf Lab assumes the division attacking in that team's first attack is Division 1, and the divisions swap after every second goal of the match, so divisional stats are still available (they are an assumption, not logged data). The Players page has one Team dropdown in its profile card, which sets whose players appear. The Attack replay and the Highlights page keep their own team filters.
- **Match (on each card):** there is no Match filter in the filter bar. Every card on the Team and Players pages has its own multi-select **Match** slicer in its header. Tick the matches you want for that visual, or tick **Select all** (the default). The other cards are not affected. If a visual needs data that not every ticked match logged (passes, for example), the card says so; choose matches that did. The Highlights page uses all loaded matches.
- **Print:** report and export choices. Under **Team report** and **Coach report** you pick the team the report is made for (a team, or All teams). See section 6 and section 7.
- **Pages:** switch between **Team**, **Players** and **Highlights**.
- **Only shared stats:** when several matches are selected, Korf Lab shows a stat only if every selected match logged it, for example passes, turnovers, shot types, shooter gender and division, player rebounds and minutes. A line under the filters names what is hidden. Untick the match that lacks it and the stat comes back. If shot types are missing from some matches, distance shots and runners count as plain open-play shots.
- **Chart or table:** most cards have a **Chart / Table** switch; the table holds the same numbers. Hover a mark for its figures.

## 3. The Team page

*The figures below use one simulated match, Team A v Team B, filtered to Team A. Which cards appear depends on what your logs record: statistics that are missing are hidden.*

![Figure 2. Team dashboard: the Search and Print boxes in the filter bar and headline statistics, including the rebound percentages, with the opponent's figures under each number.](images/lab-2.png)

- **Search visuals:** the search box at the top of the page finds a visual by keyword (title or description, for example `rebound` or `pass length`). Pick a result, or press Enter for the first one, and Korf Lab opens its section if it was collapsed, scrolls to it and briefly highlights it. Use the arrow keys to move through the results and Escape to close them.
- **Targets:** the first section holds four target inputs (test set): **Shot count**, **Goal count**, **Shot %** and **Rebound %**. The counts are per match. Leave a field empty for no target; **Clear targets** removes them all. Targets are saved in your browser. The team slicer in the Targets header chooses which teams the targets apply to (all teams by default): a tile marker or chart line only appears for a team that is chosen, and in a two-team comparison with one team chosen the marker carries that team's colour dot. Each target shows as a marker under its summary tile (▲ above or ▼ below the target, with the difference; for a two-team comparison, one marker per team) and as a dashed line on Shot % by distance, Rebound % over time (overall rebound % only) and, for several matches, the Shots, Goals and Shot % charts in Match by match.
- **Tick-box targets (Team page):** under the number inputs, three checks compare a team with its opponent: **More errors forced than the opponent**, **More than a third of the opponent's attacks end with no shot** and **More possession than the opponent**. Tick one to see ▲ (reached) or ▼ (below) for every team chosen in **Targets apply to**; the Errors forced and Possession tiles also get a marker.
- **Players page:** it uses the same collapsible sections: **Targets**, **Player profile**, **Leaderboards**, **Player analysis** and **All players**. The Targets section sets seven targets for the selected player: **Rebounds**, **Rebound %**, **Assists**, **Shots**, **Shot %**, **Shots per minute in attack** and **Average shot distance**. Counts are per match played; shot distance is a maximum (shorter is on target). Markers show on the profile tiles and as dashed lines on the match-by-match charts. Player Rebound % = the player's rebounds ÷ all missed shots in the matches the player took part in. Assists count the goals the player set up. A **Targets apply to** slicer picks the players a set of targets covers. Players that already have a set are left out of the next one. When some players are chosen, a **+** button adds a set for the others, until every player has one; choosing nothing means all remaining players.
- **Sections:** the team page is grouped into collapsible sections: **Targets**, **Summary Stats**, **Shots** (every card with Shot in its title), **Other Attack** (attack replay, how attacks end, attack types, passes per attack and, when assists are logged, Assists next to it), **Passing** and **Other** (Forced and unforced errors over time at two-thirds width with Rebound % over time beside it, then Gender comparison). Sections start collapsed; click a section's title to expand or collapse it. Korf Lab remembers what you opened while you change filters, searching for a visual opens its section, and printing always opens every section.
- **Rebound % over time:** rebound % in each 10-minute block as columns per team. A slicer switches between **Rebound %** (all shots that did not score), **Attacking rebound %** (the shooting team keeps the ball) and **Defensive rebound %** (the defending team collects it). A dashed trend line per team shows whether the rate rises or falls through the match (a straight line weighted by the shots in each block, so thin blocks count for less).
- **Headline numbers:** goals, shots, shot %, the rebound percentages, attacking and defensive rebound counts, penalty conversion, free pass conversion and more, kept on two rows and grouped (scoring with goals per attack and the penalty and free pass conversion; rebounds; open-play attacks and possession; passing; turnovers, errors and fouls), with the opponent's figures under each number. The **?** next to the team name explains where divisions come from. In **Both (Compare)** each number shows Division 1 / Division 2 side by side. This includes Rebound % and Defensive rebound %: a division's defensive figures count the rebounds it collected and the opponent's missed shots taken while it was defending. When the log records turnovers it also shows **Unforced errors**, **Forced errors**, **Attacking fouls**, **Defensive fouls** and **Errors forced**. Errors and attacking fouls are the team's own turnovers of that kind; defensive fouls are the penalties and free passes awarded to the opponent; errors forced are the opponent's forced errors. With Division 1 against Division 2 they split by division. These are counted from the logged turnovers alone, so they are not a breakdown of **Turnovers**, which also counts attacks lost through a defended shot, a defensive rebound or the ball going out (a note under the numbers says so).
- **Possession:** the share of match time each team has the ball, split into attack (ball in the attacking half) and transfer (ball in the own half, until it moves to attack). A fourth chart shows the **Average time in transfer**: how long each team takes, per transfer, to bring the ball from its own half into attack, with the number of transfers. A longer time for the opponent means your defence slowed them down.
- **Score progression:** cumulative goals, with a dashed line at half time and a shaded **momentum** band wherever a team scored 3 or more goals in a row (from the other team's last goal to the last goal of the run).

![Figure 3. Score progression: cumulative goals for both teams, with a dashed line at half time.](images/lab-3.png)

- **Goals by 5-minute block** and **Shot % by distance** (open play only; the **Close / mid / long** and **1 m bands** buttons switch the x axis between the three ranges and 1 m bands like the shot distance histogram).
- **Shot distance histogram:** shots in each 1 m band from the post (the last band collects everything beyond 12 m), one set of bars per team.
- **Shots by distance and time:** every shot with a known distance from the post, placed at the minute it was taken (one tick per minute). Colour and shape show how it ended: goal, attacking rebound, defensive rebound, defended shot or ball out. Each team has its own chart with a **shot distance trend line** (a polynomial of order 2) that shows whether shots move closer or further away as the match goes on. Under the chart, bars show the number of shots in each 10 minutes (with more than one match, the average per match, labelled **Avg. shots per 10 minutes**), and a small table gives the average distance, goal %, and attacking and defensive rebound % for the same blocks. Click any item in the legend to highlight it (click again to clear); you can highlight several at once.
- **Shot types and outcomes:** how each type of shot ended, and the share that scored.

![Figure 4. Shot types and outcomes: how each type of shot ended, and the share that scored.](images/lab-4.png)

- **Assists:** who set up the goals (goals logged without an assist are not counted for anyone).
- **How attacks end:** each attack counted once, open play only, split into goal, defended shot, defensive rebound, ball out to the defence, no rebound (a shot nobody rebounds, which also counts as a lost attack), logged turnover and other. A Restart called by the referee ends the attack, and the next attack starts from the spot of the foul. Shots kept alive by an attacking rebound, or by the ball going out with the attack keeping it, stay in the same multi-shot attack. The label beside each bar gives the **% goal** (attacks that ended in a goal) and the **% lost** (attacks that ended with the ball lost without scoring: a defended shot, a defensive rebound, ball out to the defence or a logged turnover). Both are shares of the team's open-play attacks; the remainder is Other, for example an attack cut off by the end of a half.

![Figure 5. How attacks end: goals, defended shots, turnovers and other results for each team.](images/lab-5.png)

- **Attack types:** compares attacks with **no shot**, **one shot** and **several shots**. For each type you see the number of attacks, its share of all attacks, the average length in seconds (first to last event) and a 100% bar of how those attacks end. For one-shot and several-shot attacks it adds the shot volume, goal %, attacking rebounds and defensive rebounds. Open play only.
- **Passes per attack:** attack length, with the share that ended in a goal.

![Figure 6. Passes per attack: attack length, with the share that ended in a goal.](images/lab-6.png)

- **Passing** (needs passes in the log): average pass length and pass accuracy, the share of passes not followed straight away by a forced or unforced error.
  - **Pass length histogram** next to **Pass accuracy by length**, and **Pass length over time** (average length per five-minute block) next to **Pass accuracy over time** (accuracy per five-minute block, with the axis starting below 0% so the differences show). **Forced and unforced errors over time** follows it: a running total of errors per team on the match-length axis, with a dot for each error (solid line for forced, dashed line for unforced errors; available without logged passes). A shaded area marks where a team made at least 3 times as many errors of one type as the opponent within a 10-minute window (the opponent must have made at least 2, or the team itself at least 5; solid for forced, hatched for unforced). The tooltip also gives the goals of both teams in that period.
  - **Custom passes:** *over passes* (played diagonally from one quarter of the court around the post to the opposite quarter, at least 8 m long, both players at least 3 m from the post; passes from close to the post back outwards in the same direction don't count) and *block passes* (no longer than 2 m, within 3.5 m of the post, straight after an attacking rebound; passes played as part of a free pass never count), with *feed passes* (not block passes, any length, played from within 3.5 m of the post, no rebound needed) and three donut charts. *Over pass outcomes* shows the share of over passes that led to a turnover, another pass, a distance shot or a runner. *Walking the block* (a run of block passes in a row) shows what followed the last block pass: a turnover, 2+ passes, or a distance shot or runner after at most 1 more pass. The Over pass and Feed pass legends give the goals scored from each shot type in brackets; for walking the block, the distance shots and runners are split into attacking rebounds, defensive rebounds and goals (adding up to 100%). *Feed pass outcomes* shows what a feed pass led to: a turnover, another pass, a distance shot or a runner.
  - Passes that go out of the court are logged in Korf Log as ball out (attack keeps it or defence gets it); the defence version is a forced or unforced error.
- **Passing heat map:** where on the court passes happen, with every team turned to attack to the right. **Show** chooses where passes are received, played from, or travel through. **Half** and the view (bands, hexagons, zones or dots) refine it. **Timeline** shows a strip of snapshots every 1, 2 or 5 minutes. **Each snapshot shows** either only that period, everything so far, or a rolling window (the last 5, 10, 15, 20 or 30 minutes until then; 30 minutes covers a half), so you can see how the pattern changes over time. When a timeline is on and the card shows two maps side by side, scrolling one timeline scrolls the other to the same moment.
- **Gender comparison:** female and male players side by side (needs gender in the log): shots and goals, average shot and goal distance, shots, goals and shot % by distance range (**Close** up to 2.5 m, **Mid** up to 5 m, **Long** beyond), rebounds and rebound % (total, attacking and defensive), and attacking and defensive rebound % by shot distance. Shots and goals count for the gender of the shooter; rebounds count for the gender of the player who took the rebound (read from the shots and line-ups in the log). Under each rebound chart an **Overall Rebound %** line (Attacking or Defensive rebound % under those charts) gives the team's own figures from the summary at the top of the page (rebound % out of all missed shots of both teams, attacking out of the team's own misses, defensive out of the opponents' misses; by shot distance for Close, Mid, Long and All). The charts show how those rebounds are **shared** between female and male players (each pair adds up to 100%), overall and by shot distance; a missed rebound is not credited to a gender, so these shares are a distribution, not success rates.. **Shot type** switches between all shots and open play only, and the card has its own **Team** dropdown. Players of unknown gender are left out.
- **Shot map:** whose shots to show, the view (**Shots**, **Density**, **Filled contours**, **Hexbin** or **Zones**), division, shot type, half and gender, and a colour choice (team, shot type, gender, division or half). **Mark size** scales the dots. The same **Timeline** and **Each snapshot shows** options as the passing heat map give a snapshot strip over the match. When a timeline is on and the card shows two maps side by side (for example both teams or both divisions), scrolling one timeline scrolls the other to the same moment.
  - **Distance** keeps only shots from **Close** (up to 2.5 m from the post), **Mid** (2.5–5 m) or **Long** (over 5 m). Tick one or more; with none ticked every distance is shown.
  - **Shots by Both** (one match and one team selected) draws one shot map per team.
  - **Division (shooter) Both (Compare)** (one team with two logged divisions) draws one shot map per division. The two can be combined.
  - **Matches: Compare match by match** (two or more matches loaded) draws one shot map per match, each labelled with its shots and goals. It can be combined with the options above and with a timeline.

![Figure 7. Shot map coloured by team. Filled dots are goals, hollow dots are misses.](images/lab-7.png)

![Figure 8. The same shot map in Density view: warmer colours show where most shots were taken.](images/lab-8.png)

- **Attack replay:** step through one attack on the full court. The card's **Match** slicer picks which matches are listed (matches that did not log passes are left out); when two matches share a week, the attack list names each match. Pick a team and an attack (each is listed with its start time, number of passes, number of shots and final outcome). The first three choices, 1st half, 2nd half and Whole match, play all of those attacks one after another. Press **Play**, or use **Next**, **Back**, **Restart** and the slider to go step by step. Each step adds a numbered pass arrow, then the shot (a gold ring marks a goal) and any rebound. Speed can be 0.5×, 1× or 2×. When the attack ended in a goal, **Similar attacks** lists the team's ten most similar attacks (goals first, then attacks that won an attacking rebound, then the rest), each with a match percentage and a small drawing of its route; **Show this attack** loads one into the replay. Goals tracked with Count tracking in Korf Log have no pass locations, so they cannot be compared. The card needs logs that record passes, is for the screen only, and never appears in printed reports. If your device is set to reduce motion, automatic playback is switched off. **Video:** when the log has a YouTube link and the video start times (see Highlight reels), a **Show video** tick box appears. The video then plays next to the court and the replay follows it: each pass and shot appears as it happens in the clip. Play, Pause, Back, Next, Restart and the slider also move the video. **Replay lead** (default 1.5 s) shows every step that many seconds early, because logged times run a little behind the action; change it if the replay looks early or late. Video needs the page opened from a web address, not from a file.

![Figure 11. Attack replay: the attack list shows each attack's time, passes, shots and final outcome. One attack is stepped to its last step, the shot, with the latest pass in full colour, earlier passes faded and a dashed ring where the rebound was collected.](images/lab-11.png)

- **Match by match:** the team's numbers in every match, in date order. It and the **Match results** table are only shown when two or more matches are loaded.
- **Substitutions:** when players were swapped; the dashed line is half time.

## 4. The Players page

- **All players table:** one row per player (shots, goals, rebounds, shot %, average shot distance, average goal distance, reboundability and, with a line-up, time in attack and defence). Select a column heading to sort by it (names A to Z first, numbers highest first) and select it again to reverse the order. Select a row to open that player's profile.
- **Reboundability:** the share of a player's own shots that a team mate rebounded (the shooter's team kept the ball and a different player collected it), as a percentage of all the shots that player took. It is a profile tile and an All players column, and needs rebounder names in the log.
- **Player profile:** shot types, shot locations, shots by distance and match-by-match charts for one player, with gender and division shown.
  - **Shot locations** has the team shot map's views (**Shots**, **Density**, **Filled contours**, **Hexbin** or **Zones**), **Shot type**, **Match half** and, in the Shots view, **Colour by** (player, shot type, half, and division, gender or match when the player has more than one) and **Mark size**. **Timeline: Every 15 minutes** shows one snapshot per 15-minute block (0–15, 15–30, 30–45, 45–60), and **Each snapshot shows** chooses only that period or everything so far. With two or more matches loaded, **Matches: Compare match by match** draws one map per match (with a timeline, one row of blocks per match).
- **Player highlight:** the selected player is highlighted by name in every chart that compares players (the goals, shots, shot % and rebounds leaderboards and the volume against efficiency chart). Pick another player from the list, a table row or a chart to move the highlight.
- **Minutes in attack and in defence, and per-minute rates:** when the log carries the starting line-up (logs saved by the current Korf Log), Korf Lab works out how long each player spent in the attacking and in the defending zone. A player is in attack while their division is their team's attacking division (the divisions swap after every second goal), and substitutions are followed minute by minute. The profile shows minutes in attack and defence and shots and goals per minute in attack; the page adds Minutes played, Shots per minute in attack and Goals per minute in attack leaderboards. Players who start and are never substituted count as playing the whole match; bench players who never come on are not listed. Older logs without a line-up do not show these visuals.
- **Division and gender:** shooters grouped by the division and gender recorded in the tracker.
- **Player by match:** darker cells show more goals; switch to Shots or Shot %.

![Figure 9. Player profile (Players page): shot types, shot locations and shots by distance for one player.](images/lab-9.png)

![Figure 10. Player by match: darker cells show more goals. Switch to Shots or Shot %.](images/lab-10.png)

## 5. Highlight reels

The Highlights page lists every logged shot and turns the shots you pick into clip links, a playlist or a highlight video. It needs the video of the match, which can be a YouTube link or a video file on your computer.

**Steps panel.** At the top of the Highlights page, a **Steps to make a highlight reel** panel lists the five steps (pick the shots, add the video, find the ball, choose the look, make it). It ticks each step as you complete it and highlights the next one, so you can see what is still missing.

**1. Add the video.** Under the filters, each match has a place for its video: a YouTube link (and a separate 2nd half link if the halves are separate videos) or a video file from your computer, with the video time at which each half starts, each box under its own link or file. If the log was made in Korf Log with a video, these are filled in for you (a local file has to be chosen again, because a browser does not remember files). Otherwise type the start times as mm:ss, for example 04:10. If the log has Time out start and Time out end rows (logged in Korf Log), the video time of each time out is skipped automatically, so clips after a time out still line up with the match clock. If the log was made in Korf Log with a **clock at video start** (the video begins part-way into a half), Korf Lab reads it too and shifts every clip, the replay video and the ball search to match.

**2. Filter the shots.** Choose **Half** (whole match, 1st half or 2nd half), **Team** (both teams or one), **Division** (1, 2 or both), **Gender** (female players, male players or both), **Shooter**, **Shot type**, **Outcome** (goals or misses), **Attack** (multi-shot or single-shot) and **Attack no.** (the multi-attack index). **Seconds before** and **Seconds after** set how much of the play each clip includes. The list shows each clip's start and end and a YouTube link that opens at the start. **Save CSV** exports the list and **Copy list** copies it as text.

**3. Choose what to make.**

- **Play all on YouTube:** plays the filtered clips one after another in an embedded player. Korf Lab must be opened from a web address, such as the GitHub Pages link.
- **Make highlight video:** (greyed out until it can work: hover over it to see what is missing, such as the video file. A log only remembers the file name, so choose the file again each time you open Korf Lab.) With a video file chosen, plays each clip from your file and records them into one new video, optionally with a caption (shooter, team, shot type, outcome, half and time). It records at normal playback speed, so keep the tab open and visible. The video is saved as an .mp4 (or .webm in some browsers), named after the match as in the event log followed by _highlights, for example Team A v Team B_highlights.mp4, and is 1280 × 720, or 720 × 1152 portrait when Portrait 10:16 is ticked (with Crop follows the ball, the window follows the ball).
- **ffmpeg script (Windows) or (Mac/Linux):** a faster way to the same result. It saves a small script that cuts and joins the clips with ffmpeg, which must be installed. Put the script next to your video file and run it. It is named like the video and leaves only the merged _highlights video; the individual clips are removed.

**Penalties and free passes.** Korf Log stamps these when the referee calls them, but the shot is taken some seconds later. Korf Lab therefore makes their clips a little longer and marks them with a ~ in the Clip column, so the shot is inside the clip. For the exact moment, click **Find the ball in my video**: it looks for the ball's first big arc after the call, moves the clip to the shot, and marks it with a ✓ (hover over it to see how many seconds after the call the shot was taken). This only changes the clips and links in Korf Lab, not your event log.

**Script options.** These tickboxes apply to the ffmpeg script:

- **Captions:** burns the shooter, team, shot type, outcome, half and time into every clip (this one also applies to Make highlight video).
- **Portrait 10:16 centre crop (Instagram):** (applies to Make highlight video too, which then makes a 720 × 1152 video) makes a 1200 × 1920 portrait video that fills the whole frame. The centre of the picture is kept and the left and right sides are cut off. Unticked, the video keeps its original size.
- **Best clips:** next to the filters, choose **Best 5, 10, 15, 20 or 30** to keep only the clips most worth showing out of the shots left after the other filters. Goals come first, then harder shots (distance, runner), longer goals and shots from a rally; clips where the ball was found in flight (saved in the log, or found in your video) score a little higher. The clips stay in match order. Combined with Crop follows the ball, only these clips are searched, which is much faster.
- **Crop follows the ball:** (for both the ffmpeg script and Make highlight video) with Portrait 10:16 ticked, the crop follows the ball instead of staying in the centre of the picture. The crop is re-aimed every third of a second with light smoothing, so the ball stays near the middle even when play changes direction quickly. Choose your video file first, then tick **Crop follows the ball**: Korf Lab starts finding the ball in the filtered clips straight away, on your computer (allow a few minutes for ten clips and keep the tab open; the first time it downloads a 20 MB ball finder, and nothing of your video is uploaded). Portrait 10:16 is ticked for you. The **Find the ball in my video** button does the same search without ticking the box (it also finds the exact moment of penalty and free pass shots). If the log came from Korf Log with a video file and **Find the ball while I track** was ticked in the match setup (it is off by default), the ball positions are already in the log (column ball_track): then nothing is searched, and you do not even need to choose the video file to make the ffmpeg script. Clips without saved positions are searched as usual. Unticking stops the search and forgets the ball positions; if you change the filters, tick it again to find the ball in the new clips. Ball positions saved in the log by Korf Log are used straight away, and if some clips have no ball positions the message after saving the script says how many stay in the centre, so a centred crop is never a surprise.
- **Individual clips:** saves each clip as its own file, in a folder named after the match plus _highlights_clips, instead of one merged video. Each file name has the number, shooter, shot type, outcome, half and time, for example 001_Anna_Open_play_Goal_1st_02_04.mp4.

**Good to know.** A video file stays on your computer and nothing is uploaded. A YouTube video cannot be turned into a video file here; to make a highlight video from a match you uploaded, download the original from YouTube Studio and choose that file instead.

## 6. Print reports

Choose a report in the **Print** dropdown in the filter bar. Under Team report and Coach report, pick the team the report is made for.

- **Team report:** a paginated PDF of the team dashboard for the team and match you have selected. Unlike the screen, which shows one shot map at a time, the printed report shows several shot maps side by side, one for each way of colouring the shots (see Figures 12 and 13).
- **Coach report:** team statistics followed by every player.
- **Player reports:** tick the players you want. A print window opens once per player, so choose **Save as PDF** each time.
- **Player files (anonymised):** not a PDF: see section 7.
- **PDF file names:** the print window suggests a file name. For one match it is the match as shown in the Match box (for example Team A v Team B · Week 1 · 2026-10-04); for several matches it is the team name followed by "season report". The coach report adds _Coach, and each player report adds _ and the player's name.
- If printing is blocked inside the embedded view, open Korf Lab in its own browser tab.

**Printed shot maps.** The report prints every colouring of the shot map at once, whatever filter is set on screen: by team, by shot type, by gender, by division and by half. Each map shows the same shots, so you can compare who took them and when. The team's opponents get their own set of maps. These are coloured by gender and division as well when the opponent's players are named in Korf Log, and by team and half only when they are not.

![Figure 12. Printed team report: the team's shot maps, coloured by team, gender, division and half (simulated match).](images/lab-12.png)

![Figure 13. Printed team report: the opponent's shot maps, coloured by team, gender, division and half (opponent players named).](images/lab-13.png)


## 7. Player files (anonymised)

A PDF shows a player their own numbers; a player file lets them explore **all of Korf Lab** themselves: every chart, the timelines, the shot map and the attack replay.

**Making the files.** Choose **Print → Player files (anonymised)**, tick the players you want (all are ticked at first) and press **Create files**. You get one .zip with one .html page per player, named like "Team A - Anna - Korf Lab.html". The files are made for the matches selected in the Match filter, and each file holds only the matches of that player's team. Send each player their own file; no installation, upload or internet connection is needed to open it.

**What the player sees.** The page opens on their own profile, with a note at the top saying the data is anonymised. They can use the Team, Players and Highlights pages like in Korf Lab itself (the match picker, charts and tables work, and the data stays in their browser). There is no file loader, and the Print menu offers only the team report.

**Anonymisation.**
- The player keeps their own name and number everywhere.
- Every other player, in either team, loses their name and number and becomes a group by side, gender and division, for example "Teammates · Female · Division 1" or "Opponents · Male · Division 2". This covers shooters, rebounders, assist givers, substitutions and cards. Players in the same group are pooled, so the player sees how that group did, not who within it.
- The starting line-ups of the other players are left out, so minutes in attack and defence are shown only for the player themselves.
- Korf Lab checks the finished page and stops with a message if a name is still in it.

**Own shots and own attacks.** Player files add two tick boxes: **Only my shots** on the shot map, and **Only attacks involving me** on the attack replay (attacks where the player shot, collected the rebound or gave the assist).

**Video links.** If the log carries video links and start times, they stay in the file, so the Highlights page can build clips. The video itself shows everyone, so it is not anonymous: remove the links from the logs first if that matters.

## 8. Colours

Korf Log saves the team, court and circle colours in both its CSV and JSON exports. Korf Lab reads the CSV files and uses the team colours stored in them, and adjusts them where they would be hard to see against the shot map. It uses the logged court and circle colours when every loaded log agrees. Otherwise it falls back to its default green court with blue circles.

## 9. Convert a Yellow Bucket export

If you track shots in Yellow Bucket, you can turn its Shot Location export (a CSV) into an event log that Korf Lab reads.

1. Choose **Yellow Bucket files**, press **Load file(s)** and pick one or more CSV files. If you pick several, each opens the dialog below in turn.
2. A dialog shows how many shots each team took. Choose the **league** and **fixture date** (both required; the date is filled in from the file name when it contains one), and optionally the fixture week, match length and which team is listed first.
3. Pick a **colour for each team** with the colour pickers. The colours are saved in the converted file, so they are used in all charts and maps.
4. Choose **Save file only** to download the converted CSV, or **Save file and view stats** to download it and open it in Korf Lab straight away.

**What you get.** Shots, goals, shot %, shot types (open play, free pass, penalty), rebounds by team, shots by distance, goals by 5-minute block, score progression, the shot map and density view, and shots and goals for each named shooter.

**What you do not get.** Yellow Bucket exports do not record passes, attacks, turnovers, substitutions, division or gender, so those views stay hidden. Unless recorded, opponent shots usually have no shooter name, so only named players appear on the Players page. An "other" outcome is shown as out of bounds.

**Simulated court.** Markers on the shot map are plotted on a simulated 40 × 20 m court, using each shot's distance and angle from the post, so treat positions as approximate.

**Privacy.** This site counts anonymous page visits and file downloads (no cookies, no personal data). Your match data never leaves your browser.

*Korf Lab is created by Eric Van Looy.*
