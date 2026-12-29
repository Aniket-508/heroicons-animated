// The icon grid and its search. The page around it sets `globalThis.onPick`.
{
  const grid = document.querySelector(".grid");
  const search = document.querySelector(".search");
  const count = document.querySelector(".count");

  const buttons = globalThis.HEROICONS.map(({ body, keywords, name }) => {
    const button = document.createElement("button");
    button.type = "button";
    button.title = name;
    button.setAttribute("aria-label", name);
    button.dataset.heroiconTrigger = "";
    button.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="heroicon heroicon-${name}">${body}</svg>`;
    button.addEventListener("click", () => globalThis.onPick({ body, name }));
    return { button, text: [name, ...keywords].join(" ").toLowerCase() };
  });
  grid.append(...buttons.map(({ button }) => button));

  const filter = () => {
    const words = search.value
      .toLowerCase()
      .split(/[\s-]+/u)
      .filter(Boolean);
    let shown = 0;
    for (const { button, text } of buttons) {
      button.hidden = !words.every((word) => text.includes(word));
      button.style.display = button.hidden ? "none" : "";
      shown += button.hidden ? 0 : 1;
    }
    count.textContent = shown === 1 ? "1 icon" : `${shown} icons`;
  };
  search.addEventListener("input", filter);
  filter();
  search.focus();
}
