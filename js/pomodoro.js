    const focusInput = document.getElementById("focusInput");
    const breakInput = document.getElementById("breakInput");
    const clock = document.getElementById("clock");
    const phaseText = document.getElementById("phaseText");
    const modeText = document.getElementById("modeText");
    const sessionCountText = document.getElementById("sessionCount");
    const ring = document.getElementById("ring");

    const startBtn = document.getElementById("startBtn");
    const pauseBtn = document.getElementById("pauseBtn");
    const resetBtn = document.getElementById("resetBtn");

    let timerId = null;
    let isRunning = false;
    let mode = "focus";
    let remaining = 25 * 60;
    let sessions = 0;

    function formatTime(totalSeconds) {
      const m = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
      const s = (totalSeconds % 60).toString().padStart(2, "0");
      return `${m}:${s}`;
    }

    function getDurations() {
      const focus = Math.max(1, Math.min(120, parseInt(focusInput.value || "25", 10)));
      const shortBreak = Math.max(1, Math.min(60, parseInt(breakInput.value || "5", 10)));
      return { focus, shortBreak };
    }

    function setMode(nextMode) {
      mode = nextMode;
      modeText.textContent = mode === "focus" ? "Focus" : "Break";
      phaseText.textContent = mode === "focus" ? "Focus Session" : "Break Session";
      ring.classList.toggle("focus", mode === "focus");
      ring.classList.toggle("break", mode === "break");
    }

    function syncClock() {
      clock.textContent = formatTime(remaining);
      document.title = `${clock.textContent} - ${mode === "focus" ? "Focus" : "Break"}`;
    }

    function resetTimer() {
      clearInterval(timerId);
      timerId = null;
      isRunning = false;
      ring.classList.remove("running");
      setMode("focus");
      remaining = getDurations().focus * 60;
      syncClock();
    }

    function tick() {
      if (remaining > 0) {
        remaining -= 1;
        syncClock();
        return;
      }

      const { focus, shortBreak } = getDurations();
      if (mode === "focus") {
        sessions += 1;
        sessionCountText.textContent = String(sessions);
        setMode("break");
        remaining = shortBreak * 60;
      } else {
        setMode("focus");
        remaining = focus * 60;
      }

      syncClock();
    }

    startBtn.addEventListener("click", () => {
      if (isRunning) return;
      isRunning = true;
      ring.classList.add("running");
      if (!timerId) timerId = setInterval(tick, 1000);
    });

    pauseBtn.addEventListener("click", () => {
      isRunning = false;
      ring.classList.remove("running");
      clearInterval(timerId);
      timerId = null;
    });

    resetBtn.addEventListener("click", () => {
      resetTimer();
    });

    [focusInput, breakInput].forEach((input) => {
      input.addEventListener("change", () => {
        if (!isRunning && mode === "focus") {
          remaining = getDurations().focus * 60;
          syncClock();
        }
      });
    });

    resetTimer();
