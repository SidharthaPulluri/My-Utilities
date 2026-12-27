    const activityInput = document.getElementById("activitySeconds");
    const restInput = document.getElementById("restSeconds");
    const cyclesInput = document.getElementById("cycles");
    const exerciseInput = document.getElementById("exerciseName");
    const activityUnitSelect = document.getElementById("activityUnit");
    const restUnitSelect = document.getElementById("restUnit");

    const phasePill = document.getElementById("phasePill");
    const phaseLabel = document.getElementById("phaseLabel");
    const phaseHint = document.getElementById("phaseHint");
    const phaseText = document.getElementById("phaseText");

    const activityCircleTime = document.getElementById("activityCircleTime");
    const restCircleTime = document.getElementById("restCircleTime");
    const progressFill = document.getElementById("progressFill");
    const progressLabelRight = document.getElementById("progressLabelRight");

    const cycleInfo = document.getElementById("cycleInfo");
    const startPauseBtn = document.getElementById("startPauseBtn");
    const resetBtn = document.getElementById("resetBtn");
    const errorMsg = document.getElementById("errorMsg");

    let timerId = null;
    let isRunning = false;

    let activitySeconds = 40;
    let restSeconds = 60;
    let totalCycles = 5;

    let currentCycle = 0;
    let currentPhase = "activity"; // "activity" or "rest"
    let phaseRemaining = activitySeconds;
    let phaseTotal = activitySeconds;

    function setBodyPhase(phase) {
      document.body.classList.toggle("phase-activity", phase === "activity");
      document.body.classList.toggle("phase-rest", phase === "rest");
    }

    function unitToSeconds(unit) {
      if (unit === "min") return 60;
      if (unit === "hr") return 3600;
      return 1;
    }

    function formatTime(sec) {
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      const mm = m.toString().padStart(2, "0");
      const ss = s.toString().padStart(2, "0");
      return `${mm}:${ss}`;
    }

    function getExerciseLabel() {
      const name = exerciseInput.value.trim();
      if (!name) return "work";
      return name;
    }

    function readInputs() {
      const actValue = parseInt(activityInput.value, 10);
      const restValue = parseInt(restInput.value, 10);
      totalCycles = parseInt(cyclesInput.value, 10);

      if (
        isNaN(actValue) ||
        actValue <= 0 ||
        isNaN(restValue) ||
        restValue <= 0 ||
        isNaN(totalCycles) ||
        totalCycles <= 0
      ) {
        showError("All values must be positive numbers.");
        return false;
      }

      const actMult = unitToSeconds(activityUnitSelect.value);
      const restMult = unitToSeconds(restUnitSelect.value);

      activitySeconds = actValue * actMult;
      restSeconds = restValue * restMult;

      hideError();
      return true;
    }

    function updateDisplays() {
      if (currentPhase === "activity") {
        activityCircleTime.textContent = formatTime(phaseRemaining);
        restCircleTime.textContent = formatTime(restSeconds);
      } else {
        activityCircleTime.textContent = formatTime(activitySeconds);
        restCircleTime.textContent = formatTime(phaseRemaining);
      }
    }

    function updateProgress() {
      const ratio = Math.max(
        0,
        Math.min(1, 1 - phaseRemaining / phaseTotal || 0)
      );
      const pct = Math.round(ratio * 100);
      progressFill.style.width = `${pct}%`;
      progressLabelRight.textContent = `${pct}%`;
    }

    function updateCycleInfo() {
      cycleInfo.textContent = `Cycle ${currentCycle} / ${totalCycles}`;
    }

    function showError(msg) {
      errorMsg.textContent = msg;
    }

    function hideError() {
      errorMsg.textContent = "";
    }

    function lockInputs(lock) {
      activityInput.disabled = lock;
      restInput.disabled = lock;
      cyclesInput.disabled = lock;
      exerciseInput.disabled = lock;
      activityUnitSelect.disabled = lock;
      restUnitSelect.disabled = lock;
    }

    function enterWorkoutMode() {
      document.body.classList.add("workout-mode");
    }

    function exitWorkoutMode() {
      document.body.classList.remove("workout-mode");
    }

    function setPhase(phase) {
      currentPhase = phase;
      setBodyPhase(phase);

      const exerciseLabel = getExerciseLabel();

      if (phase === "activity") {
        phaseTotal = activitySeconds;
        phaseRemaining = activitySeconds;
        phasePill.classList.remove("rest");
        phaseText.classList.remove("rest");
        progressFill.classList.remove("rest");
        phaseLabel.textContent = "Activity";
        phaseHint.textContent = "Push / work phase";
        phaseText.innerHTML = `Current: <strong>Activity</strong> – ${exerciseLabel}.`;
      } else {
        phaseTotal = restSeconds;
        phaseRemaining = restSeconds;
        phasePill.classList.add("rest");
        phaseText.classList.add("rest");
        progressFill.classList.add("rest");
        phaseLabel.textContent = "Rest";
        phaseHint.textContent = "Catch breath / recover";
        phaseText.innerHTML = "Current: <strong>Rest</strong> – recover.";
      }

      updateDisplays();
      updateProgress();
    }

    function resetState() {
      clearInterval(timerId);
      timerId = null;
      isRunning = false;
      startPauseBtn.textContent = "▶ Start";

      readInputs(); // refresh activitySeconds / restSeconds

      currentCycle = 0;
      setPhase("activity");
      updateCycleInfo();
      lockInputs(false);
      exitWorkoutMode();
    }

    function tick() {
      if (phaseRemaining > 0) {
        phaseRemaining -= 1;
        updateDisplays();
        updateProgress();
        return;
      }

      if (currentPhase === "activity") {
        setPhase("rest");
      } else {
        currentCycle += 1;
        updateCycleInfo();

        if (currentCycle >= totalCycles) {
          clearInterval(timerId);
          timerId = null;
          isRunning = false;
          startPauseBtn.textContent = "▶ Start";
          lockInputs(false);
          exitWorkoutMode();
          activityCircleTime.textContent = "00:00";
          restCircleTime.textContent = "00:00";
          progressFill.style.width = "100%";
          progressLabelRight.textContent = "100%";
          return;
        } else {
          setPhase("activity");
        }
      }
    }

    function startTimer() {
      if (!readInputs()) return;

      if (currentCycle === 0 && currentPhase === "activity") {
        setPhase("activity");
        updateCycleInfo();
      }

      lockInputs(true);
      isRunning = true;
      startPauseBtn.textContent = "⏸ Pause";
      enterWorkoutMode();

      if (!timerId) {
        timerId = setInterval(tick, 1000);
      }
    }

    function pauseTimer() {
      isRunning = false;
      startPauseBtn.textContent = "▶ Resume";
      clearInterval(timerId);
      timerId = null;
    }

    startPauseBtn.addEventListener("click", () => {
      if (!isRunning) {
        startTimer();
      } else {
        pauseTimer();
      }
    });

    resetBtn.addEventListener("click", () => {
      resetState();
    });

    // Initial setup
    resetState();
