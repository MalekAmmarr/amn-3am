// Connects the hiring form page to the template.
// Depends on HIRING_TYPES, RANKS (config.js) and buildHiringMessage (template.js).

const type = window.location.hash.slice(1); // "admin", "approved" or "basic"
const typeInfo = HIRING_TYPES[type];

const formArea = document.getElementById("formArea");
const unknownType = document.getElementById("unknownType");

if (!typeInfo) {
  // Wrong or missing ?type=... in the address
  formArea.hidden = true;
  unknownType.hidden = false;
} else {
  const userIdInput = document.getElementById("userId");
    const telegramInput = document.getElementById("telegramNo");
  const rankGroup = document.getElementById("rankGroup");
  const rankSelect = document.getElementById("rank");
  const output = document.getElementById("output");
  const copyBtn = document.getElementById("copyBtn");

  // Page title
  document.getElementById("pageTitle").textContent = typeInfo.title;
  document.title = typeInfo.title + " - الشؤون الادارية";

  // Rank dropdown (only for types that ask for a rank)
  if (typeInfo.askRank) {
    RANKS.forEach((rank) => {
      const option = document.createElement("option");
      option.value = rank.id;
      option.textContent = rank.name;
      if (rank.id === HIRING.defaultRankRoleId) option.selected = true;
      rankSelect.appendChild(option);
    });
  } else {
    rankGroup.hidden = true;
  }

    telegramInput.value = typeInfo.telegramNo; // start with the default number

  function render() {
    output.value = buildHiringMessage({
      type: type,
      telegramNo: telegramInput.value,
      userId: userIdInput.value,
      rankRoleId: typeInfo.askRank ? rankSelect.value : null,
    });
  }

  async function copyOutput() {
    try {
      await navigator.clipboard.writeText(output.value);
    } catch {
      output.select();
      document.execCommand("copy");
    }
    copyBtn.textContent = "تم النسخ ✓";
    setTimeout(() => (copyBtn.textContent = "نسخ"), 1500);
  }

  userIdInput.addEventListener("input", render);
    telegramInput.addEventListener("input", render);
  rankSelect.addEventListener("change", render);
  copyBtn.addEventListener("click", copyOutput);

  render();
}
