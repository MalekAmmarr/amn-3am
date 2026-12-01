// Builds the hiring decision text.
// Depends on HIRING and HIRING_TYPES (config.js).

const TICK = "`"; // a single backtick (kept in a constant to avoid escaping)

function buildHiringMessage({ type, telegramNo, userId, rankRoleId }) {
  const t = HIRING_TYPES[type];
  const number = (telegramNo || "").trim() || t.telegramNo;

  // Accept a plain ID or a pasted mention like <@123...>: keep digits only
  const cleanUserId = (userId || "").replace(/\D/g, "") || "ID";
  const rankId = rankRoleId || HIRING.defaultRankRoleId;

  const lines = [
        `***${TICK}برقيه رقم  (${number})${TICK}***`,
    "",
    `*** ${TICK}قرار تعيين صادر من${TICK} :  <@&${HIRING.issuerRoleId}> ***`,
    "",
    `***${TICK}${t.decisionTitle}${TICK}***`,
    "",
    "",
    `<@${cleanUserId}> `,
    "",
    "",
    `***برتبة : <@&${rankId}>     ***`,
    "",
    "",
    "",
    "***نسأل الله لك التوفيق والسداد وان تقوم على ماوكلت اليه بكل امانة وجد واخلاص وفيما يرضي الله ***",
    "",
    `***${TICK}نسعى لنحييها ${TICK}***`,
    "",
    `***${TICK}توقيع واعتماد ${TICK}***`,
    "",
    `***معالي الفريق ركن <@&${HIRING.issuerRoleId}>  :   <@${HIRING.generalUserId}>  ***`,
    "",
    `***معالي  اللواء ركن  <@&${HIRING.generalRoleId}>      :    <@${HIRING.majorGeneralUserId}>  ***`,
    "",
    `***ترسل نسخة للشؤون  الادارية : || <@&${HIRING.adminCopyRoleId}>  ||***`,
  ];

  return lines.join("\n");
}
