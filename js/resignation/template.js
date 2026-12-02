const RESIGNATION_TICK = "`";

function buildResignationMessage({
  rank,
  userId,
  soldierName,
  soldierCode,
  signatureId,
}) {
  const cleanUserId = (userId || "").replace(/\D/g, "") || "userid";
  const cleanSignatureId =
    (signatureId || "").replace(/\D/g, "") || "userid";

  const cleanName = (soldierName || "").trim() || "اسم العسكري";
  const cleanCode = (soldierCode || "").trim() || "P-001";

  const roleMention =
    `<@&${RESIGNATION_CONFIG.generalRoleId}>`;

  const soldierMention = `<@${cleanUserId}>`;
  const signatureMention = `<@${cleanSignatureId}>`;
  const approvalMention =
    `<@${RESIGNATION_CONFIG.approvalUserId}>`;

  const hasPenalty = RESIGNATION_PENALTY_RANKS.includes(rank);

  const lines = [
    "***▬▬ ﷽ ▬▬***",
    "```diff",
    "",
    "-الموضوع : قرار انهاء خدمات",
    "",
    "```",
    "",
    "```cs",
    "بعد الاطلاع على نظام التوظيف والترقيات وانهاء الخدمة الصادر من ادارة الأمن العام قررنا مايلي",
    "",
    "اولاً: تنهى خدمات العسـكري ادناه اعتبارا من تاريخه",
  ];

  if (hasPenalty) {
    lines.push(
      "ثانيا: منع توظيف 14 يوم",
      "ثالثا: غرامه مالية قدرها 1,000,000 تسلم الى خزينة الأمن العام"
    );
  }

  lines.push(
    "",
    "```",
    "",
    soldierMention,
    `${cleanName} [${cleanCode}]`,
    "",
    `${RESIGNATION_TICK}وذلك بسبب : استقالة برتبة (${rank || "الرتبة"}) بناءاً على طلبه`,
    RESIGNATION_TICK,
    "",
    `ترسل نسخة لـ ${roleMention}`,
    "",
    `${RESIGNATION_TICK}اعتماد : ${RESIGNATION_TICK}`,
    `المـديـر الـعـام لـ ${roleMention}`,
    approvalMention,
    "",
    "",
    `${RESIGNATION_TICK}توقيع : ${RESIGNATION_TICK}`,
    signatureMention,
  );

  return lines.join("\n");
}