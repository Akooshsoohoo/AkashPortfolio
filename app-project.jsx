// app-project.jsx — individual project page, in the Levra style (styles are in project.html)
const { useState: pS, useEffect: pE } = React;

function getSlug() {
  const params = new URLSearchParams(window.location.search);
  return params.get("slug") || PROJECTS[0].slug;
}

function projectIndex(slug) {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  return i === -1 ? 0 : i;
}

// extra copy per project — overview, role, problem, approach, outcome
const DETAIL = {
  easybillsplitting: {
    tagline: "A bill splitter for iPhone and web that handles shared items, tax, tip, and discounts.",
    period: "Aug 2026 — ongoing",
    role: "Solo build · design + engineering",
    stack: ["React", "Capacitor", "Swift", "Tesseract.js", "Vite", "Vercel"],
    sections: [
      {
        h: "Why",
        p: "Splitting a restaurant bill is easy until people share appetizers and the tax, tip, and a coupon all need to be divided fairly. Most tools either split evenly or make you enter everything on a tiny screen. I wanted one that works well on a phone at the table.",
      },
      {
        h: "How",
        p: "React with no backend or accounts, shipped to the web and, through Capacitor, to the iPhone. A photo of a receipt is read on the device to fill in the items. You can split evenly, or by item: add items, tax, tip, and discounts, then assign items to people by dragging them or tapping. Pointer events keep drag and drop working on touch screens. Tip is split proportionally by default, with an option to split it evenly. Finished splits can be exported as an image card and are saved on your device.",
      },
      {
        h: "Outcome",
        p: "Available on the App Store and on its own domain. It has an even-split mode, a by-item mode, a shareable breakdown, and a history page, plus guide, FAQ, and policy pages.",
      },
    ],
  },
  everythingapp: {
    tagline: "A productivity app that combines daily planning, focus timers, notes, and session stats in one window.",
    period: "April 2026 — ongoing",
    role: "Solo build · design + engineering",
    stack: ["Tauri", "React", "TypeScript", "Supabase", "SQLite", "Zustand"],
    sections: [
      {
        h: "Why",
        p: "I was switching between several separate apps to manage a single work session — a to-do list, a timer, a notes app, and a habit tracker. The overhead added up, so I built one app that covers all of it.",
      },
      {
        h: "How",
        p: "Modular architecture — each tool (timer, planner, notes, stats) is a self-contained module that mounts into the shell. State is centralized in a Zustand store, cached locally in SQLite, and synced to Supabase after Google sign-in. It runs as a Tauri desktop app and as a web app.",
      },
      {
        h: "Outcome",
        p: "Covers daily planning, focus timers, notes, and session stats in a single window, with Spotify playback controls and Google Calendar integration. Available as a desktop app and on the web at sideplaza.com.",
      },
    ],
  },
  pocketmmt: {
    tagline: "A manual muscle testing study reference for physical and occupational therapy students.",
    period: "Oct 2026 — ongoing",
    role: "Solo build",
    stack: ["React", "TypeScript", "Vite", "Three.js"],
    sections: [
      {
        h: "What",
        p: "Sixty muscle tests you can search by action, muscle or nerve and filter by region and patient position. Each gives the position, stabilization, palpation, resistance and the common substitutions to watch for.",
      },
      {
        h: "How",
        p: "React and TypeScript with typed test data, built with Vite. A Three.js viewer shows the movement on anatomy models from open sources, including BodyParts3D (CC BY 4.0), with the prime movers highlighted.",
      },
      {
        h: "Grade finder",
        p: "Pick the limb position, how much of the range was completed, and the resistance or contraction. It returns a grade from 0 to 5, with its name and a one line definition.",
      },
    ],
  },
  photolog: {
    tagline: "A dashboard for analyzing Google Photos Takeout metadata using SQLite, charts, and clustering.",
    period: "Feb 2026 — ongoing",
    role: "Solo build · data + viz",
    stack: ["Python", "Flask", "SQLite", "Chart.js", "scikit-learn", "Render"],
    sections: [
      {
        h: "Why",
        p: "Google Photos Takeout exports contain detailed metadata across thousands of sidecar files, but the data is not easy to query or visualize directly. This project loads that data into SQLite and surfaces patterns through a web dashboard.",
      },
      {
        h: "How",
        p: "A Python ingest script flattens the sidecar JSON into a normalized SQLite schema. Flask serves a dashboard with yearly and hourly charts (Chart.js). scikit-learn runs regression, classification, and KMeans clustering over monthly photo counts. Built as a CS 210 final project; the live demo runs on Render with a pre-built dataset.",
      },
      {
        h: "Outcome",
        p: "Processes 20K+ photo metadata records, flags outliers with IQR, and shows yearly trends, hourly activity, and media insights in one dashboard. The live demo sleeps when idle, so the first load can take a minute.",
      },
    ],
  },
  scratch: {
    tagline: "A Chrome extension for quick notes with multiple pages, autosave, and local storage.",
    period: "Aug 2024 — ongoing",
    role: "Solo build · frontend only",
    stack: ["JavaScript", "Chrome MV3", "HTML", "CSS", "chrome.storage"],
    sections: [
      {
        h: "Why",
        p: "I wanted a lightweight note-taking tool available directly from the browser toolbar, without switching to a separate app or opening a new tab.",
      },
      {
        h: "How",
        p: "Manifest V3 extension. The popup is a small HTML page with multi-page tabs, autosave shortly after you stop typing, and chrome.storage.local for persistence. Supports up to six notes, color themes, a default title and font, and optional Google Drive sync.",
      },
      {
        h: "Outcome",
        p: "Published on the Chrome Web Store with 50+ active users. Notes are kept in extension storage, so nothing needs an account unless you turn on Drive sync.",
      },
    ],
  },
};

// Technical-showcase layout: what it does and what it is built with. No code listings, no repo stats.
// Content comes from design/ebs-assets/capabilities.md and technologies.md (checked against origin/main).
const TECH = {
  scratch: {
    theme: "sc",
    meta: "Chrome extension, 2024",
    brand: { name: "Scratch Paper", icon: "scratchpaperpics/page-icon.png" },
    lede: "A small notepad that opens from the Chrome toolbar.",
    buttons: [
      { label: "Chrome Web Store", href: "https://chromewebstore.google.com/detail/scratch-paper/omlgcphcnbplaaiolgnpkdhdkgkjedel" },
      { label: "GitHub", href: "https://github.com/Akooshsoohoo/Scratch-Paper-1.2" },
    ],
    status: "On the Chrome Web Store",
    hero: { img: "scratchpaperpics/page-editor.jpg", alt: "The Scratch Paper popup with a to-do page", narrow: true },
    facts: [["My role", "Solo, front end only"], ["Started", "September 2024"], ["Version", "1.2"], ["Users", "50+ active users"]],
    why: "I wanted somewhere to put a thought straight from the browser toolbar, without switching to another app or opening a new tab. It had to open instantly and put you back on the page you were last writing.",
    capsTitle: "What it does",
    capsNote: "Everything here describes version 1.2, the one on the Chrome Web Store. It has no server of its own and no libraries.",
    blocks: [
      {
        tag: "Notes", h: "Pages, folders and basic formatting.",
        p: "Click the toolbar icon and start writing. Pages show as chips you can click between, and folders keep them sorted.",
        img: "scratchpaperpics/page-warm.jpg", alt: "The Warm theme with a folder open", narrow: true,
        points: [
          ["Up to six pages.", "A seventh shows \"Maximum of 6 pages reached.\" Folders don't add room."],
          ["Folders", "are made and renamed in the popup, and a page is filed by right-clicking it. Deleting a folder moves its pages back to All Notes instead of deleting them."],
          ["Formatting", "is bold, italic, underline, strikethrough and bulleted or numbered lists. Ctrl+B works too."],
          ["Two pages with one name", "make the second \"Untitled Page (2)\"."],
          ["Long titles", "are cut to 18 characters on the chip, with the full title on hover."],
          ["Delete", "asks first. There is no undo."],
        ],
      },
      {
        tag: "Themes", h: "Six colour themes, and your own defaults.",
        p: "Light, Dark, Warm, Cool, Forest and Rose, switched from the popup. The settings page sets the default page title and the font: Arial, Georgia, Courier New, Verdana or Times New Roman.",
        img: "scratchpaperpics/page-themes.jpg", alt: "The theme picker open on the Forest theme", narrow: true,
      },
      {
        tag: "How it saves", h: "Chrome closes the popup the moment you click away.",
        p: "A popup isn't a page that stays open. Chrome destroys it as soon as you click elsewhere, so the whole job is getting what you typed into the browser's storage in time and opening where you left off.",
        flow: [
          ["You type", "In the browser's own editable area. No editor library."],
          ["A short pause", "The note is saved 0.4 seconds after the last keystroke."],
          ["Local storage", "Pages, folders and the open page go into chrome.storage.local."],
          ["You reopen", "Your notes are drawn first, then the last page you had open."],
        ],
        points: [
          ["Notes stay on this computer.", "Theme, default title and font are settings, so Chrome can sync them between your signed-in computers."],
          ["10 MB", "is Chrome's limit for local storage. The extension doesn't warn when it is reached."],
          ["Older plain-text notes", "are converted to rich text when opened, with characters like < escaped so they show as typed."],
        ],
      },
    ],
    cards: [
      ["Save to Google Keep", "A pin button opens Keep in a background tab and fills in the note as plain text. It works by filling in Keep's web page, so it depends on Keep's current English labels."],
      ["Known limits", "Text typed in the last 0.4 seconds before the popup closes can be missed, and a page you haven't added with New Page isn't saved when the popup closes. Fixes are written and not yet published."],
      ["Not built", "Search, export, undo for deleted pages and reminders. Backup to Google Drive is in the code but isn't connected yet."],
    ],
    stackTitle: "Technologies",
    stack: [
      ["Platform", ["Chrome extension, Manifest V3", "A popup, a settings page and a background service worker"]],
      ["Code", ["Plain JavaScript, HTML and CSS", "No libraries and no build step", "No tests"]],
      ["Storage", ["chrome.storage.local for notes", "chrome.storage.sync for settings", "The browser's editable area and formatting commands"]],
      ["Release", ["Chrome Web Store", "Version 1.2"]],
    ],
    choicesTitle: "Engineering choices",
    choices: [
      ["No dependencies.", "There is nothing third-party to update, and nothing outside the extension that handles your notes."],
      ["Notes first, network second.", "The popup draws saved notes before anything else is attempted, and slow requests give up after 8 seconds."],
      ["Deleting a folder never deletes writing.", "Its pages move back to All Notes, and the confirmation says so."],
      ["Old notes survive the move to rich text.", "They are converted when opened and displayed as originally typed."],
      ["The browser's editor, not a custom one.", "Formatting, shortcuts and cursor behaviour come from Chrome."],
      ["Notes and settings are stored apart.", "Notes stay local, and the small settings can follow you between computers."],
    ],
  },
  photolog: {
    theme: "pl",
    meta: "Web app, class project, 2026",
    brand: { name: "PhotoLog", icon: "photologanalyticspics/page-icon.svg" },
    lede: "Load a Google Takeout export and see when you take photos and videos.",
    buttons: [
      { label: "Live demo", href: "https://photolog-analytics.onrender.com" },
      { label: "GitHub", href: "https://github.com/Akooshsoohoo/PhotoLog-Analytics" },
    ],
    status: "CS 210 final project",
    hero: { img: "photologanalyticspics/page-overview.jpg", alt: "The PhotoLog dashboard, shown with made-up data", wide: true },
    facts: [["My role", "Solo, data and development"], ["Built", "April to May 2026"], ["Built and tested on", "20,278 records"], ["Server", "Python and Flask"]],
    why: "A Google Photos Takeout export has a small JSON file next to every photo, and the information in them is hard to use as it is. I wanted to turn thousands of those uneven files into one clean table and a dashboard that shows how photo-taking changes by year, month, weekday and hour.",
    capsTitle: "What it does",
    capsNote: "To try the live demo you need your own Takeout export, and it sleeps when idle, so the first load can take about 40 seconds. The screenshots on this page use made-up data.",
    blocks: [
      {
        tag: "Cleaning", h: "From thousands of small files to one table.",
        p: "Only the JSON files are uploaded, never the photos. The server reads the few fields it needs from each one, cleans them, and summarises the result with SQL.",
        img: "photologanalyticspics/page-upload.jpg", alt: "The upload screen", wide: true,
        flow: [
          ["Pick a folder", "The extracted Takeout folder. The page keeps only .json files."],
          ["Upload", "In batches of 200 files with a progress count."],
          ["Parse", "Name, time taken, device type and whether a location exists."],
          ["Clean", "Drop undated rows and exact duplicates, then split the time into year, month, day, weekday and hour."],
          ["Summarise", "SQL totals per year, month, hour and weekday feed the charts."],
        ],
        table: { title: "What it does with messy input", head: ["Case", "What happens"], rows: [
          ["Other files in the folder", "Skipped, both in the browser and again on the server."],
          ["A broken JSON file", "Skipped and the rest carry on. The user isn't told."],
          ["No date", "Left out of the dated charts."],
          ["Duplicates", "The same file name and time is counted once."],
          ["Same file name in different folders", "Both kept. The second is renamed on upload."],
          ["Album info files", "They have no date, so they're left out of the dated charts."],
          ["A large export", "Each request is capped at 50 MB. A made-up set of 8,888 files took about 39 seconds on a laptop."],
        ], note: "The location in each file can include GPS coordinates, so the files do go to the server. They are processed in a temporary folder and deleted afterward, and only a yes or no \"has location\" flag is kept." },
      },
      {
        tag: "Patterns", h: "Habits by year, month, weekday and hour.",
        p: "The dashboard shows totals per year and the change from the year before, then month, hour and weekday charts that can be narrowed to one year.",
        img: "photologanalyticspics/page-activity.jpg", alt: "Activity charts by month, hour and weekday", wide: true,
        points: [
          ["Year over year", "is a SQL self-join of each year against the one before."],
          ["Time zone toggle", "switches the hour chart between UTC and Eastern. It is a fixed five hour shift and ignores daylight saving."],
          ["Photo or video", "is decided by file extension. Only .mp4, .mov and .avi count as video."],
          ["Captions are computed", "from each upload, so the busiest month and hour change with the data."],
        ],
      },
      {
        tag: "Outliers", h: "Finding the unusually busy days.",
        p: "A day counts as a burst if it has more than 1.5 times the interquartile range above the upper quartile of daily counts. Days with no photos are not part of the comparison.",
        img: "photologanalyticspics/page-outliers.jpg", alt: "Burst days per year and the correlation chart", wide: true,
        points: [
          ["On the 20,278 record test set", "the cut-off was 49 items a day, and 59 of 1,249 days were bursts."],
          ["Doesn't prove", "that anything special happened that day. It only means the day was busy compared with the usual."],
          ["A correlation chart", "shows how the daily count moves with year, month and weekday. Year was the clearest link, at +0.40. Month and weekday are close to nothing."],
        ],
      },
    ],
    cards: [
      ["Offline models", "Separate command-line scripts try linear regression, logistic regression and k-means on the counts. They are not on the dashboard, and the results are weak: the classifier gets 58% where always guessing scores 52%, and the regression explains about a quarter of the variation."],
      ["Known gaps", "The photo and video chart still counts duplicates and undated files. Skipped files aren't reported. There are no automated tests and the dependencies aren't pinned."],
      ["Not built", "Image analysis, a location map, accounts or saved history. Results are gone on reload, and only Google Takeout is supported."],
    ],
    stackTitle: "Technologies",
    stack: [
      ["Back end", ["Python", "Flask", "pandas for cleaning and the burst rule", "SQLite, a temporary file per upload", "SQL for every summary"]],
      ["Front end", ["Plain HTML, CSS and JavaScript", "Chart.js", "Inter", "No front-end framework"]],
      ["Offline analysis", ["scikit-learn", "matplotlib", "A command-line SQL report"]],
      ["Hosting and checks", ["Render", "gunicorn", "No automated tests", "Dependencies aren't pinned"]],
    ],
    choicesTitle: "Engineering choices",
    choices: [
      ["Only the small JSON files are uploaded.", "The photos stay on the computer and uploads stay small."],
      ["Uploads are batched.", "A big export doesn't have to fit in one request, and the page shows progress."],
      ["Uploads are deleted after analysis.", "This happens even if the analysis fails."],
      ["Coordinates aren't stored.", "The database keeps only a yes or no flag for whether a location exists."],
      ["One pipeline for the site and the command line.", "Both use the same parsing, cleaning and export code."],
      ["The hosted site hides the built-in dataset.", "A visitor sees an upload screen, not someone else's history."],
    ],
  },
  everythingapp: {
    theme: "sp",
    meta: "Web and Windows app, 2026",
    brand: { name: "SidePlaza", icon: "everythingapp pics/page-icon.svg" },
    lede: "Plan the day, run a focus timer, keep notes and see your stats in one place.",
    buttons: [
      { label: "sideplaza.com", href: "https://sideplaza.com/" },
      { label: "Windows download", href: "https://github.com/Akooshsoohoo/EverythingApp-releases/releases/latest" },
    ],
    status: "Live on the web and Windows",
    hero: { video: "everythingapp pics/page-drag.mp4", poster: "everythingapp pics/page-poster.jpg", wide: true },
    facts: [["My role", "Design and development, solo"], ["Platforms", "Web and Windows"], ["Started", "May 2026"], ["Sign-in", "Google"]],
    why: "I was switching between a to-do list, a timer, a notes app and a calendar to get through one work session. The overhead added up, so I built one board that holds all of it, with one timer that stays correct everywhere it is open.",
    capsTitle: "What it does",
    capsNote: "SidePlaza runs on the web and on Windows. It is not a phone app: dragging needs a mouse. The Chrome extension is built but not published.",
    blocks: [
      {
        tag: "Planning the day", h: "A board where every task is in exactly one place.",
        p: "Thoughts go into a brain dump first and get sorted later. A task lives in a bucket or on the plate, and plating it remembers its home bucket, so putting it back is one click.",
        img: "everythingapp pics/page-board.jpg", alt: "The Today board with brain dump, plate, schedule and hobbies", wide: true,
        points: [
          ["Timed morning dump.", "Type everything against a countdown, then send each thought to the plate or a bucket. Blank lines are dropped and repeats are kept once, ignoring capitals."],
          ["Drag and drop", "between the dump, buckets and plate. Tasks nest under each other and panels can be rearranged. A saved layout that is old or corrupt is repaired, not crashed on."],
          ["Search", "finds a task by part of its name and puts it on the plate."],
        ],
      },
      {
        tag: "Focus timer", h: "One timer, shared across devices.",
        p: "A session can be 25 minutes or open-ended. Switching task part-way records how long each one got. One device owns the session and the others show it live and can pause, resume or end it.",
        img: "everythingapp pics/page-focus.jpg", alt: "A 25 minute session running on three tasks", wide: true,
        points: [
          ["If the laptop sleeps", "and a 25 minute block ends late, focus time stops at 25 minutes and the end time is backdated."],
          ["Double-click Start", "or a timer already running on another device still creates only one session."],
          ["A task finished elsewhere", "can't be started again by accident."],
          ["Several tabs open.", "Exactly one is chosen to start the session, and a failure is reported rather than showing a timer that isn't running."],
        ],
      },
      {
        tag: "Staying correct", h: "The unglamorous cases.",
        p: "Most of the work in an app like this is what happens when things don't go to plan. These are handled and covered by tests.",
        table: { title: "What goes wrong, and what the app does", head: ["Situation", "What happens"], rows: [
          ["The app is left open past midnight", "It moves to the new day, even if the timer slept through midnight. A page you had open on another day stays there."],
          ["You return to a stale tab", "Focus, visibility and reconnect trigger one reload, not three."],
          ["The server echoes your own save back as a change", "The app recognises its own writes and doesn't reload over you."],
          ["Something else writes many rows at once", "The burst becomes one reload. After a dropped connection everything reloads."],
          ["A note changes elsewhere while you're typing", "Your text is kept and the rest of the note updates."],
          ["You edit offline on desktop", "Saved locally and sent later. A row is marked synced only after the server accepts it, and a retried points entry isn't counted twice."],
          ["A save fails on the web", "It says so, once per burst, instead of failing silently."],
          ["The database is missing an update", "A startup notice names the missing file instead of showing empty lists."],
        ], note: "Cross-device sync is tested with a stand-in channel, not two real devices. There is no end-to-end test against the real server." },
      },
      {
        tag: "Calendar", h: "Events that overlap, cross midnight or have no end.",
        p: "Google Calendar shows in day, week and month views, and today's events appear on the board. It is read-only and uses the primary calendar.",
        img: "everythingapp pics/page-calendar.jpg", alt: "Week view with overlapping events", wide: true,
        points: [
          ["Overlapping events", "are packed side by side."],
          ["Events across midnight", "are split between days."],
          ["No end time", "gets a fallback length. Multi-day events are drawn as bars."],
          ["Unverified for now.", "Google shows an \"unverified app\" warning until its review of the calendar permission is approved."],
        ],
      },
      {
        tag: "Chrome extension", h: "The plate beside any web page.",
        p: "A side panel with the plate, brain dump and buckets, built from the same components as the app. It runs its own timer, so a session can start with no app tab open, and it recovers the session if Chrome restarts its background worker. It also reports when the computer goes idle or locks.",
        img: "everythingapp pics/page-extension.jpg", alt: "The extension side panel with a paused session", narrow: true,
        points: [
          ["Not published.", "It is loaded unpacked and isn't in the Chrome Web Store."],
          ["Same results.", "A contract test runs the app's and the extension's write paths on the same data and requires identical output."],
        ],
      },
    ],
    cards: [
      ["Notes", "Colours, labels, checklists, images, pin, archive and trash. A note can be pinned to the board. Images live in a private storage bucket, one folder per user."],
      ["Stats", "Focus totals, streak, a weekly chart and time by activity. You can export your main records as one JSON file."],
      ["Keyboard", "A command palette jumps between tabs and starts or ends sessions. On Windows, Ctrl+Shift+P pauses from any app."],
      ["Windows app", "A Tauri app with a local SQLite copy that syncs when back online. It updates itself from each signed release."],
    ],
    stackTitle: "Technologies",
    stack: [
      ["App", ["React 19", "TypeScript", "Vite", "Tailwind CSS 4", "Zustand", "lucide icons", "Plain CSS for the board"]],
      ["Desktop", ["Tauri 2 with a Rust shell", "Local SQLite copy", "Auto-update", "Global shortcut", "Idle time read from Windows"]],
      ["Backend", ["Supabase: Postgres with row-level security", "Google sign-in with PKCE", "Realtime for live updates", "Private file storage", "Vercel hosting", "Google Calendar API, read-only"]],
      ["Release and testing", ["GitHub Actions on every push", "A signed Windows release on every merge", "Vitest", "ESLint with TypeScript and React rules", "A headless Chrome check for the extension", "A mock backend with made-up data"]],
    ],
    choicesTitle: "Engineering choices",
    choices: [
      ["One set of panels for the app and the extension.", "A contract test runs both write paths and requires the same result, so the two can't drift apart."],
      ["Parity tests for menus.", "Every kind of task row must offer the same actions, so a fix in one place isn't forgotten in another."],
      ["Failed server calls throw.", "The Supabase library returns errors quietly, so offline fallbacks never ran until failures were made to throw."],
      ["A drag engine built on mouse events.", "The browser's built-in drag and drop is unreliable inside the desktop window. The cost is no touch dragging."],
      ["Calendar layout as pure functions.", "Overlaps, midnight and all-day ranges are tested without a screen."],
      ["The app recognises its own writes.", "Otherwise every save would come back as a change and reload over what you were typing."],
      ["A mock backend left out of production.", "The whole app runs on made-up data for testing, without touching real accounts."],
      ["Database updates record themselves.", "The app checks for missing ones and names the file, instead of showing empty lists."],
    ],
  },
  gymllm: {
    meta: "iPhone app and website, 2026",
    brand: { name: "Levra", icon: "levrapics/levra-icon.svg" },
    lede: "Type your workout in plain English. Levra turns it into logged lifts, cardio, and body weight.",
    buttons: [{ label: "levraapp.com", href: "https://levraapp.com/" }],
    status: "In App Store review",
    hero: { video: "levrapics/levra-clip.mp4", poster: "levrapics/levra-poster.png" },
    facts: [["My role", "App and backend, solo"], ["Platforms", "iPhone and web"], ["Building since", "June 2025"], ["Written in", "Swift and Python"]],
    why: "Most workout apps want a tap and a number for every set. I wanted to type what I did and be done. The hard part is everything that sentence can contain: shorthand, typos, equipment nobody mentioned, a run and a body weight in the same breath.",
    capsTitle: "What it does",
    capsNote: "This page describes the current version of Levra. The website and server already run it. Rows marked \"Newer\" are not in the build waiting for App Store review.",
    blocks: [
      {
        tag: "Workout parsing", h: "One sentence in, rows to review out.",
        p: "The app sends the text to the server, which asks a language model for a structured answer. Cheap checks run before the model is called, the answer is treated as untrusted, and nothing is saved until you have looked at it.",
        img: "levrapics/lv-review-dec.jpg", alt: "The Check it screen with a bench press and a run to confirm",
        cap: "The review screen, with sample data. Newer: the Gym field, RPE and set type.",
        flow: [
          ["Text in", "Typed or dictated. The website and the app use the same code."],
          ["Cheap checks", "Length, \"is this a workout at all?\", rate limit, daily allowance."],
          ["Model", "Returns lifts, cardio and body weight as one JSON object."],
          ["Clean up", "Every field is reduced to a known shape. Bad values are dropped."],
          ["Review", "Edit any row. Then the server checks it again and saves."],
        ],
        points: [
          ["Today's date", "is in the prompt, so \"yesterday\" and \"Monday\" resolve. Invalid dates become today. Future dates are refused at save."],
          ["One 40 second deadline", "covers the whole parse, including retries. The app waits 45, so there is always an answer. Newer."],
          ["One retry", "if the first answer is unusable and there is time left."],
          ["Logs keep no words.", "A parse is logged by duration and length, never by text."],
        ],
      },
      {
        tag: "Varied input", h: "The ways people actually write a workout.",
        p: "The prompt asks the model for each of these, and the server cleans up whatever comes back. Tests use a fixed fake answer, so they prove what the server does with the model's output, not that the model gets every sentence right.",
        table: { title: "What the parser handles", head: ["You write", "Example", "You get", "In review build"], rows: [
          ["Sets and reps", "5x5, 10,8,6", "5 sets of 5, or three sets of 10, 8 and 6", "Yes"],
          ["Different weight per set", "185x5, 205x3, 225x1", "One row, per-set weights, heaviest as the weight", "Newer"],
          ["Warm-ups and drop sets", "warm-up 135x5, 30x10 drop 20x8", "Their own rows. A warm-up never counts as a best", "Newer"],
          ["Effort", "@8, 2 reps in reserve", "RPE 8, or 2 RIR. Outside 1 to 10 is dropped", "Newer"],
          ["Cardio", "ran 5k in 25 min, 2 mile walk", "Distance, time and pace", "Yes"],
          ["Several things at once", "bench 3x5, 20 min run, weighed 180", "Lifts, cardio and a private weight in one reply", "Yes"],
          ["Slang and typos", "ohp, rdl, barbel bench pres", "Overhead press, Romanian deadlift, barbell bench press", "Yes"],
          ["Not a workout", "hi, rest day", "Refused before the model, and not charged", "Newer"],
        ], note: "Not handled: ranges like \"8-10 reps\" have no rule, so the model picks a number. The server can't tell that \"3x10\" was meant as \"10x3\". The review screen is the guard for that." },
      },
      {
        tag: "Exercise matching", h: "Many spellings, one history.",
        p: "A typed name is matched against 791 listed exercises, grouped into 437 movements, so \"ohp\" and \"overhead press\" land in the same chart. Matching compares sets of words rather than strings, so word order doesn't matter.",
        img: "levrapics/lv-progress-dec.jpg", alt: "Progress overview with the week, streaks and lift trends",
        cap: "Progress, with sample data. This version of the screen is newer.",
        points: [
          ["Rewrite", "79 rules turn nicknames into names: ohp, rdl, db, hex bar."],
          ["Typos", "a word the list has never seen is swapped for its closest known word, above 80 percent similarity."],
          ["Never folded together.", "A Romanian deadlift is not a deadlift, and walking lunges stay walking lunges."],
          ["Variations", "22 setup words and 22 equipment words. \"Kettlebell bulgarian split squat\" isn't listed, so it keeps its name and borrows the split squat's muscle tags."],
          ["Equipment is never silently assumed.", "If you didn't say barbell, the review marks it \"Assumed barbell. Not right?\" and one tap changes it. Weights from different equipment are never compared."],
          ["Unknown names", "are saved as typed, and a small second model call tags the muscles. At most three per save."],
        ],
      },
      {
        tag: "When it goes wrong", h: "Every failure has a message, and most are free.",
        p: "If the model delivers nothing, the day's log is given back. Numbers nobody could do, such as a 5,000 lb bench, are saved for you but marked \"not counted\": they stay out of bests, graphs and friends' views, so a typo never erases a workout.",
        table: { title: "What you see", head: ["What happened", "Message", "Log refunded"], rows: [
          ["Model took over 40 seconds", "That log took too long. Try it in two parts, or add it by hand.", "Yes"],
          ["Unusable answer twice", "We couldn't make sense of that. Try saying it another way.", "Yes"],
          ["Nothing in the answer", "Nothing to log there. Try describing a lift or an activity.", "Yes"],
          ["Provider busy", "Levra is busy right now. Try again in a minute.", "Yes"],
          ["Daily allowance used", "You've used today's free logs. Come back tomorrow, or add this one by hand.", "Not charged"],
          ["Not a workout", "Describe a lift or a run, like 'bench 3x5 at 185'.", "Not charged"],
        ], note: "Adding a workout by hand never uses the model. After 20 refunds in a day, a failure keeps its charge, which stops endless free retries." },
      },
    ],
    cards: [
      ["Cardio and routes", "104 named activities in 39 kinds, each with its own pace style: per mile, per 100 m for swimming, per 500 m for rowing. A run can be recorded with the phone locked, then drawn on Apple Maps. Everyone but you sees the route with the first and last 200 m cut off. Newer."],
      ["Progress", "Ranges from 7 days to all time, personal records with an estimated one-rep max, and a front and back muscle figure for 23 muscles. Suggestions are rule-based and name their numbers. A weekly summary is written by the model from a digest of the numbers, never from your notes."],
      ["Friends and privacy", "Every read of another person's data goes through one function. Friends never see notes, body weight, that equipment was a guess, or a number marked as impossible. Strangers see only public workouts, with hand-typed names hidden."],
      ["Imports", "Hevy CSV, Strava export and Apple Health. Each shows a preview first, skips duplicates, runs through the same checks as typed workouts, and can be undone as one import. The Hevy reader follows Hevy's documented format and has not been tried on a real export. Newer."],
    ],
    stackTitle: "Technologies",
    stack: [
      ["iPhone app", ["Swift and SwiftUI, iOS 17 and later", "Swift Charts", "MapKit and CoreLocation", "WidgetKit, ActivityKit and App Intents: widgets, Live Activity, Control Center button", "StoreKit subscriptions", "HealthKit, read only", "XcodeGen", "GoogleSignIn is the only third-party package"]],
      ["Backend", ["Python and Flask, as a website and a JSON API", "SQLAlchemy", "gunicorn", "Sign in with Apple, checked by hand with cryptography", "Sign in with Google", "Apple's server library for purchases", "httpx over HTTP/2 for push notifications", "Pillow for photos"]],
      ["Data and AI", ["PostgreSQL in production, SQLite for tests", "Explicit migrations", "Exercises, muscles and activities as reference files in the repo", "One model for everyone, chosen on the server", "Anthropic, OpenAI-compatible providers and Gemini behind one interface"]],
      ["Hosting and testing", ["Render, deployed from main", "Pytest with a fake model, so no test touches the network", "A fuzz suite that sends extreme model output through parsing and saving", "XCTest and UI tests against seeded fake accounts"]],
    ],
    choicesTitle: "Engineering choices",
    choices: [
      ["The model's answer is untrusted input.", "It is pulled out of any surrounding prose, and each field is reduced to a known shape. A value that fails is dropped or refused, never a crash."],
      ["Review before every save.", "The model proposes and you confirm, so a parsing mistake costs a tap, not a wrong record."],
      ["The server decides, whatever the app sent.", "Dates, weights, counts and suspicious numbers are checked again at save time. The app build in review is covered by today's rules."],
      ["Parsing runs on the server.", "One parser serves the website and every app build, and a fix reaches everyone on the next deploy."],
      ["Checks come before charges.", "Length, rate and \"is this a workout?\" run before the model is called, and a failed parse is given back."],
      ["Privacy rules live in one place.", "Notes, body weight and guesses are filtered in a single function, so a new screen can't forget to."],
      ["Location is handled conservatively.", "\"While Using\" permission only, GPS only during a run, route ends always cut, and the gym tag sends a name, never coordinates."],
      ["Purchases are verified, not trusted.", "Every signed transaction and server notification is checked against Apple's root certificate before it grants anything."],
    ],
  },
  easybillsplitting: {
    theme: "ebs",
    meta: "iPhone and web app, 2026",
    brand: { name: "EasyBillSplitting", icon: "easybillsplittingpics/page-icon.png" },
    lede: "Scan the receipt, hand out the items, and see who owes what. No accounts.",
    buttons: [
      { label: "App Store", href: "https://apps.apple.com/us/app/easybillsplitting/id6832764218" },
      { label: "Website", href: "https://www.easybillsplitting.com" },
      { label: "GitHub", href: "https://github.com/Akooshsoohoo/easybillsplitting" },
    ],
    status: "Free on the App Store",
    hero: { video: "easybillsplittingpics/page-assign.mp4", poster: "easybillsplittingpics/page-poster.jpg" },
    facts: [["My role", "Design and development, solo"], ["Platforms", "iPhone and web"], ["Started", "August 2026"], ["Server", "None. Everything runs on the device"]],
    why: "Splitting a restaurant bill is easy until people share appetizers and the tax, tip, and a coupon all need dividing fairly. Most tools split evenly or make you enter everything on a small screen. I wanted one that works at the table, on a phone.",
    capsTitle: "What it does",
    blocks: [
      {
        tag: "Receipt scanning", h: "The photo is read on the phone.",
        p: "Scanning runs on the device, so the receipt photo is never uploaded. Apple's text recognition finds the text, my code works out which words belong on the same line, and a small set of rules turns the lines into items, tax and tip. Nothing is added until you have checked it.",
        img: "easybillsplittingpics/page-items.jpg", alt: "The Items step with a Scan a receipt button",
        flow: [
          ["Photo", "Camera or photo library."],
          ["Apple Vision", "On-device text recognition. Returns each piece of text with its position."],
          ["Row rebuilding", "Joins a name and its price when they sit on the same line."],
          ["Parser", "Pattern matching for items, subtotal, tax, tip and total."],
          ["Review", "Edit or remove anything, then add."],
        ],
        table: { title: "What the parser does with a line", head: ["On the receipt", "Result"], rows: [
          ["2 x Lemonade 7.00", "Item: Lemonade, 7.00"],
          ["Burger ..... $15.75", "Item: Burger, 15.75"],
          ["Soup 4,50", "Item: Soup, 4.50 (comma as decimal point)"],
          ["Sales Tax (8.8%) 7.15", "Tax: 7.15"],
          ["Gratuity 18% 14.58", "Tip: 14.58"],
          ["Visa 104.15", "Skipped (card line)"],
          ["Server: Sam", "Skipped (no price)"],
        ] },
        points: [
          ["Limits.", "Discount lines are dropped, so discounts are entered in the app instead. A name and price on separate lines can be lost. Prices with thousands separators break. An item like \"Tip Top Salad\" is read as a tip."],
          ["No accuracy claim.", "Scan accuracy isn't measured, which is why the review step exists."],
          ["On the website", "the same parser runs behind Tesseract.js, an open-source OCR library that runs in the browser."],
        ],
      },
      {
        tag: "Splitting engine", h: "Shared items, tax, tip and discounts.",
        p: "Every share is worked out from unrounded numbers and rounded only when it is shown, so rounding errors never pile up.",
        img: "easybillsplittingpics/page-results.jpg", alt: "The Who owes what screen",
        points: [
          ["Shared items", "are divided equally between everyone they are assigned to."],
          ["Tax and tip", "are shared in proportion to what each person ordered. A checkbox switches the tip to an even split."],
          ["Discounts", "can be a percent or a fixed amount. A whole-order discount scales everyone's items equally. A discount for one person comes off after their tax and tip, and never below zero."],
          ["Unassigned items", "are left out of the totals and flagged with a warning."],
        ],
        table: { title: "One dinner, worked through", head: ["", "Items", "Tax", "Tip", "Pays"], rows: [
          ["Alex", "$24.13", "$2.13", "$4.77", "$31.02"],
          ["Sam", "$21.63", "$1.91", "$4.27", "$27.81"],
          ["Jordan", "$35.25", "$3.11", "$6.96", "$45.32"],
          ["Bill", "$81.00", "$7.15", "$16.00", "$104.15"],
        ], note: "The $11.25 nachos are shared by Alex and Sam, so each carries half. Trade-off: because nothing is rounded early, a line can differ from the total by a cent. Three people sharing a $10.00 item each see $3.33." },
      },
      {
        tag: "Assigning", h: "Drag it or tap it.",
        p: "Items sit in a tray at the top. Drag one onto a person, or tap an item and then tap everyone sharing it. Dragging uses pointer events, so a mouse and a finger run the same code, and the tap route needs no dragging at all.",
        img: "easybillsplittingpics/page-assign.jpg", alt: "Assigning items to people",
        points: [["Live subtotals", "update on each person's card as items land."], ["Haptics", "a light tap on each assignment on iPhone."]],
      },
    ],
    cards: [
      ["Share image", "A card with each person's avatar, breakdown and total is drawn on a canvas on the device at up to 3x resolution, then handed to the iPhone share sheet. On the website it uses the browser's share, or downloads the PNG."],
      ["History", "Finished splits are saved automatically on the device, newest first, up to 50. Editing a split updates its entry instead of adding a copy. Nothing is sent anywhere."],
      ["Avatars", "Each person gets a different flat animal avatar, drawn as inline SVG so it also appears in the share image."],
    ],
    stackTitle: "Technologies",
    stack: [
      ["Web app", ["React 18 with hooks", "Vite", "React Router", "Plain JavaScript and one stylesheet", "HTML canvas", "Inline SVG", "localStorage"]],
      ["iPhone app", ["Capacitor 8: the web app in a native shell", "Swift Package Manager", "A custom Swift plugin", "Camera, Share, Filesystem and Haptics plugins", "Google AdMob banner with consent prompts", "iOS 15 and later"]],
      ["Receipt scanning", ["Apple Vision on iPhone", "Tesseract.js on the website", "Row rebuilding from text positions", "A rule-based parser", "A review step before anything is added"]],
      ["Hosting and build", ["Vercel", "Node 22", "Prerendered HTML for every page", "Self-hosted font", "Manual Xcode and App Store release"]],
    ],
    choicesTitle: "Engineering choices",
    choices: [
      ["No backend, on purpose.", "Bills and names have nowhere to be sent. There are no accounts, no database and no server to run."],
      ["Scanning stays on the device.", "Receipt photos are never uploaded. Apple Vision reads them on the phone."],
      ["A small custom Swift plugin.", "Receipts put a name and its price in different pieces of text. An off-the-shelf OCR plugin without positions could not rebuild the rows."],
      ["Always a review step.", "OCR and pattern matching both make mistakes, so scanned items are editable before they are added. The parser is simple and readable instead of clever."],
      ["One codebase for the site and the app.", "A rule change lands in both places. The cost is that some native feel, like the tab bar and haptics, is added by hand."],
      ["Heavy code loads on demand.", "Tesseract, the camera, the Vision bridge and ads are loaded when first used. The main script is 110 kB gzipped."],
      ["Pages are prerendered.", "The website is built to real HTML for every route, so search engines see the text without running scripts. A prerender failure can't break a deploy."],
      ["Dragging has an alternative.", "Tap-to-assign works for anyone who can't drag, and animation respects the reduce-motion setting."],
    ],
  },
};


function TopBar() {
  return (
    <div className="topbar"><div className="wrap">
      <nav>
        <b><a href="index.html">Akash Saha</a></b>
        <div><a href="index.html#projects">Projects</a><a href="index.html#contact">Contact</a></div>
        <a className="btn" href={PROFILE.resume} style={{ justifySelf: "end" }}>Resume</a>
      </nav>
    </div></div>
  );
}

function Pager({ prev, next }) {
  return (
    <nav className="wrap pager">
      <a className="card" href={`project.html?slug=${prev.slug}`}><small>← Previous</small><b>{prev.title}</b></a>
      <a className="card" href={`project.html?slug=${next.slug}`}><small>Next →</small><b>{next.title}</b></a>
    </nav>
  );
}

function LinkButtons({ links }) {
  return links.map((l, i) => (
    <a key={l.label} className={i === 0 ? "btn" : "btn soft"} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
  ));
}

function TechPage({ c, prev, next }) {
  return (
    <React.Fragment>
      <TopBar />
      <div className="band">
        <div className="wrap"><a className="back" href="index.html#projects">← All projects</a></div>
        <header className="wrap hero">
          <div>
            <div className="meta">{c.meta}</div>
            <h1 className="brand long"><img src={c.brand.icon} alt="" />{c.brand.name}</h1>
            <p className="lede">{c.lede}</p>
            <div className="row">
              {c.buttons.map((b, i) => <a key={b.label} className={i === 0 ? "btn" : "btn soft"} href={b.href} target="_blank" rel="noreferrer">{b.label}</a>)}
              <span className="status">{c.status}</span>
            </div>
          </div>
          <div className={c.hero.wide ? "window herowin" : c.hero.narrow ? "window narrow heronarrow" : "phone"}>{c.hero.img ? <img src={c.hero.img} alt={c.hero.alt} /> : <video src={c.hero.video} poster={c.hero.poster} autoPlay muted loop playsInline />}</div>
        </header>
      </div>

      <div className="wrap facts">
        {c.facts.map(([k, v]) => <div className="fact" key={k}><small>{k}</small><b>{v}</b></div>)}
      </div>

      <section className="wrap intro">
        <h2>Why I built it</h2>
        <p>{c.why}</p>
      </section>

      <div className="wrap secthead"><h2>{c.capsTitle}</h2>{c.capsNote && <p className="capsnote">{c.capsNote}</p>}</div>
      {c.blocks.map((b, i) => (
        <section className={(i % 2 === 1 ? "tblock alt" : "tblock") + " t" + (i % 5)} key={b.tag}>
          <div className="wrap">
            <div className={b.wide ? "thead stack1" : "thead"}>
              <div className="text">
                <div className="meta">{b.tag}</div>
                <h3>{b.h}</h3>
                <p>{b.p}</p>
                {b.points && <ul className="points">{b.points.map(([k, v]) => <li key={k}><b>{k}</b> {v}</li>)}</ul>}
              </div>
              {b.img && !b.wide && (b.cap
                ? <figure className="shot"><div className="phone small"><img src={b.img} alt={b.alt} loading="lazy" /></div><figcaption>{b.cap}</figcaption></figure>
                : <div className={b.narrow ? "window narrow" : "phone small"}><img src={b.img} alt={b.alt} loading="lazy" /></div>)}
            </div>
            {b.img && b.wide && <div className="window widewin"><img src={b.img} alt={b.alt} loading="lazy" /></div>}
            {b.flow && (
              <div className={b.flow.length === 4 ? "pipe four" : "pipe"}>
                {b.flow.map(([h, t], j) => (
                  <React.Fragment key={h}>
                    {j > 0 && <div className="arrow" aria-hidden="true">→</div>}
                    <div className="card"><h4>{h}</h4><p>{t}</p></div>
                  </React.Fragment>
                ))}
              </div>
            )}
            {b.table && (
              <div className="tablebox">
                <h4>{b.table.title}</h4>
                <div className="tscroll"><table>
                  <thead><tr>{b.table.head.map((h, k) => <th key={k}>{h}</th>)}</tr></thead>
                  <tbody>{b.table.rows.map((r, k) => <tr key={k}>{r.map((x, m) => <td key={m}>{x}</td>)}</tr>)}</tbody>
                </table></div>
                {b.table.note && <p className="tnote">{b.table.note}</p>}
              </div>
            )}
          </div>
        </section>
      ))}

      <section className={c.cards.length % 2 === 0 ? "wrap cardrow two" : "wrap cardrow"}>
        {c.cards.map(([h, t]) => <div className="card" key={h}><h3>{h}</h3><p>{t}</p></div>)}
      </section>

      <div className="band"><section className="wrap built">
        <h2>{c.stackTitle}</h2>
        <div className="stackgrid">
          {c.stack.map(([h, items]) => (
            <div className="card" key={h}><h3>{h}</h3><ul>{items.map((x) => <li key={x}>{x}</li>)}</ul></div>
          ))}
        </div>
      </section></div>

      <section className="wrap built">
        <h2>{c.choicesTitle}</h2>
        <div className="choices">
          {c.choices.map(([h, t]) => <div className="choice" key={h}><b>{h}</b><p>{t}</p></div>)}
        </div>
      </section>

      <Pager prev={prev} next={next} />
    </React.Fragment>
  );
}

// the other four projects use this until each gets its own walkthrough
function GenericPage({ p, d, prev, next }) {
  const [lightbox, setLightbox] = pS(null);
  const n = p.shots.length;
  pE(() => {
    if (lightbox === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowLeft") setLightbox((l) => (l - 1 + n) % n);
      if (e.key === "ArrowRight") setLightbox((l) => (l + 1) % n);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, n]);
  const facts = [["Role", d.role || p.role], ["Period", d.period || p.year], ["Built with", (d.stack || p.stack).slice(0, 3).join(", ")]];
  return (
    <React.Fragment>
      <TopBar />
      <div className="band">
        <div className="wrap"><a className="back" href="index.html#projects">← All projects</a></div>
        <header className="wrap hero single">
          <div>
            <div className="meta">{p.role}, {p.year}</div>
            <h1 className="title">{p.title}</h1>
            <p className="lede">{d.tagline || p.long}</p>
            <div className="row"><LinkButtons links={p.links} /></div>
          </div>
        </header>
      </div>
      {p.imgs?.hero && (
        <div className="wrap shot">
          <div className="window"><img src={p.imgs.hero} alt={p.title} /></div>
        </div>
      )}
      <div className="wrap facts three">
        {facts.map(([k, v]) => <div className="fact" key={k}><small>{k}</small><b>{v}</b></div>)}
      </div>
      <section className="wrap cols">
        {(d.sections || []).map((s) => <div className="card" key={s.h}><h3>{s.h}</h3><p>{s.p}</p></div>)}
      </section>
      <div className="band"><div className="wrap gallery g3">
        {p.shots.map((s, i) => (
          <button className="window thumb" key={s} onClick={() => setLightbox(i)} aria-label={`Open ${s}`}>
            <img src={p.imgs.gallery[i]} alt={s} loading="lazy" />
            <span>{s}</span>
          </button>
        ))}
      </div></div>
      <section className="wrap built" style={{ paddingTop: 40, paddingBottom: 24 }}>
        <div className="chips">{(d.stack || p.stack).map((c) => <span key={c}>{c}</span>)}</div>
      </section>
      <Pager prev={prev} next={next} />
      {lightbox !== null && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <img src={p.imgs.gallery[lightbox]} alt={p.shots[lightbox]} onClick={(e) => e.stopPropagation()} />
          <button aria-label="Previous" style={{ left: 20 }} onClick={(e) => { e.stopPropagation(); setLightbox((lightbox - 1 + n) % n); }}>←</button>
          <button aria-label="Next" style={{ right: 20 }} onClick={(e) => { e.stopPropagation(); setLightbox((lightbox + 1) % n); }}>→</button>
          <span className="count">{lightbox + 1} of {n}. Esc to close.</span>
        </div>
      )}
    </React.Fragment>
  );
}

function ProjectApp() {
  const [slug, setSlug] = pS(getSlug());
  pE(() => {
    const onPop = () => setSlug(getSlug());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const idx = projectIndex(slug);
  const p = PROJECTS[idx];
  const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(idx + 1) % PROJECTS.length];

  pE(() => {
    document.title = `${p.title} | Akash Saha`;
    window.scrollTo(0, 0);
  }, [slug]);

  const tech = TECH[p.slug];
  // the page takes on the project's own look; General Sans comes from Fontshare, so no font files are copied
  React.useLayoutEffect(() => {
    const ebs = tech && tech.theme === "ebs";
    document.body.classList.toggle("ebs", !!ebs);
    document.body.classList.toggle("sp", !!(tech && tech.theme === "sp"));
    document.body.classList.toggle("pl", !!(tech && tech.theme === "pl"));
    document.body.classList.toggle("sc", !!(tech && tech.theme === "sc"));
    if (tech && tech.theme === "pl" && !document.getElementById("font-inter")) {
      const l = document.createElement("link");
      l.id = "font-inter"; l.rel = "stylesheet";
      l.href = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap";
      document.head.appendChild(l);
    }
    if (ebs && !document.getElementById("font-ebs")) {
      const l = document.createElement("link");
      l.id = "font-ebs"; l.rel = "stylesheet";
      l.href = "https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600,700&display=swap";
      document.head.appendChild(l);
    }
  }, [slug]);

  if (tech) return <TechPage c={tech} prev={prev} next={next} />;
  return <GenericPage p={p} d={DETAIL[p.slug] || { tagline: p.long, sections: [] }} prev={prev} next={next} />;
}

ReactDOM.createRoot(document.getElementById("app")).render(<ProjectApp />);
