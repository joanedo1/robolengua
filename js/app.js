(() => {
  const solutions = { answer14: "01110", answer17: "10001" };
  const completed = new Set();
  const alreadyComplete = localStorage.getItem("roboLinguaStation1") === "complete";
  const accessCodes = {
    HELLO27: "PIXEL",
    BONJOUR27: "ROBOT",
    CIRCUIT27: "DEBUG",
    ROBOTICS27: "CODES",
    CREATE27: "LOGIC",
    PARLE27: "INPUT"
  };

  function updateProgress() {
    const count = completed.size;
    document.getElementById("progressText").textContent = count + " / 2 SIGNALS DECODED";
    document.getElementById("progressFill").style.width = (count * 50) + "%";
    if (count === 2) {
      document.getElementById("unlockPanel").hidden = false;
      localStorage.setItem("roboLinguaStation1", "complete");
    }
  }

  const accessButton = document.getElementById("accessButton");
  accessButton.addEventListener("click", () => {
    const field = document.getElementById("teamAccessCode");
    const feedback = document.getElementById("accessFeedback");
    const code = field.value.trim().toUpperCase();
    feedback.className = "feedback";
    if (code === "TEST27") {
      localStorage.setItem("roboLinguaTestMode", "complete");
      localStorage.setItem("roboLinguaStation1", "complete");
      window.location.href = "mission2.html?test=TEST27";
      return;
    }
    if (!accessCodes[code]) {
      feedback.textContent = "Access code not recognised. Ask your teacher to check your card.";
      feedback.classList.add("error");
      return;
    }
    const team = accessCodes[code];
    window.location.href = "mission2.html?team=" + encodeURIComponent(team) + "&access=" + encodeURIComponent(code);
  });
  const testAccessButton = document.getElementById("testAccessButton");
  const testAccessCode = document.getElementById("testAccessCode");
  const testAccessFeedback = document.getElementById("testAccessFeedback");
  testAccessButton.addEventListener("click", () => {
    const code = testAccessCode.value.trim().toUpperCase();
    if (code !== "TEST27") {
      testAccessFeedback.textContent = "Test code not recognised.";
      testAccessFeedback.className = "feedback error";
      return;
    }
    localStorage.setItem("roboLinguaTestMode", "complete");
    localStorage.setItem("roboLinguaStation1", "complete");
    window.location.href = "mission2.html?test=TEST27";
  });
  testAccessCode.addEventListener("keydown", event => {
    if (event.key === "Enter") testAccessButton.click();
  });

  document.getElementById("teamAccessCode").addEventListener("keydown", event => {
    if (event.key === "Enter") accessButton.click();
  });

  Object.entries(solutions).forEach(([inputId, solution]) => {
    const button = document.getElementById(inputId === "answer14" ? "check14" : "check17");
    const input = document.getElementById(inputId);
    const feedback = document.getElementById(inputId === "answer14" ? "feedback14" : "feedback17");

    button.addEventListener("click", () => {
      const value = input.value.replace(/\s+/g, "");
      feedback.className = "feedback";
      if (!/^[01]{5}$/.test(value)) {
        feedback.textContent = "Enter exactly five binary digits (0 or 1).";
        feedback.classList.add("error");
        return;
      }
      if (value === solution) {
        completed.add(inputId);
        input.disabled = true;
        button.disabled = true;
        button.textContent = "SOLVED ✓";
        feedback.textContent = "Correct! Signal decoded successfully.";
        feedback.classList.add("success");
        updateProgress();
      } else {
        feedback.textContent = "Not quite. Check the place values and try again.";
        feedback.classList.add("error");
      }
    });

    input.addEventListener("keydown", event => {
      if (event.key === "Enter") button.click();
    });
    input.addEventListener("input", () => {
      input.value = input.value.replace(/[^01]/g, "").slice(0, 5);
    });
  });

  if (alreadyComplete) {
    Object.keys(solutions).forEach(inputId => {
      completed.add(inputId);
      const input = document.getElementById(inputId);
      const button = document.getElementById(inputId === "answer14" ? "check14" : "check17");
      const feedback = document.getElementById(inputId === "answer14" ? "feedback14" : "feedback17");
      input.disabled = true;
      button.disabled = true;
      button.textContent = "SOLVED ✓";
      feedback.textContent = "This signal was already decoded on this device.";
      feedback.classList.add("success");
    });
    updateProgress();
  }
})();