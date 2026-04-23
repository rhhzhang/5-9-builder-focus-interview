const QUESTIONS = [
  {
    id: "name",
    phase: "Phase 1 · The Dump",
    title: "Who is this goals stack for?",
    body: "Start with a name so the output feels like it belongs to a real person.",
    hint: "First name is enough.",
    type: "short-text",
    placeholder: "Hannah",
  },
  {
    id: "projects",
    phase: "Phase 1 · The Dump",
    title: "What side projects or businesses have been on your mind?",
    body: "List everything, even the half-formed ideas and the ones you've talked yourself out of.",
    hint: "Separate ideas with a new line.",
    type: "long-text",
    placeholder: "Course repackage\nYouTube\nWorkshops\nCommunity",
  },
  {
    id: "momentum",
    phase: "Phase 1 · The Dump",
    title: "What already has any traction or momentum?",
    body: "Capture anything already moving, even if it still feels small.",
    hint: "Audience traction, consulting demand, existing assets, recurring questions, anything.",
    type: "long-text",
    placeholder: "Newsletter with traction\nWarm consulting leads\nA clear point of view",
  },
  {
    id: "skills",
    phase: "Phase 1 · The Dump",
    title: "What skills or knowledge do you keep wanting to go deeper on?",
    body: "These often reveal the thread beneath seemingly unrelated ideas.",
    hint: "Separate with a new line.",
    type: "long-text",
    placeholder: "Brand storytelling\nFacilitation\nDigital products",
  },
  {
    id: "communities",
    phase: "Phase 1 · The Dump",
    title: "Who do you want to be more embedded with or build for?",
    body: "Think about the spaces and types of people you naturally want to serve or be around.",
    hint: "Separate with a new line.",
    type: "long-text",
    placeholder: "High-achieving generalists\n5-9 builders\nNonlinear career pivots",
  },
  {
    id: "secretIdea",
    phase: "Phase 1 · The Dump",
    title: "What idea do you keep coming back to but have not let yourself take seriously yet?",
    body: "This is often the signal hidden underneath the noise.",
    hint: "One honest paragraph is enough.",
    type: "long-text",
    placeholder: "The product, offer, or body of work that keeps resurfacing.",
  },
  {
    id: "values",
    phase: "Phase 2 · The Manifesto",
    title: "Which two or three values are non-negotiable?",
    body: "If a project violated these, you would lose interest or feel wrong doing it.",
    hint: "Choose up to three.",
    type: "multi-select",
    options: [
      "Freedom",
      "Wealth",
      "Creativity",
      "Impact",
      "Recognition",
      "Mastery",
      "Community",
      "Autonomy",
    ],
  },
  {
    id: "avoidValues",
    phase: "Phase 2 · The Manifesto",
    title: "What values would make a project feel hollow or wrong?",
    body: "This helps the tool distinguish genuine ambition from borrowed status goals.",
    hint: "Short list or sentence.",
    type: "short-text",
    placeholder: "Status for status's sake, empty personal branding",
  },
  {
    id: "belief",
    phase: "Phase 2 · The Manifesto",
    title: "What do you believe about building, work, or success that most people around you do not fully agree with?",
    body: "This should feel slightly contrarian, not generic.",
    hint: "Make it specific enough that someone in your orbit might disagree.",
    type: "long-text",
    placeholder: "Too many ideas is a filter problem, not a discipline problem.",
  },
  {
    id: "vision",
    phase: "Phase 2 · The Manifesto",
    title: "What does success look like in two or three years?",
    body: "Describe the concrete version of this life. What are they building, doing, and known for?",
    hint: "Write the Tuesday version, not just a feeling.",
    type: "long-text",
    placeholder: "What does a working version of this life look like?",
  },
  {
    id: "notList",
    phase: "Phase 2 · The Manifesto",
    title: "What would feel wrong to be building or known for?",
    body: "Be explicit about the identities, lanes, or business models that are not the right fit.",
    hint: "Separate with a new line.",
    type: "long-text",
    placeholder: "Generic productivity creator\nShallow hustle-content machine",
  },
  {
    id: "unfair",
    phase: "Phase 2 · The Manifesto",
    title: "What is the unfair combination that is uniquely yours?",
    body: "Name the mix of experience, taste, skill, and point of view that makes this hard to copy.",
    hint: "Two or three sentences is plenty.",
    type: "long-text",
    placeholder: "The particular combination that gives this person an edge.",
  },
  {
    id: "hours",
    phase: "Phase 3 · Constraints",
    title: "On a realistic week, how many hours are available outside the 9-5?",
    body: "Use the average week, not the heroic week.",
    hint: "For example: 8 hours, mostly weekends.",
    type: "short-text",
    placeholder: "10 hours",
  },
  {
    id: "sharpHours",
    phase: "Phase 3 · Constraints",
    title: "When is this person actually sharp enough to do strategic or creative work?",
    body: "Energy matters as much as calendar space.",
    hint: "Examples: weekday nights, early mornings, Saturday mornings.",
    type: "short-text",
    placeholder: "Weekend mornings and one focused weekday evening",
  },
  {
    id: "income",
    phase: "Phase 3 · Constraints",
    title: "Does this need to make money in the next six months?",
    body: "Urgency changes what should come first.",
    hint: "Examples: needs near-term revenue, has runway, wants optionality.",
    type: "short-text",
    placeholder: "Needs clearer monetization this year",
  },
  {
    id: "support",
    phase: "Phase 3 · Constraints",
    title: "Is this person building solo or with support?",
    body: "Even light support changes what is realistic.",
    hint: "Examples: solo, editor, freelancer, collaborator, VA.",
    type: "short-text",
    placeholder: "Mostly solo with occasional freelance help",
  },
  {
    id: "horizon",
    phase: "Phase 3 · Constraints",
    title: "What time horizon should this plan cover?",
    body: "The output can optimize for a tighter 90-day sequence or a fuller year.",
    hint: "Choose one.",
    type: "single-select",
    options: ["90 days", "1 year"],
  },
  {
    id: "successMetric",
    phase: "Phase 3 · Constraints",
    title: "What concrete number or milestone would make this feel like it worked?",
    body: "A target forces the strategy to become specific.",
    hint: "Revenue, users, audience size, clients, shipped product, or another hard milestone.",
    type: "short-text",
    placeholder: "Launch one paid pilot and get 50 qualified users through it",
  },
  {
    id: "test",
    phase: "Phase 3 · Constraints",
    title: "What is the smallest test that could run in the next 30 to 60 days?",
    body: "This should create signal before a full buildout.",
    hint: "Think pilot, landing page, workshop, cohort, advisory sprint, or lightweight MVP.",
    type: "long-text",
    placeholder: "What is the smallest fast test that gives real signal?",
  },
];

const elements = {
  loadSample: document.querySelector("#load-sample"),
  phaseLabel: document.querySelector("#phase-label"),
  progressLabel: document.querySelector("#progress-label"),
  progressFill: document.querySelector("#progress-fill"),
  questionPhase: document.querySelector("#question-phase"),
  questionTitle: document.querySelector("#question-title"),
  questionBody: document.querySelector("#question-body"),
  questionHint: document.querySelector("#question-hint"),
  responseArea: document.querySelector("#response-area"),
  backButton: document.querySelector("#back-button"),
  nextButton: document.querySelector("#next-button"),
  snapshotContent: document.querySelector("#snapshot-content"),
  generate: document.querySelector("#generate"),
  output: document.querySelector("#output"),
  copyOutput: document.querySelector("#copy-output"),
  jumpOutput: document.querySelector("#jump-output"),
  outputCard: document.querySelector("#output-card"),
};

const state = {
  currentIndex: 0,
  answers: {
    horizon: "90 days",
    values: [],
  },
  lastMarkdown: "",
};

function splitLines(value) {
  return value
    .split(/\n|,/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function normalizeIdea(value) {
  return String(value)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenize(value) {
  return String(value)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 2);
}

function getIdeas() {
  const ideas = splitLines(state.answers.projects || "");
  const secret = (state.answers.secretIdea || "").trim();
  if (secret && !ideas.some((idea) => normalizeIdea(idea) === normalizeIdea(secret))) {
    ideas.push(secret);
  }

  return ideas.filter((idea, index, list) => {
    const current = normalizeIdea(idea);
    return list.findIndex((candidate) => {
      const normalizedCandidate = normalizeIdea(candidate);
      return normalizedCandidate === current || normalizedCandidate.includes(current) || current.includes(normalizedCandidate);
    }) === index;
  });
}

function buildInput(question) {
  if (question.type === "short-text") {
    return `<input id="response-input" class="response-input" type="text" placeholder="${question.placeholder || ""}" value="${escapeAttribute(state.answers[question.id] || "")}" />`;
  }

  if (question.type === "long-text") {
    return `<textarea id="response-input" class="response-input response-textarea" rows="7" placeholder="${question.placeholder || ""}">${escapeHtml(state.answers[question.id] || "")}</textarea>`;
  }

  if (question.type === "single-select") {
    return `
      <div class="choice-grid">
        ${question.options
          .map((option) => {
            const selected = (state.answers[question.id] || question.options[0]) === option;
            return `<button class="choice-pill ${selected ? "active" : ""}" data-choice="${escapeAttribute(option)}" type="button">${escapeHtml(option)}</button>`;
          })
          .join("")}
      </div>
    `;
  }

  if (question.type === "multi-select") {
    const selected = state.answers[question.id] || [];
    return `
      <div class="choice-grid">
        ${question.options
          .map((option) => {
            const isSelected = selected.includes(option);
            return `<button class="choice-pill ${isSelected ? "active" : ""}" data-choice="${escapeAttribute(option)}" type="button">${escapeHtml(option)}</button>`;
          })
          .join("")}
      </div>
    `;
  }

  return "";
}

function renderQuestion() {
  const question = QUESTIONS[state.currentIndex];
  elements.phaseLabel.textContent = question.phase.split("·")[0].trim();
  elements.progressLabel.textContent = `${state.currentIndex + 1} / ${QUESTIONS.length}`;
  elements.progressFill.style.width = `${((state.currentIndex + 1) / QUESTIONS.length) * 100}%`;
  elements.questionPhase.textContent = question.phase;
  elements.questionTitle.textContent = question.title;
  elements.questionBody.textContent = question.body;
  elements.questionHint.textContent = question.hint || "";
  elements.responseArea.innerHTML = buildInput(question);
  elements.backButton.disabled = state.currentIndex === 0;
  elements.nextButton.textContent = state.currentIndex === QUESTIONS.length - 1 ? "Finish interview" : "Next";

  if (question.type === "single-select" || question.type === "multi-select") {
    elements.responseArea.querySelectorAll(".choice-pill").forEach((button) => {
      button.addEventListener("click", () => handleChoice(question, button));
    });
  }

  if (question.type === "short-text" || question.type === "long-text") {
    const input = document.querySelector("#response-input");
    if (input) {
      input.addEventListener("input", () => {
        state.answers[question.id] = input.value.trim();
        renderSnapshot();
      });
    }
  }
}

function handleChoice(question, button) {
  const value = button.dataset.choice;

  if (question.type === "single-select") {
    state.answers[question.id] = value;
    renderQuestion();
    return;
  }

  const selected = new Set(state.answers[question.id] || []);
  if (selected.has(value)) {
    selected.delete(value);
  } else if (selected.size < 3) {
    selected.add(value);
  }
  state.answers[question.id] = Array.from(selected);
  renderQuestion();
}

function saveCurrentAnswer() {
  const question = QUESTIONS[state.currentIndex];
  if (question.type === "short-text" || question.type === "long-text") {
    const input = document.querySelector("#response-input");
    state.answers[question.id] = input ? input.value.trim() : "";
  }

  if (question.type === "single-select" && !state.answers[question.id]) {
    state.answers[question.id] = question.options[0];
  }
}

function renderSnapshot() {
  const values = (state.answers.values || []).map((value) => `<span class="pill">${escapeHtml(value)}</span>`).join("");
  const ideas = getIdeas();
  const snapshotSections = [
    {
      label: "Name",
      value: state.answers.name || "Not answered yet",
    },
    {
      label: "Idea pool",
      value: ideas.length ? ideas.join(", ") : "No ideas captured yet",
    },
    {
      label: "Momentum",
      value: state.answers.momentum || "No traction notes yet",
    },
    {
      label: "Values",
      value: values || "No values chosen yet",
      isHtml: true,
    },
    {
      label: "Belief",
      value: state.answers.belief || "No belief captured yet",
    },
    {
      label: "Vision",
      value: state.answers.vision || "No vision captured yet",
    },
    {
      label: "Constraints",
      value: [state.answers.hours, state.answers.sharpHours, state.answers.income, state.answers.support]
        .filter(Boolean)
        .join(" | ") || "No constraints captured yet",
    },
  ];

  elements.snapshotContent.innerHTML = snapshotSections
    .map((section) => {
      const content = section.isHtml ? section.value : escapeHtml(section.value);
      return `
        <div class="snapshot-item">
          <p class="snapshot-label">${escapeHtml(section.label)}</p>
          <div class="snapshot-value">${content}</div>
        </div>
      `;
    })
    .join("");
}

function estimateHours(value) {
  const match = String(value).match(/\d+/);
  return match ? Number(match[0]) : 8;
}

function scoreIdea(idea, context) {
  const lowerIdea = idea.toLowerCase();
  const combinedContext = tokenize(
    [
      context.momentum,
      context.skills,
      context.communities,
      context.secretIdea,
      context.vision,
      context.unfair,
      (context.values || []).join(" "),
    ].join(" "),
  );
  const notTerms = tokenize(context.notList || "");
  const uniqueMatches = combinedContext.filter((word) => lowerIdea.includes(word)).length;

  let score = uniqueMatches;
  if (context.secretIdea && context.secretIdea.toLowerCase().includes(lowerIdea)) score += 4;
  if ((context.momentum || "").toLowerCase().includes(lowerIdea)) score += 3;

  const needsMoney = /(money|revenue|income|monetiz|cash|client)/i.test(context.income || "");
  const lowTime = estimateHours(context.hours) <= 8;
  const mediumTime = estimateHours(context.hours) <= 12;

  if (needsMoney && /(consult|advis|service|freelance|coaching|workshop)/i.test(lowerIdea)) score += 4;
  if (!needsMoney && /(community|youtube|content|media|app|product)/i.test(lowerIdea)) score += 2;

  if (lowTime && /(community|youtube|podcast|event|course|app|platform)/i.test(lowerIdea)) score -= 2;
  if (mediumTime && /(event|platform)/i.test(lowerIdea)) score -= 1;

  if (notTerms.some((term) => lowerIdea.includes(term))) score -= 4;

  return score;
}

function classifyPriorities(ideas, context) {
  const ranked = ideas
    .map((idea) => ({
      idea,
      score: scoreIdea(idea, context),
    }))
    .sort((left, right) => right.score - left.score);

  return {
    ranked,
    priority: ranked.slice(0, 3),
    shelf: ranked.slice(3),
  };
}

function buildRoadmap(context, priority) {
  const first = priority[0]?.idea || "the top priority";
  const second = priority[1]?.idea || "the next best-fit idea";

  if ((context.horizon || "90 days") === "1 year") {
    return `
      <h4>The Roadmap</h4>
      <p><strong>Q1:</strong> Test ${escapeHtml(first)} with the smallest viable version and get real market signal instead of polishing too early.</p>
      <p><strong>Q2:</strong> If the signal is strong, systemize what is working. If not, narrow the offer or shift into ${escapeHtml(second)}.</p>
      <p><strong>Q3:</strong> Build the repeatable engine around the winning format. Keep only what clearly supports the manifesto and target.</p>
      <p><strong>Q4:</strong> Decide whether to scale, productize, or deliberately keep the business lean and profitable.</p>
    `;
  }

  return `
    <h4>The Roadmap</h4>
    <p><strong>Month 1:</strong> Run the smallest test for ${escapeHtml(first)} and track what gets attention, reply intent, or actual conversion.</p>
    <p><strong>Month 2:</strong> If the first signal is strong, deepen the offer. If the signal is weak, adjust the positioning or move into ${escapeHtml(second)}.</p>
    <p><strong>Month 3:</strong> Make an explicit continue, refine, or cut decision based on ${escapeHtml(context.successMetric || "the success metric")}. </p>
  `;
}

function generateOutput() {
  saveCurrentAnswer();
  renderSnapshot();

  const context = {
    ...state.answers,
    notList: state.answers.notList || "",
  };
  const ideas = getIdeas();
  const priorities = classifyPriorities(ideas, context);
  const chosenValues = (context.values && context.values.length) ? context.values : ["Creativity", "Impact", "Autonomy"];

  const firstPriority = priorities.priority[0]?.idea || "No priority generated yet";
  const secondPriority = priorities.priority[1]?.idea || "No second priority yet";
  const thirdPriority = priorities.priority[2]?.idea || "No third priority yet";

  state.lastMarkdown = [
    `# ${context.name || "Your"}'s Manifesto`,
    "",
    `**Values:** ${chosenValues.join(", ")}`,
    "",
    `**I believe:** ${context.belief || "Add a contrarian belief in the interview."}`,
    "",
    `**I am building toward:** ${context.vision || "Add a concrete 2-3 year vision in the interview."}`,
    "",
    "**I am not:**",
    ...splitLines(context.notList || "").map((item) => `- ${item}`),
    "",
    `**My unfair combination:** ${context.unfair || "Add the unfair combination in the interview."}`,
    "",
    "The filter question: Does this serve my values and move me toward my vision, or does it just sound interesting?",
    "",
    `# ${context.name || "Your"}'s Goals Stack - ${context.horizon || "90 days"}`,
    "",
    `**The target:** ${context.successMetric || "Add a target in the interview."}`,
    `**What's already moving:** ${splitLines(context.momentum || "").join(", ") || "Add traction in the interview."}`,
    `**Available hours per week:** ${context.hours || "Unknown"}`,
    `**Sharpest hours:** ${context.sharpHours || "Unknown"}`,
    `**Income timeline:** ${context.income || "Unknown"}`,
    `**Support:** ${context.support || "Unknown"}`,
    "",
    `1. ${firstPriority}`,
    `2. ${secondPriority}`,
    `3. ${thirdPriority}`,
    "",
    `**On the shelf:** ${priorities.shelf.map((item) => item.idea).join(", ") || "Nothing shelved yet."}`,
    `**30-60 day test:** ${context.test || "Add a test in the interview."}`,
  ].join("\n");

  elements.output.innerHTML = `
    <div class="output-grid">
      <section>
        <h3>${escapeHtml(context.name || "Your")}'s Manifesto</h3>
        <p><strong>Values:</strong> ${chosenValues.map((value) => `<span class="pill">${escapeHtml(value)}</span>`).join("")}</p>
        <p><strong>I believe:</strong> ${escapeHtml(context.belief || "Add a contrarian belief through the interview.")}</p>
        <p><strong>I am building toward:</strong> ${escapeHtml(context.vision || "Add a concrete 2-3 year vision through the interview.")}</p>
        <p><strong>I am not:</strong></p>
        ${listHtml(splitLines(context.notList || ""), "No not-list captured yet.")}
        <p><strong>My unfair combination:</strong> ${escapeHtml(context.unfair || "Add the unfair combination through the interview.")}</p>
      </section>
      <section>
        <h3>${escapeHtml(context.name || "Your")}'s Goals Stack</h3>
        <p><strong>The target:</strong> ${escapeHtml(context.successMetric || "Set a concrete milestone in the interview.")}</p>
        <p><strong>What's already moving:</strong> ${escapeHtml(splitLines(context.momentum || "").join(", ") || "No momentum captured yet.")}</p>
        <p><strong>Constraints:</strong> ${escapeHtml([context.hours, context.sharpHours, context.income, context.support].filter(Boolean).join(" | ") || "No constraints captured yet.")}</p>
        <p><strong>Priority stack:</strong></p>
        ${listHtml(
          priorities.priority.map((item, index) => {
            const why = priorityReason(item.idea, context);
            return `${index + 1}. ${item.idea} - ${why}`;
          }),
          "Complete more of the interview to generate priorities.",
        )}
        <p><strong>On the shelf:</strong> ${escapeHtml(priorities.shelf.map((item) => item.idea).join(", ") || "Nothing shelved yet.")}</p>
        <p><strong>Recommended first test:</strong> ${escapeHtml(context.test || "Add the smallest 30-60 day test through the interview.")}</p>
      </section>
    </div>
    ${buildGoalsDetails(priorities.priority, context)}
    ${buildRoadmap(context, priorities.priority)}
  `;
}

function priorityReason(idea, context) {
  const reasons = [];
  if ((context.secretIdea || "").toLowerCase().includes(idea.toLowerCase())) reasons.push("it keeps resurfacing");
  if ((context.momentum || "").toLowerCase().includes(idea.toLowerCase())) reasons.push("it already has traction");
  if (/(consult|advis|service|workshop|coaching)/i.test(idea) && /(money|revenue|income|monetiz|cash|client)/i.test(context.income || "")) {
    reasons.push("it matches the income timeline");
  }
  if (tokenize(context.unfair || "").some((word) => idea.toLowerCase().includes(word))) reasons.push("it uses the unfair combination");
  if (!reasons.length) reasons.push("it fits the manifesto better than the rest of the list");
  return reasons.join(", ");
}

function buildGoalsDetails(priority, context) {
  const top = priority[0]?.idea || "No first priority yet";
  const second = priority[1]?.idea || "No second priority yet";
  const third = priority[2]?.idea || "No third priority yet";
  const horizonLabel = context.horizon || "90 days";

  return `
    <div class="goal-stack-detail">
      <h4>${escapeHtml(context.name || "Your")}'s Goals Stack - ${escapeHtml(horizonLabel)}</h4>
      <p><strong>Priority 1:</strong> ${escapeHtml(top)}</p>
      <p>${escapeHtml(top)} should come first because ${escapeHtml(priorityReason(top, context))}. The best immediate test is ${escapeHtml(context.test || "still undefined")}. A green light looks like visible movement toward ${escapeHtml(context.successMetric || "the chosen target")}.</p>
      <p><strong>Priority 2:</strong> ${escapeHtml(second)}</p>
      <p>${escapeHtml(second)} starts when the first test either proves demand or reveals a sharper version worth scaling.</p>
      <p><strong>Priority 3:</strong> ${escapeHtml(third)}</p>
      <p>${escapeHtml(third)} stays available, but only after the earlier priorities create signal or spare capacity.</p>
    </div>
  `;
}

function listHtml(items, emptyText) {
  if (!items.length) {
    return `<p>${escapeHtml(emptyText)}</p>`;
  }
  return `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttribute(value) {
  return escapeHtml(value);
}

function goNext() {
  saveCurrentAnswer();
  renderSnapshot();
  if (state.currentIndex < QUESTIONS.length - 1) {
    state.currentIndex += 1;
    renderQuestion();
    return;
  }
  generateOutput();
  elements.outputCard.scrollIntoView({ behavior: "smooth", block: "start" });
}

function goBack() {
  saveCurrentAnswer();
  if (state.currentIndex === 0) return;
  state.currentIndex -= 1;
  renderQuestion();
}

function copyOutput() {
  if (!state.lastMarkdown) {
    generateOutput();
  }
  navigator.clipboard.writeText(state.lastMarkdown).then(() => {
    elements.copyOutput.textContent = "Copied";
    window.setTimeout(() => {
      elements.copyOutput.textContent = "Copy markdown";
    }, 1200);
  });
}

function loadSample() {
  state.answers = {
    name: "Hannah",
    projects: "Course repackage\nYouTube\nWorkshops\nCommunity\nStorytelling side practice\nIn-person events\nBrand consulting\nFocus app",
    momentum: "Nonlinear News newsletter\nAudience trust\nClear narrative point of view\nPeople already ask for clarity and direction",
    skills: "Brand storytelling\nFacilitation\nProduct marketing\nPositioning\nDigital products",
    communities: "High-achieving generalists\n5-9 builders\nPeople navigating nonlinear careers",
    secretIdea: "A branded focus app that productizes the framework and helps ambitious people choose what to build next.",
    values: ["Creativity", "Impact", "Autonomy"],
    avoidValues: "Status for status's sake, empty personal branding",
    belief: "Too many ideas is usually a filter problem, not a discipline problem.",
    vision: "In two years, this becomes a trusted media plus product ecosystem for ambitious people navigating nonlinear careers, with content, tools, and live experiences that reinforce each other.",
    notList: "A generic productivity creator\nA shallow hustle-content machine\nA business disconnected from lived experience",
    unfair: "I combine firsthand nonlinear career pivots, product marketing rigor, editorial taste, and the ability to turn messy ambition into language people can act on.",
    hours: "10 hours",
    sharpHours: "Weekend mornings and one focused weekday evening",
    income: "Wants clearer monetization this year, but not at the expense of long-term brand equity",
    support: "Mostly solo with occasional freelance help",
    horizon: "90 days",
    successMetric: "Launch one paid pilot and get 50 qualified users through the process",
    test: "Launch a lightweight MVP to newsletter readers and measure completions, replies, and paid pilot interest.",
  };
  state.currentIndex = 0;
  renderQuestion();
  renderSnapshot();
  generateOutput();
}

elements.nextButton.addEventListener("click", goNext);
elements.backButton.addEventListener("click", goBack);
elements.generate.addEventListener("click", generateOutput);
elements.copyOutput.addEventListener("click", copyOutput);
elements.loadSample.addEventListener("click", loadSample);
elements.jumpOutput.addEventListener("click", () => {
  elements.outputCard.scrollIntoView({ behavior: "smooth", block: "start" });
});

renderQuestion();
renderSnapshot();
