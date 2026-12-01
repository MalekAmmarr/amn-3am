
const investigationNumberInput = document.getElementById("investigationNumber");
const discordIdInput = document.getElementById("discordId");
const nameInput = document.getElementById("name");
const codeInput = document.getElementById("code");
const judgmentInput = document.getElementById("judgment");
const reasonInput = document.getElementById("reason");
const output = document.getElementById("output");
const copyBtn = document.getElementById("copyBtn");

function render() {
  output.value = buildJudiciaryMessage({
    investigationNumber: investigationNumberInput.value,
    discordId: discordIdInput.value.replace(/[<@!>]/g, ""),
    name: nameInput.value,
    code: codeInput.value,
    judgment: judgmentInput.value,
    reason: reasonInput.value,
  });
}

async function copyOutput() {
  try {
    await navigator.clipboard.writeText(output.value);
  } catch (error) {
    output.select();
    document.execCommand("copy");
  }

  copyBtn.textContent = "تم النسخ ✓";
  setTimeout(() => {
    copyBtn.textContent = "نسخ";
  }, 1500);
}

[
  investigationNumberInput,
  discordIdInput,
  nameInput,
  codeInput,
  judgmentInput,
  reasonInput,
].forEach((element) => {
  element.addEventListener("input", render);
});

copyBtn.addEventListener("click", copyOutput);

render();
