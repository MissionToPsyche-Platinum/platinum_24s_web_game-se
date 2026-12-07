 //Import files for name creation
import { firstNames } from "./leaderboardNames.js";
import { lastNames } from "./leaderboardNames.js";
import "./uiSounds.js";

//Constant values
const LS = {
  displayName: "pysche_settings_display_name",
  timer: "pysche_settings_show_timer",
  hints: "pysche_settings_hints",
  motion: "pysche_settings_reduced_motion",
  colorBlind: "pysche_settings_color_blind",
  diff: "pysche_settings_difficulty",
  sound: "pysche_settings_sound",
  music: "pysche_settings_music",
  soundVolume: "pysche_settings_sound_volume",
  musicVolume: "pysche_settings_music_volume",
};

const mainMenu = document.getElementById("main-menu");
const leaderBoardPopUp = document.getElementById("leaderBoardPopUp");
const gameScreen = document.getElementById("puzzle-screen");
const startButton = document.getElementById("start");
const backToMenuButtons = document.querySelectorAll(".back-to-menu");
const clearLeaderboardButton = document.getElementById("clearLeaderboard");
const nameCreationScreen = document.getElementById("nameCreationScreen");
const overlays = document.querySelectorAll(".overlay");
let firstName = "";
let lastName = "";
const firstNameDisplay = document.getElementById("firstNameDisplay");
const firstNameMenu = document.getElementById("firstNameDropdown");
const firstNameButton = document.getElementById("firstNameDropdownButton");
const lastNameDisplay = document.getElementById("lastNameDisplay");
const lastNameMenu = document.getElementById("lastNameDropdown");
const lastNameButton = document.getElementById("lastNameDropdownButton");
const okayButton = document.getElementById("okayButton");
const emptyNameScreen = document.getElementById("emptyNameScreen");
const beginGameButton = document.getElementById("beginGame");
const leaderBoardButton = document.getElementById("leaderboard");
const instructionsButton = document.getElementById("instructions");
const instructionsPopUp = document.getElementById("instructionsPopUp");
const settingsButton = document.getElementById("settings");
const settingsPopUp = document.getElementById("settingsPopUp");
const closeSettingsButton = document.getElementById("closeSettings");
const soundEffectsToggle = document.getElementById("soundEffectsToggle");
const backgroundMusicToggle = document.getElementById("backgroundMusicToggle");
const resetSettingsButton = document.getElementById("resetSettings");
const settingSound = document.getElementById("settingSound");
const settingMusic = document.getElementById("settingMusic");
const settingSoundVolume = document.getElementById("settingSoundVolume");
const settingMusicVolume = document.getElementById("settingMusicVolume");
const settingSoundVolumeValue = document.getElementById("settingSoundVolumeValue");
const settingMusicVolumeValue = document.getElementById("settingMusicVolumeValue");
const DEFAULT_SOUND_VOLUME = 100;
const DEFAULT_MUSIC_VOLUME = 35;
const backgroundMusic = document.getElementById("background-music");
if (backgroundMusic) {
  backgroundMusic.loop = true;
  backgroundMusic.volume = DEFAULT_MUSIC_VOLUME / 100;
}

function clampPercent(value, fallback) {
  if (value === null || value === undefined || value === "") return fallback;
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(100, Math.max(0, Math.round(n)));
}

function sliderPercent(el, fallback) {
  return clampPercent(el?.value, fallback);
}

function sliderVolume(el, fallbackPercent) {
  return sliderPercent(el, fallbackPercent) / 100;
}

function syncVolumeLabels() {
  if (settingSoundVolumeValue) {
    settingSoundVolumeValue.textContent = String(sliderPercent(settingSoundVolume, DEFAULT_SOUND_VOLUME));
  }
  if (settingMusicVolumeValue) {
    settingMusicVolumeValue.textContent = String(sliderPercent(settingMusicVolume, DEFAULT_MUSIC_VOLUME));
  }
}

function persistAudioControls() {
  if (settingSound) localStorage.setItem(LS.sound, String(settingSound.checked));
  if (settingMusic) localStorage.setItem(LS.music, String(settingMusic.checked));
  if (settingSoundVolume) {
    localStorage.setItem(
      LS.soundVolume,
      String(sliderPercent(settingSoundVolume, DEFAULT_SOUND_VOLUME)),
    );
  }
  if (settingMusicVolume) {
    localStorage.setItem(
      LS.musicVolume,
      String(sliderPercent(settingMusicVolume, DEFAULT_MUSIC_VOLUME)),
    );
  }
  updateAudioSettings();
}

function updateAudioSettings() {
  const musicOn = !!settingMusic?.checked;
  const musicVolume = sliderVolume(settingMusicVolume, DEFAULT_MUSIC_VOLUME);
  syncVolumeLabels();
  window.gameAudioSettings = {
    soundEffectsEnabled: !!settingSound?.checked,
    backgroundMusicEnabled: musicOn,
    soundVolume: sliderVolume(settingSoundVolume, DEFAULT_SOUND_VOLUME),
    musicVolume,
  };
  if (!backgroundMusic) return;
  backgroundMusic.volume = musicVolume;
  if (musicOn) {
    const playPromise = backgroundMusic.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {});
    }
  } else {
    backgroundMusic.pause();
  }
}
const settingDisplayName = document.getElementById("settingDisplayName");
const settingShowTimer = document.getElementById("settingShowTimer");
const currentScore = document.getElementById("currentScore");
const settingHints = document.getElementById("settingHints");
const puzzleHelpButton = document.getElementById("puzzle-help");
const settingReducedMotion = document.getElementById("settingReducedMotion");
const settingColorBlind = document.getElementById("settingColorBlind");
const settingDifficulty = document.getElementById("settingDifficulty");
const runTimerDisplay = document.getElementById("run-timer-display");
const runTimerEl = document.getElementById("run-timer");
const creditsButton = document.getElementById("credits");
const creditsPopUp = document.getElementById("creditsPopUp");
const exitScreen = document.getElementById("exit-screen");
const exitReturnMenuButton = document.getElementById("exit-return-menu");
const exitCloseTabButton = document.getElementById("exit-close-tab");
const winScreen = document.getElementById("win-screen");
const winPlayerName = document.getElementById("win-player-name");
const winPuzzlesSolved = document.getElementById("win-puzzles-solved");
const winMissionTime = document.getElementById("win-mission-time");
const winPlayAgainButton = document.getElementById("win-play-again");
const winLeaderboardButton = document.getElementById("win-leaderboard");
const winReturnMenuButton = document.getElementById("win-return-menu");
const LEADERBOARD_KEY = "pysche_leaderboard";
const LEADERBOARD_PLACE_IDS = [
  "firstPlace",
  "secondPlace",
  "thirdPlace",
  "fourthPlace",
  "fifthPlace",
];

const exitButton = document.getElementById("exit");
const exitPopUp = document.getElementById("exitPopUp");
const cancelExitButton = document.getElementById("cancelExit");
const confirmExitButton = document.getElementById("confirmExit");
const menuConfirmPopUp = document.getElementById("menuConfirmPopUp");
const cancelMenuReturnButton = document.getElementById("cancelMenuReturn");
const confirmMenuReturnButton = document.getElementById("confirmMenuReturn");
const puzzleHelpPopUp = document.getElementById("puzzleHelpPopUp");
const resetSettingsPopUp = document.getElementById("resetSettingsPopUp");
const cancelResetSettingsButton = document.getElementById("cancelResetSettings");
const confirmResetSettingsButton = document.getElementById("confirmResetSettings");

// Event listeners for buttons
document.addEventListener("DOMContentLoaded", () => {
startButton.addEventListener("click", function() {
  startNameCreation();
  showOverlay();
  updateAudioSettings();
});
firstNameButton.addEventListener("click", function(event) {
  event.stopPropagation();
  closeNameDropdowns("first");
  firstNameMenu.classList.remove("fold");
  firstNameMenu.classList.add("show");
});
lastNameButton.addEventListener("click", function(event) {
  event.stopPropagation();
  closeNameDropdowns("last");
  lastNameMenu.classList.remove("fold");
  lastNameMenu.classList.add("show");
});
okayButton.addEventListener("click", startNameCreation);
backToMenuButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.closest("#puzzle-screen")) {
      openMenuConfirm();
      return;
    }
    backToMenu();
  });
});
beginGameButton.addEventListener("click", function() {
  if(firstName === "" || lastName === "") {
    displayEmptyNameSelection();
  } else {
    startPuzzle();
    updateAudioSettings();
  }
});
leaderBoardButton.addEventListener("click", startLeaderBoard);
instructionsButton.addEventListener("click", startInstructions);
creditsButton.addEventListener("click", startCredits);
clearLeaderboardButton.addEventListener("click", clearLeaderboard);

let runTimerInterval = null;
let runActive = false;
let runTimerIsRunning = false;
let runTimerElapsedMs = 0;
let runTimerSegmentStart = 0;
let timerHold = false;
let playerPaused = false;


function applyReducedMotion() {
  if (settingReducedMotion) {
    document.documentElement.classList.toggle(
      "pysche-reduced-motion",
      settingReducedMotion.checked
    );
  }
}

function applyColorBlindMode() {
  if (settingColorBlind) {
    document.documentElement.classList.toggle(
      "pysche-color-blind",
      settingColorBlind.checked
    );
  }
}

function applyDisabledHints() {
  if(!settingHints.checked) {
    puzzleHelpButton.disabled = true;
  } else {
    puzzleHelpButton.disabled = false;
  }
}

function clearLeaderboard() {
  localStorage.removeItem(LEADERBOARD_KEY);
  LEADERBOARD_PLACE_IDS.forEach((id, index) => {
    const element = document.getElementById(id);
    if (element) {
      element.textContent = `${index + 1}.`;
    }
  });
}

function setProfileNameDisplay(name) {
  if (settingDisplayName) settingDisplayName.textContent = name;
}

function loadGameplaySettings() {
  if (settingDisplayName) {
    const stored = localStorage.getItem(LS.displayName);
    setProfileNameDisplay(
      stored === null ? `${firstName} ${lastName}`.trim() : stored,
    );
  }
  if (settingSound)
    settingSound.checked = localStorage.getItem(LS.sound) !== "false";
  if (settingMusic)
    settingMusic.checked = localStorage.getItem(LS.music) !== "false";
  if (settingSoundVolume) {
    settingSoundVolume.value = String(
      clampPercent(localStorage.getItem(LS.soundVolume), DEFAULT_SOUND_VOLUME),
    );
  }
  if (settingMusicVolume) {
    settingMusicVolume.value = String(
      clampPercent(localStorage.getItem(LS.musicVolume), DEFAULT_MUSIC_VOLUME),
    );
  }
  syncVolumeLabels();
  if (settingShowTimer)
    settingShowTimer.checked = localStorage.getItem(LS.timer) !== "false";
  if (settingHints)
    settingHints.checked = localStorage.getItem(LS.hints) !== "false";
  if (settingReducedMotion)
    settingReducedMotion.checked = localStorage.getItem(LS.motion) === "true";
  if (settingColorBlind)
    settingColorBlind.checked = localStorage.getItem(LS.colorBlind) === "true";
  if (settingDifficulty) {
    const d = localStorage.getItem(LS.diff);
    settingDifficulty.value =
      d === "challenge" || d === "normal" ? d : "normal";
  }
  applyReducedMotion();
  applyColorBlindMode();
  applyDisabledHints();
}

function resetSettingsToDefaults() {
  Object.values(LS).forEach((k) => localStorage.removeItem(k));
  firstName = "";
  lastName = "";
  sessionStorage.removeItem("firstName");
  sessionStorage.removeItem("lastName");
  if (firstNameDisplay) firstNameDisplay.textContent = "";
  if (lastNameDisplay) lastNameDisplay.textContent = "";
  const playerNameDisplay = document.getElementById("playerNameDisplay");
  if (playerNameDisplay) playerNameDisplay.textContent = "";
  setProfileNameDisplay("");
  if (settingSound) settingSound.checked = true;
  if (settingMusic) settingMusic.checked = true;
  if (settingSoundVolume) settingSoundVolume.value = String(DEFAULT_SOUND_VOLUME);
  if (settingMusicVolume) settingMusicVolume.value = String(DEFAULT_MUSIC_VOLUME);
  loadGameplaySettings();
  updateAudioSettings();
}

function formatRunTime(ms) {
  const totalSec = Math.floor(ms / 1000);
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function getRunTimerMs() {
  if (runTimerIsRunning) {
    return runTimerElapsedMs + (Date.now() - runTimerSegmentStart);
  }
  return runTimerElapsedMs;
}

function applyTimerVisibility() {
  if (!runTimerDisplay) return;
  const showTimer = !settingShowTimer || settingShowTimer.checked;
  runTimerDisplay.style.display = showTimer && runActive ? "block" : "none";
}

function updateRunTimerDisplay() {
  if (runTimerEl) runTimerEl.textContent = formatRunTime(getRunTimerMs());
}

function stopRunTimerTick() {
  if (runTimerInterval !== null) {
    clearInterval(runTimerInterval);
    runTimerInterval = null;
  }
}

function startRunTimerTick() {
  stopRunTimerTick();
  applyTimerVisibility();
  updateRunTimerDisplay();
  runTimerInterval = setInterval(updateRunTimerDisplay, 250);
}

function pauseRunTimer() {
  if (!runActive) return;
  if (runTimerIsRunning) {
    runTimerElapsedMs = getRunTimerMs();
    runTimerIsRunning = false;
  }
  stopRunTimerTick();
  updateRunTimerDisplay();
}

function resumeRunTimer() {
  if (!runActive || timerHold || playerPaused ||
      runTimerIsRunning || document.hidden ||
      settingsPopUp?.style.display === "block" ||
      exitPopUp?.style.display === "block" ||
      menuConfirmPopUp?.style.display === "block" ||
      puzzleHelpPopUp?.style.display === "block") return;
  runTimerSegmentStart = Date.now();
  runTimerIsRunning = true;
  startRunTimerTick();
}

function holdRunTimer() {
  if (!runActive) return;
  timerHold = true;
  pauseRunTimer();
}

function releaseRunTimerHold() {
  timerHold = false;
  resumeRunTimer();
}

function stopRunTimer() {
  if (runTimerIsRunning) {
    runTimerElapsedMs = getRunTimerMs();
    runTimerIsRunning = false;
  }
  runActive = false;
  timerHold = false;
  clearPlayerPaused();
  stopRunTimerTick();
  updateRunTimerDisplay();
  applyTimerVisibility();
}

function startRunTimer() {
  stopRunTimerTick();
  runActive = true;
  timerHold = false;
  clearPlayerPaused();
  runTimerElapsedMs = 0;
  runTimerSegmentStart = Date.now();
  runTimerIsRunning = true;
  applyTimerVisibility();
  if (!runTimerDisplay || !runTimerEl) return;
  startRunTimerTick();
}

function applyPauseUi() {
  gameScreen?.classList.toggle("is-paused", playerPaused);
  const settingsBtn = document.getElementById("in-game-settings");
  if (settingsBtn) settingsBtn.disabled = playerPaused;
  const overlay = document.getElementById("game-paused-overlay");
  if (overlay) overlay.setAttribute("aria-hidden", playerPaused ? "false" : "true");
  const pauseBtn = document.getElementById("in-game-pause");
  if (pauseBtn) {
    pauseBtn.classList.toggle("is-paused", playerPaused);
    pauseBtn.setAttribute("aria-label", playerPaused ? "Resume" : "Pause");
    pauseBtn.setAttribute("title", playerPaused ? "Resume" : "Pause");
    pauseBtn.setAttribute("aria-pressed", playerPaused ? "true" : "false");
  }
}

function clearPlayerPaused() {
  playerPaused = false;
  applyPauseUi();
}

function setPlayerPaused(paused) {
  playerPaused = Boolean(paused) && runActive && gameScreen?.style.display === "block";
  applyPauseUi();
  if (playerPaused) pauseRunTimer();
  else resumeRunTimer();
}

function togglePlayerPaused() {
  if (!runActive || gameScreen?.style.display !== "block") return;
  if (settingsPopUp?.style.display === "block") return;
  setPlayerPaused(!playerPaused);
}

function hideWinScreen() {
  if (winScreen) winScreen.style.display = "none";
}

function loadLeaderboard() {
  try {
    const parsed = JSON.parse(localStorage.getItem(LEADERBOARD_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLeaderboardEntry(name, timeMs, score) {
  const scores = loadLeaderboard();
  scores.push({ name, timeMs, score });
  scores.sort((a, b) => a.timeMs - b.timeMs);
  localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(scores.slice(0, 5)));
}

function renderLeaderboard() {
  const scores = loadLeaderboard();
  LEADERBOARD_PLACE_IDS.forEach((id, i) => {
    const el = document.getElementById(id);
    if (!el) return;
    const entry = scores[i];
    el.textContent = entry
      ? `${i + 1}. ${entry.name} — ${formatRunTime(entry.timeMs)} - ${entry.score}`
      : `${i + 1}.`;
  });
}

function showWinScreen({ playerName, puzzlesSolved } = {}) {
  stopRunTimer();
  closeExitConfirm();
  closeSettings();

  mainMenu.style.display = "none";
  gameScreen.style.display = "none";
  leaderBoardPopUp.style.display = "none";
  instructionsPopUp.style.display = "none";
  nameCreationScreen.style.display = "none";
  creditsPopUp.style.display = "none";
  if (exitScreen) exitScreen.style.display = "none";

  const name = playerName?.trim() || "Astronaut";
  const timeMs = getRunTimerMs();
  const score = currentScore.textContent;
  if (winPlayerName) winPlayerName.textContent = name;
  if (winPuzzlesSolved) winPuzzlesSolved.textContent = String(puzzlesSolved ?? 0);
  if (winMissionTime) winMissionTime.textContent = formatRunTime(timeMs);
  saveLeaderboardEntry(name, timeMs, score);
  if (winScreen) winScreen.style.display = "flex";
}

function playAgainFromWinScreen() {
  hideWinScreen();
  closeExitConfirm();
  closeSettings();
  document.getElementById("playerNameDisplay").textContent = firstName + " " + lastName;
  mainMenu.style.display = "none";
  gameScreen.style.display = "block";
  nameCreationScreen.style.display = "none";
  loadGameplaySettings();
  startRunTimer();
  hideOverlay();
  window.onWinPlayAgain?.();
}


if (settingsButton && settingsPopUp && closeSettingsButton) {
  settingsButton.addEventListener("click", () => openSettings({ liveSafe: false }));
  closeSettingsButton.addEventListener("click", closeSettings);
  document.getElementById("in-game-settings")?.addEventListener("click", () => {
    openSettings({ liveSafe: true });
  });
  document.getElementById("in-game-pause")?.addEventListener("click", togglePlayerPaused);
  document.getElementById("resume-game")?.addEventListener("click", () => setPlayerPaused(false));
  document.getElementById("restart-run")?.addEventListener("click", () => {
    closeOtherMenuScreens();
    setPlayerPaused(false);
    startRunTimer();
    window.onWinPlayAgain?.();
  });
  if (resetSettingsButton) {
    resetSettingsButton.addEventListener("click", openResetSettingsConfirm);
  }
  if (settingDisplayName) {
    settingDisplayName.addEventListener("blur", () => {
      localStorage.setItem(LS.displayName, settingDisplayName.value.trim());
    });
    settingDisplayName.addEventListener("keydown", (e) => {
      if (e.key === "Enter") settingDisplayName.blur();
    });
  }
  settingsPopUp.addEventListener("change", (e) => {
    const t = e.target;
    if (t === settingSound || t === settingMusic || t === settingSoundVolume || t === settingMusicVolume) {
      persistAudioControls();
    } else if (t === settingShowTimer) {
      localStorage.setItem(LS.timer, String(t.checked));
      applyTimerVisibility();
    } else if (t === settingHints) {
      localStorage.setItem(LS.hints, String(t.checked));
      applyDisabledHints();
    } else if (t === settingReducedMotion) {
      localStorage.setItem(LS.motion, String(t.checked));
      applyReducedMotion();
    } else if (t === settingColorBlind) {
      localStorage.setItem(LS.colorBlind, String(t.checked));
      applyColorBlindMode();
    } else if (t === settingDifficulty)
      localStorage.setItem(LS.diff, t.value);
  });
}

// Taiga Task #299: Duplicate settings listeners removed.
settingSoundVolume?.addEventListener("input", persistAudioControls);
settingMusicVolume?.addEventListener("input", persistAudioControls);

loadGameplaySettings();
updateAudioSettings();

if (exitButton && exitPopUp && cancelExitButton && confirmExitButton) {
  exitButton.addEventListener("click", openExitConfirm);
  cancelExitButton.addEventListener("click", closeExitConfirm);
  confirmExitButton.addEventListener("click", confirmExitGame);
}
if (resetSettingsPopUp && cancelResetSettingsButton && confirmResetSettingsButton) {
  cancelResetSettingsButton.addEventListener("click", closeResetSettingsConfirm);
  confirmResetSettingsButton.addEventListener("click", () => {
    resetSettingsToDefaults();
    closeResetSettingsConfirm();
  });
}
if (menuConfirmPopUp && cancelMenuReturnButton && confirmMenuReturnButton) {
  cancelMenuReturnButton.addEventListener("click", closeMenuConfirm);
  confirmMenuReturnButton.addEventListener("click", () => {
    closeMenuConfirm();
    backToMenu();
  });
}
if (exitReturnMenuButton) {
  exitReturnMenuButton.addEventListener("click", backToMenu);
}
if (exitCloseTabButton) {
  exitCloseTabButton.addEventListener("click", tryCloseTabFromExitScreen);
}
if (winPlayAgainButton) {
  winPlayAgainButton.addEventListener("click", playAgainFromWinScreen);
}
if (winLeaderboardButton) {
  winLeaderboardButton.addEventListener("click", startLeaderBoard);
}
if (winReturnMenuButton) {
  winReturnMenuButton.addEventListener("click", backToMenu);
}
loadGameplaySettings();

//Resets the screen back to the main menu
function backToMenu() {
  stopRunTimer();
  window.cancelPuzzleBreak?.();
  closeExitConfirm();
  closeMenuConfirm();
  if (puzzleHelpPopUp) puzzleHelpPopUp.style.display = "none";
  closeSettings();
  hideOverlay();
  hideWinScreen();
  gameScreen.style.display = "none";
  leaderBoardPopUp.style.display = "none";
  instructionsPopUp.style.display = "none";
  nameCreationScreen.style.display = "none";
  creditsPopUp.style.display = "none";
  if (exitScreen) exitScreen.style.display = "none";
  mainMenu.style.display = "";
}


//Loads the puzzle screen
function startPuzzle() {
  closeExitConfirm();
  closeSettings();
  hideWinScreen();
  document.getElementById("playerNameDisplay").textContent = firstName + " " + lastName;
  mainMenu.style.display = "none";
  gameScreen.style.display = "block";
  nameCreationScreen.style.display = "none";
  loadGameplaySettings();
  // Reset puzzle state from a previous win
  window.onWinPlayAgain?.();
  startRunTimer();
  hideOverlay();
}

function closeNameDropdowns(keep) {
  if (keep !== "first") {
    firstNameMenu.classList.remove("show");
    firstNameMenu.classList.add("fold");
  }
  if (keep !== "last") {
    lastNameMenu.classList.remove("show");
    lastNameMenu.classList.add("fold");
  }
}

function hideMenuScreen(el) {
  if (el) el.style.display = "none";
}

function closeOtherMenuScreens(keepId) {
  const keep = new Set(Array.isArray(keepId) ? keepId : [keepId]);

  if (!keep.has("settingsPopUp")) closeSettings();
  else closeResetSettingsConfirm();

  if (!keep.has("leaderBoardPopUp")) hideMenuScreen(leaderBoardPopUp);
  if (!keep.has("instructionsPopUp")) hideMenuScreen(instructionsPopUp);
  if (!keep.has("creditsPopUp")) hideMenuScreen(creditsPopUp);

  if (!keep.has("exitPopUp")) closeExitConfirm();
  if (!keep.has("menuConfirmPopUp")) closeMenuConfirm();
  if (!keep.has("puzzleHelpPopUp")) hideMenuScreen(puzzleHelpPopUp);
  if (!keep.has("resetSettingsPopUp")) closeResetSettingsConfirm();
}

window.closeOtherMenuScreens = closeOtherMenuScreens;

//Loads the credits screen
function startCredits() {
  closeOtherMenuScreens("creditsPopUp");
  creditsPopUp.style.display = "block";
}

//Loads the leaderboard screen
function startLeaderBoard() {
  closeOtherMenuScreens("leaderBoardPopUp");
  renderLeaderboard();
  leaderBoardPopUp.style.display = "block";
}

//Loads the instructions screen
function startInstructions() {
  closeOtherMenuScreens("instructionsPopUp");
  instructionsPopUp.style.display = "block";
}

//Opens the name creation screen for the user and populates the dropdown menus
function startNameCreation() {
  emptyNameScreen.style.display = "none";
  //Empty name lists before loading to ensure there is no doubling
  firstNameMenu.innerHTML = "";
  lastNameMenu.innerHTML = "";
  firstNames.forEach(name => {
    const menuItem = document.createElement("button");
    menuItem.textContent = name;
    menuItem.href = "#";
    menuItem.addEventListener("click", function() {
      document.getElementById(firstNameDisplay.textContent = name);
      firstName = name;
      firstNameMenu.classList.remove("show");
      firstNameMenu.classList.add("fold");
    });
    firstNameMenu.appendChild(menuItem);
  });
  lastNames.forEach(name => {
    const menuItem = document.createElement("button");
    menuItem.textContent = name;
    menuItem.href = "#";
    menuItem.addEventListener("click", function() {
      document.getElementById(lastNameDisplay.textContent = name);
      lastName = name;
      lastNameMenu.classList.remove("show");
      lastNameMenu.classList.add("fold");
    });
    lastNameMenu.appendChild(menuItem);
  });
  sessionStorage.setItem("firstName", firstName);
  sessionStorage.setItem("lastName", lastName);
  closeOtherMenuScreens();
  closeNameDropdowns();
  mainMenu.style.display = "none";
  nameCreationScreen.style.display = "block";
}

//Displays the overlay screens
function showOverlay() {
  overlays.forEach(overlay => {
    overlay.style.display = "block";
  });
}

//Hides the overlay screens
function hideOverlay() {
  overlays.forEach(overlay => {
    overlay.style.display = "none";
  });
}

//Displays a popup if the user did not enter a name
function displayEmptyNameSelection() {
  nameCreationScreen.style.display = "none";
  emptyNameScreen.style.display = "block";
}


//Loads the settings screen. liveSafe hides run-locked options during a puzzle.

function openSettings({ liveSafe = false } = {}) {
  if (!settingsPopUp || playerPaused) return;
  closeOtherMenuScreens("settingsPopUp");
  loadGameplaySettings();
  setProfileNameDisplay(`${firstName} ${lastName}`.trim());

  settingsPopUp.classList.toggle("settings-live-safe", liveSafe);
  if (settingDifficulty) settingDifficulty.disabled = liveSafe;
  if (resetSettingsButton) resetSettingsButton.disabled = liveSafe;

  // Disable gameplay interactions while in-game settings are open.
  if (gameScreen) gameScreen.inert = liveSafe;

  const pauseBtn = document.getElementById("in-game-pause");
  if (pauseBtn) pauseBtn.disabled = true;

  pauseRunTimer();
  settingsPopUp.style.display = "block";
}


//Closes the settings screen

function closeSettings() {
  if (!settingsPopUp) return;
  closeResetSettingsConfirm();

  settingsPopUp.classList.remove("settings-live-safe");
  if (settingDifficulty) settingDifficulty.disabled = false;
  if (resetSettingsButton) resetSettingsButton.disabled = false;

  settingsPopUp.style.display = "none";
  const pauseBtn = document.getElementById("in-game-pause");
  if (pauseBtn) pauseBtn.disabled = false;

  // Restore gameplay interactions after settings close.
  if (gameScreen) gameScreen.inert = false;

  resumeRunTimer();
}


function openResetSettingsConfirm() {
  if (!resetSettingsPopUp) return;
  closeOtherMenuScreens(["settingsPopUp", "resetSettingsPopUp"]);
  resetSettingsPopUp.style.display = "block";
}

function closeResetSettingsConfirm() {
  if (!resetSettingsPopUp) return;
  resetSettingsPopUp.style.display = "none";
}

function openExitConfirm() {
  if (!exitPopUp) return;
  closeOtherMenuScreens("exitPopUp");
  pauseRunTimer();
  exitPopUp.style.display = "block";
}

function closeExitConfirm() {
  if (!exitPopUp) return;
  exitPopUp.style.display = "none";
  resumeRunTimer();
}

function openMenuConfirm() {
  if (!menuConfirmPopUp) return;
  closeOtherMenuScreens("menuConfirmPopUp");
  pauseRunTimer();
  menuConfirmPopUp.style.display = "block";
}

function closeMenuConfirm() {
  if (!menuConfirmPopUp) return;
  menuConfirmPopUp.style.display = "none";
  resumeRunTimer();
}

function confirmExitGame() {
  stopRunTimer();
  closeExitConfirm();
  closeSettings();
  hideWinScreen();

  mainMenu.style.display = "none";
  gameScreen.style.display = "none";
  leaderBoardPopUp.style.display = "none";
  instructionsPopUp.style.display = "none";
  nameCreationScreen.style.display = "none";
  creditsPopUp.style.display = "none";
  if (exitScreen) exitScreen.style.display = "flex";
}
function tryCloseTabFromExitScreen() {
  window.close();

  if (exitCloseTabButton) {
    exitCloseTabButton.textContent = "Could not close tab (browser blocked)";
    exitCloseTabButton.disabled = true;
  }
}

function getPyscheSettings() {
  return {
    displayName: settingDisplayName?.textContent.trim() ?? "",
    soundEnabled: !!settingSound?.checked,
    musicEnabled: !!settingMusic?.checked,
    soundVolume: sliderVolume(settingSoundVolume, DEFAULT_SOUND_VOLUME),
    musicVolume: sliderVolume(settingMusicVolume, DEFAULT_MUSIC_VOLUME),
    showTimer: settingShowTimer?.checked ?? true,
    hintsEnabled: settingHints?.checked ?? true,
    reducedMotion: !!settingReducedMotion?.checked,
    colorBlind: !!settingColorBlind?.checked,
    difficulty: settingDifficulty?.value ?? "normal",
  };
}

window.getPyscheSettings = getPyscheSettings;
window.showWinScreen = showWinScreen;
window.hideWinScreen = hideWinScreen;
window.getPlayerDisplayName = () => `${firstName} ${lastName}`.trim();
window.startRunTimer = startRunTimer;
window.stopRunTimer = stopRunTimer;
window.pauseRunTimer = pauseRunTimer;
window.resumeRunTimer = resumeRunTimer;
window.holdRunTimer = holdRunTimer;
window.releaseRunTimerHold = releaseRunTimerHold;
window.isRunTimerRunning = () => runTimerIsRunning;
window.getRunTimerMs = getRunTimerMs;
window.isGamePaused = () => playerPaused;

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    pauseRunTimer();
    backgroundMusic?.pause();
  } else {
    resumeRunTimer();
    updateAudioSettings();
  }
});
});
