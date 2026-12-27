    // Inclusive integer random
    function getRandomIntInclusive(min, max) {
      const low = Math.ceil(min);
      const high = Math.floor(max);
      return Math.floor(Math.random() * (high - low + 1)) + low;
    }

    // DOM
    const form = document.getElementById("randomForm");
    const minInput = document.getElementById("min");
    const maxInput = document.getElementById("max");
    const errorMsg = document.getElementById("errorMsg");
    const errorText = errorMsg.querySelector(".error-text");
    const resultBox = document.getElementById("resultBox");
    const resultValue = document.getElementById("resultValue");
    const rangeMin = document.getElementById("rangeMin");
    const rangeMax = document.getElementById("rangeMax");
    const clearBtn = document.getElementById("clearBtn");

    const autoBtn = document.getElementById("autoBtn");
    const autoStatus = document.getElementById("autoStatus");

    let autoTimeoutId = null;
    let autoRunning = false;
    let isRolling = false;

    // Error helpers
    function showError(message) {
      errorText.textContent = message;
      errorMsg.classList.add("visible");
    }

    function clearError() {
      errorText.textContent = "";
      errorMsg.classList.remove("visible");
    }

    // Slot-style rolling animation
    function rollToResult(finalValue, min, max) {
      resultBox.classList.add("visible");

      // stop any previous roll
      isRolling = true;
      resultValue.classList.add("rolling");

      const duration = 1000; // ms
      const start = performance.now();

      function frame(now) {
        const elapsed = now - start;

        if (elapsed >= duration) {
          // finish
          resultValue.classList.remove("rolling");
          resultValue.textContent = finalValue;
          isRolling = false;
          return;
        }

        // change number every ~60ms
        if (elapsed < duration) {
          resultValue.textContent = getRandomIntInclusive(min, max);
        }
        requestAnimationFrame(frame);
      }

      requestAnimationFrame(frame);
    }

    function showResult(value, min, max) {
      rangeMin.textContent = min;
      rangeMax.textContent = max;
      rollToResult(value, min, max);
    }

    function validateRange() {
      clearError();
      const minRaw = minInput.value.trim();
      const maxRaw = maxInput.value.trim();

      if (minRaw === "" || maxRaw === "") {
        showError("Both minimum and maximum values are required.");
        return null;
      }

      const min = Number(minRaw);
      const max = Number(maxRaw);

      if (!Number.isFinite(min) || !Number.isFinite(max)) {
        showError("Please enter valid numeric values.");
        return null;
      }

      if (!Number.isInteger(min) || !Number.isInteger(max)) {
        showError("Please enter integers only (no decimals).");
        return null;
      }

      if (min > max) {
        showError("Minimum cannot be greater than maximum.");
        return null;
      }

      if (max - min > 1e9) {
        showError("Range is too large. Try a smaller difference between min and max.");
        return null;
      }

      return { min, max };
    }

    // Auto mode helpers
    function updateAutoUI() {
      if (autoRunning) {
        autoBtn.textContent = "Stop Auto";
        autoBtn.classList.add("running");
        autoStatus.textContent = "Auto mode: generating every 2-3 seconds.";
      } else {
        autoBtn.textContent = "Start Auto (2-3s)";
        autoBtn.classList.remove("running");
        autoStatus.textContent = "Auto mode is off.";
      }
    }

    function stopAuto() {
      autoRunning = false;
      if (autoTimeoutId !== null) {
        clearTimeout(autoTimeoutId);
        autoTimeoutId = null;
      }
      updateAutoUI();
    }

    function scheduleNextAutoRoll() {
      if (!autoRunning) return;

      const delay = 2000 + Math.random() * 1000; // 2-3s

      autoTimeoutId = setTimeout(() => {
        const range = validateRange();
        if (!range) {
          stopAuto();
          return;
        }
        const value = getRandomIntInclusive(range.min, range.max);
        showResult(value, range.min, range.max);
        scheduleNextAutoRoll();
      }, delay);
    }

    // Events
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const range = validateRange();
      if (!range) {
        stopAuto();
        return;
      }
      const value = getRandomIntInclusive(range.min, range.max);
      showResult(value, range.min, range.max);
    });

    clearBtn.addEventListener("click", () => {
      minInput.value = "";
      maxInput.value = "";
      clearError();
      resultBox.classList.remove("visible");
      stopAuto();
      resultValue.classList.remove("rolling");
      resultValue.textContent = "–";
      minInput.focus();
    });

    autoBtn.addEventListener("click", () => {
      if (autoRunning) {
        stopAuto();
        return;
      }

      const range = validateRange();
      if (!range) return;

      autoRunning = true;
      updateAutoUI();

      const value = getRandomIntInclusive(range.min, range.max);
      showResult(value, range.min, range.max);
      scheduleNextAutoRoll();
    });

    // --- Custom spinner behaviour for number inputs ---
    function attachCustomSpinner() {
      document.querySelectorAll(".input-wrapper").forEach((wrapper) => {
        const input = wrapper.querySelector('input[type="number"]');
        const up = wrapper.querySelector(".spin-up");
        const down = wrapper.querySelector(".spin-down");
        if (!input || !up || !down) return;

        function adjust(delta) {
          let value = input.value.trim() === "" ? 0 : Number(input.value);
          if (!Number.isFinite(value)) value = 0;
          value += delta;
          input.value = value;
        }

        up.addEventListener("click", () => adjust(+1));
        down.addEventListener("click", () => adjust(-1));
      });
    }

    window.addEventListener("DOMContentLoaded", () => {
      minInput.focus();
      attachCustomSpinner();
    });
