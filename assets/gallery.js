const list = document.querySelector("#capture-list");
const search = document.querySelector("#search");
const count = document.querySelector("#result-count");
const filterButtons = [...document.querySelectorAll(".filter")];
let records = [];
let selected = "all";

function groupFor(record) {
  const value = `${record.id} ${record.screen} ${record.state} ${record.sourcePath}`.toLowerCase();
  if (/wording|language|locale|validation/.test(value)) return "wording";
  if (/guide|workstation|portal|wizard|school/.test(value)) return "guides";
  return "settings";
}

function titleFor(record) {
  return record.screen.replaceAll("-", " ").replace(/\b\w/g, letter => letter.toUpperCase());
}

function addMetaLine(meta, label, value, code = false) {
  const strong = document.createElement("strong");
  strong.textContent = `${label} `;
  const content = document.createElement(code ? "code" : "span");
  content.textContent = value;
  meta.append(strong, content, document.createElement("br"));
}

function render() {
  const query = search.value.trim().toLowerCase();
  const filtered = records.filter(record => {
    const categoryMatch = selected === "all" || groupFor(record) === selected;
    const text = `${record.id} ${record.screen} ${record.state} ${record.sourcePath} ${record.language || ""}`.toLowerCase();
    return categoryMatch && text.includes(query);
  });
  list.replaceChildren(...filtered.map(record => {
    const article = document.createElement("article");
    article.className = "capture-card";
    const figure = document.createElement("figure");
    const img = document.createElement("img");
    img.src = record.file;
    img.alt = `${titleFor(record)}, state ${record.state}, ${record.viewportWidth} by ${record.viewportHeight} pixels`;
    img.loading = "lazy";
    figure.append(img);
    const copy = document.createElement("div");
    copy.className = "capture-copy";
    const title = document.createElement("h3");
    title.textContent = record.id.replaceAll("-", " ");
    const tags = document.createElement("div");
    tags.className = "tags";
    [record.state, `${record.viewportWidth} × ${record.viewportHeight}`, record.theme, record.language].filter(Boolean).forEach(value => {
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = value;
      tags.append(tag);
    });
    const meta = document.createElement("p");
    meta.className = "meta";
    addMetaLine(meta, "Captured", `${new Date(record.capturedAt).toLocaleString("en-CA", {dateStyle:"medium",timeStyle:"short",timeZone:"UTC"})} UTC`);
    addMetaLine(meta, "Source", record.sourceCommit, true);
    addMetaLine(meta, "SHA-256", record.sha256, true);
    const actions = document.createElement("div");
    actions.className = "actions";
    const imageLink = document.createElement("a");
    imageLink.href = record.file;
    imageLink.textContent = "Open full image";
    imageLink.target = "_blank";
    imageLink.rel = "noopener";
    const sourceLink = document.createElement("a");
    sourceLink.className = "secondary";
    sourceLink.href = `https://github.com/Ding-Ding-Projects/tempdesk-/blob/${record.sourceCommit}/${record.sourcePath}`;
    sourceLink.textContent = "View source record";
    sourceLink.target = "_blank";
    sourceLink.rel = "noopener";
    actions.append(imageLink, sourceLink);
    copy.append(title, tags, meta, actions);
    article.append(figure, copy);
    return article;
  }));
  count.textContent = `${filtered.length} of ${records.length} reviewed captures`;
}

filterButtons.forEach(button => button.addEventListener("click", () => {
  selected = button.dataset.filter;
  filterButtons.forEach(item => {
    const active = item === button;
    item.classList.toggle("active", active);
    item.setAttribute("aria-pressed", String(active));
  });
  render();
}));
search.addEventListener("input", render);
fetch("gallery.json", {cache:"no-store"}).then(response => {
  if (!response.ok) throw new Error(`Inventory request returned ${response.status}`);
  return response.json();
}).then(data => {
  records = data;
  render();
}).catch(() => {
  count.textContent = "The capture inventory could not be loaded.";
});
