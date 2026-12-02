
const TICK = "`";

// Format date and time using Riyadh timezone
function formatRiyadhDateTime(date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: LEAVE_CONFIG.timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);

  const get = (type) => parts.find((part) => part.type === type).value;

  const year = get("year");
  const month = get("month");
  const day = get("day");

  const hour24 = Number(get("hour"));
  const minute = get("minute");

  const period = hour24 < 12 ? "صباح" : "مساء";

  let hour12 = hour24 % 12;
  if (hour12 === 0) hour12 = 12;

  const formattedHour = String(hour12).padStart(2, "0");

  return {
    date: `${year}/${month}/${day}`,
    time: `${formattedHour}:${minute}`,
    period,
  };
}

// Build the leave decision
function buildLeaveMessage({
  type,
  telegramNo,
  userId,
  duration,
  signatureId,
  startDate,
}) {
  const info = LEAVE_TYPES[type];

  const number =
    (telegramNo || "").trim() || LEAVE_CONFIG.defaultTelegramNo;

  const cleanUserId =
    (userId || "").replace(/\D/g, "") || "userid";

  const cleanSignatureId =
    (signatureId || "").replace(/\D/g, "") || "userid";

  const amount = Number(duration) || 0;

  const start = new Date(startDate);

  const durationMilliseconds =
    type === "internal"
      ? amount * 60 * 60 * 1000
      : amount * 24 * 60 * 60 * 1000;

  const returnDate = new Date(
    start.getTime() + durationMilliseconds
  );

  const startFormatted = formatRiyadhDateTime(start);
  const returnFormatted = formatRiyadhDateTime(returnDate);

  const roleMention = `<@&${LEAVE_CONFIG.generalRoleId}>`;
  const userMention = `<@${cleanUserId}>`;
  const signatureMention = `<@${cleanSignatureId}>`;

  const lines = [
    "**﷽",
    "",
    "قرار صادر من مكتب الشؤون الإدارية",
    "",
    `${TICK}برقية رقم : ${number}${TICK}`,
    "",
    `ينـص على قبول إجازة ${info.leaveType} لـ العسـكري المحترم :`,
    "",
    userMention,
    "",
    "```",
    `لمدة : ${amount} ${info.durationUnit}`,
    "",
    `تبدأ من تاريخ: ${startFormatted.date}`,
  ];

  // Internal leave includes starting and return times
  if (type === "internal") {
    lines.push(
      `الساعة: ${startFormatted.time} ${startFormatted.period} بتوقيت مكة المكرمة`
    );
  }

  lines.push(
    
     "",
    `تاريخ العودة:${returnFormatted.date}`
  );

  if (type === "internal") {
    lines.push(
      `الساعة: ${returnFormatted.time} ${returnFormatted.period} بتوقيت مكة المكرمة`
    );
  }

  lines.push(
    "```",
    "",
    `ترسل نسخة لـ ${roleMention}`,
    "",
    `${TICK}اعتماد : ${TICK}`,
    `المـديـر الـعام لـ ${roleMention}`,
    "- <@773421780605468673>",
    "",
    `${TICK}توقيع : ${TICK}`,
    signatureMention,
    ""
  );

  return lines.join("\n");
}
