const SALT = 'OCC_SALT_v1';
const FLASH_DURATION_MS = 1000;
const DEFAULT_MATRIX_COLOR = '#0aff55';
const matrixState = { color: DEFAULT_MATRIX_COLOR };
const STORAGE_KEYS = {
  gate: 'occ_gate_clear',
  deadline: 'occ_countdown_deadline',
  solved: 'occ_solved_ids',
  meta: 'occ_meta_state',
};
const puzzleRegistry = {
  gate: {
    username: 'Birthday Boy',
    acceptedAccessCodes: ['11/19/1989', '11-19-1989', '11191989', '1989-11-19'],
  },
  metaGoals: {
    act1Target: '19:00',
    act2Target: '11/19/2025',
    act3Target: '38.9067172927956, -104.81640591912794',
  },
  acts: [
    {
      id: 'act1',
      name: 'ACT I — 0RGIN BR3ACH 6',
      metaDescription: 'Act I meta: Use rule "last letter -> mod 10; read B,G,J,L" to get 1 9 0 0. Enter 19:00.',
      metaSubmissionLabel: 'Enter time (HH:MM)',
      metaDigitsOrder: ['B', 'G', 'J', 'L'],
      puzzles: [
        {
          id: 'a1',
          marker: 'A',
          title: 'B-Day Orgin - KSKA (ICAO)',
          subtitle: 'Archival Medical Record',
          prompt: '"Military medical facility of BB?"',
          accepted: ['FAIRCHILD', 'FAIRCHILD AFB', 'FAIRCHILD AIR FORCE BASE', 'KSKA', 'SPOKANE'],
          assets: ['assets/birthcert_redacted.png'],
          metaDigit: null,
        },
        {
          id: 'a2',
          marker: 'B',
          title: 'Second Question - #2',
          subtitle: 'Clocking In',
          prompt: '"Biometric chrono imprint?"',
          accepted: ['2:22', '02:22', '222', '2 22', 'TWO TWENTY TWO', 'TWO-TWENTY-TWO'],
          metaDigit: '1',
        },
        {
          id: 'a3',
          marker: 'C',
          title: 'BASIC TRAINING',
          subtitle: 'Archives youth operations',
          prompt: '"Squad led by BB"',
          accepted: ['ANTHEM', 'ACCELERATE'],
          metaDigit: null,
        },
        {
          id: 'a4',
          marker: 'D',
          title: 'COS SAFEHOUSE',
          subtitle: 'Plan B',
          prompt: '"Primary CONUS den (critter + botany + appendage)?"',
          accepted: ['4560 SQUIRRELTAIL DR', '4560 SQUIRRELTAIL DRIVE', 'SQUIRRELTAIL'],
          metaDigit: null,
        },
        {
          id: 'a5',
          marker: 'E',
          title: 'KL DEEPDIVE',
          subtitle: 'Security Footage',
          subtitleLink: 'https://www.youtube.com/watch?v=vZvlQObjL8o',
          prompt: '"The Spire"',
          accepted: ['MERDEKA 118', 'MERDEKA', '118'],
          metaDigit: null,
        },
        {
          id: 'a6',
          marker: 'F',
          title: 'REDACTION',
          subtitle: 'Archival Footage :19',
          subtitleLink: 'https://www.youtube.com/watch?v=4hQ0ILw1P7o',
          prompt: '"BB middle credential redacted from file?"',
          accepted: ['LORRANT'],
          metaDigit: null,
        },
        {
          id: 'a7',
          marker: 'G',
          title: '"EN TAPAS"',
          subtitle: 'PSYOPs',
          prompt: '"Primary designation w/ secondary designation"',
          accepted: ['7W8', '7 WING 8', 'SEVEN WING EIGHT', 'TYPE 7W8', 'TYPE 7 WING 8'],
          metaDigit: '9',
        },
        {
          id: 'a8',
          marker: 'H',
          title: 'WIDGET',
          subtitle: 'Genius Match',
          prompt: "BB's Type",
          accepted: ['GIDTWE', 'GID-TWE'],
          metaDigit: null,
        },
        {
          id: 'a9',
          marker: 'I',
          title: 'STANDARD ISSUE',
          subtitle: 'Black Cup',
          prompt: '"28.394857° N, 84.124008° E. mythology"',
          accepted: ['YETI', 'YETI MUG', 'YETI CUP'],
          metaDigit: null,
        },
        {
          id: 'a10',
          marker: 'J',
          title: 'STANDARD ISSUE',
          subtitle: 'Black Car',
          prompt: '"Tesla codename—Jötunn mother of Odin?"',
          accepted: ['BESTLA'],
          metaDigit: '0',
        },
        {
          id: 'a11',
          marker: 'K',
          title: 'THE MOTHER OF ALL',
          subtitle: 'Birthdays',
          prompt: '"11.13 - 11.16 AO"',
          accepted: ['MOAB', 'UTAH'],
          metaDigit: null,
        },
        {
          id: 'a12',
          marker: 'L',
          title: 'STANDARD RATIONS',
          subtitle: 'MRE - 237325',
          prompt: '"See what is real"',
          accepted: ['CEREAL'],
          metaDigit: '0',
        },
      ],
    },
    {
      id: 'act2',
      name: 'ACT II — 0PTIMIZATION P3RSONA 6',
      metaDescription:
        'Sort the 12 answers alphabetically, take the FIRST LETTER of each, map via T9 keypad (ABC=2, DEF=3, GHI=4, JKL=5, MNO=6, PQRS=7, TUV=8, WXYZ=9). Read digits at positions 2,3,5,6,8,9,10,12 to get the date.',
      metaSubmissionLabel: 'Enter date (MM/DD/YYYY)',
      t9Positions: [2, 3, 5, 6, 8, 9, 10, 12],
      puzzles: [
        {
          id: 'b1',
          title: 'SPLINTER CELL',
          subtitle: 'Emblem Match',
          prompt: '"Unit under BB\'s command?"',
          accepted: ['RADIUS OPS', 'RADIUS'],
          badge: 'RA',
        },
        {
          id: 'b2',
          title: 'CODEC //',
          subtitle: 'Otacon',
          subtitleLink: 'https://www.youtube.com/watch?v=NkUWzEBM01g',
          prompt: '"BB Chinese Zodiac"',
          accepted: ['SNAKE'],
          badge: 'SN',
        },
        {
          id: 'b3',
          title: 'BEBOP BROADCAST',
          subtitle: '"Shucks Howdy"',
          prompt: '"Tune into Channel 99"',
          accepted: ['BIG SHOT'],
          badge: 'BS',
        },
        {
          id: 'b4',
          title: 'TANIS TAT2',
          subtitle: '1:08 / 4:16',
          subtitleLink: 'https://www.youtube.com/watch?v=khVSwVxgVIM',
          prompt: '"Anachronological anomaly detected"',
          accepted: ['C3PO', 'C-3PO', 'R2D2', 'R2-D2'],
          badge: 'SW',
        },
        {
          id: 'b5',
          title: 'HOUSE OF HADES',
          subtitle: 'Myth family tree',
          prompt: '"Security Specialist"',
          accepted: ['ZAGREUS'],
          badge: 'ZG',
        },
        {
          id: 'b6',
          title: 'CROSS CULTUREAL CANDIDATES',
          subtitle: 'Figure It Out',
          prompt: '"Elite training program led by BB?"',
          accepted: ['AXION'],
          badge: 'AX',
        },
        {
          id: 'b7',
          title: 'BB-BFF',
          subtitle: 'Completed all missions together',
          prompt: '"Wing Man in dossier?"',
          accepted: ['JOSEPH', 'CHATGPT'],
          badge: 'FR',
        },
        {
          id: 'b8',
          title: 'RECON ARTISTS',
          subtitle: 'NATO phonetics',
          prompt: '"Delta, Mikey, Romeo, Lima… stabilize M; decode shell."',
          accepted: ['MICHELANGELO', 'TMNT'],
          badge: 'TM',
        },
        {
          id: 'b9',
          title: 'CONTOUR KIT',
          subtitle: 'Topographic Apparel',
          prompt: '"Not CAMO"',
          accepted: ['TOPO DESIGNS', 'TOPO'],
          badge: 'TD',
        },
        {
          id: 'b10',
          title: 'WHITE ROOM',
          subtitle: 'Training Facility',
          prompt: '"Discipline trained inside the white room?"',
          accepted: ['RACQUETBALL'],
          badge: 'RB',
        },
        {
          id: 'b11',
          title: 'CHRONOS',
          subtitle: 'Microbrand',
          prompt: '"Time Piece Preference?"',
          accepted: ['VAER'],
          badge: 'VR',
        },
        {
          id: 'b12',
          title: 'SECTOR 7',
          subtitle: 'Resistance codename',
          prompt: '"Eco-sabotage cell and BB\'s preferred libation"',
          accepted: ['AVALANCHE'],
          badge: 'AV',
        },
      ],
    },
    {
      id: 'act3',
      name: 'ACT III — 0PERATION 3XTRACTION 6',
      metaDescription: 'Each solve reveals a coordinate shard C-01…C-12. Concatenate in order (respect comma/spacing) and submit.',
      metaSubmissionLabel: 'Enter coordinates (lat, lon)',
      puzzles: [
        {
          id: 'c1',
          index: 'C-01',
          title: "MURPHEY'S LAW",
          subtitle: 'Tars Dust',
          prompt: '"... - .- -.--"',
          accepted: ['STAY'],
          shard: '38.90',
        },
        {
          id: 'c2',
          index: 'C-02',
          title: 'COLD FRONT',
          subtitle: 'Weather brief',
          prompt: '"Dress code"',
          accepted: ['LAYERS', 'DRESS WARM', 'WARM', 'DRESSWARM'],
          shard: '67172',
        },
        {
          id: 'c3',
          index: 'C-03',
          title: 'AMMO',
          subtitle: 'Field kit manifest',
          subtitleLink: 'https://www.youtube.com/watch?v=bqob7xWXqZw',
          prompt: '"Training ordnance?"',
          accepted: ['NERF'],
          shard: '92795',
        },
        {
          id: 'c4',
          index: 'C-04',
          title: 'CONTAINMENT Z',
          subtitle: 'lvls 1-3',
          prompt: '"Enemy classification tonight"',
          accepted: ['ZOMBIES', 'ZOMBIE'],
          shard: '6, ',
        },
        {
          id: 'c5',
          index: 'C-05',
          title: 'SPECIALIZED TRAINING',
          subtitle: '"Black Mamba"',
          prompt: '"Elite assassin training program led by BB"',
          accepted: ['N4J', 'NINJAS 4 JESUS', 'NINJAS FOR JESUS'],
          shard: '-104.',
        },
        {
          id: 'c6',
          index: 'C-06',
          title: 'BLACK SPEECH',
          subtitle: 'Ring inscription',
          prompt: '"Complete the clause: One ring to rule them all, one ring to find them, One ring to bring them all..."',
          accepted: ['AND IN THE DARKNESS BINDS THEM', 'BINDS THEM', 'BINDSTHEM'],
          shard: '81640',
        },
        {
          id: 'c7',
          index: 'C-07',
          title: 'CLOUD RULE',
          subtitle: 'Work doctrine',
          prompt: '"Principle applied (percent)?"',
          accepted: ['10', 'TEN', '10%', 'TEN PERCENT'],
          shard: '5919',
        },
        {
          id: 'c8',
          index: 'C-08',
          title: 'EISENHOWER',
          subtitle: 'Quadrants board',
          prompt: '"Which are the healthy focus zones?"',
          accepted: ['Q2', 'Q1 Q2', 'Q1Q2'],
          shard: '12794',
        },
        {
          id: 'c9',
          index: 'C-09',
          title: 'BONNIE',
          subtitle: 'Bike silhouette ID',
          prompt: '"Make and model?"',
          accepted: ['TRIUMPH BONNEVILLE', 'BONNEVILLE', 'TRIUMPH'],
          shard: '',
        },
        {
          id: 'c10',
          index: 'C-10',
          title: 'LIMIT BREAK',
          subtitle: 'Roster grid',
          prompt: '"Main in Smash?"',
          accepted: ['CLOUD'],
          shard: '',
        },
        {
          id: 'c11',
          index: 'C-11',
          title: 'CENDAWAN JAHAT',
          subtitle: 'ewww',
          prompt: '"Ingredient to exclude from rations?"',
          accepted: ['MUSHROOMS', 'NO MUSHROOMS'],
          shard: '',
        },
        {
          id: 'c12',
          index: 'C-12',
          title: 'RENDEZVOUS',
          subtitle: 'Final ops page',
          prompt: '"Assemble shards C-01…C-12."',
          accepted: ['38.9067172927956, -104.81640591912794'],
          shard: '',
        },
      ],
    },
  ],
  invite: {
    time: '19:00',
    date: '11/19/2025',
    coords: '38.9067172927956, -104.81640591912794',
    notes: ['Dress warm (layers).', 'NERF — Zombie mode.', 'Theme is hacker/ops. Minimal costumes OK.'],
  },
};
const actOrder = puzzleRegistry.acts.map((act) => act.id);
const puzzleMap = new Map();

const defaultMetaState = () => ({
  act1: { value: '', valid: false, timestamp: null },
  act2: { value: '', valid: false, timestamp: null },
  act3: { value: '', valid: false, timestamp: null },
});

const state = {
  gatePassed: false,
  countdownDeadline: null,
  solved: new Set(),
  meta: defaultMetaState(),
  activeActId: actOrder[0],
  activePuzzleId: puzzleRegistry.acts[0].puzzles[0].id,
  statusMessage: null,
};

let skellyManager;

const ui = {
  countdown: document.getElementById('countdown'),
  mainPanel: document.getElementById('main-panel'),
  progressPanel: document.getElementById('progress-panel'),
  intelPanel: document.getElementById('intel-panel'),
  skellyHintBtn: document.getElementById('skelly-hint-btn'),
};
const assetModal = (() => {
  const root = document.getElementById('asset-modal');
  if (!root) return null;
  const img = root.querySelector('img');
  const caption = root.querySelector('figcaption');
  const backdrop = root.querySelector('.asset-modal__backdrop');
  const closeBtn = root.querySelector('.asset-modal__close');
  const hide = () => {
    root.classList.remove('active');
    root.setAttribute('aria-hidden', 'true');
  };
  const show = (src, alt) => {
    if (!src || !img) return;
    img.src = src;
    img.alt = alt || 'Reference asset';
    if (caption) {
      caption.textContent = alt || '';
    }
    root.classList.add('active');
    root.setAttribute('aria-hidden', 'false');
  };
  backdrop?.addEventListener('click', hide);
  closeBtn?.addEventListener('click', hide);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      hide();
    }
  });
  return { show, hide };
})();

class SkellyManager {
  constructor(hintButton) {
    this.data = null;
    this.globalIndex = {};
    this.puzzleIndex = new Map();
    this.puzzleState = new Map();
    this.activePuzzleId = null;
    this.idleTimer = null;
    this.idleDelay = 45000;
    this.logEl = document.getElementById('skelly-log');
    this.queue = [];
    this.typing = false;
    this.audioCtx = null;
    this.hintButton = hintButton;
    hintButton?.addEventListener('click', () => this.requestHint());
  }

  async init(registry) {
    try {
      const res = await fetch('assets/skelly_lines.json', { cache: 'no-store' });
      if (!res.ok) throw new Error('Failed to load skelly_lines.json');
      this.data = await res.json();
      this.registry = registry;
      this.resetIdleTimer();
      this.sayGlobal('idle');
      this.updateHintButtonState();
    } catch (error) {
      console.warn('Skelly dialog disabled:', error);
      this.data = null;
      this.hintButton?.setAttribute('disabled', 'true');
    }
  }

  getPuzzleState(puzzleId) {
    if (!this.puzzleState.has(puzzleId)) {
      this.puzzleState.set(puzzleId, { hintUsed: false, neutralTimer: null });
    }
    return this.puzzleState.get(puzzleId);
  }

  resetIdleTimer() {
    if (!this.data) return;
    clearTimeout(this.idleTimer);
    this.idleTimer = setTimeout(() => {
      this.sayGlobal('idle');
    }, this.idleDelay);
  }

  sayGlobal(type) {
    if (!this.data) return;
    const lines = this.data.globals?.[type];
    const text = this.pickLine(lines, this.globalIndex, type);
    if (text) {
      this.enqueue(text);
    }
  }

  setActivePuzzle(puzzle) {
    if (!this.data || !puzzle) return;
    this.activePuzzleId = puzzle.id;
    this.resetIdleTimer();
    const ps = this.getPuzzleState(puzzle.id);
    this.clearNeutralTimer(ps);
    this.sayNeutral(puzzle.id);
    this.updateHintButtonState();
  }

  onPuzzleAttempt(puzzleId, success) {
    if (!this.data) return;
    this.resetIdleTimer();
    this.sayForPuzzle(success ? 'success' : 'wrong', puzzleId);
  }

  getPuzzleLines(puzzleId) {
    if (!this.cachedPuzzleMap) {
      this.cachedPuzzleMap = new Map();
      this.data?.acts?.forEach((act) => {
        act.puzzles?.forEach((p) => {
          this.cachedPuzzleMap.set(p.id, p.prompts || {});
        });
      });
    }
    return this.cachedPuzzleMap.get(puzzleId);
  }

  getPuzzleIndex(puzzleId) {
    if (!this.puzzleIndex.has(puzzleId)) {
      this.puzzleIndex.set(puzzleId, {});
    }
    return this.puzzleIndex.get(puzzleId);
  }

  resetIndicesForPuzzle(puzzleId, key) {
    if (!this.puzzleIndex.has(puzzleId)) return;
    if (key) {
      this.puzzleIndex.get(puzzleId)[key] = 0;
    } else {
      this.puzzleIndex.set(puzzleId, {});
    }
  }

  pickLine(lines, indexStore, key) {
    if (!lines || !lines.length) return null;
    const used = indexStore[key] || 0;
    if (used >= lines.length) {
      return null;
    }
    const line = lines[used];
    indexStore[key] = used + 1;
    return line;
  }

  sayForPuzzle(type, puzzleId) {
    const lines = this.getPuzzleLines(puzzleId)?.[type];
    const idxMap = this.getPuzzleIndex(puzzleId);
    const line = this.pickLine(lines, idxMap, type);
    if (line) {
      this.enqueue(line);
      return true;
    }
    return false;
  }

  sayNeutral(puzzleId) {
    const ps = this.getPuzzleState(puzzleId);
    if (ps.hintUsed) {
      this.updateHintButtonState();
      return;
    }
    const prompts = this.getPuzzleLines(puzzleId)?.neutral;
    const idxMap = this.getPuzzleIndex(puzzleId);
    const line = this.pickLine(prompts, idxMap, 'neutral');
    if (!line) {
      this.updateHintButtonState();
      return;
    }
    this.enqueue(line);
    this.scheduleNextNeutral(puzzleId, ps, prompts, idxMap);
  }

  scheduleNextNeutral(puzzleId, ps, prompts, idxMap) {
    this.clearNeutralTimer(ps);
    if ((idxMap.neutral || 0) >= (prompts?.length || 0)) {
      return;
    }
    ps.neutralTimer = setTimeout(() => {
      if (this.activePuzzleId !== puzzleId) {
        return;
      }
      const state = this.getPuzzleState(puzzleId);
      if (state.hintUsed) {
        return;
      }
      this.sayNeutral(puzzleId);
    }, 120000);
  }

  clearNeutralTimer(ps) {
    if (ps?.neutralTimer) {
      clearTimeout(ps.neutralTimer);
      ps.neutralTimer = null;
    }
  }

  enqueue(text) {
    if (!this.logEl) return;
    this.queue.push(text);
    if (!this.typing) {
      this.processQueue();
    }
  }

  processQueue() {
    if (!this.queue.length) {
      this.typing = false;
      return;
    }
    this.typing = true;
    const text = this.queue.shift();
    const lineEl = document.createElement('div');
    lineEl.className = 'skelly-line typing';
    const label = document.createElement('span');
    label.className = 'skelly-label';
    label.textContent = 'Skelly';
    lineEl.appendChild(label);
    const content = document.createElement('span');
    lineEl.appendChild(content);
    this.logEl.prepend(lineEl);
    while (this.logEl.children.length > 60) {
      this.logEl.removeChild(this.logEl.lastChild);
    }

    let index = 0;
    const step = () => {
      if (index < text.length) {
        content.textContent += text[index];
        this.playBlip();
        index += 1;
      } else {
        clearInterval(timer);
        lineEl.classList.remove('typing');
        this.typing = false;
        this.processQueue();
      }
    };
    const timer = setInterval(step, 35);
    step();
    this.resetIdleTimer();
  }

  playBlip() {
    try {
      if (!this.audioCtx) {
        this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      const now = this.audioCtx.currentTime;
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = 420;
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
      osc.connect(gain).connect(this.audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.08);
    } catch (error) {
      // ignore audio issues
    }
  }

  requestHint() {
    if (!this.data) return;
    if (!state.gatePassed) {
      if (!this.sayGlobal('onLoginFail')) {
        this.enqueue('No more gate intel, boyo.');
      }
      return;
    }
    if (!this.activePuzzleId) {
      this.enqueue('Pick a puzzle first, boyo.');
      return;
    }
    const puzzleId = this.activePuzzleId;
    const lines = this.getPuzzleLines(puzzleId)?.hint;
    const idxMap = this.getPuzzleIndex(puzzleId);
    if (!lines || !lines.length) {
      this.enqueue('No hints logged for this puzzle, boyo.');
      this.updateHintButtonState();
      return;
    }
    const line = this.pickLine(lines, idxMap, 'hint');
    if (!line) {
      this.updateHintButtonState();
      return;
    }
    const ps = this.getPuzzleState(puzzleId);
    if (!ps.hintUsed) {
      ps.hintUsed = true;
      this.clearNeutralTimer(ps);
    }
    this.enqueue(line);
    this.updateHintButtonState();
  }

  updateHintButtonState() {
    if (!this.hintButton) return;
    if (!this.data) {
      this.hintButton.disabled = true;
      return;
    }
    if (!state.gatePassed) {
      this.hintButton.disabled = false;
      return;
    }
    if (!this.activePuzzleId) {
      this.hintButton.disabled = true;
      return;
    }
    const lines = this.getPuzzleLines(this.activePuzzleId)?.hint;
    const idxMap = this.getPuzzleIndex(this.activePuzzleId);
    const remaining = lines && (idxMap.hint || 0) < lines.length;
    this.hintButton.disabled = !remaining;
  }
}


let countdownInterval;
let hintInterval;
let flashTimeoutId;
const hintContainers = new Map();

window.addEventListener('DOMContentLoaded', () => {
  initMatrix();
  boot().catch((error) => console.error('Boot failure', error));
});

async function boot() {
  await preprocessRegistry();
  skellyManager = new SkellyManager(ui.skellyHintBtn);
  await skellyManager.init(puzzleRegistry);
  loadState();
  ensureCountdownDeadline();
  startCountdownLoop();
  startHintLoop();
  renderAll();
}

function loadState() {
  state.gatePassed = localStorage.getItem(STORAGE_KEYS.gate) === 'true';
  const solvedRaw = JSON.parse(localStorage.getItem(STORAGE_KEYS.solved) || '[]');
  state.solved = new Set(Array.isArray(solvedRaw) ? solvedRaw : []);
  const savedMeta = JSON.parse(localStorage.getItem(STORAGE_KEYS.meta) || '{}');
  state.meta = {
    act1: { ...defaultMetaState().act1, ...(savedMeta.act1 || {}) },
    act2: { ...defaultMetaState().act2, ...(savedMeta.act2 || {}) },
    act3: { ...defaultMetaState().act3, ...(savedMeta.act3 || {}) },
  };
  const storedDeadline = Number(localStorage.getItem(STORAGE_KEYS.deadline));
  const target = new Date('2025-11-20T01:00:00Z').getTime();
  state.countdownDeadline = Number.isFinite(storedDeadline) ? storedDeadline : target;
  syncActiveSelections();
}

function syncActiveSelections() {
  if (!state.gatePassed) {
    state.activeActId = actOrder[0];
    state.activePuzzleId = puzzleRegistry.acts[0].puzzles[0].id;
    return;
  }
  const unlockedActs = puzzleRegistry.acts.filter((act, idx) => isActUnlocked(act.id, idx));
  const preferredAct = unlockedActs.find((act) => act.id === state.activeActId) || unlockedActs[unlockedActs.length - 1] || puzzleRegistry.acts[0];
  state.activeActId = preferredAct.id;
  if (!preferredAct.puzzles.some((p) => p.id === state.activePuzzleId)) {
    const firstPuzzle = preferredAct.puzzles[0];
    state.activePuzzleId = firstPuzzle.id;
  }
}

function ensureCountdownDeadline() {
  const target = new Date('2025-11-20T01:00:00Z').getTime();
  if (state.countdownDeadline !== target) {
    state.countdownDeadline = target;
    localStorage.setItem(STORAGE_KEYS.deadline, String(target));
  }
}

function startCountdownLoop() {
  if (countdownInterval) {
    clearInterval(countdownInterval);
  }
  updateCountdown();
  countdownInterval = setInterval(updateCountdown, 1000);
}

function startHintLoop() {
  if (hintInterval) {
    clearInterval(hintInterval);
  }
  hintInterval = setInterval(() => {
    hintContainers.forEach((container, puzzleId) => updateHintDisplay(puzzleId, container));
  }, 1000);
}

function countdownExpired() {
  return state.countdownDeadline && Date.now() >= state.countdownDeadline;
}

function updateCountdown() {
  if (!ui.countdown || !state.countdownDeadline) return;
  const remaining = Math.max(0, state.countdownDeadline - Date.now());
  const seconds = Math.floor(remaining / 1000);
  const days = Math.floor(seconds / 86400);
  const hrs = Math.floor((seconds % 86400) / 3600)
    .toString()
    .padStart(2, '0');
  const mins = Math.floor((seconds % 3600) / 60)
    .toString()
    .padStart(2, '0');
  const secs = (seconds % 60).toString().padStart(2, '0');
  ui.countdown.textContent = `${days}d ${hrs}h ${mins}m ${secs}s`;
  if (remaining === 0) {
    clearInterval(countdownInterval);
  }
}

async function preprocessRegistry() {
  for (const act of puzzleRegistry.acts) {
    for (const puzzle of act.puzzles) {
      const accepted = puzzle.accepted || [];
      const hashed = [];
      for (const value of accepted) {
        const normalized = normalizeInput(value);
        const digest = await hashNormalized(normalized);
        hashed.push(digest);
      }
      puzzle.answerHashes = hashed;
      puzzle.canonicalAnswer = accepted[0] || '';
      puzzle.hints = buildHints(puzzle);
      puzzle.marker = puzzle.marker || puzzle.index || puzzle.title;
      puzzle.actId = act.id;
      puzzleMap.set(puzzle.id, puzzle);
      delete puzzle.accepted;
    }
  }
}

function buildHints(puzzle) {
  const focusLabel = [puzzle.title, puzzle.subtitle].filter(Boolean).join(' — ') || puzzle.prompt;
  const markerLabel = puzzle.marker || puzzle.index || 'this prompt';
  return [
    `Revisit ${focusLabel} literally; the wording embeds the answer.`,
    `Cross-check dossier intel tied to marker ${markerLabel}.`,
    'Normalize casing, spacing, and punctuation before transmitting.',
  ];
}

function normalizeInput(input) {
  if (!input && input !== 0) return '';
  return input
    .toString()
    .toUpperCase()
    .replace(/[^A-Z0-9:%\.\-,\s]/g, '')
    .replace(/\s+/g, '')
    .trim();
}

async function hashNormalized(normalized) {
  const encoder = new TextEncoder();
  const data = encoder.encode(`${SALT}|${normalized}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function persistSolved() {
  localStorage.setItem(STORAGE_KEYS.solved, JSON.stringify([...state.solved]));
}

function persistMeta() {
  localStorage.setItem(STORAGE_KEYS.meta, JSON.stringify(state.meta));
}

function setStatusMessage(message, tone = 'info') {
  state.statusMessage = { message, tone, timestamp: Date.now() };
}

function renderAll() {
  renderMainPanel();
  renderProgressPanel();
  renderIntelPanel();
}

function renderMainPanel() {
  if (!ui.mainPanel) return;
  ui.mainPanel.innerHTML = '';
  hintContainers.clear();

  if (!state.gatePassed) {
    ui.mainPanel.appendChild(renderGateCard());
    return;
  }

  const stack = document.createElement('div');
  stack.className = 'panel-stack';

  if (state.statusMessage) {
    const alert = document.createElement('div');
    alert.className = `status-banner ${state.statusMessage.tone}`;
    alert.textContent = state.statusMessage.message;
    stack.appendChild(alert);
    state.statusMessage = null;
  }

  stack.appendChild(renderActSwitcher());
  stack.appendChild(renderPuzzleSelector());
  stack.appendChild(renderActivePuzzleCard());
  stack.appendChild(renderMetaCard());

  if (shouldShowFinalInvite()) {
    stack.appendChild(renderInviteCard('Full invite unlocked. See you there.'));
  } else if (countdownExpired()) {
    stack.appendChild(renderInviteCard('Countdown expired. Here are the essentials.'));
  }

  ui.mainPanel.appendChild(stack);
}

function renderGateCard() {
  const card = document.createElement('form');
  card.className = 'card gate-card';
  card.innerHTML = `
    <legend>Identity Gate</legend>
    <p class="transmission">Confirm you know the Birthday Boy. Username and access code must match exactly.</p>
    <label>
      Username
      <input type="text" name="username" autocomplete="off" required />
    </label>
    <label>
      Access Code
      <input type="password" name="code" autocomplete="off" required />
    </label>
    <button type="submit">Validate Identity</button>
  `;
  card.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(card);
    const username = formData.get('username')?.toString().trim();
    const code = formData.get('code')?.toString().trim();
    if (!username || !code) {
      setStatusMessage('Provide both username and access code.', 'alert');
      renderAll();
      return;
    }
    const usernameMatch = username.toLowerCase() === puzzleRegistry.gate.username.toLowerCase();
    const normalizedCode = normalizeInput(code);
    const acceptedCodes = puzzleRegistry.gate.acceptedAccessCodes.map(normalizeInput);
    if (usernameMatch && acceptedCodes.includes(normalizedCode)) {
      state.gatePassed = true;
      localStorage.setItem(STORAGE_KEYS.gate, 'true');
      setStatusMessage('Identity check passed. Proceed to Act I.', 'success');
      skellyManager?.sayGlobal('onLoginSuccess');
      syncActiveSelections();
      renderAll();
    } else {
      setStatusMessage('Credentials rejected. Reconfirm the Birthday Boy intel.', 'alert');
      skellyManager?.sayGlobal('onLoginFail');
      triggerFailureFlash();
      renderAll();
    }
  });
  if (countdownExpired()) {
    card.appendChild(renderInviteCard('Countdown lapsed. Invite unlocked for all.'));
  }
  return card;
}

function renderActSwitcher() {
  const wrapper = document.createElement('div');
  wrapper.className = 'act-switcher';
  puzzleRegistry.acts.forEach((act, idx) => {
    const button = document.createElement('button');
    const unlocked = isActUnlocked(act.id, idx);
    button.textContent = act.name;
    button.disabled = !unlocked;
    if (act.id === state.activeActId) {
      button.classList.add('active');
    }
    if (!unlocked) {
      button.title = 'Unlock previous act first.';
    }
    button.addEventListener('click', () => {
      if (!unlocked) return;
      state.activeActId = act.id;
      state.activePuzzleId = act.puzzles[0].id;
      renderAll();
    });
    wrapper.appendChild(button);
  });
  return wrapper;
}

function isActUnlocked(actId, index) {
  if (!state.gatePassed) return false;
  if (index === undefined) {
    index = actOrder.indexOf(actId);
  }
  if (index <= 0) return true;
  const prevActId = actOrder[index - 1];
  return Boolean(state.meta[prevActId]?.valid);
}

function renderPuzzleSelector() {
  const act = puzzleRegistry.acts.find((a) => a.id === state.activeActId);
  const container = document.createElement('div');
  container.className = 'puzzle-selector';
  act.puzzles.forEach((puzzle) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = puzzle.marker || puzzle.index || puzzle.title;
    btn.className = 'puzzle-chip';
    if (isPuzzleSolved(puzzle.id)) {
      btn.classList.add('solved');
    }
    if (puzzle.id === state.activePuzzleId) {
      btn.classList.add('active');
    }
    btn.addEventListener('click', () => {
      state.activePuzzleId = puzzle.id;
      renderMainPanel();
    });
    container.appendChild(btn);
  });
  return container;
}

function renderActivePuzzleCard() {
  const puzzle = puzzleMap.get(state.activePuzzleId);
  const solved = isPuzzleSolved(puzzle.id);
  const card = document.createElement('div');
  card.className = 'card puzzle-card';

  const header = document.createElement('div');
  header.className = 'puzzle-head';

  const markerEl = document.createElement('div');
  markerEl.className = 'marker';
  markerEl.textContent = puzzle.marker || puzzle.index || '';
  header.appendChild(markerEl);

  const info = document.createElement('div');
  const titleEl = document.createElement('h2');
  titleEl.textContent = puzzle.title;
  info.appendChild(titleEl);

  if (puzzle.subtitle) {
    const subtitleEl = puzzle.subtitleLink ? document.createElement('a') : document.createElement('p');
    subtitleEl.className = 'puzzle-subtitle';
    subtitleEl.textContent = puzzle.subtitle;
    if (puzzle.subtitleLink) {
      subtitleEl.href = puzzle.subtitleLink;
      subtitleEl.target = '_blank';
      subtitleEl.rel = 'noopener';
    }
    info.appendChild(subtitleEl);
  }

  const promptEl = document.createElement('p');
  promptEl.textContent = puzzle.prompt;
  info.appendChild(promptEl);

  header.appendChild(info);
  card.appendChild(header);

  if (Array.isArray(puzzle.assets) && puzzle.assets.length) {
    const assetBlock = document.createElement('div');
    assetBlock.className = 'puzzle-assets';
    puzzle.assets.forEach((assetSrc) => {
      if (!assetSrc) return;
      const lower = assetSrc.toLowerCase();
      if (lower.match(/\.(png|jpe?g|gif|webp|avif|svg)$/)) {
        const figure = document.createElement('figure');
        const img = document.createElement('img');
        img.src = assetSrc;
        img.alt = `${puzzle.title} reference`;
        if (assetModal?.show) {
          figure.addEventListener('click', () => {
            assetModal.show(assetSrc, `${puzzle.title} reference`);
          });
        }
        figure.appendChild(img);
        assetBlock.appendChild(figure);
      } else {
        const link = document.createElement('a');
        link.href = assetSrc;
        link.target = '_blank';
        link.rel = 'noopener';
        link.textContent = 'Open reference asset';
        assetBlock.appendChild(link);
      }
    });
    card.appendChild(assetBlock);
  }

  if (solved) {
    const badge = document.createElement('div');
    badge.className = 'success-banner';
    badge.textContent = 'Solved. Intel logged.';
    card.appendChild(badge);
  } else {
    const form = document.createElement('form');
    form.className = 'puzzle-form';
    form.innerHTML = `
      <label>
        Submit answer
        <input type="text" name="answer" autocomplete="off" required placeholder="Type response" />
      </label>
      <button type="submit">Transmit</button>
    `;
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const value = data.get('answer');
      await handlePuzzleSubmit(puzzle, value);
      form.reset();
    });
    card.appendChild(form);
  }

  if (puzzle.metaDigit && solved) {
    const meta = document.createElement('div');
    meta.className = 'intel-note';
    meta.textContent = `Digit ${puzzle.metaDigit} logged for marker ${puzzle.marker}.`;
    card.appendChild(meta);
  }
  if (puzzle.shard && solved) {
    const shard = document.createElement('div');
    shard.className = 'intel-note';
    shard.textContent = `Shard ${puzzle.index}: “${puzzle.shard}” secured.`;
    card.appendChild(shard);
  }

  skellyManager?.setActivePuzzle(puzzle);
  return card;
}

async function handlePuzzleSubmit(puzzle, rawValue) {
  if (!rawValue) {
    setStatusMessage('Enter a response before submitting.', 'alert');
    renderMainPanel();
    return;
  }
  const normalized = normalizeInput(rawValue);
  if (!normalized) {
    setStatusMessage('Normalization stripped the answer. Try again without special characters.', 'alert');
    renderMainPanel();
    return;
  }
  const hash = await hashNormalized(normalized);
  if (puzzle.answerHashes.includes(hash)) {
    state.solved.add(puzzle.id);
    persistSolved();
    setStatusMessage(`Puzzle “${puzzle.title}” confirmed.`, 'success');
    skellyManager?.onPuzzleAttempt(puzzle.id, true);
    renderAll();
  } else {
    setStatusMessage('Response rejected. Cross-check the dossier.', 'alert');
    skellyManager?.onPuzzleAttempt(puzzle.id, false);
    triggerFailureFlash();
    renderMainPanel();
  }
}

function isPuzzleSolved(puzzleId) {
  return state.solved.has(puzzleId);
}

function getAct1Digits() {
  const act1 = puzzleRegistry.acts.find((act) => act.id === 'act1');
  const digits = {};
  act1.metaDigitsOrder.forEach((marker) => {
    const puzzle = act1.puzzles.find((p) => p.marker === marker);
    if (puzzle && isPuzzleSolved(puzzle.id) && puzzle.metaDigit) {
      digits[marker] = puzzle.metaDigit;
    }
  });
  return digits;
}

function getAct2HelperData() {
  const act = puzzleRegistry.acts.find((a) => a.id === 'act2');
  const solvedEntries = act.puzzles
    .filter((p) => isPuzzleSolved(p.id))
    .map((p) => ({
      id: p.id,
      answer: p.canonicalAnswer || p.title,
    }));
  const sorted = solvedEntries.sort((a, b) => a.answer.localeCompare(b.answer));
  const t9Digits = sorted.map((entry) => letterToT9(entry.answer[0] || ''));
  return { sorted, t9Digits };
}

function letterToT9(letter) {
  const map = {
    ABC: '2',
    DEF: '3',
    GHI: '4',
    JKL: '5',
    MNO: '6',
    PQRS: '7',
    TUV: '8',
    WXYZ: '9',
  };
  const upper = (letter || '').toUpperCase();
  const bucket = Object.keys(map).find((key) => key.includes(upper));
  return bucket ? map[bucket] : '·';
}

function getAct3ShardString() {
  const act = puzzleRegistry.acts.find((a) => a.id === 'act3');
  return act.puzzles
    .filter((p) => isPuzzleSolved(p.id) && p.shard)
    .sort((a, b) => (a.index || '').localeCompare(b.index || ''))
    .map((p) => p.shard)
    .join('');
}

function renderMetaCard() {
  const act = puzzleRegistry.acts.find((a) => a.id === state.activeActId);
  const wrapper = document.createElement('div');
  wrapper.className = 'card meta-card';
  const metaState = state.meta[state.activeActId] || { value: '', valid: false };
  wrapper.innerHTML = `
    <legend>${act.name} Meta</legend>
    <p class="transmission">${act.metaDescription}</p>
  `;

  if (act.id === 'act1') {
    const digits = document.createElement('div');
    digits.className = 'meta-digits-row';
    act.metaDigitsOrder.forEach((marker) => {
      const value = getAct1Digits()[marker] || '—';
      const cell = document.createElement('div');
      cell.className = 'digit-cell';
      cell.innerHTML = `<span>${marker}</span><strong>${value}</strong>`;
      digits.appendChild(cell);
    });
    wrapper.appendChild(digits);
  }

  if (act.id === 'act2') {
    wrapper.appendChild(renderAct2Helper());
  }

  if (act.id === 'act3') {
    wrapper.appendChild(renderAct3Helper());
  }

  const form = document.createElement('form');
  form.className = 'meta-form';
  form.innerHTML = `
    <label>
      ${act.metaSubmissionLabel}
      <input type="text" name="meta" autocomplete="off" value="${metaState.value || ''}" ${
        metaState.valid ? 'disabled' : ''
      } />
    </label>
    <button type="submit" ${metaState.valid ? 'disabled' : ''}>Submit</button>
  `;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const value = new FormData(form).get('meta');
    handleMetaSubmit(act.id, value);
  });
  if (metaState.valid) {
    const confirm = document.createElement('div');
    confirm.className = 'success-banner';
    confirm.textContent = 'Meta confirmed.';
    wrapper.appendChild(confirm);
  }
  wrapper.appendChild(form);
  return wrapper;
}

function handleMetaSubmit(actId, rawValue) {
  if (!rawValue) {
    setStatusMessage('Provide a value before submitting meta.', 'alert');
    renderMainPanel();
    return;
  }
  const normalized = normalizeInput(rawValue);
  const targetMap = {
    act1: puzzleRegistry.metaGoals.act1Target,
    act2: puzzleRegistry.metaGoals.act2Target,
    act3: puzzleRegistry.metaGoals.act3Target,
  };
  const normalizedTarget = normalizeInput(targetMap[actId] || '');
  const valid = normalized === normalizedTarget;
  state.meta[actId] = { value: rawValue.toString(), valid, timestamp: Date.now() };
  persistMeta();
  if (valid) {
    setStatusMessage(`${puzzleRegistry.acts.find((a) => a.id === actId).name} meta accepted.`, 'success');
    syncActiveSelections();
  } else {
    setStatusMessage('Meta input rejected. Cross-check unlocked intel.', 'alert');
    triggerFailureFlash();
  }
  renderAll();
}

function renderAct2Helper() {
  const { sorted, t9Digits } = getAct2HelperData();
  const helper = document.createElement('div');
  helper.className = 'act2-helper';
  const list = document.createElement('ol');
  sorted.forEach((entry) => {
    const li = document.createElement('li');
    const firstLetter = entry.answer.charAt(0) || '—';
    const digit = letterToT9(firstLetter);
    li.innerHTML = `<span>${entry.answer}</span><small>${firstLetter.toUpperCase()} → ${digit}</small>`;
    list.appendChild(li);
  });
  helper.appendChild(list);
  if (t9Digits.length) {
    const highlight = document.createElement('div');
    highlight.className = 't9-highlight';
    const digitsNeeded = puzzleRegistry.acts.find((a) => a.id === 'act2').t9Positions;
    const extracted = digitsNeeded
      .map((position) => t9Digits[position - 1] || '•')
      .join('');
    highlight.innerHTML = `<span>Digits @ positions ${digitsNeeded.join(', ')}:</span><strong>${extracted}</strong>`;
    helper.appendChild(highlight);
  }
  return helper;
}

function renderAct3Helper() {
  const helper = document.createElement('div');
  helper.className = 'act3-helper';
  const list = document.createElement('ul');
  const act = puzzleRegistry.acts.find((a) => a.id === 'act3');
  act.puzzles.forEach((puzzle) => {
    const li = document.createElement('li');
    const solved = isPuzzleSolved(puzzle.id);
    li.innerHTML = `<strong>${puzzle.index || puzzle.id}</strong> <span>${solved && puzzle.shard ? puzzle.shard : '—'}</span>`;
    list.appendChild(li);
  });
  helper.appendChild(list);
  const concatButton = document.createElement('button');
  concatButton.type = 'button';
  concatButton.className = 'secondary';
  concatButton.textContent = 'Copy concatenated shards';
  concatButton.addEventListener('click', () => {
    const shardString = getAct3ShardString();
    if (!shardString) {
      setStatusMessage('Resolve shards before copying.', 'alert');
      renderMainPanel();
      return;
    }
    if (!navigator.clipboard || !navigator.clipboard.writeText) {
      setStatusMessage(`Copy unsupported. Manual string: ${shardString}`, 'alert');
      renderMainPanel();
      return;
    }
    navigator.clipboard
      .writeText(shardString)
      .then(() => {
        setStatusMessage('Coordinate shards copied.', 'success');
        renderMainPanel();
      })
      .catch(() => {
        setStatusMessage(`Copy failed. Manually capture: ${shardString}`, 'alert');
        renderMainPanel();
      });
  });
  helper.appendChild(concatButton);
  return helper;
}

function shouldShowFinalInvite() {
  return state.meta.act1.valid && state.meta.act2.valid && state.meta.act3.valid;
}

function renderInviteCard(titleText) {
  const card = document.createElement('div');
  card.className = 'card invite-card';
  card.innerHTML = `
    <h4>Invite</h4>
    <p class="transmission">${titleText}</p>
    <ul>
      <li><strong>Time:</strong> ${puzzleRegistry.invite.time}</li>
      <li><strong>Date:</strong> ${puzzleRegistry.invite.date}</li>
      <li><strong>Coordinates:</strong> ${puzzleRegistry.invite.coords}</li>
    </ul>
  `;
  const notes = document.createElement('ul');
  notes.className = 'notes';
  puzzleRegistry.invite.notes.forEach((note) => {
    const li = document.createElement('li');
    li.textContent = note;
    notes.appendChild(li);
  });
  card.appendChild(notes);
  const mapsLink = document.createElement('a');
  mapsLink.href = `https://www.google.com/maps?q=${encodeURIComponent(puzzleRegistry.invite.coords)}`;
  mapsLink.target = '_blank';
  mapsLink.rel = 'noopener';
  mapsLink.className = 'secondary';
  mapsLink.textContent = 'Open in Maps';
  card.appendChild(mapsLink);
  return card;
}

function renderProgressPanel() {
  if (!ui.progressPanel) return;
  const panel = ui.progressPanel;
  panel.innerHTML = '';
  const header = document.createElement('h3');
  header.textContent = 'Progress';
  panel.appendChild(header);
  puzzleRegistry.acts.forEach((act, index) => {
    const solvedCount = act.puzzles.filter((p) => isPuzzleSolved(p.id)).length;
    const total = act.puzzles.length;
    const block = document.createElement('div');
    block.className = 'progress-block';
    const status = state.meta[act.id]?.valid
      ? 'Complete'
      : isActUnlocked(act.id, index)
      ? 'Active'
      : 'Locked';
    block.innerHTML = `
      <div class="progress-head">
        <span>${act.name}</span>
        <small>${status}</small>
      </div>
      <div class="progress-bar"><span style="width:${(solvedCount / total) * 100}%"></span></div>
      <div class="progress-foot">${solvedCount}/${total} puzzles solved</div>
    `;
    panel.appendChild(block);
  });
}

function renderIntelPanel() {
  if (!ui.intelPanel) return;
  const panel = ui.intelPanel;
  panel.innerHTML = '';
  const header = document.createElement('h3');
  header.textContent = 'Intel Log';
  panel.appendChild(header);

  const act1Digits = getAct1Digits();
  const digitsCard = document.createElement('div');
  digitsCard.className = 'intel-card-section';
  digitsCard.innerHTML = '<h4>Act I digits</h4>';
  const digitList = document.createElement('ul');
  puzzleRegistry.acts
    .find((a) => a.id === 'act1')
    .metaDigitsOrder.forEach((marker) => {
      const li = document.createElement('li');
      li.textContent = `${marker}: ${act1Digits[marker] || '—'}`;
      digitList.appendChild(li);
    });
  digitsCard.appendChild(digitList);
    panel.appendChild(digitsCard);

  const act2Card = document.createElement('div');
  act2Card.className = 'intel-card-section';
  act2Card.innerHTML = '<h4>Act II T9 window</h4>';
  const helperData = getAct2HelperData();
  const digitsNeeded = puzzleRegistry.acts.find((a) => a.id === 'act2').t9Positions;
  const summary = document.createElement('p');
  const extracted = digitsNeeded
    .map((pos) => helperData.t9Digits[pos - 1] || '•')
    .join('');
  summary.innerHTML = `<span>Digits:</span> <strong>${extracted}</strong>`;
  act2Card.appendChild(summary);
  panel.appendChild(act2Card);

  const act3Card = document.createElement('div');
  act3Card.className = 'intel-card-section';
  act3Card.innerHTML = '<h4>Act III shards</h4>';
  const shardList = document.createElement('ul');
  puzzleRegistry.acts
    .find((a) => a.id === 'act3')
    .puzzles.forEach((p) => {
      const li = document.createElement('li');
      li.textContent = `${p.index || p.id}: ${isPuzzleSolved(p.id) && p.shard ? p.shard : '—'}`;
      shardList.appendChild(li);
    });
  act3Card.appendChild(shardList);
  panel.appendChild(act3Card);

  if (countdownExpired() && !shouldShowFinalInvite()) {
    panel.appendChild(renderInviteCard('Timer lapsed. Share with all operatives.'));
  }
}

function triggerFailureFlash() {
  const body = document.body;
  if (!body) return;
  body.classList.add('alert-flash');
  syncMatrixColorFromCSS();
  window.dispatchEvent(new CustomEvent('skull-alert', { detail: { active: true } }));
  if (flashTimeoutId) {
    clearTimeout(flashTimeoutId);
  }
  flashTimeoutId = setTimeout(() => {
    body.classList.remove('alert-flash');
    syncMatrixColorFromCSS();
    window.dispatchEvent(new CustomEvent('skull-alert', { detail: { active: false } }));
  }, FLASH_DURATION_MS);
}

function syncMatrixColorFromCSS() {
  const target = document.body || document.documentElement;
  if (!target) return;
  const value = getComputedStyle(target).getPropertyValue('--matrix-rain-color').trim();
  matrixState.color = value || DEFAULT_MATRIX_COLOR;
}

// Matrix background effects reused from earlier build
function initMatrix() {
  const canvas = document.getElementById('matrixCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let drops = [];
  let fontSize = 18;

  function configureMatrix() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    fontSize = Math.max(16, Math.floor(window.innerWidth / 80));
    const columns = Math.floor(canvas.width / fontSize);
    drops = Array.from({ length: columns }, () => Math.floor(Math.random() * canvas.height / fontSize));
    ctx.font = `${fontSize}px "Courier New", monospace`;
  }

  function drawMatrix() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = matrixState.color || DEFAULT_MATRIX_COLOR;
    drops.forEach((drop, index) => {
      const text = Math.floor(Math.random() * 10).toString();
      const x = index * fontSize;
      const y = drop * fontSize;
      ctx.fillText(text, x, y);
      if (y > canvas.height && Math.random() > 0.975) {
        drops[index] = 0;
      }
      drops[index]++;
    });
  }

  configureMatrix();
  syncMatrixColorFromCSS();
  setInterval(drawMatrix, 55);
  window.addEventListener('resize', configureMatrix);
}
