
function buildJudiciaryMessage({
  investigationNumber,
  discordId,
  name,
  code,
  judgment,
  reason,
}) {
  const FENCE = "`".repeat(3);

  const lines = [
    "**﷽**",
    "",
    "**قرار حكم صادر من :**",
    JUDICIARY_CONFIG.issuingRole,
    "",
    `استنادًا إلى ما ورد في ملف تحقيق رقم : \`${investigationNumber.trim()}\``,
    "",
    "**بعد مراجعة المحضر من قبل المجلس العسكري والقُضاه ، تقرر ما يلي بحق العسكري :**",
    "",
    `<@${discordId.trim()}>`,
    `[${code.trim()}] ${name.trim()}`,
    "",
    "**الحكم :**",
    FENCE + judgment.trim() + FENCE,
    "",
    "**السبب :**",
    FENCE + reason.trim() + FENCE,
    "",
    `ترسل نسخة لـ ${JUDICIARY_CONFIG.copyRole}`,
    "",
    "**تـوقــيــع : **",
    "",
    "**رئاسة الشرطة العسكرية**",
    JUDICIARY_CONFIG.policeMilitarySignature,
    "",
    "**إعـتـمـاد :**",
    JUDICIARY_CONFIG.approvalRole,
    JUDICIARY_CONFIG.approvalPerson,
    "",
    JUDICIARY_CONFIG.finalRole,
    JUDICIARY_CONFIG.finalPerson,
  ];

  return lines.join("\n");
}
