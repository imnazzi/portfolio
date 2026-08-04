/* ============================================================
   AI Terminal — Interactive command-based evaluator
   Pattern-matching knowledge base about Iman Firdaus's background
   ============================================================ */

/* ─── Knowledge Base ─── */
const KNOWLEDGE = {
  about: {
    heading: '// About Iman Firdaus',
    lines: [
      'Name       : Iman Firdaus',
      'Role       : Software Engineer & UI/UX Designer',
      'Location   : Malaysia 🇲🇾',
      'Focus      : Full-Stack Development, AI Integration, Creative Design',
      'Philosophy : "Code is poetry, design is the rhythm."',
      '',
      'A passionate builder who merges engineering precision with',
      'creative aesthetics. Specializing in building scalable web',
      'applications with beautiful, human-centered interfaces.',
    ],
  },
  skills: {
    heading: '// Technical Skills',
    lines: [
      '┌─────────────────────┬──────────────┐',
      '│ Category            │ Technologies │',
      '├─────────────────────┼──────────────┤',
      '│ Frontend            │ React, Vue, Flutter, HTML/CSS/JS │',
      '│ Backend             │ Laravel, Python, Node.js          │',
      '│ Database            │ MySQL, PostgreSQL, MongoDB         │',
      '│ Design              │ Figma, Blender, Adobe Suite        │',
      '│ DevOps              │ Git, Docker, AWS, Vercel           │',
      '│ AI/ML               │ TensorFlow, OpenAI API, LangChain │',
      '│ Video               │ CapCut, DaVinci Resolve            │',
      '└─────────────────────┴──────────────┘',
    ],
  },
  projects: {
    heading: '// Featured Projects',
    lines: [
      '╔══════════════════════════════════════════════╗',
      '║  1. ISP SaaS Platform                        ║',
      '║     Full-stack ISP management system with     ║',
      '║     billing automation & network monitoring   ║',
      '║     Tech: Laravel, React, MySQL               ║',
      '╠══════════════════════════════════════════════╣',
      '║  2. Bantu.in — Social Impact App              ║',
      '║     Community-driven volunteer matching        ║',
      '║     platform with real-time coordination       ║',
      '║     Tech: Flutter, Firebase, Python            ║',
      '╠══════════════════════════════════════════════╣',
      '║  3. SmartCart — AI Shopping Assistant          ║',
      '║     Computer vision powered shopping cart      ║',
      '║     with automated checkout flow               ║',
      '║     Tech: Python, TensorFlow, React            ║',
      '╚══════════════════════════════════════════════╝',
    ],
  },
  experience: {
    heading: '// Professional Experience',
    lines: [
      '▸ 2024–Present : Freelance Software Engineer',
      '  Building full-stack web apps and mobile solutions',
      '  for startups and SMBs across Southeast Asia.',
      '',
      '▸ 2023–2024    : UI/UX Design Lead @ Creative Studio',
      '  Led design systems for 5+ client projects,',
      '  improving user engagement by 40%.',
      '',
      '▸ 2022–2023    : Junior Developer @ Tech Startup',
      '  Built internal tools with Laravel & Vue.js,',
      '  reducing manual workflows by 60%.',
    ],
  },
  contact: {
    heading: '// Contact Information',
    lines: [
      'Email    : hello@iman.dev',
      'GitHub   : github.com/imanfirdaus',
      'LinkedIn : linkedin.com/in/imanfirdaus',
      'Twitter  : @iman_codes',
      '',
      'Open to freelance projects and collaboration! 🚀',
    ],
  },
  certifications: {
    heading: '// Certifications',
    lines: [
      '✓ AWS Cloud Practitioner — Amazon Web Services',
      '✓ Meta Frontend Developer — Meta (Coursera)',
      '✓ Google UX Design — Google (Coursera)',
      '✓ TensorFlow Developer — DeepLearning.AI',
    ],
  },
  help: {
    heading: '// Available Commands',
    lines: [
      'about          — Learn about Iman Firdaus',
      'skills         — View technical skills',
      'projects       — Featured project showcase',
      'experience     — Professional experience',
      'contact        — Contact information',
      'certifications — View certifications',
      'clear          — Clear the terminal',
      'help           — Show this help message',
      '',
      'Tip: You can also type any question about my',
      'background and I will try to answer it! ✨',
    ],
  },
};

/* ─── Fuzzy keyword matching for natural language queries ─── */
const KEYWORD_MAP = [
  { keywords: ['who', 'about', 'intro', 'yourself', 'name', 'bio'], key: 'about' },
  { keywords: ['skill', 'tech', 'stack', 'language', 'tool', 'framework', 'can you', 'know'], key: 'skills' },
  { keywords: ['project', 'work', 'portfolio', 'built', 'build', 'made', 'create'], key: 'projects' },
  { keywords: ['experience', 'job', 'career', 'company', 'worked'], key: 'experience' },
  { keywords: ['contact', 'email', 'reach', 'hire', 'connect', 'social'], key: 'contact' },
  { keywords: ['cert', 'certification', 'certificate', 'credential', 'aws', 'meta', 'google'], key: 'certifications' },
];

/* ─── State ─── */
let outputEl = null;
let inputEl = null;
let bodyEl = null;
let commandHistory = [];
let historyIndex = -1;

/* ─── Public API ─── */

/**
 * Initialize the AI terminal.
 * @param {Object} selectors - DOM selectors
 * @param {string} selectors.output - Output container selector
 * @param {string} selectors.input - Input element selector
 * @param {string} selectors.body - Terminal body selector
 */
export function initTerminal({ output, input, body }) {
  outputEl = document.querySelector(output);
  inputEl = document.querySelector(input);
  bodyEl = document.querySelector(body);

  if (!outputEl || !inputEl) {
    console.warn('[AI Terminal] Elements not found');
    return;
  }

  // Welcome message
  printWelcome();

  // Input handler
  inputEl.addEventListener('keydown', handleKeyDown);

  // Focus on click anywhere in terminal
  const terminalWindow = inputEl.closest('.terminal__window');
  if (terminalWindow) {
    terminalWindow.addEventListener('click', () => inputEl.focus());
  }
}

/* ─── Input Handler ─── */
function handleKeyDown(e) {
  if (e.key === 'Enter') {
    const cmd = inputEl.value.trim();
    if (!cmd) return;

    // Add to history
    commandHistory.push(cmd);
    historyIndex = commandHistory.length;

    // Echo command
    printLine(`<span class="terminal__prompt">iman@portfolio:~$</span> <span class="terminal__command">${escapeHtml(cmd)}</span>`);

    // Process
    processCommand(cmd.toLowerCase());

    // Clear input
    inputEl.value = '';
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    if (historyIndex > 0) {
      historyIndex--;
      inputEl.value = commandHistory[historyIndex];
    }
  } else if (e.key === 'ArrowDown') {
    e.preventDefault();
    if (historyIndex < commandHistory.length - 1) {
      historyIndex++;
      inputEl.value = commandHistory[historyIndex];
    } else {
      historyIndex = commandHistory.length;
      inputEl.value = '';
    }
  }
}

/* ─── Command Processor ─── */
function processCommand(cmd) {
  // Direct command match
  if (cmd === 'clear') {
    outputEl.innerHTML = '';
    printWelcome();
    return;
  }

  if (KNOWLEDGE[cmd]) {
    typeResponse(KNOWLEDGE[cmd]);
    return;
  }

  // Fuzzy keyword match
  for (const entry of KEYWORD_MAP) {
    if (entry.keywords.some((kw) => cmd.includes(kw))) {
      typeResponse(KNOWLEDGE[entry.key]);
      return;
    }
  }

  // Unknown command
  printLine(`<span class="terminal__response terminal__response--warn">Command not recognized: "${escapeHtml(cmd)}"</span>`);
  printLine(`<span class="terminal__response">Type <span class="terminal__response--accent">help</span> to see available commands.</span>`);
  scrollToBottom();
}

/* ─── Typewriter Response ─── */
function typeResponse(data) {
  // Print heading immediately
  printLine(`<span class="terminal__response terminal__response--heading">${data.heading}</span>`);

  // Typewriter each line
  let lineIndex = 0;
  const interval = setInterval(() => {
    if (lineIndex >= data.lines.length) {
      clearInterval(interval);
      printLine(''); // blank spacer
      scrollToBottom();
      return;
    }

    const line = data.lines[lineIndex];
    if (line === '') {
      printLine('');
    } else {
      printLine(`<span class="terminal__response">${escapeHtml(line)}</span>`);
    }
    lineIndex++;
    scrollToBottom();
  }, 40);
}

/* ─── Welcome Message ─── */
function printWelcome() {
  const welcome = [
    '<span class="terminal__response terminal__response--heading">╔══════════════════════════════════════════╗</span>',
    '<span class="terminal__response terminal__response--heading">║    Iman Firdaus AI Terminal v1.0              ║</span>',
    '<span class="terminal__response terminal__response--heading">║    Interactive Portfolio Evaluator        ║</span>',
    '<span class="terminal__response terminal__response--heading">╚══════════════════════════════════════════╝</span>',
    '',
    '<span class="terminal__response">Welcome! I\'m Iman Firdaus\'s AI assistant. 🤖</span>',
    '<span class="terminal__response">Type <span class="terminal__response--accent">help</span> to see available commands,</span>',
    '<span class="terminal__response">or ask me anything about Iman Firdaus\'s background.</span>',
    '',
  ];

  welcome.forEach((line) => printLine(line));
}

/* ─── Utilities ─── */
function printLine(html) {
  const div = document.createElement('div');
  div.className = 'terminal__line';
  div.innerHTML = html || '&nbsp;';
  outputEl.appendChild(div);
}

function scrollToBottom() {
  if (bodyEl) {
    bodyEl.scrollTop = bodyEl.scrollHeight;
  }
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
