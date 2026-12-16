/**
 * QIN YUAN — PERSONAL WEBSITE CONTENT
 * ------------------------------------------------------------
 * Almost everything you will want to change lives in this file.
 *
 *  • Colours, type and spacing are in src/index.css.
 *  • Images live in public/images/. Paths below are relative to /public.
 *  • A link with href: "" is treated as a placeholder. Clicking it shows a
 *    gentle reminder instead of navigating to a made-up destination.
 *  • All copy is plain text — short, easy to edit and free of markup.
 *  • Rich text is intentionally avoided so the site stays easy to maintain.
 *
 * Look for the "EDIT ME" and "SAMPLE" comments to find the placeholder parts.
 */

export const site = {
  name: "Qin Yuan",
  wordmark: "Qin Yuan",
  portrait: "images/hero-portrait.svg",
  portraitAlt:
    "An editorial illustration of an abstract portrait: a paper-cut figure in front of a cobalt arch, a warm orange sun and fine dotted textures.",
  navCta: {
    label: "Let's talk",
    href: "#contact",
  },
  nav: [
    { id: "about", label: "About", zh: "关于" },
    { id: "projects", label: "Projects", zh: "项目" },
    { id: "interests", label: "Interests", zh: "兴趣" },
    { id: "thoughts", label: "Thoughts", zh: "思考" },
    { id: "contact", label: "Contact", zh: "联系" },
  ],
  hero: {
    kicker: "Curious mind · Builder · Story collector",
    titleLead: "Hello, I'm",
    titleFirstName: "Qin",
    titleLastName: "Yuan",
    subtitle:
      "A curious mind, exploring technology, creativity and everything in between.",
    chinese: "保持好奇，持续探索，让想法成为现实。",
    primaryCta: { label: "Explore My World", href: "#about" },
    secondaryCta: { label: "Get in Touch", href: "#contact" },
    tags: ["Web & AI", "Design", "Music", "Stories"],
    portraitCaption: "Fig. 01 — A portrait in progress.",
    folio: "QY — 001",
    footerNote: "A living page, always being edited.",
    noteLabel: "Currently",
    noteText: "Learning in public — one small project at a time.",
    stamp: "STAY CURIOUS · KEEP MAKING · ",
  },
  ticker: [
    "Curious by default",
    "Building small things",
    "Collecting good songs",
    "Reading between the lines",
    "Making ideas tangible",
    "Keeping an open tab",
  ],
  footer: {
    tagline: "Designed with intention. Built with curiosity.",
  },
};

export const about = {
  number: "01",
  label: "About",
  zh: "关于我",
  eyebrow: "A little context",
  title: ["Curious by nature.", "Intentional by practice."],
  lead: "I'm Qin Yuan — a curious person who likes to understand how things work, then make them a little more interesting.",
  paragraphs: [
    "This site is my corner of the internet: a growing collection of things I'm building, learning and thinking about. Some of it is polished, some of it is still a sketch — I like it that way.",
    "I'm drawn to where technology meets design and story: tools with good bones, details with a reason to exist, and ideas that make everyday life feel a little more considered.",
  ],
  factsTitle: "Field notes",
  factsFooter: "Always in progress.",
  facts: [
    { label: "Focus", value: "Web, AI & design" },
    { label: "Currently", value: "Learning in public" },
    { label: "Interests", value: "Music, stories & new places" },
    // EDIT ME — replace with your own school, programme and years.
    // The small "placeholder" chip disappears as soon as you remove
    // `isPlaceholder: true` from this object.
    {
      label: "Education",
      value: "Your school · programme · years",
      isPlaceholder: true,
    },
  ],
  philosophy: {
    label: "A note to self",
    quote: "Stay curious. Start small. Keep going.",
    note: "Make it useful. Then make it mean something.",
  },
  pathTitle: "The road so far (and what's next)",
  // These are deliberately aspirational rather than invented achievements.
  // Swap in your own timeline entries whenever you're ready.
  path: [
    {
      period: "Now",
      title: "Learning in public",
      body: "Building small projects, writing things down, and getting a little better every week.",
      current: true,
    },
    {
      period: "Next",
      title: "Turning ideas into tools",
      body: "Making thoughtful things out of half-formed thoughts.",
      current: false,
    },
    {
      period: "Always",
      title: "Staying curious",
      body: "Following the questions that don't fit neatly into one category.",
      current: false,
    },
  ],
};

/**
 * SAMPLE PROJECTS — all three cards are clearly marked as samples in the UI.
 * Replace titles, descriptions, images, tech and links with your own work.
 * When you add a real URL, buttons become normal links automatically.
 * Set `isSample: false` (or remove it) to hide the "Sample project" label.
 */
export const projects = {
  number: "02",
  label: "Selected projects",
  zh: "我的项目",
  eyebrow: "A few things I've been making",
  title: ["Small builds,", "real curiosity."],
  intro:
    "A few concept projects that show how this section works. Each one is a placeholder, ready to be swapped for something you've actually made.",
  items: [
    {
      id: "orbit",
      number: "01",
      title: "Orbit",
      kind: "Personal dashboard · Web app",
      description:
        "A calmer home for scattered notes, tasks and ideas — designed around focus instead of notifications.",
      cover: "images/projects/orbit.svg",
      coverAlt:
        "Cover illustration for the sample Orbit project: a cream interface window floating on a cobalt background with an orange sun and fine orbit lines.",
      tech: ["React", "Vite", "TypeScript", "Tailwind CSS"],
      status: "Concept",
      statusTone: "blue",
      isSample: true,
      links: [
        { label: "GitHub", href: "" },
        { label: "Live demo", href: "" },
      ],
    },
    {
      id: "paper-room",
      number: "02",
      title: "Paper Room",
      kind: "Writing space · Web app",
      description:
        "A quiet writing space for daily notes and reading highlights, built to feel like a desk by a window.",
      cover: "images/projects/paper-room.svg",
      coverAlt:
        "Cover illustration for the sample Paper Room project: overlapping sheets of cream and blue paper, a large serif letterform and an orange background.",
      tech: ["React", "Vite", "localStorage", "CSS"],
      status: "Idea",
      statusTone: "orange",
      isSample: true,
      links: [
        { label: "GitHub", href: "" },
        { label: "Live demo", href: "" },
      ],
    },
    {
      id: "signal",
      number: "03",
      title: "Signal",
      kind: "Sound experiment · Visual toy",
      description:
        "A small experiment that turns sound into moving shapes — part music toy, part visual sketchbook.",
      cover: "images/projects/signal.svg",
      coverAlt:
        "Cover illustration for the sample Signal project: a dark background with a glowing orange orb, concentric rings and a waveform of cream and blue bars.",
      tech: ["Web Audio API", "Canvas", "JavaScript"],
      status: "Experiment",
      statusTone: "orange",
      isSample: true,
      links: [
        { label: "GitHub", href: "" },
        { label: "Live demo", href: "" },
      ],
    },
  ],
};

export const interests = {
  number: "03",
  label: "Interests",
  zh: "兴趣探索",
  eyebrow: "Off the clock",
  title: ["The things that keep", "me curious."],
  intro:
    "A small magazine of what I reach for when I'm not working — and often what I'm thinking about when I am.",
  items: [
    {
      id: "technology",
      number: "01",
      title: "Technology",
      kicker: "Code & curious machines",
      description:
        "Tinkering with the web, software and AI — mostly to find out what happens when an idea is given a keyboard.",
      image: "images/interests/technology.svg",
      imageAlt:
        "Editorial illustration for technology: a cobalt circle behind a cream code window with lines of code and dotted grids.",
      tags: ["Building", "AI", "Tools"],
    },
    {
      id: "music",
      number: "02",
      title: "Music",
      kicker: "A soundtrack for everything",
      description:
        "Songs for slow mornings, long walks and late-night editing sessions. I'm always collecting one more.",
      image: "images/interests/music.svg",
      imageAlt:
        "Editorial illustration for music: a black vinyl record with a cream label on a terracotta background, with cream sound bars.",
      tags: ["Indie", "Lo-fi", "Soundtracks"],
    },
    {
      id: "anime-culture",
      number: "03",
      title: "Anime & Culture",
      kicker: "Stories in frames",
      description:
        "Anime, films and the worlds they leave behind — the kind of stories that stay in the room after the credits roll.",
      image: "images/interests/anime-culture.svg",
      imageAlt:
        "Editorial illustration for anime and culture: a rounded screen showing an orange sun, layered blue hills and halftone dots.",
      tags: ["Anime", "Film", "Essays"],
    },
    {
      id: "reading",
      number: "04",
      title: "Reading",
      kicker: "Between the lines",
      description:
        "Books, essays and the sentences I underline twice. Reading is how I slow down and let an idea settle in.",
      image: "images/interests/reading.svg",
      imageAlt:
        "Editorial illustration for reading: an open cream book with a blue bookmark and a rust-orange page on a cobalt background.",
      tags: ["Fiction", "Essays", "Notes"],
    },
    {
      id: "exploration",
      number: "05",
      title: "Exploration",
      kicker: "A little further",
      description:
        "New places, long walks and the habit of looking twice at ordinary things. A camera is usually in my bag — or at least in my head.",
      image: "images/interests/exploration.svg",
      imageAlt:
        "Editorial illustration for exploration: a sunset landscape with an orange sun, layered blue hills and a dotted trail winding into the distance.",
      tags: ["Travel", "Photography", "Walks"],
    },
  ],
};

/**
 * SAMPLE NOTES — the three entries below power the reading dialog.
 * Add as many objects as you like; each needs the same fields.
 */
export const thoughts = {
  number: "04",
  label: "Thoughts",
  zh: "随笔与思考",
  eyebrow: "Notes to self",
  title: ["Thinking out loud,", "mostly in writing."],
  intro:
    "Short notes on learning, making and paying attention. These three sample entries show how a longer piece reads — swap them for your own whenever you like.",
  readLabel: "Read note",
  sampleNote:
    "Sample note. Replace it with your own writing in src/data/content.js.",
  items: [
    {
      id: "learning-in-public",
      title: "Why I'm learning to build in public",
      date: "2026-12-08",
      category: "Learning",
      readingTime: "3 min read",
      excerpt:
        "The internet is a strange classroom. Here's what changes when you let people watch you figure things out.",
      isSample: true,
      body: [
        "For a long time, I thought a project had to be finished — or at least impressive — before it deserved to be seen. Lately I've been trying the opposite: sharing the messy middle, the small wins and the questions I haven't answered yet.",
        "Building in public is less about an audience than it is about momentum. A note posted after a long day makes the next step easier to find. A half-formed idea, written down honestly, becomes something I can actually respond to.",
        "The internet is a strange classroom, but it's a generous one. Someone always knows the thing you're stuck on. The trick is to ask in the open, and to leave the door open for someone else.",
        "I don't have a grand system for it. I write things down, share what feels useful, and try not to let perfect be the enemy of posted. That's the whole method for now.",
      ],
      pullQuote: {
        text: "A half-formed idea, written down honestly, becomes something I can actually respond to.",
        after: 1,
      },
    },
    {
      id: "small-projects-long-thinking",
      title: "Small projects, long thinking",
      date: "2026-11-19",
      category: "Making",
      readingTime: "4 min read",
      excerpt:
        "On finishing tiny things, keeping a notebook, and why side quests deserve more credit.",
      isSample: true,
      body: [
        "Some of the best things I've made started as detours. A tiny tool to scratch an itch, a page with no purpose except curiosity, a weekend experiment that refused to stay small.",
        "There's a particular kind of satisfaction in finishing something small. The scope is honest. The feedback is quick. You learn where the real difficulty hides, usually somewhere you didn't expect.",
        "A notebook helps. Not for keeping every idea, but for noticing which ones keep coming back. The returning ideas are the ones worth giving a longer weekend to.",
        "Side quests get a bad reputation for pulling us away from the plan. I've started to think they're how the plan gets better. You follow a question because it's interesting, and you come back with a different way of seeing the main thing.",
      ],
      pullQuote: {
        text: "The returning ideas are the ones worth giving a longer weekend to.",
        after: 1,
      },
    },
    {
      id: "a-case-for-paying-attention",
      title: "A case for paying attention",
      date: "2026-10-27",
      category: "Life",
      readingTime: "2 min read",
      excerpt:
        "Notes on slow mornings, good songs, and noticing what's already here.",
      isSample: true,
      body: [
        "Most days don't announce themselves. They arrive with the same weather, the same inbox, the same cup on the same table. It's easy to move through them without actually seeing them.",
        "Paying attention is a small practice. A song with your full focus. A walk without a podcast. The light changing on a wall at the end of the afternoon. None of it is productive in any useful sense, and that's part of the point.",
        "I'm not very good at it yet. But I've noticed that the days I pay attention to feel longer in the best way — less like a list to get through, more like something I was actually present for.",
      ],
      pullQuote: {
        text: "None of it is productive in any useful sense, and that's part of the point.",
        after: 0,
      },
    },
  ],
};

export const contact = {
  number: "05",
  label: "Contact",
  zh: "联系我",
  eyebrow: "Have an idea?",
  title: {
    firstLine: "Let's make",
    emphasis: "something",
    lastLine: "interesting."
  },
  body: "A project, a question, or a song recommendation — my inbox is open. The best conversations usually start with a simple hello.",
  kicker: "Open to ideas, questions & good playlists.",
  // EDIT ME — replace the values and hrefs with your real contact details.
  // e.g. { label: "Email", value: "hello@qinyuan.com", href: "mailto:hello@qinyuan.com" }
  links: [
    { label: "Email", value: "2908109030@qq.com", href: "" },
    { label: "GitHub", value: "github.com/qinyuan", href: "" },
    { label: "Other social", value: "tel:13476734611", href: "" },
  ],
};
