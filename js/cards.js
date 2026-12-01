// Shared helper: draws a list of cards inside a container element.
// Used by the home page and by any page that shows sub-cards.
//
// Each item in the list looks like:
//   { title: "...", desc: "...", icon: "📢", href: "..." }

function renderCards(list, containerId) {
  const container = document.getElementById(containerId);

  list.forEach((item) => {
    const card = document.createElement("a");
    card.className = "section-card";
    card.href = item.href;

    card.innerHTML = `
      <div class="icon">${item.icon}</div>
      <h2>${item.title}</h2>
      <p>${item.desc}</p>
    `;

    container.appendChild(card);
  });
}
