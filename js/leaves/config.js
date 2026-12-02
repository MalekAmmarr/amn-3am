// Fixed settings for leave decisions.

const LEAVE_CONFIG = {
  // Role mentioned in the leave decision
  generalRoleId: "1575894695417221140",

  // Default telegram number
  defaultTelegramNo: "0000",

  // Timezone used for all leave calculations
  timeZone: "Asia/Riyadh",
};

// Leave decision types
const LEAVE_TYPES = {
  internal: {
    title: "إجازات داخلية",
    leaveType: "داخلية",
    durationLabel: "مدة الإجازة بالساعات",
    durationUnit: "ساعة",
  },

  external: {
    title: "إجازات خارجية",
    leaveType: "خارجية",
    durationLabel: "مدة الإجازة بالأيام",
    durationUnit: "ايام",
  },
};