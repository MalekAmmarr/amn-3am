const rankInput = document.getElementById("rank");
const userIdInput = document.getElementById("userId");
const nameInput = document.getElementById("soldierName");
const codeInput = document.getElementById("soldierCode");
const signatureInput = document.getElementById("signatureId");

const output = document.getElementById("output");
const copyBtn = document.getElementById("copyBtn");

// Populate the rank dropdown
RESIGNATION_RANKS.forEach((rank) => {
  const option = document.createElement("option");
  option.value = rank;
  option.textContent = rank;
  rankInput.appendChild(option);
});

// Generate the message
function renderResignation() {
  output.value = buildResignationMessage({
    rank: rankInput.value,
    userId: userIdInput.value,
    soldierName: nameInput.value,
    soldierCode: codeInput.value,
    signatureId: signatureInput.value,
  });
}

// Update preview whenever an input changes
[
  rankInput,
  userIdInput,
  nameInput,
  codeInput,
  signatureInput,
].forEach((input) => {
  input.addEventListener("input", renderResignation);
  input.addEventListener("change", renderResignation);
});

// Copy generated message
async function copyResignation() {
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

copyBtn.addEventListener("click", copyResignation);

// Initial preview
renderResignation();