const reviewedKey = "marketing-revision-reviewed";

const sections = [
  {
    id: "assessors",
    icon: "compass",
    title: "What assessors are really looking for",
    summary: "Structured thinking, collaborative behaviour, and practical usefulness matter more than volume.",
    tags: ["clear thinking", "teamwork", "communication", "marketing sense"],
    quick: "Be the person who helps the group think clearly, stay organised, and move toward a useful answer.",
    intro:
      "Assessment centres usually reward clarity, judgement, and ease of collaboration. You do not need to sound the most impressive in the room; you need to show that you can think in a grounded way, communicate simply, and make the group better.",
    takeaways: [
      "Show <strong>clear thinking</strong>: organise ideas, explain your logic, and keep your points relevant.",
      "Demonstrate <strong>teamwork</strong>: listen, build on others, and create space instead of competing for airtime.",
      "Use <strong>practical marketing awareness</strong>: connect ideas to audience, message, channel, and outcome.",
      "Signal that you are <strong>reliable and easy to work with</strong>: calm, respectful, and consistent."
    ],
    exampleTitle: "Good behaviour in a group task",
    example:
      "If the group is drifting, you might say: <strong>\"We have a few strong ideas already. Shall we group them by audience fit, cost, and likely impact so we can choose one?\"</strong> That shows structure, collaboration, and usefulness without dominating.",
    extraTitle: "What this looks like",
    extra:
      "Useful candidates often speak early, clarify the task, draw links between ideas, and summarise decisions so the group can progress."
  },
  {
    id: "group-tasks",
    icon: "chat",
    title: "What to do in group tasks",
    summary: "Enter early, add structure, and keep the discussion moving without taking over.",
    tags: ["speak early", "structure", "summarise", "build on others"],
    quick: "Start early, organise the conversation, and make other people's ideas easier to use.",
    intro:
      "Group tasks reward steady contribution. A strong approach is to enter the discussion early with one useful point, then keep helping the group sort, compare, and decide.",
    takeaways: [
      "Speak in the first phase so assessors see you join the discussion naturally.",
      "Use structure when the conversation becomes vague or repetitive.",
      "Move the group forward by comparing options, inviting views, or summarising the current position.",
      "Build on what other people say so your contribution feels collaborative rather than performative."
    ],
    phrases: [
      "Shall we first clarify the objective?",
      "Maybe we should compare the options using the same criteria.",
      "Building on that...",
      "Shall I summarise where we are so far?"
    ],
    exampleTitle: "Contributing well without dominating",
    example:
      "You can offer a structure, invite reactions, and then step back: <strong>\"Maybe we choose the strongest idea based on audience fit, cost, and ease of execution. What does everyone think?\"</strong> This helps the group while keeping the tone open.",
    extraTitle: "Useful mindset",
    extra:
      "Think less about sounding brilliant and more about making the conversation clearer, calmer, and easier to finish."
  },
  {
    id: "framework",
    icon: "framework",
    title: "The 5-point marketing thinking framework",
    summary: "Keep every answer grounded in objective, audience, message, channels, and measurement.",
    tags: ["objective", "audience", "message", "channels", "measurement"],
    quick: "Ask five things fast: what is the goal, for whom, what are we saying, where are we saying it, and how will we know it worked?",
    intro:
      "This framework turns broad ideas into a useful marketing answer. It helps you stay organised under pressure and makes your thinking sound balanced rather than random.",
    pillars: [
      {
        term: "Objective",
        meaning: "What specific outcome are we trying to achieve?"
      },
      {
        term: "Target Audience",
        meaning: "Who exactly are we trying to reach or influence?"
      },
      {
        term: "Key Message / Idea",
        meaning: "What central message, proposition, or creative hook will matter to them?"
      },
      {
        term: "Channels",
        meaning: "Which touchpoints make most sense for reaching that audience?"
      },
      {
        term: "Measurement",
        meaning: "Which signals or KPIs will show whether the plan worked?"
      }
    ],
    exampleTitle: "Mini scenario: launching a student product",
    example:
      "<strong>Objective:</strong> drive trial sign-ups. <strong>Target Audience:</strong> first-year students. <strong>Key Message:</strong> affordable, simple, stress-saving. <strong>Channels:</strong> TikTok, campus ambassadors, societies, email. <strong>Measurement:</strong> sign-ups, CTR, referral codes, and repeat use.",
    extraTitle: "Why it works",
    extra:
      "Even if your idea is creative, this framework shows you can think through the practical path from insight to execution to results."
  },
  {
    id: "handwritten-task",
    icon: "pen",
    title: "How to handle the handwritten individual task",
    summary: "Write directly, keep the structure visible, and make two or three solid points rather than many weak ones.",
    tags: ["structure", "direct answer", "clear paragraphs", "brief conclusion"],
    quick: "Answer the question first, make two clear points, then land with a short conclusion.",
    intro:
      "For timed written tasks, clarity is usually more valuable than complexity. Assessors want to see that you can answer the brief directly, organise ideas cleanly, and communicate in a way that is easy to follow.",
    takeaways: [
      "Start with a direct view rather than a long warm-up.",
      "Use short, clear paragraphs so the structure is visible at a glance.",
      "Choose two or three points that are relevant and developed, not a list of half-finished thoughts.",
      "End with a brief conclusion that reinforces your judgement."
    ],
    structure: ["Introduction", "Point 1", "Point 2", "Conclusion"],
    phrases: [
      "In my opinion...",
      "One reason is...",
      "Another important point is...",
      "Overall..."
    ],
    exampleTitle: "Short model starter",
    example:
      "<strong>\"In my opinion, the most effective approach would be a targeted digital campaign. One reason is that students are highly active on social platforms. Another important point is that digital channels allow clearer measurement and lower cost. Overall, the strongest answer is creative but measurable.\"</strong>",
    extraTitle: "Writing principle",
    extra:
      "If you feel nervous, fall back on structure. A calm, readable answer often beats an ambitious but messy one."
  },
  {
    id: "creative-realistic",
    icon: "spark",
    title: "Creative but realistic: what makes a strong marketing answer",
    summary: "Strong answers balance fresh ideas with audience fit, feasibility, execution, and measurable impact.",
    tags: ["feasibility", "budget", "execution", "results"],
    quick: "Creative is good. Creative plus practical is what sounds strong in an assessment.",
    intro:
      "Marketing answers become more convincing when they move beyond the idea itself and show you have thought about whether the idea could actually work in the real world.",
    takeaways: [
      "Good ideas are not enough on their own; always connect them to the audience and context.",
      "Mention <strong>feasibility</strong>: budget, time, team capacity, and channel suitability.",
      "Explain <strong>execution</strong>: who would see it, where it would run, and how it would be delivered.",
      "Add <strong>measurement</strong> so the idea feels accountable rather than decorative."
    ],
    exampleTitle: "From vague to strong",
    example:
      "<strong>Vague idea:</strong> \"We should make a fun viral campaign.\"<br><strong>Stronger idea:</strong> \"We could run a short TikTok and student ambassador campaign around quick study-life moments, because that fits the audience, has relatively low production cost, and can be measured through CTR, sign-ups, and UGC submissions.\"",
    extraTitle: "Useful test",
    extra: "When you propose an idea, quickly ask yourself: is it relevant, realistic, and measurable?"
  },
  {
    id: "glossary",
    icon: "book",
    title: "Useful marketing terms and abbreviations",
    summary: "A quick glossary of common terms, Chinese translations, meanings, and simple examples.",
    tags: ["glossary", "marketing terms", "Chinese", "easy scan"],
    quick: "Know the basics well enough to use them naturally and simply.",
    intro:
      "You do not need to force technical language into every answer. But knowing these terms helps you sound fluent, precise, and comfortable with basic marketing thinking.",
    glossary: [
      {
        term: "TA",
        full: "Target Audience",
        cn: "目标受众",
        meaning: "The specific group a campaign is trying to reach.",
        example: "Example: university students aged 18-21 who want affordable study tools."
      },
      {
        term: "USP",
        full: "Unique Selling Proposition",
        cn: "独特卖点",
        meaning: "The distinctive benefit that makes a product stand out.",
        example: "Example: a planner app that combines deadlines, notes, and focus timers in one place."
      },
      {
        term: "KPI",
        full: "Key Performance Indicator",
        cn: "关键绩效指标",
        meaning: "A measurable signal used to judge performance.",
        example: "Example: number of sign-ups generated in one week."
      },
      {
        term: "ROI",
        full: "Return on Investment",
        cn: "投资回报率",
        meaning: "How much value or profit comes back compared with the money spent.",
        example: "Example: spending GBP 500 on ads and generating sales worth more than that."
      },
      {
        term: "UGC",
        full: "User-Generated Content",
        cn: "用户生成内容",
        meaning: "Content made by customers or users rather than by the brand itself.",
        example: "Example: students posting their own product-use videos on TikTok."
      },
      {
        term: "CTA",
        full: "Call To Action",
        cn: "行动号召",
        meaning: "The prompt telling the audience what to do next.",
        example: "Example: \"Sign up today\" or \"Try it free.\""
      },
      {
        term: "CVR",
        full: "Conversion Rate",
        cn: "转化率",
        meaning: "The percentage of people who complete the desired action.",
        example: "Example: 5 out of 100 visitors sign up, so CVR is 5%."
      },
      {
        term: "CTR",
        full: "Click-Through Rate",
        cn: "点击率",
        meaning: "The percentage of people who click after seeing a link or ad.",
        example: "Example: 30 clicks from 1,000 ad impressions gives a 3% CTR."
      },
      {
        term: "Brand Awareness",
        full: "Brand Awareness",
        cn: "品牌认知度",
        meaning: "How familiar people are with a brand.",
        example: "Example: more students recognising the brand name after a campus campaign."
      },
      {
        term: "Engagement",
        full: "Engagement",
        cn: "互动率 / 参与度",
        meaning: "How actively people interact with content.",
        example: "Example: likes, comments, saves, shares, or poll responses."
      }
    ]
  },
  {
    id: "reminders",
    icon: "leaf",
    title: "Last-minute reminders for the day itself",
    summary: "Stay calm, speak early, use structure, and focus on being useful rather than perfect.",
    tags: ["calm", "collaborative", "practical", "grounding"],
    quick: "Calm, clear, collaborative, practical. That is enough.",
    intro:
      "On the day, your job is not to deliver a perfect performance. Your job is to think clearly, communicate simply, and stay steady enough to contribute well.",
    takeaways: [
      "Do not chase perfection. A calm, solid answer is usually stronger than an overcomplicated one.",
      "Speak early so you settle yourself into the discussion instead of waiting too long.",
      "Do not dominate. Listening, building, and summarising are strong behaviours.",
      "If you feel nervous, use structure as your anchor: objective, audience, idea, channels, measurement."
    ],
    exampleTitle: "A final reset",
    example:
      "Before you enter, remind yourself: <strong>\"I do not need to be the loudest. I need to be calm, clear, collaborative, and practical.\"</strong>",
    extraTitle: "Grounding note",
    extra:
      "Assessors are usually looking for someone they can trust in a team. Let your composure and structure do some of the work for you."
  }
];

const floatingReminders = [
  "Speak early and calmly.",
  "Use structure if your mind goes blank.",
  "Be useful to the group, not dominant.",
  "Keep ideas creative but realistic."
];

const globalTags = ["teamwork", "structure", "feasibility", "marketing sense", "clear communication"];

const icons = {
  compass: `
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" stroke="currentColor" stroke-width="1.6"/>
      <path d="m15.8 8.2-2.2 5.4-5.4 2.2 2.2-5.4 5.4-2.2Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
    </svg>
  `,
  chat: `
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 17.5 3 20V6.8A1.8 1.8 0 0 1 4.8 5h14.4A1.8 1.8 0 0 1 21 6.8v8.4A1.8 1.8 0 0 1 19.2 17H6Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M8 9h8M8 12h5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
    </svg>
  `,
  framework: `
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="4" width="7" height="7" rx="2" stroke="currentColor" stroke-width="1.6"/>
      <rect x="14" y="4" width="7" height="7" rx="2" stroke="currentColor" stroke-width="1.6"/>
      <rect x="8.5" y="13" width="7" height="7" rx="2" stroke="currentColor" stroke-width="1.6"/>
      <path d="M10 8h4M12 11v2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
    </svg>
  `,
  pen: `
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m5 19 3.6-.8L18 8.8 15.2 6 5.8 15.4 5 19Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="m13.8 7.4 2.8 2.8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
    </svg>
  `,
  spark: `
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3.5 13.8 8l4.7.2-3.6 3 1.2 4.6L12 13.2 7.9 15.8l1.2-4.6-3.6-3L10.2 8 12 3.5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
    </svg>
  `,
  book: `
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5.5 5.5A2.5 2.5 0 0 1 8 3h11v16H8a2.5 2.5 0 0 0-2.5 2.5V5.5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M8 3v18M11 7h5M11 11h5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
    </svg>
  `,
  leaf: `
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M18.5 4.5c-6 .6-10.3 4.4-11.4 10.3-.3 1.6.9 3 2.5 2.8 6-.8 9.6-4.8 10.3-11.3.1-1.1-.4-1.9-1.4-1.8Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
      <path d="M7 17c2-2.6 4.6-4.8 7.8-6.4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
    </svg>
  `
};

const state = {
  openSections: new Set(["framework"]),
  reviewed: loadReviewed(),
  quickMode: false
};

const cardGrid = document.getElementById("card-grid");
const quickModeToggle = document.getElementById("quick-mode-toggle");
const expandToggle = document.getElementById("expand-toggle");
const progressCount = document.getElementById("progress-count");
const progressText = document.getElementById("progress-text");
const progressFill = document.getElementById("progress-fill");
const globalTagsContainer = document.getElementById("global-tags");
const floatingList = document.getElementById("floating-list");

function loadReviewed() {
  try {
    const saved = JSON.parse(localStorage.getItem(reviewedKey) || "[]");
    return new Set(Array.isArray(saved) ? saved : []);
  } catch {
    return new Set();
  }
}

function saveReviewed() {
  localStorage.setItem(reviewedKey, JSON.stringify([...state.reviewed]));
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function render() {
  document.body.classList.toggle("quick-mode", state.quickMode);
  renderGlobalTags();
  renderFloatingCard();
  renderCards();
  updateProgress();
}

function renderGlobalTags() {
  globalTagsContainer.innerHTML = globalTags
    .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
    .join("");
}

function renderFloatingCard() {
  floatingList.innerHTML = floatingReminders
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");
}

function renderCards() {
  cardGrid.innerHTML = sections.map((section) => createCardMarkup(section)).join("");

  sections.forEach((section) => {
    const card = document.querySelector(`[data-card="${section.id}"]`);
    const expandButton = card.querySelector("[data-action='toggle-open']");
    const reviewButton = card.querySelector("[data-action='toggle-reviewed']");

    expandButton.addEventListener("click", () => {
      toggleOpen(section.id);
    });

    reviewButton.addEventListener("click", () => {
      toggleReviewed(section.id);
    });
  });
}

function createCardMarkup(section) {
  const isOpen = state.openSections.has(section.id);
  const isReviewed = state.reviewed.has(section.id);
  const gradient = gradientFor(section.id);

  return `
    <article
      class="card ${isOpen ? "is-open" : ""}"
      data-card="${section.id}"
      style="--card-gradient:${gradient}"
    >
      <div class="card-head">
        <div class="card-title-wrap">
          <div class="icon-badge">${icons[section.icon]}</div>
          <div>
            <h3>${escapeHtml(section.title)}</h3>
            <p class="card-summary">${escapeHtml(section.summary)}</p>
          </div>
        </div>

        <div class="card-controls">
          <button
            class="review-toggle ${isReviewed ? "is-reviewed" : ""}"
            type="button"
            data-action="toggle-reviewed"
            aria-pressed="${isReviewed}"
          >
            <span class="is-reviewed-marker">${isReviewed ? "Done" : "Todo"}</span>
            ${isReviewed ? "Reviewed" : "Mark reviewed"}
          </button>
          <button class="toggle-chip" type="button" data-action="toggle-open" aria-expanded="${isOpen}">
            ${isOpen ? "Collapse" : "Expand"}
            <span class="chevron">v</span>
          </button>
        </div>
      </div>

      <div class="tag-row card-tags">
        ${section.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}
      </div>

      <div class="quick-review-box">
        <p><strong>Quick phrase:</strong> ${section.quick}</p>
      </div>

      <div class="card-content">
        <div class="card-content-inner">
          ${createSectionBody(section)}
        </div>
      </div>
    </article>
  `;
}

function createSectionBody(section) {
  if (section.id === "framework") {
    return frameworkMarkup(section);
  }

  if (section.id === "handwritten-task") {
    return handwrittenMarkup(section);
  }

  if (section.id === "glossary") {
    return glossaryMarkup(section);
  }

  return standardMarkup(section);
}

function standardMarkup(section) {
  const phrasesBlock = section.phrases
    ? `
      <div>
        <p class="content-title">Useful phrases</p>
        <ul class="phrase-list">
          ${section.phrases.map((phrase) => `<li>${escapeHtml(phrase)}</li>`).join("")}
        </ul>
      </div>
    `
    : "";

  return `
    <div class="content-block">
      <p>${section.intro}</p>
      <div class="split-layout">
        <div>
          <p class="content-title">Key takeaways</p>
          <ul class="takeaway-list">
            ${section.takeaways.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </div>
        ${phrasesBlock || createExampleStack(section)}
      </div>
      ${phrasesBlock ? createExampleAndExtra(section) : ""}
    </div>
  `;
}

function createExampleStack(section) {
  return `
    <ul class="micro-list">
      <li class="example-card">
        <p class="example-label">${escapeHtml(section.exampleTitle)}</p>
        <p>${section.example}</p>
      </li>
      <li class="mini-framework">
        <p class="example-label">${escapeHtml(section.extraTitle)}</p>
        <p>${section.extra}</p>
      </li>
    </ul>
  `;
}

function createExampleAndExtra(section) {
  return `
    <div class="split-layout">
      <div class="example-card">
        <p class="example-label">${escapeHtml(section.exampleTitle)}</p>
        <p>${section.example}</p>
      </div>
      <div class="mini-framework">
        <p class="example-label">${escapeHtml(section.extraTitle)}</p>
        <p>${section.extra}</p>
      </div>
    </div>
  `;
}

function frameworkMarkup(section) {
  return `
    <div class="content-block">
      <p>${section.intro}</p>
      <div class="framework-grid">
        ${section.pillars
          .map((pillar) => `<div class="framework-pill">${escapeHtml(pillar.term)}</div>`)
          .join("")}
      </div>
      <div class="split-layout">
        <div>
          <p class="content-title">How to explain each point</p>
          <ul class="takeaway-list">
            ${section.pillars
              .map(
                (pillar) =>
                  `<li><strong>${escapeHtml(pillar.term)}:</strong> ${escapeHtml(pillar.meaning)}</li>`
              )
              .join("")}
          </ul>
        </div>
        <div class="example-card">
          <p class="example-label">${escapeHtml(section.exampleTitle)}</p>
          <p>${section.example}</p>
        </div>
      </div>
      <div class="mini-framework">
        <p class="example-label">${escapeHtml(section.extraTitle)}</p>
        <p>${section.extra}</p>
      </div>
    </div>
  `;
}

function handwrittenMarkup(section) {
  return `
    <div class="content-block">
      <p>${section.intro}</p>
      <div class="split-layout">
        <div>
          <p class="content-title">Key takeaways</p>
          <ul class="takeaway-list">
            ${section.takeaways.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </div>
        <div class="structure-box">
          <p class="content-title">Simple writing structure</p>
          ${section.structure
            .map(
              (item, index) => `
                <div class="structure-step">
                  <span class="step-index">${index + 1}</span>
                  <span><strong>${escapeHtml(item)}</strong></span>
                </div>
              `
            )
            .join("")}
        </div>
      </div>
      <div class="split-layout">
        <div>
          <p class="content-title">Useful starters</p>
          <ul class="phrase-list">
            ${section.phrases.map((phrase) => `<li>${escapeHtml(phrase)}</li>`).join("")}
          </ul>
        </div>
        <div class="example-card">
          <p class="example-label">${escapeHtml(section.exampleTitle)}</p>
          <p>${section.example}</p>
        </div>
      </div>
      <div class="mini-framework">
        <p class="example-label">${escapeHtml(section.extraTitle)}</p>
        <p>${section.extra}</p>
      </div>
    </div>
  `;
}

function glossaryMarkup(section) {
  return `
    <div class="content-block">
      <p>${section.intro}</p>
      <ul class="glossary-list">
        ${section.glossary
          .map(
            (item) => `
              <li class="glossary-term">
                <div>
                  <div class="glossary-head">
                    <strong>${escapeHtml(item.term)} = ${escapeHtml(item.full)}</strong>
                    <span class="glossary-cn">${escapeHtml(item.cn)}</span>
                  </div>
                  <div>${escapeHtml(item.meaning)}</div>
                </div>
                <div class="glossary-example">${escapeHtml(item.example)}</div>
              </li>
            `
          )
          .join("")}
      </ul>
    </div>
  `;
}

function gradientFor(id) {
  const gradients = {
    assessors: "linear-gradient(90deg, #bcb7f6 0%, #9fc0ef 100%)",
    "group-tasks": "linear-gradient(90deg, #aac4ef 0%, #bdb7f3 100%)",
    framework: "linear-gradient(90deg, #9fa8eb 0%, #8fc4e9 100%)",
    "handwritten-task": "linear-gradient(90deg, #c5b4f3 0%, #a9c8ef 100%)",
    "creative-realistic": "linear-gradient(90deg, #b6b1f2 0%, #a3c9ef 100%)",
    glossary: "linear-gradient(90deg, #a7c9ef 0%, #c2b7f5 100%)",
    reminders: "linear-gradient(90deg, #b6b2f4 0%, #aad0ee 100%)"
  };

  return gradients[id] || "linear-gradient(90deg, #b6b2f4 0%, #9dbde9 100%)";
}

function toggleOpen(id) {
  if (state.openSections.has(id)) {
    state.openSections.delete(id);
  } else {
    state.openSections.add(id);
  }

  renderCards();
  updateExpandButton();
}

function toggleReviewed(id) {
  if (state.reviewed.has(id)) {
    state.reviewed.delete(id);
  } else {
    state.reviewed.add(id);
  }

  saveReviewed();
  render();
}

function updateProgress() {
  const reviewed = state.reviewed.size;
  const total = sections.length;
  const percentage = Math.round((reviewed / total) * 100);

  progressCount.textContent = `${reviewed}/${total}`;
  progressText.textContent =
    reviewed === 0 ? "Not started" : reviewed === total ? "Complete" : `${percentage}% reviewed`;
  progressFill.style.width = `${percentage}%`;
}

function updateExpandButton() {
  const allOpen = state.openSections.size === sections.length;
  expandToggle.textContent = allOpen ? "Collapse All" : "Expand All";
}

quickModeToggle.addEventListener("click", () => {
  state.quickMode = !state.quickMode;
  quickModeToggle.textContent = state.quickMode ? "Exit Quick Review" : "Quick Review Mode";
  if (state.quickMode) {
    state.openSections = new Set(sections.map((section) => section.id));
  }
  render();
  updateExpandButton();
});

expandToggle.addEventListener("click", () => {
  const allOpen = state.openSections.size === sections.length;
  state.openSections = allOpen ? new Set() : new Set(sections.map((section) => section.id));
  renderCards();
  updateExpandButton();
});

render();
updateExpandButton();
