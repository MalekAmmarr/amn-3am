// Connects the page to the template: reads inputs, writes the output.
// Depends on buildMessage (template.js).

const numberInput = document.getElementById("number");
const subjectInput = document.getElementById("subject");
const bodyInput = document.getElementById("body");
const output = document.getElementById("output");
const copyBtn = document.getElementById("copyBtn");

function render() {
  output.value = buildMessage({
    number: numberInput.value,
    subject: subjectInput.value,
    body: bodyInput.value,
  });
}

async function copyOutput() {
  try {
    await navigator.clipboard.writeText(output.value);
  } catch {
    // Fallback for older browsers / file:// pages
    output.select();
    document.execCommand("copy");
  }
  copyBtn.textContent = "تم النسخ ✓";
  setTimeout(() => (copyBtn.textContent = "نسخ"), 1500);
}

[numberInput, subjectInput, bodyInput].forEach((el) =>
  el.addEventListener("input", render)
);
copyBtn.addEventListener("click", copyOutput);

render(); // show the template immediately on load
