// Connects the leave form to the template.
// Depends on LEAVE_CONFIG, LEAVE_TYPES and buildLeaveMessage.

const type = window.location.hash.slice(1);
const typeInfo = LEAVE_TYPES[type];

const formArea = document.getElementById("formArea");
const unknownType = document.getElementById("unknownType");

if (!typeInfo) {
  formArea.hidden = true;
  unknownType.hidden = false;
} else {
  const telegramInput = document.getElementById("telegramNo");
  const userIdInput = document.getElementById("userId");
  const durationInput = document.getElementById("duration");
  const signatureInput = document.getElementById("signatureId");

  const durationLabel = document.getElementById("durationLabel");
  const output = document.getElementById("output");
  const copyBtn = document.getElementById("copyBtn");

  // Initial starting time
  let startDate = new Date();

  // Page title and labels
  document.getElementById("pageTitle").textContent = typeInfo.title;
  document.title = typeInfo.title + " - الشؤون الإدارية";

  durationLabel.textContent = typeInfo.durationLabel;

  telegramInput.value = LEAVE_CONFIG.defaultTelegramNo;

  // Generate the message
  function render() {
    output.value = buildLeaveMessage({
      type,
      telegramNo: telegramInput.value,
      userId: userIdInput.value,
      duration: durationInput.value,
      signatureId: signatureInput.value,
      startDate,
    });
  }

  // When duration changes, calculate from the current time
  durationInput.addEventListener("input", () => {
    startDate = new Date();
    render();
  });

  telegramInput.addEventListener("input", render);
  userIdInput.addEventListener("input", render);
  signatureInput.addEventListener("input", render);

  // Copy generated message
  async function copyOutput() {
    try {
      await navigator.clipboard.writeText(output.value);
    } catch {
      output.select();
      document.execCommand("copy");
    }

    copyBtn.textContent = "تم النسخ ✓";

    setTimeout(() => {
      copyBtn.textContent = "نسخ";
    }, 1500);
  }

  copyBtn.addEventListener("click", copyOutput);

  render();
}