// The sub-cards shown on the توظيف page.
// Paths are relative to pages/hiring.html.
// The word after # must match a key in HIRING_TYPES (js/hiring/config.js).

const HIRING_SECTIONS = [
  {
    title: "توظيف الادارة",
    desc: "قرار توظيف الإدارة مع اختيار الرتبة",
    icon: "🏛️",
    href: "hiring-form.html#admin",
  },
  {
    title: "توظيف المعتمدين",
    desc: "قرار توظيف المعتمدين",
    icon: "✅",
    href: "hiring-form.html#approved",
  },
  {
    title: "توظيف الاساسيين",
    desc: "قرار توظيف الأساسيين",
    icon: "👥",
    href: "hiring-form.html#basic",
  },
  {
    title: "نقل الرتب",
    desc: "قرار نقل الرتب من مقاطعات اخرى",
    icon: "🔁",
    href: "hiring-form.html#transferred",
  },
];