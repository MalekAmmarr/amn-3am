// Fixed values for the hiring decisions.
// Edit here if an ID, a number or a title ever changes.

// ----- Role / user IDs that never change -----
const HIRING = {
  issuerRoleId: "1575894651259326474", // قرار تعيين صادر من + الفريق ركن
  generalRoleId: "1575894652597313577", // اللواء ركن
  generalUserId: "705121744465428541", // الفريق ركن (user)
  majorGeneralUserId: "773421780605468673", // اللواء ركن (user)
  adminCopyRoleId: "1575894706582331482", // ترسل نسخة للشؤون الادارية
  defaultRankRoleId: "1575894674101772339", // ملازم (used when no dropdown)
};

// ----- Ranks for the dropdown (توظيف الادارة only) -----
const RANKS = [
  { name: "جندي", id: "1575894688173527181" },
  { name: "جندي اول", id: "1575894686902521856" },
  { name: "عريف", id: "1575894685661274223" },
  { name: "وكيل رقيب", id: "1575894684109242378" },
  { name: "رقيب", id: "1575894682616070295" },
  { name: "رقيب أول", id: "1575894681563168868" },
  { name: "رئيس رقباء", id: "1575894680300691537" },
  { name: "ملازم", id: "1575894674101772339" },
  { name: "ملازم اول", id: "1575894672772174017" },
  { name: "نقيب", id: "1575894671589114028" },
  { name: "رائد", id: "1575894670385356922" },
  { name: "مقدم ركن", id: "1575894669043302510" },
  { name: "عقيد ركن", id: "1575894667671634041" },
  { name: "عميد ركن", id: "1575894666472063096" },
  { name: "لواء ركن", id: "1575894665239072879" },
  { name: "فريق ركن", id: "1575894664001626162" },
  { name: "فريق اول ركن", id: "1575894662781341726" },
];

// ----- The three types of hiring decisions -----
// The key (admin / approved / basic) is what the page URL uses: ?type=admin
//   telegramNo    : the number inside برقيه رقم ( )
//   decisionTitle : the title line of the decision
//   askRank       : true  = show the rank dropdown
//                   false = always use HIRING.defaultRankRoleId
const HIRING_TYPES = {
  admin: {
    title: "توظيف الادارة",
    telegramNo: "001",
    decisionTitle: " قرار توظيف الادارة ",
    askRank: true,
  },
  approved: {
    title: "توظيف المعتمدين",
    telegramNo: "003",
    decisionTitle: " قرار توظيف المعتمدين",
    askRank: true,
  },
  basic: {
    title: "توظيف الاساسيين",
    telegramNo: "003",
    decisionTitle: " قرار توظيف ",
    askRank: true,
  },
  transferred: {
    title: "نقل الرتب",
    telegramNo: "003",
    decisionTitle: " قرار نقل الرتب",
    askRank: true,
  },
};
