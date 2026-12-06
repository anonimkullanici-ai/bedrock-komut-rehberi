const commandData = document.getElementById("commandData");
const commands = commandData ? JSON.parse(commandData.textContent) : [];

const grid = document.getElementById("commandGrid");
const search = document.getElementById("searchInput");
const count = document.getElementById("resultCount");
const empty = document.getElementById("emptyState");
const title = document.getElementById("resultsTitle");
let category = "Tümü";

if (!grid || !search || !count || !empty || !title) {
  console.error("BlokKomut: Gerekli HTML alanları bulunamadı.");
} else {
  document.getElementById("allCount").textContent = commands.length;

  // Yazım hatalarına toleranslı arama için Levenshtein uzaklığı.
  function editDistance(a, b) {
    const row = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      let diagonal = row[0];
      row[0] = i;
      for (let j = 1; j <= b.length; j++) {
        const above = row[j];
        row[j] = Math.min(
          row[j] + 1,
          row[j - 1] + 1,
          diagonal + (a[i - 1] === b[j - 1] ? 0 : 1)
        );
        diagonal = above;
      }
    }
    return row[b.length];
  }

  function normalizeText(value) {
    return value.toLocaleLowerCase("tr-TR")
      .replaceAll("ı", "i")
      .normalize("NFD").replace(/[\\u0300-\\u036f]/g, "");
  }

  function matchesSearch(command, query) {
    if (!query) return true;
    const searchable = normalizeText([
      command.name, command.cmd, command.desc, command.search, command.category
    ].join(" "));
    if (searchable.includes(query)) return true;

    const queryWords = query.split(/\\s+/).filter(Boolean);
    const searchableWords = searchable.split(/[^a-z0-9_/?]+/).filter(Boolean);

    return queryWords.every(word => {
      if (searchableWords.some(candidate => candidate.includes(word))) return true;
      const maxDistance = word.length <= 4 ? 1 : word.length <= 8 ? 2 : 3;
      return searchableWords.some(candidate =>
        Math.abs(candidate.length - word.length) <= maxDistance &&
        editDistance(word, candidate) <= maxDistance
      );
    });
  }

  function render() {
    const q = normalizeText(search.value.trim());
    const found = commands.filter(c =>
      (category === "Tümü" || c.category === category) &&
      matchesSearch(c, q)
    );
    grid.innerHTML = found.map(c =>
      '<button class="command-card" data-id="' + c.id + '">' +
      '<div class="card-top"><span class="card-category">' + c.category + '</span><span class="arrow">↗</span></div>' +
      '<h3>' + c.name + '</h3><p>' + c.desc + '</p><span class="command-name">' + c.cmd + '</span></button>'
    ).join("");
    count.textContent = found.length + " komut";
    title.textContent = q ? "“" + search.value.trim() + "” arama sonuçları" :
      (category === "Tümü" ? "Komutları keşfet" : category + " komutları");
    empty.classList.toggle("hidden", found.length !== 0);
    grid.classList.toggle("hidden", found.length === 0);
  }

  function showDetail(c) {
    const backdrop = document.createElement("div");
    backdrop.className = "modal-backdrop";
    backdrop.innerHTML =
      '<article class="modal" role="dialog" aria-modal="true" aria-label="' + c.name + ' komutu">' +
      '<div class="modal-head"><div><span class="card-category">' + c.category + '</span><h2>' + c.name +
      ' <span class="green">(' + c.cmd + ')</span></h2></div><button class="close" aria-label="Kapat">✕</button></div>' +
      '<p class="modal-desc">' + c.desc + '</p>' +
      '<div class="detail-label">KULLANIM ŞEKLİ</div><div class="codebox"><code></code><button class="copy">Kopyala</button></div>' +
      '<div class="detail-label">ÖRNEK KOMUT</div><div class="codebox"><code></code><button class="copy">Kopyala</button></div>' +
      '<div class="detail-label">PARAMETRELER VE AÇIKLAMALAR</div><ul class="detail-list">' +
      c.details.map(x => '<li>' + x + '</li>').join("") + '</ul><div class="tip"><strong>Not:</strong> ' + c.tip + '</div></article>';
    const codes = backdrop.querySelectorAll(".codebox code");
    const copyButtons = backdrop.querySelectorAll(".copy");
    codes[0].textContent = c.syntax;
    codes[1].textContent = c.example;
    copyButtons.forEach((b, i) => {
      b.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(i === 0 ? c.syntax : c.example);
          b.textContent = "Kopyalandı ✓";
        } catch {
          b.textContent = "Kopyalanamadı";
        }
      });
    });
    document.body.appendChild(backdrop);
    backdrop.querySelector(".close").addEventListener("click", () => backdrop.remove());
    backdrop.addEventListener("click", e => { if (e.target === backdrop) backdrop.remove(); });
  }

  grid.addEventListener("click", e => {
    const card = e.target.closest("[data-id]");
    if (card) {
      const command = commands.find(c => c.id === card.dataset.id);
      if (command) showDetail(command);
    }
  });

  const searchForm = document.getElementById("searchForm");
  const searchButton = document.getElementById("searchButton");
  if (searchForm) searchForm.addEventListener("submit", e => { e.preventDefault(); render(); });
  if (searchButton) searchButton.addEventListener("click", render);
  search.addEventListener("keydown", e => {
    if (e.key === "Enter") { e.preventDefault(); render(); }
  });
  search.addEventListener("input", render);

  document.querySelectorAll(".category").forEach(b => b.addEventListener("click", () => {
    document.querySelectorAll(".category").forEach(x => x.classList.remove("active"));
    b.classList.add("active");
    category = b.dataset.category;
    render();
  }));
  document.querySelectorAll("[data-search]").forEach(b => b.addEventListener("click", () => {
    search.value = b.dataset.search;
    category = "Tümü";
    document.querySelectorAll(".category").forEach(x => x.classList.toggle("active", x.dataset.category === "Tümü"));
    render();
    search.focus();
  }));
  render();
}
