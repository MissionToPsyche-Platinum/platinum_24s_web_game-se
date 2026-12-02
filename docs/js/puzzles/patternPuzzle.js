import { solvePuzzle } from "../gameController.js";
import { isPatternPuzzleSolved } from "./winConditions.js";
import {
    DIFFICULTY_CONFIG,
    clampIndex,
    createPattern,
    getDifficultyConfig,
    isCorrectStep,
    isRoundComplete,
    nextPatternLength,
    nextTileIndex,
} from "./patternPuzzleModel.js";

const COLORS = ["red", "blue", "green", "yellow"];
const COLOR_TONES_HZ = [329.63, 392.0, 261.63, 440.0]; // E4, G4, C4, A4
const POPUP_IDS = [
    "settingsPopUp",
    "puzzleHelpPopUp",
    "menuConfirmPopUp",
    "exitPopUp",
    "resetSettingsPopUp",
];

let activeKeyHandler = null;

const TILE_DEFS = [
   { color: "red", icon: "asteroid.png", label: "asteroid", number: 1 },
   { color: "blue", icon: "spacecraft.png", label: "spacecraft", number: 2 },
   { color: "green", icon: "falcon.png", label: "Falcon launch vehicle", number: 3 },
   { color: "yellow", icon: "Psyche-ion-thruster.png", label: "ion thruster", number: 4 },
];

function tileShapeMarkup({ icon }) {
   return `<span class="pattern-tile-icon" aria-hidden="true">
       <img class="pattern-tile-icon-img" src="./images/pattern/${icon}" alt="">
   </span>`;
}

function difficultyFromSettings() {
   const settings = window.getPyscheSettings?.();
   return getDifficultyConfig(settings?.difficulty);
}

export function startPatternPuzzle({ containerID }) {
   const config = difficultyFromSettings();
   const difficultyLabel = config === DIFFICULTY_CONFIG.challenge ? "Challenge" : "Normal";

   containerID.innerHTML = `
       <div id="pattern-puzzle-layout">
           <header>
               <h2 class="puzzle-title">Pattern Puzzle</h2>
               <p id="pattern-status" role="status" aria-live="polite" aria-atomic="true">Watch the pattern, then repeat it.</p>
               <p id="pattern-mode">Mode: ${difficultyLabel}. Change this in Settings → Difficulty for timed runs.</p>
           </header>
           <p id="pattern-a11y-hint" class="pattern-hint">
               Watch the tiles light up, then repeat them in order. Click a tile, or press 1–4
               (1 asteroid, 2 spacecraft, 3 Falcon, 4 ion thruster).
           </p>
           <div id="pattern-pad" role="group" aria-label="Pattern tiles" aria-describedby="pattern-a11y-hint">
               ${TILE_DEFS.map((tile, index) => `
                   <button
                       type="button"
                       class="pattern-tile pattern-tile--${tile.color}"
                       data-index="${index}"
                       aria-label="${tile.color} tile, ${tile.label}, number ${tile.number}"
                       aria-keyshortcuts="${tile.number}"
                   >${tileShapeMarkup(tile)}</button>
               `).join("")}
           </div>
           <button id="pattern-replay" class="pattern-replay" type="button">Replay Pattern</button>
       </div>
   `;

   const statusEl = containerID.querySelector("#pattern-status");
   const replayButton = containerID.querySelector("#pattern-replay");
   const tiles = containerID.querySelectorAll(".pattern-tile");

   let currentLength = config.startLength;
   let pattern = createPattern(currentLength);
   let userInput = [];
   let acceptingInput = false;
   let focusedIndex = 0;

    // Audio (simple WebAudio tones; gated by Settings -> Sound effects)
   let audioCtx = null;
   function soundEnabled() {
       return window.getPyscheSettings?.()?.soundEnabled ?? true;
   }

   function soundVolume() {
       const vol = window.getPyscheSettings?.()?.soundVolume;
       return Number.isFinite(vol) ? Math.min(1, Math.max(0, vol)) : 1;
   }

   function ensureAudio() {
       if (audioCtx || !soundEnabled()) return audioCtx;
       const Ctx = window.AudioContext || window.webkitAudioContext;
       if (!Ctx) return null;
       audioCtx = new Ctx();
       return audioCtx;
   }

   function playToneForIndex(index, { type = "press" } = {}) {
       if (!soundEnabled()) return;
       const vol = soundVolume();
       if (vol <= 0) return;
       const ctx = ensureAudio();
       if (!ctx) return;

       // Some browsers require a user gesture to start audio.
       if (ctx.state === "suspended") ctx.resume().catch(() => {});

       const now = ctx.currentTime;
       const osc = ctx.createOscillator();
       const gain = ctx.createGain();

       const base = COLOR_TONES_HZ[index] ?? 440.0;
       const freq = type === "wrong" ? 140.0 : type === "correct" ? base * 1.25 : base;
       const dur = type === "wrong" ? 0.12 : 0.08;
       const peak = (type === "wrong" ? 0.18 : 0.12) * vol;

       osc.type = type === "wrong" ? "sawtooth" : "sine";
       osc.frequency.setValueAtTime(freq, now);

       gain.gain.setValueAtTime(0.0001, now);
       gain.gain.exponentialRampToValueAtTime(Math.max(0.0001, peak), now + 0.01);
       gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

       osc.connect(gain);
       gain.connect(ctx.destination);
       osc.start(now);
       osc.stop(now + dur + 0.02);
   }


   function showTileFeedback(tile, kind) {
       if (!tile) return;
       tile.classList.remove(
           "pattern-tile--pressed",
           "pattern-tile--correct",
           "pattern-tile--wrong",
       );
       tile.classList.add("pattern-tile--pressed");
       if (kind === "correct") tile.classList.add("pattern-tile--correct");
       if (kind === "wrong") tile.classList.add("pattern-tile--wrong");
       const pressedClass = "pattern-tile--pressed";
       const resultClass = kind === "correct"
           ? "pattern-tile--correct"
           : kind === "wrong"
               ? "pattern-tile--wrong"
               : null;
       setTimeout(() => {
           tile.classList.remove(pressedClass);
           if (resultClass) tile.classList.remove(resultClass);
       }, 220);
   }
    function setTilesDisabled(disabled) {
       tiles.forEach((t) => {
           t.disabled = disabled;
           if (disabled) t.classList.add("pattern-tile--disabled");
           else t.classList.remove("pattern-tile--disabled");
       });
   }


   function focusTile(i) {
       focusedIndex = clampIndex(i, tiles.length);
       const t = tiles[focusedIndex];
       if (t && !t.disabled) t.focus({ preventScroll: true });
   }

	let isPlayingPattern = false;

	async function showPattern() {
	   if (isPlayingPattern) return;
	   isPlayingPattern = true;
       acceptingInput = false;
       setTilesDisabled(true);
       userInput = [];
       setStatus(`Memorize ${currentLength} colors.`);
       for (const index of pattern) {
           await flashTile(index);
       }
       setStatus("Your turn — repeat the pattern.");
       acceptingInput = true;
       setTilesDisabled(false);
       focusTile(focusedIndex);
	   isPlayingPattern = false;
   }

   function setStatus(message) {
       if (statusEl) statusEl.textContent = message;
   }

   function flashTile(index) {
       return new Promise((resolve) => {
           const tile = tiles[index];
           if (!tile) {
               resolve();
               return;
           }

           tile.classList.add("pattern-tile--playback");
           setTimeout(() => {
               tile.classList.remove("pattern-tile--playback");
               setTimeout(resolve, config.gapMs);
           }, config.flashMs);
       });
   }

   let stepLock = false;

   function pressTile(index) {
       if (!acceptingInput || stepLock || isPlayingPattern) return;

       const tile = tiles[index];
       if (!tile || tile.disabled) return;

       stepLock = true;
       focusTile(index);
       playToneForIndex(index, { type: "press" });
       showTileFeedback(tile, "press");
       userInput.push(index);

       if (!isCorrectStep(userInput, pattern)) {
           playToneForIndex(index, { type: "wrong" });
           showTileFeedback(tile, "wrong");
           setStatus("Incorrect pattern. Try this round again.");
           acceptingInput = false;
           setTilesDisabled(true);
           stepLock = false;
           setTimeout(showPattern, 1300);
           return;
       }

       showTileFeedback(tile, "correct");

       if (isRoundComplete(userInput, pattern)) {
           if (isPatternPuzzleSolved(userInput, pattern, config.maxLength)) {
               playToneForIndex(index, { type: "correct" });
               setStatus("Great memory! Pattern solved.");
               acceptingInput = false;
               stepLock = false;
               solvePuzzle();
               return;
           }

           currentLength = nextPatternLength(currentLength, config.maxLength);
           pattern = createPattern(currentLength, COLORS.length);
           playToneForIndex(index, { type: "correct" });
           setStatus("Correct! Next pattern is longer.");
           acceptingInput = false;
           setTilesDisabled(true);
           stepLock = false;
           setTimeout(showPattern, 900);
           return;
       }

       stepLock = false;
   }

   function isPopupOpen() {
       return POPUP_IDS.some((id) => {
           const popup = document.getElementById(id);
           return popup && getComputedStyle(popup).display !== "none";
       });
   }

   function onTileClick(event) {
       const index = Number(event.currentTarget?.dataset.index);
       if (Number.isNaN(index)) return;
       pressTile(index);
   }

   function onKeyDown(e) {
       if (!containerID.isConnected || !containerID.querySelector("#pattern-pad")) return;
       if (window.isGamePaused?.() || isPopupOpen()) return;

       const target = e.target;
       if (target instanceof Element &&
           (target.closest("input, textarea, select") || target.isContentEditable)) {
           return;
       }

       if (e.key === "r" || e.key === "R") {
           e.preventDefault();
           showPattern();
           return;
       }

       const numberIndex = ["1", "2", "3", "4"].indexOf(e.key);
       if (numberIndex !== -1) {
           e.preventDefault();
           pressTile(numberIndex);
           return;
       }

       if (e.key.startsWith("Arrow")) {
           e.preventDefault();
           focusTile(nextTileIndex(focusedIndex, e.key, tiles.length));
           return;
       }

       if (e.key === "Enter" || e.key === " ") {
           e.preventDefault();
           pressTile(focusedIndex);
       }
   }

   function updateFocusedIndexFromEvent(e) {
       const idx = Number(e.currentTarget?.dataset.index);
       if (!Number.isNaN(idx)) focusedIndex = idx;
   }

   tiles.forEach((tile) => {
       tile.addEventListener("click", onTileClick);
       tile.addEventListener("focus", updateFocusedIndexFromEvent);
   });

   replayButton?.addEventListener("click", showPattern);

   if (activeKeyHandler) {
       document.removeEventListener("keydown", activeKeyHandler);
   }
   activeKeyHandler = onKeyDown;
   document.addEventListener("keydown", activeKeyHandler);
   showPattern();
}
