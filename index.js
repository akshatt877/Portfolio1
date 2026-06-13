const projects = [
  {
    title: "Sehat Saathi",
    year: "2026",
    link: "https://github.com/akshatt877/Sehat-Saathi",
    live: "https://sehat-saathi-six.vercel.app",
    tags: ["React", "TypeScript", "Node.js", "Express", "MongoDB"],
    summary:
      "Telemedicine platform for doctor-patient consultations with real-time communication and digital health workflows.",
    bullets: [
      "Supports online consultation flow with practical healthcare-first UX.",
      "Includes AI-assisted features and secure digital record handling.",
      "Deployed version available for direct product demonstration.",
    ],
    image:
      "https://placehold.co/1200x700/0b0c10/20242d?text=Sehat+Saathi+Preview",
  },
  {
    title: "AURRA",
    year: "2026",
    link: "https://github.com/akshatt877/AURRA",
    live: "https://aurra-ivory.vercel.app",
    tags: ["React", "Node.js", "MongoDB", "Maps API", "JWT"],
    summary:
      "Auralex Innovations project with deployed web experience and product-oriented interface.",
    bullets: [
      "Published with public live deployment for quick access.",
      "Frontend implemented with modern JavaScript patterns.",
      "Built as a complete project showcase rather than a prototype.",
    ],
    image: "https://placehold.co/1200x700/0b0c10/20242d?text=AURRA+Preview",
  },
  {
    title: "MERN-BLOG",
    year: "2026",
    link: "https://github.com/akshatt877/MERN-BLOG",
    live: "",
    tags: ["MERN", "MongoDB", "Authentication", "REST APIs"],
    summary:
      "Full-stack MERN blogging platform covering post management and end-to-end app architecture.",
    bullets: [
      "Implements full-stack CRUD flow for blog content.",
      "Uses MongoDB-backed data persistence in typical MERN style.",
      "Demonstrates practical full-stack project structure.",
    ],
    image: "https://placehold.co/1200x700/0b0c10/20242d?text=MERN+Blog+Preview",
  },
  {
    title: "URL Shortner",
    year: "2026",
    link: "https://github.com/akshatt877/URL_SHORTNER",
    live: "",
    tags: ["EJS", "Node.js", "Express", "Utility Tool"],
    summary:
      "URL shortener project for easy and precise link handling with compact redirection flow.",
    bullets: [
      "Generates concise links for easier sharing and tracking.",
      "Focused utility UX for fast URL conversion.",
      "Backend-first implementation with practical routing logic.",
    ],
    image:
      "https://placehold.co/1200x700/0b0c10/20242d?text=URL+Shortner+Preview",
  },
];

const grid = document.getElementById("projects-grid");
const repoCount = document.getElementById("repo-count");

if (repoCount) {
  repoCount.textContent = "11+";
}

function projectCard(project) {
  const tags = project.tags
    .map(
      (tag) =>
        `<span class="rounded-full border border-amber-300/30 px-3 py-1 mono text-[11px] text-amber-200">${tag}</span>`,
    )
    .join("");

  const bullets = project.bullets
    .map(
      (point) =>
        `<li class="flex gap-2 text-[12px] md:text-[13px] leading-relaxed text-zinc-500"><span class="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-amber-300/40"></span>${point}</li>`,
    )
    .join("");

  const liveLink = project.live
    ? `<a href="${project.live}" target="_blank" rel="noreferrer" class="mono text-[11px] text-emerald-400 hover:text-emerald-300">live &#8599;</a>`
    : `<span class="mono text-[10px] text-zinc-600">no live link</span>`;

  return `
    <article class="overflow-hidden rounded-2xl border border-zinc-800 bg-[#090b10]">
      <div class="relative h-[180px] w-full overflow-hidden border-b border-zinc-800 bg-black">
        <img src="${project.image}" alt="${project.title} preview" class="h-full w-full object-cover object-top opacity-90 transition duration-500 hover:scale-[1.03]" />
        <div class="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#090b10]/70"></div>
      </div>
      <div class="p-5 md:p-6">
        <div class="flex items-baseline justify-between gap-2">
          <a href="${project.link}" target="_blank" rel="noreferrer" class="text-2xl font-semibold text-zinc-100 transition-colors hover:text-amber-200">${project.title} &#8599;</a>
          <span class="mono text-[11px] shrink-0 text-zinc-500">${project.year}</span>
        </div>
        <div class="mt-4 flex flex-wrap gap-2">${tags}</div>
        <p class="mt-5 text-[19px] leading-snug text-zinc-200">${project.summary}</p>
        <ul class="mt-4 flex flex-col gap-2">${bullets}</ul>
        <div class="mt-5 flex items-center justify-between border-t border-zinc-800 pt-3">
          <a href="${project.link}" target="_blank" rel="noreferrer" class="mono text-[11px] text-amber-200 hover:text-amber-100">source &#8599;</a>
          ${liveLink}
        </div>
      </div>
    </article>
	`;
}

if (grid) {
  grid.innerHTML = projects.map(projectCard).join("");
}

const githubUsername = "akshatt877";
const heatmapYear = 2026;
const sessionStartTime = Date.now();
let clickCount = 0;
let scrollDistancePx = 0;
let scrollDistanceTargetPx = 0;
let scrollDistanceDisplayPx = 0;
let lastScrollY = window.scrollY || 0;
let lastScrollUpdateMs = Date.now();
let contributionTotal = 0;
const SCROLL_SENSITIVITY = 0.3;
const MAX_SCROLL_INPUT_STEP_PX = 140;
const MAX_SCROLL_DISPLAY_RATE_PX_PER_SEC = 320;

function formatElapsed(ms) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  if (minutes >= 60) {
    const hours = Math.floor(minutes / 60);
    const remMinutes = minutes % 60;
    return `${hours}h ${remMinutes}m`;
  }

  return `${minutes}m ${seconds}s`;
}

function getVibeByHour(hour) {
  if (hour >= 5 && hour < 12) {
    return {
      title: "morning sprint mode",
      note: "fresh brain, clean commits",
    };
  }
  if (hour >= 12 && hour < 17) {
    return {
      title: "afternoon flow mode",
      note: "momentum locked in",
    };
  }
  if (hour >= 17 && hour < 22) {
    return {
      title: "evening grind mode",
      note: "shipping before midnight",
    };
  }
  return {
    title: "night owl mode",
    note: "peak productivity",
  };
}

function updateVibeCard() {
  const titleEl = document.getElementById("devlog-vibe-title");
  const labelEl = document.getElementById("devlog-vibe-label");
  const noteEl = document.getElementById("devlog-vibe-note");

  if (!titleEl || !labelEl || !noteEl) {
    return;
  }

  const now = new Date();
  const { title, note } = getVibeByHour(now.getHours());
  titleEl.textContent = title;
  labelEl.textContent = "current vibe";
  noteEl.textContent = note;
}

function updateTimeWastedCard() {
  const timeEl = document.getElementById("devlog-time-wasted");
  if (!timeEl) {
    return;
  }
  timeEl.textContent = formatElapsed(Date.now() - sessionStartTime);
}

function updateClickCard() {
  const clickEl = document.getElementById("devlog-click-count");
  if (!clickEl) {
    return;
  }
  clickEl.textContent = `${clickCount}`;
}

function formatScrollDistance(px) {
  const meters = px / 1000;
  if (meters < 10) {
    return `${meters.toFixed(1)}m`;
  }
  if (meters < 1000) {
    return `${Math.round(meters)}m`;
  }
  return `${(meters / 1000).toFixed(2)}km`;
}

function updateScrollCard() {
  const scrollEl = document.getElementById("devlog-scroll-distance");
  if (!scrollEl) {
    return;
  }
  scrollEl.textContent = formatScrollDistance(scrollDistancePx);
}

function updateScrollDistanceDisplay() {
  const nowMs = Date.now();
  const elapsedSeconds = Math.max(0.016, (nowMs - lastScrollUpdateMs) / 1000);
  lastScrollUpdateMs = nowMs;

  const maxStep = MAX_SCROLL_DISPLAY_RATE_PX_PER_SEC * elapsedSeconds;
  const remaining = Math.max(
    0,
    scrollDistanceTargetPx - scrollDistanceDisplayPx,
  );
  const step = Math.min(maxStep, remaining);

  if (step > 0) {
    scrollDistanceDisplayPx += step;
    scrollDistancePx = scrollDistanceDisplayPx;
    updateScrollCard();
    updateDerivedSessionCards();
  }
}

function updateDerivedSessionCards() {
  const chaiEl = document.getElementById("devlog-chai-count");
  const dsaEl = document.getElementById("devlog-dsa-count");

  const elapsedMinutes = (Date.now() - sessionStartTime) / 60000;
  const scrollMeters = scrollDistancePx / 1000;

  // Session-based estimate from time on page + interactions + scrolling.
  const chaiCount = Math.max(
    1,
    Math.floor(elapsedMinutes * 0.5 + clickCount * 0.08 + scrollMeters * 0.2),
  );

  // GitHub contributions as primary source, with live interaction boost.
  const dsaCount = Math.max(
    contributionTotal,
    Math.floor(
      contributionTotal * 0.9 + clickCount * 0.12 + elapsedMinutes * 0.2,
    ),
  );

  if (chaiEl) {
    chaiEl.textContent = `${chaiCount.toLocaleString()}+`;
  }
  if (dsaEl) {
    dsaEl.textContent = `${dsaCount.toLocaleString()}+`;
  }
}

function initLiveDevLog() {
  updateTimeWastedCard();
  updateClickCard();
  updateScrollCard();
  updateDerivedSessionCards();

  document.addEventListener("click", () => {
    clickCount += 1;
    updateClickCard();
    updateDerivedSessionCards();
  });

  window.addEventListener(
    "scroll",
    () => {
      const currentY = window.scrollY || 0;
      const rawDelta = Math.abs(currentY - lastScrollY);
      const cappedDelta = Math.min(rawDelta, MAX_SCROLL_INPUT_STEP_PX);
      scrollDistanceTargetPx += cappedDelta * SCROLL_SENSITIVITY;
      lastScrollY = currentY;
      updateScrollDistanceDisplay();
    },
    { passive: true },
  );

  setInterval(() => {
    updateTimeWastedCard();
    updateDerivedSessionCards();
  }, 1000);

  setInterval(updateScrollDistanceDisplay, 120);
}

function renderMonthLabels() {
  const monthHost = document.getElementById("devlog-months");
  if (!monthHost) {
    return;
  }

  const labels = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  monthHost.innerHTML = labels
    .map(
      (label) => `<span class="mono text-[13px] text-zinc-200">${label}</span>`,
    )
    .join("");
}

function renderHeatmap(dayCounts, year = heatmapYear) {
  const heatmapHost = document.getElementById("devlog-heatmap");
  if (!heatmapHost) {
    return;
  }

  const startDate = new Date(Date.UTC(year, 0, 1));
  const endDate = new Date(Date.UTC(year, 11, 31));

  const cells = [];
  for (
    let date = new Date(startDate);
    date <= endDate;
    date.setUTCDate(date.getUTCDate() + 1)
  ) {
    const dayKey = date.toISOString().slice(0, 10);
    const dayValue = dayCounts.get(dayKey);
    const count =
      dayValue && typeof dayValue === "object"
        ? dayValue.count || 0
        : dayValue || 0;
    const levelFromData =
      dayValue && typeof dayValue === "object"
        ? Number(dayValue.level) || 0
        : null;

    let bucket = 0;
    if (levelFromData !== null) {
      bucket = Math.min(4, Math.max(0, levelFromData));
    } else if (count >= 1 && count <= 2) {
      bucket = 1;
    } else if (count >= 3 && count <= 4) {
      bucket = 2;
    } else if (count >= 5 && count <= 7) {
      bucket = 3;
    } else if (count >= 8) {
      bucket = 4;
    }

    cells.push(
      `<span class="heatmap-cell heat-${bucket}" title="${dayKey}: ${count} event${count === 1 ? "" : "s"}"></span>`,
    );
  }

  heatmapHost.innerHTML = cells.join("");
}

function applyDevLogFallback() {
  const totalEl = document.getElementById("devlog-total-contributions");
  const commitsEl = document.getElementById("devlog-commit-count");
  contributionTotal = 0;
  if (totalEl) {
    totalEl.textContent = `0 contributions in ${heatmapYear}`;
  }
  if (commitsEl) {
    commitsEl.textContent = "0";
  }
  updateDerivedSessionCards();
  renderMonthLabels();
  renderHeatmap(new Map(), heatmapYear);
}

function updateTotalContributions(dayCounts, year = heatmapYear) {
  const totalEl = document.getElementById("devlog-total-contributions");
  const commitsEl = document.getElementById("devlog-commit-count");
  if (!totalEl) {
    return;
  }

  const total = Array.from(dayCounts.values()).reduce((sum, entry) => {
    const count =
      entry && typeof entry === "object" ? entry.count || 0 : entry || 0;
    return sum + count;
  }, 0);

  contributionTotal = total;

  totalEl.textContent = `${total} contributions in ${year}`;
  if (commitsEl) {
    commitsEl.textContent = `${total}`;
  }
  updateDerivedSessionCards();
}

function buildDayCountsFromContributions(contributions, year = heatmapYear) {
  const dayCounts = new Map();

  (Array.isArray(contributions) ? contributions : []).forEach((item) => {
    if (!item || !item.date) {
      return;
    }
    const dateObj = new Date(item.date);
    if (dateObj.getUTCFullYear() !== year) {
      return;
    }
    const dayKey = dateObj.toISOString().slice(0, 10);
    const count = Number(item.count) || 0;
    const level = Number(item.level) || 0;
    dayCounts.set(dayKey, { count, level });
  });

  return dayCounts;
}

async function fetchContributionsPayload(username, year) {
  const urls = [
    `https://github-contributions-api.jogruber.de/v4/${username}?y=${year}`,
    `https://api.allorigins.win/raw?url=${encodeURIComponent(`https://github-contributions-api.jogruber.de/v4/${username}?y=${year}`)}`,
  ];

  for (const url of urls) {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        continue;
      }
      const data = await response.json();
      if (data && Array.isArray(data.contributions)) {
        return data;
      }
    } catch (error) {
      // Try the next source.
    }
  }

  return null;
}

function buildDayCountsFromEvents(events, year = heatmapYear) {
  const dayCounts = new Map();

  (Array.isArray(events) ? events : []).forEach((event) => {
    if (!event || !event.created_at) {
      return;
    }
    const eventDate = new Date(event.created_at);
    if (eventDate.getUTCFullYear() !== year) {
      return;
    }
    const dayKey = eventDate.toISOString().slice(0, 10);
    dayCounts.set(dayKey, (dayCounts.get(dayKey) || 0) + 1);
  });

  return dayCounts;
}

async function loadDevLogFromGitHub() {
  const statsSection = document.getElementById("stats");
  if (!statsSection) {
    return;
  }

  renderMonthLabels();

  try {
    const contributionsPayload = await fetchContributionsPayload(
      githubUsername,
      heatmapYear,
    );

    let dayCounts = buildDayCountsFromContributions(
      contributionsPayload && contributionsPayload.contributions,
      heatmapYear,
    );

    if (dayCounts.size === 0) {
      const eventsRes = await fetch(
        `https://api.github.com/users/${githubUsername}/events/public?per_page=100`,
      );
      if (eventsRes.ok) {
        const events = await eventsRes.json();
        dayCounts = buildDayCountsFromEvents(events, heatmapYear);
      }
    }

    updateTotalContributions(dayCounts, heatmapYear);
    renderHeatmap(dayCounts, heatmapYear);
  } catch (error) {
    applyDevLogFallback();
  }
}

function initContactModal() {
  const modal = document.getElementById("contact-modal");
  const openBtn = document.getElementById("open-contact-modal");
  const closeBtn = document.getElementById("close-contact-modal");
  const copyBtn = document.getElementById("copy-contact-email");
  if (!modal || !openBtn || !closeBtn || !copyBtn) {
    return;
  }

  const email = "akshatt877@gmail.com";

  function openModal() {
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("lock-scroll");
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lock-scroll");
  }

  openBtn.addEventListener("click", openModal);
  closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
  });

  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email);
      const originalText = copyBtn.textContent;
      copyBtn.textContent = "email copied";
      setTimeout(() => {
        copyBtn.textContent = originalText;
      }, 1500);
    } catch (error) {
      window.prompt("Copy email:", email);
    }
  });
}

loadDevLogFromGitHub();
initLiveDevLog();
updateVibeCard();
setInterval(updateVibeCard, 1000);
initContactModal();
