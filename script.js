const commands = [
 {id:"fill",name:"Doldurma",cmd:"/fill",category:"Dünya",desc:"İki koordinat arasındaki alanı seçtiğin blokla doldurur.",search:"doldur doldurma alan blok yapı küp",syntax:"/fill <x1> <y1> <z1> <x2> <y2> <z2> <blok>",example:"/fill 10 64 10 20 70 20 stone",details:["İlk üç değer başlangıç koordinatlarıdır (X Y Z).","Son üç değer bitiş koordinatlarıdır (X Y Z).","Son parametre, kullanılacak bloğun adıdır. Örnek: stone, dirt, glass."],tip:"Büyük alanları doldururken koordinatları dikkatli seç. Yanlış koordinatlar istemediğin blokları değiştirebilir."},
 {id:"tp",name:"Işınlanma",cmd:"/tp",category:"Oyuncu",desc:"Bir oyuncuyu başka bir oyuncuya veya koordinata ışınlar.",search:"ışınlan ışınlanma teleport git taşı",syntax:"/tp <hedef> <x> <y> <z>",example:"/tp @s 100 70 100",details:["@s komutu yazan oyuncuyu belirtir.","Koordinatlar X, Y ve Z sırasıyla yazılır.","Bir oyuncuya ışınlanmak için hedef oyuncunun adını kullanabilirsin."],tip:"Komutun bazı kullanımları hedef oyuncu ve izin ayarlarına bağlıdır."},
 {id:"give",name:"Eşya verme",cmd:"/give",category:"Eşya",desc:"Belirttiğin oyuncunun envanterine eşya verir.",search:"eşya verme item ver malzeme",syntax:"/give <oyuncu> <eşya> [miktar]",example:"/give @s diamond 64",details:["@s komutu yazan oyuncudur.","diamond eşyanın Minecraft kimliğidir.","64 verilecek eşya miktarıdır."],tip:"Eşya adlarını İngilizce Minecraft kimlikleriyle yazmalısın."},
 {id:"gamemode",name:"Oyun modu",cmd:"/gamemode",category:"Oyuncu",desc:"Oyuncunun oyun modunu değiştirir.",search:"oyun modu yaratıcı hayatta kalma macera izleyici",syntax:"/gamemode <mod> [oyuncu]",example:"/gamemode creative @s",details:["creative: Yaratıcı mod.","survival: Hayatta kalma modu.","adventure: Macera modu.","spectator: İzleyici modu (desteklenen Bedrock sürümlerinde)."],tip:"Komutu kullanmak için dünyada hilelerin açık olması ve yeterli yetkiye sahip olman gerekir."},
 {id:"time",name:"Zaman ayarlama",cmd:"/time",category:"Dünya",desc:"Dünyanın saatini değiştirir veya zamanı ilerletir.",search:"zaman saat gündüz gece sabah",syntax:"/time set <değer>",example:"/time set day",details:["day: Gündüz başlangıcı.","night: Gece başlangıcı.","noon: Öğle vakti.","midnight: Gece yarısı."],tip:"Belirli bir oyun zamanı için sayısal değer de kullanabilirsin."},
 {id:"weather",name:"Hava durumu",cmd:"/weather",category:"Dünya",desc:"Dünyadaki hava durumunu değiştirir.",search:"hava yağmur kar güneş fırtına",syntax:"/weather <clear|rain|thunder> [süre]",example:"/weather clear",details:["clear: Açık hava.","rain: Yağmur.","thunder: Gök gürültülü fırtına.","İsteğe bağlı süre saniye cinsindendir."],tip:"Kullanılabilen hava türleri biyoma ve oyun koşullarına göre farklı görünebilir."},
 {id:"effect",name:"Efekt verme",cmd:"/effect",category:"Oyuncu",desc:"Oyuncuya hız, güç veya görünmezlik gibi durum efektleri verir.",search:"efekt etki hız güç görünmezlik can",syntax:"/effect <oyuncu> <efekt> [süre] [seviye]",example:"/effect @s speed 60 1",details:["@s komutu yazan oyuncudur.","speed hız efektidir.","60 süreyi saniye olarak belirtir.","1 efekt seviyesidir; seviye değeri oyunda farklı güç düzeyleri oluşturur."],tip:"Efekti kaldırmak için /effect <oyuncu> clear kullanabilirsin."},
 {id:"clear",name:"Envanter temizleme",cmd:"/clear",category:"Eşya",desc:"Oyuncunun envanterindeki eşyaları siler.",search:"envanter temizle sil eşya kaldır",syntax:"/clear <oyuncu> [eşya] [veri] [maksimum miktar]",example:"/clear @s",details:["@s kendi envanterini belirtir.","Sadece belirli bir eşyayı silmek için eşya kimliği ekleyebilirsin.","İsteğe bağlı maksimum miktar ile silinecek adet sınırlandırılabilir."],tip:"Dikkat: Bu komut envanterdeki eşyaları silebilir. Kullanmadan önce hedefi kontrol et."},
 {id:"summon",name:"Varlık çağırma",cmd:"/summon",category:"Dünya",desc:"Belirttiğin konumda bir varlık veya canlı oluşturur.",search:"canlı çağır mob yarat hayvan yaratık",syntax:"/summon <varlık> [konum]",example:"/summon cow ~ ~ ~",details:["cow inek varlığının kimliğidir.","~ ~ ~ bulunduğun konumu ifade eder.","İstersen koordinatları kendin yazabilirsin."],tip:"Varlık kimliklerini İngilizce kullanmalısın."},
 {id:"setblock",name:"Blok yerleştirme",cmd:"/setblock",category:"Dünya",desc:"Belirttiğin koordinata tek bir blok yerleştirir.",search:"blok koy yerleştir değiştir",syntax:"/setblock <x> <y> <z> <blok>",example:"/setblock 10 64 10 gold_block",details:["İlk üç değer bloğun yerleştirileceği koordinattır.","Son değer blok kimliğidir."],tip:"Bu komut tek bir konumdaki bloğu değiştirir. Alan doldurmak için /fill kullan."},
 {id:"clone",name:"Alan kopyalama",cmd:"/clone",category:"Dünya",desc:"Bir bölgedeki blokları başka bir bölgeye kopyalar.",search:"kopyala kopyalama yapı taşı",syntax:"/clone <başlangıç> <bitiş> <hedef>",example:"/clone 0 64 0 5 69 5 20 64 20",details:["İlk koordinat grubu kopyalanacak alanın başlangıcıdır.","İkinci grup alanın bitişidir.","Son üç koordinat kopyanın yerleştirileceği konumdur."],tip:"Kaynak ve hedef alanların koordinatlarını dikkatlice belirle."},
 {id:"kick",name:"Oyuncuyu atma",cmd:"/kick",category:"Yönetim",desc:"Belirttiğin oyuncunun dünyadan ayrılmasını sağlar.",search:"oyuncu at sunucudan çıkar",syntax:"/kick <oyuncu> [sebep]",example:"/kick OyuncuAdi Kurallara aykırı davranış",details:["Oyuncu adı, çıkarılacak kişinin oyun içi adıdır.","İsteğe bağlı sebep, oyuncuya gösterilecek açıklamadır."],tip:"Bu komut için yeterli yönetici yetkisine sahip olmalısın."},
 {id:"list",name:"Oyuncuları listeleme",cmd:"/list",category:"Bilgi",desc:"Dünyada veya sunucuda bulunan oyuncuları listeler.",search:"kim var oyuncular liste kişi",syntax:"/list",example:"/list",details:["Komut, o anda bağlı olan oyuncuların listesini gösterir."],tip:"Çok oyunculu dünyalarda oyuncu listesini kontrol etmek için kullanışlıdır."},
 {id:"help",name:"Yardım",cmd:"/help",category:"Bilgi",desc:"Kullanılabilir komutlar hakkında yardım gösterir.",search:"yardım komut listesi nasıl",syntax:"/help [sayfa veya komut]",example:"/help",details:["/help genel komut yardımını gösterir.","/help fill belirli bir komut hakkında yardım isteyebilir."],tip:"Komutun oyun içindeki yardım metni sürüme göre değişebilir."},
 {id:"title",name:"Ekran yazısı",cmd:"/title",category:"Oyuncu",desc:"Oyuncunun ekranında başlık veya alt yazı gösterir.",search:"yazı mesaj başlık ekran duyuru",syntax:"/title <oyuncu> <title|subtitle|actionbar> <metin>",example:"/title @a title Merhaba!",details:["@a tüm oyuncuları hedefler.","title büyük başlık gösterir.","subtitle alt başlık, actionbar ise ekranın altındaki kısa yazıyı gösterir."],tip:"Metni komutun sonuna yaz. Özel karakterler ve boşluklarda tırnak kullanımı gerekebilir."}
];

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

  function render() {
    const q = search.value.trim().toLocaleLowerCase("tr-TR");
    const found = commands.filter(c =>
      (category === "Tümü" || c.category === category) &&
      (!q || [c.name, c.cmd, c.desc, c.search, c.category].join(" ").toLocaleLowerCase("tr-TR").includes(q))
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
