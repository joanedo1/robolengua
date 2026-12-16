(() => {
  const joinButton = document.getElementById("scratchJoinButton");
  const teacherButton = document.getElementById("teacherAccessButton");
  const panel = document.getElementById("teacherPanel");
  const codeInput = document.getElementById("teacherCode");
  const codeFeedback = document.getElementById("teacherFeedback");
  const linkField = document.getElementById("scratchUrlField");
  const copyButton = document.getElementById("copyScratchUrl");
  const configUrl = "data/config.json";

  fetch(configUrl + "?v=" + Date.now())
    .then(response => {
      if (!response.ok) throw new Error("Configuration unavailable");
      return response.json();
    })
    .then(config => {
      const url = typeof config.scratchClassUrl === "string" ? config.scratchClassUrl.trim() : "";
      if (config.scratchClassVisible === true && url) {
        try {
          const parsed = new URL(url);
          if (parsed.protocol === "https:" && parsed.hostname === "scratch.mit.edu") {
            joinButton.href = parsed.href;
            joinButton.hidden = false;
          }
        } catch (_) {}
      }
      linkField.value = url || "No Scratch class link has been published yet.";
    })
    .catch(() => {
      linkField.value = "The class link could not be loaded.";
    });

  teacherButton.addEventListener("click", () => {
    panel.hidden = !panel.hidden;
    if (!panel.hidden) codeInput.focus();
  });

  function validateTeacherCode() {
    if (codeInput.value.trim().toUpperCase() !== "TEST27") {
      codeFeedback.textContent = "Code not recognised.";
      codeFeedback.className = "feedback error";
      return;
    }
    codeFeedback.textContent = "Teacher panel unlocked. To publish or change the class link, edit data/config.json in the GitHub repository.";
    codeFeedback.className = "feedback success";
    document.getElementById("teacherDetails").hidden = false;
  }

  document.getElementById("validateTeacherCode").addEventListener("click", validateTeacherCode);
  codeInput.addEventListener("keydown", event => {
    if (event.key === "Enter") validateTeacherCode();
  });
  copyButton.addEventListener("click", async () => {
    const value = linkField.value;
    if (!value.startsWith("https://scratch.mit.edu/")) {
      codeFeedback.textContent = "There is no published Scratch class link to copy.";
      codeFeedback.className = "feedback error";
      return;
    }
    try {
      await navigator.clipboard.writeText(value);
      codeFeedback.textContent = "Scratch class link copied.";
      codeFeedback.className = "feedback success";
    } catch (_) {
      linkField.select();
      codeFeedback.textContent = "Select and copy the link manually.";
      codeFeedback.className = "feedback";
    }
  });
})();