// Builds the final message from the values the user typed.
// Depends on CONFIG (config.js).

const FENCE = "`".repeat(3); // ``` (written this way to avoid escaping)

function buildMessage({ number, subject, body }) {
  const num = (number || "").trim() || CONFIG.defaultNumber;

  const lines = [
    // --- Block 1: title (diff highlighting makes it red) ---
    FENCE + "diff",
    `- تـعـمـيـم رقــم ( ${num} ) `,
    FENCE,

    // --- Block 2: the circular itself ---
    FENCE,
    CONFIG.bismillah,
    "",
    CONFIG.subjectLabel + subject.trim(),
    "",
    "",
    body.trim(),
    "",
    "",
    CONFIG.separator,
    "",
    CONFIG.footer,
    "",
    FENCE,

    // --- Role mention outside the code blocks ---
    "",
    CONFIG.roleMention,
  ];

  return lines.join("\n");
}
