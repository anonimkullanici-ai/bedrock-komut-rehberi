const commands = [
  {
    "id": "ability",
    "name": "Yetenek ayarlama",
    "cmd": "/ability",
    "category": "Oyuncu",
    "desc": "Oyuncuların uçma gibi özel yeteneklerini yönetir.",
    "search": "uçma uçuş yetenek mayfly",
    "syntax": "/ability <oyuncu> <yetenek> <true|false>",
    "example": "/ability @s mayfly true",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help ability ile kontrol et."
  },
  {
    "id": "aimassist",
    "name": "Nişan yardımı",
    "cmd": "/aimassist",
    "category": "Oyuncu",
    "desc": "Desteklenen sürümlerde nişan yardımını yönetir.",
    "search": "nişan yardım aim assist",
    "syntax": "/aimassist <komut> ...",
    "example": "/aimassist",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help aimassist ile kontrol et."
  },
  {
    "id": "allowlist",
    "name": "İzin listesi",
    "cmd": "/allowlist",
    "category": "Sunucu",
    "desc": "Bedrock Dedicated Server izin listesini yönetir.",
    "search": "izin beyaz liste allowlist whitelist sunucu",
    "syntax": "/allowlist <add|remove|list|reload> ...",
    "example": "/allowlist list",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help allowlist ile kontrol et."
  },
  {
    "id": "camera",
    "name": "Kamera",
    "cmd": "/camera",
    "category": "Kamera",
    "desc": "Oyuncunun kamera görünümünü değiştirir.",
    "search": "kamera görünüm perspektif",
    "syntax": "/camera <hedef> <komut> ...",
    "example": "/camera @s set minecraft:free",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help camera ile kontrol et."
  },
  {
    "id": "camerashake",
    "name": "Kamera sarsıntısı",
    "cmd": "/camerashake",
    "category": "Kamera",
    "desc": "Oyuncuya kamera sarsıntısı efekti uygular veya durdurur.",
    "search": "kamera sallanma sarsıntı",
    "syntax": "/camerashake <add|stop> <hedef> ...",
    "example": "/camerashake add @s 0.5 2 rotational",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help camerashake ile kontrol et."
  },
  {
    "id": "changesetting",
    "name": "Sunucu ayarı",
    "cmd": "/changesetting",
    "category": "Sunucu",
    "desc": "Çalışan özel sunucudaki desteklenen ayarı değiştirir.",
    "search": "sunucu ayar",
    "syntax": "/changesetting <ayar> <değer>",
    "example": "/changesetting allow-cheats true",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help changesetting ile kontrol et."
  },
  {
    "id": "clear",
    "name": "Envanter temizleme",
    "cmd": "/clear",
    "category": "Eşya",
    "desc": "Oyuncunun envanterindeki eşyaları siler.",
    "search": "envanter temizle sil eşya",
    "syntax": "/clear <oyuncu> [eşya] [veri] [miktar]",
    "example": "/clear @s",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help clear ile kontrol et."
  },
  {
    "id": "clearspawnpoint",
    "name": "Doğma noktasını silme",
    "cmd": "/clearspawnpoint",
    "category": "Oyuncu",
    "desc": "Oyuncunun ayarlanmış doğma noktasını kaldırır.",
    "search": "doğma noktası spawn sil",
    "syntax": "/clearspawnpoint <oyuncu>",
    "example": "/clearspawnpoint @s",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help clearspawnpoint ile kontrol et."
  },
  {
    "id": "clone",
    "name": "Alan kopyalama",
    "cmd": "/clone",
    "category": "Dünya",
    "desc": "Bir bölgedeki blokları başka bir konuma kopyalar.",
    "search": "kopyala yapı alan",
    "syntax": "/clone <başlangıç> <bitiş> <hedef>",
    "example": "/clone 0 64 0 5 69 5 20 64 20",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help clone ile kontrol et."
  },
  {
    "id": "controlscheme",
    "name": "Kontrol şeması",
    "cmd": "/controlscheme",
    "category": "Oyuncu",
    "desc": "Desteklenen platformlarda oyuncu kamera kontrol şemasını ayarlar.",
    "search": "kontrol şema kamera",
    "syntax": "/controlscheme <hedef> ...",
    "example": "/controlscheme @s",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help controlscheme ile kontrol et."
  },
  {
    "id": "damage",
    "name": "Hasar",
    "cmd": "/damage",
    "category": "Oyuncu",
    "desc": "Belirtilen varlıklara oyun içi hasar uygular.",
    "search": "hasar damage",
    "syntax": "/damage <hedef> <miktar> [hasar türü]",
    "example": "/damage @s 2",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help damage ile kontrol et."
  },
  {
    "id": "daylock",
    "name": "Gündüz kilidi",
    "cmd": "/daylock",
    "category": "Dünya",
    "desc": "Gece-gündüz döngüsünü kilitler veya kilidi kaldırır.",
    "search": "gündüz kilitle gün döngü alwaysday",
    "syntax": "/daylock <true|false>",
    "example": "/daylock true",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help daylock ile kontrol et."
  },
  {
    "id": "deop",
    "name": "Operatör yetkisini kaldırma",
    "cmd": "/deop",
    "category": "Sunucu",
    "desc": "Bir oyuncunun operatör yetkisini kaldırır.",
    "search": "yetki kaldır op yönetim",
    "syntax": "/deop <oyuncu>",
    "example": "/deop OyuncuAdi",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help deop ile kontrol et."
  },
  {
    "id": "dialogue",
    "name": "NPC konuşması",
    "cmd": "/dialogue",
    "category": "Oyuncu",
    "desc": "Bir oyuncu için NPC diyalog penceresini açar.",
    "search": "npc konuşma diyalog",
    "syntax": "/dialogue <open|change> ...",
    "example": "/dialogue open @e[type=npc,c=1] @a",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help dialogue ile kontrol et."
  },
  {
    "id": "difficulty",
    "name": "Zorluk",
    "cmd": "/difficulty",
    "category": "Dünya",
    "desc": "Dünyanın zorluk seviyesini değiştirir.",
    "search": "zorluk kolay zor barışçıl",
    "syntax": "/difficulty <peaceful|easy|normal|hard>",
    "example": "/difficulty hard",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help difficulty ile kontrol et."
  },
  {
    "id": "effect",
    "name": "Efekt verme",
    "cmd": "/effect",
    "category": "Oyuncu",
    "desc": "Oyuncuya durum efekti verir veya efektleri temizler.",
    "search": "efekt hız güç görünmezlik",
    "syntax": "/effect <oyuncu> <efekt> [süre] [seviye]",
    "example": "/effect @s speed 60 1",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help effect ile kontrol et."
  },
  {
    "id": "enchant",
    "name": "Büyü basma",
    "cmd": "/enchant",
    "category": "Eşya",
    "desc": "Oyuncunun elindeki uygun eşyaya büyü uygular.",
    "search": "büyü enchant keskinlik",
    "syntax": "/enchant <oyuncu> <büyü> [seviye]",
    "example": "/enchant @s sharpness 5",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help enchant ile kontrol et."
  },
  {
    "id": "event",
    "name": "Varlık olayı",
    "cmd": "/event",
    "category": "Dünya",
    "desc": "Belirtilen varlıkta bir olay tetikler.",
    "search": "olay entity event",
    "syntax": "/event entity <hedef> <olay>",
    "example": "/event entity @e[type=cow,c=1] minecraft:ageable_grow_up",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help event ile kontrol et."
  },
  {
    "id": "execute",
    "name": "Koşullu komut çalıştırma",
    "cmd": "/execute",
    "category": "Veri/Mantık",
    "desc": "Bir komutu farklı varlık veya konum bağlamında çalıştırır; koşullar ekleyebilir.",
    "search": "execute koşul komut zincir",
    "syntax": "/execute <as|at|positioned|if|unless> ... run <komut>",
    "example": "/execute as @a at @s run say Merhaba",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help execute ile kontrol et."
  },
  {
    "id": "fill",
    "name": "Doldurma",
    "cmd": "/fill",
    "category": "Dünya",
    "desc": "İki koordinat arasındaki alanı seçtiğin blokla doldurur.",
    "search": "doldur alan blok yapı küp",
    "syntax": "/fill <x1> <y1> <z1> <x2> <y2> <z2> <blok>",
    "example": "/fill 10 64 10 20 70 20 stone",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help fill ile kontrol et."
  },
  {
    "id": "fog",
    "name": "Sis ayarı",
    "cmd": "/fog",
    "category": "Görsel",
    "desc": "Oyuncuya sis ayarı ekler, kaldırır veya sıfırlar.",
    "search": "sis fog görsel",
    "syntax": "/fog <hedef> <push|pop|remove> ...",
    "example": "/fog @s push minecraft:fog_default test",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help fog ile kontrol et."
  },
  {
    "id": "function",
    "name": "Fonksiyon çalıştırma",
    "cmd": "/function",
    "category": "Veri/Mantık",
    "desc": "Davranış paketindeki fonksiyon dosyasındaki komutları çalıştırır.",
    "search": "fonksiyon function behavior pack",
    "syntax": "/function <fonksiyon_adı>",
    "example": "/function baslangic",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help function ile kontrol et."
  },
  {
    "id": "gamemode",
    "name": "Oyun modu",
    "cmd": "/gamemode",
    "category": "Oyuncu",
    "desc": "Oyuncunun oyun modunu değiştirir.",
    "search": "oyun modu yaratıcı hayatta kalma macera izleyici",
    "syntax": "/gamemode <survival|creative|adventure|spectator> [oyuncu]",
    "example": "/gamemode creative @s",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help gamemode ile kontrol et."
  },
  {
    "id": "gamerule",
    "name": "Oyun kuralı",
    "cmd": "/gamerule",
    "category": "Dünya",
    "desc": "Dünyanın oyun kurallarını görüntüler veya değiştirir.",
    "search": "oyun kuralı gamerule gece gündüz mob",
    "syntax": "/gamerule <kural> [değer]",
    "example": "/gamerule doDaylightCycle false",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help gamerule ile kontrol et."
  },
  {
    "id": "gametest",
    "name": "GameTest",
    "cmd": "/gametest",
    "category": "Script",
    "desc": "Deneysel GameTest sisteminde testleri yönetir; deney gerektirebilir.",
    "search": "gametest test deneysel",
    "syntax": "/gametest <run|create|...> ...",
    "example": "/gametest run",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help gametest ile kontrol et."
  },
  {
    "id": "give",
    "name": "Eşya verme",
    "cmd": "/give",
    "category": "Eşya",
    "desc": "Belirttiğin oyuncunun envanterine eşya verir.",
    "search": "eşya verme item malzeme",
    "syntax": "/give <oyuncu> <eşya> [miktar]",
    "example": "/give @s diamond 64",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help give ile kontrol et."
  },
  {
    "id": "help",
    "name": "Yardım",
    "cmd": "/help",
    "category": "Bilgi",
    "desc": "Komut listesini veya belirli bir komutun kullanımını gösterir.",
    "search": "yardım komut listesi nasıl",
    "syntax": "/help [sayfa veya komut]",
    "example": "/help fill",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help help ile kontrol et."
  },
  {
    "id": "hud",
    "name": "Arayüz ayarı",
    "cmd": "/hud",
    "category": "Oyuncu",
    "desc": "Oyuncunun ekrandaki HUD öğelerini gösterir veya gizler.",
    "search": "hud arayüz ekran göster gizle",
    "syntax": "/hud <oyuncu> <komut> ...",
    "example": "/hud @s hide paperdoll",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help hud ile kontrol et."
  },
  {
    "id": "inputpermission",
    "name": "Girdi izni",
    "cmd": "/inputpermission",
    "category": "Oyuncu",
    "desc": "Oyuncunun hareket veya kamera gibi giriş izinlerini ayarlar.",
    "search": "inputpermission hareket kamera kontrol",
    "syntax": "/inputpermission set <oyuncu> <girdi> <enabled|disabled>",
    "example": "/inputpermission set @s movement disabled",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help inputpermission ile kontrol et."
  },
  {
    "id": "kick",
    "name": "Oyuncuyu atma",
    "cmd": "/kick",
    "category": "Sunucu",
    "desc": "Belirtilen oyuncuyu sunucudan çıkarır.",
    "search": "oyuncu at sunucudan çıkar",
    "syntax": "/kick <oyuncu> [sebep]",
    "example": "/kick OyuncuAdi Kural ihlali",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help kick ile kontrol et."
  },
  {
    "id": "kill",
    "name": "Varlık kaldırma",
    "cmd": "/kill",
    "category": "Oyuncu",
    "desc": "Belirtilen oyuncu veya varlıkları oyundan kaldırır.",
    "search": "öldür mob varlık sil",
    "syntax": "/kill [hedef]",
    "example": "/kill @e[type=zombie]",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help kill ile kontrol et."
  },
  {
    "id": "list",
    "name": "Oyuncuları listeleme",
    "cmd": "/list",
    "category": "Bilgi",
    "desc": "Sunucuda veya dünyada bulunan oyuncuları listeler.",
    "search": "oyuncu liste kim var",
    "syntax": "/list",
    "example": "/list",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help list ile kontrol et."
  },
  {
    "id": "locate",
    "name": "Yapı veya biyom bulma",
    "cmd": "/locate",
    "category": "Dünya",
    "desc": "En yakın uygun yapı, biyom veya ilgi noktasını bulur.",
    "search": "köy yapı biyom bul locate",
    "syntax": "/locate <structure|biome> <hedef>",
    "example": "/locate structure village",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help locate ile kontrol et."
  },
  {
    "id": "loot",
    "name": "Ganimet tablosu",
    "cmd": "/loot",
    "category": "Eşya",
    "desc": "Bir ganimet tablosunun sonuçlarını envantere veya dünyaya çıkarır.",
    "search": "loot ganimet tablo eşya",
    "syntax": "/loot <komut> ...",
    "example": "/loot give @s loot <tablo>",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help loot ile kontrol et."
  },
  {
    "id": "me",
    "name": "Eylem mesajı",
    "cmd": "/me",
    "category": "Sohbet",
    "desc": "Sohbette oyuncunun yaptığı eylem biçiminde mesaj gösterir.",
    "search": "sohbet eylem mesaj",
    "syntax": "/me <mesaj>",
    "example": "/me inşa etmeye başladı",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help me ile kontrol et."
  },
  {
    "id": "mobevent",
    "name": "Yaratık olayı",
    "cmd": "/mobevent",
    "category": "Dünya",
    "desc": "Belirli yaratık olaylarının çalışmasına izin verir veya engeller.",
    "search": "mob olay baskın devriye",
    "syntax": "/mobevent <olay> [true|false]",
    "example": "/mobevent minecraft:pillager_patrols_event false",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help mobevent ile kontrol et."
  },
  {
    "id": "music",
    "name": "Müzik",
    "cmd": "/music",
    "category": "Ses/Görsel",
    "desc": "Oyundaki müzik parçalarını kontrol eder.",
    "search": "müzik music ses",
    "syntax": "/music <play|queue|stop> ...",
    "example": "/music stop",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help music ile kontrol et."
  },
  {
    "id": "op",
    "name": "Operatör yetkisi verme",
    "cmd": "/op",
    "category": "Sunucu",
    "desc": "Bir oyuncuya operatör yetkisi verir.",
    "search": "operatör yetki yönetim",
    "syntax": "/op <oyuncu>",
    "example": "/op OyuncuAdi",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help op ile kontrol et."
  },
  {
    "id": "packstack",
    "name": "Paket listesini gösterme",
    "cmd": "/packstack",
    "category": "Sunucu",
    "desc": "İstemci veya sunucu paket sıralamasını sohbete yazar.",
    "search": "paket resource behavior packstack",
    "syntax": "/packstack",
    "example": "/packstack",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help packstack ile kontrol et."
  },
  {
    "id": "particle",
    "name": "Parçacık oluşturma",
    "cmd": "/particle",
    "category": "Ses/Görsel",
    "desc": "Belirtilen konumda parçacık efekti oluşturur.",
    "search": "parçacık efekt particle görsel",
    "syntax": "/particle <parçacık> [konum]",
    "example": "/particle minecraft:basic_flame_particle ~ ~1 ~",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help particle ile kontrol et."
  },
  {
    "id": "permission",
    "name": "İzinleri yenileme",
    "cmd": "/permission",
    "category": "Sunucu",
    "desc": "Sunucu izin ayarlarını yeniden yükler ve uygular.",
    "search": "izin permission sunucu",
    "syntax": "/permission <komut> ...",
    "example": "/permission reload",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help permission ile kontrol et."
  },
  {
    "id": "place",
    "name": "Yapı veya özellik yerleştirme",
    "cmd": "/place",
    "category": "Dünya",
    "desc": "Desteklenen yapı, özellik veya jigsaw içeriğini dünyaya yerleştirir.",
    "search": "place yapı özellik jigsaw",
    "syntax": "/place <feature|structure|jigsaw> ...",
    "example": "/place feature <özellik_adı> ~ ~ ~",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help place ile kontrol et."
  },
  {
    "id": "playanimation",
    "name": "Animasyon oynatma",
    "cmd": "/playanimation",
    "category": "Görsel",
    "desc": "Bir veya daha fazla varlıkta tek seferlik animasyon oynatır.",
    "search": "animasyon hareket playanimation",
    "syntax": "/playanimation <hedef> <animasyon> ...",
    "example": "/playanimation @s animation.wave",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help playanimation ile kontrol et."
  },
  {
    "id": "playsound",
    "name": "Ses çalma",
    "cmd": "/playsound",
    "category": "Ses/Görsel",
    "desc": "Belirtilen oyuncuya veya konuma ses çalar.",
    "search": "ses çal playsound",
    "syntax": "/playsound <ses> [hedef] [konum] ...",
    "example": "/playsound random.pop @s",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help playsound ile kontrol et."
  },
  {
    "id": "project",
    "name": "Editor projesi",
    "cmd": "/project",
    "category": "Bilgi",
    "desc": "Minecraft Editor projeleri için ek yönetim araçları sunar; her sürümde bulunmayabilir.",
    "search": "editor proje",
    "syntax": "/project <komut> ...",
    "example": "/project",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help project ile kontrol et."
  },
  {
    "id": "recipe",
    "name": "Tarif kilidi",
    "cmd": "/recipe",
    "category": "Eşya",
    "desc": "Oyuncunun üretebileceği yerleşik tariflerin kilidini açar veya kapatır.",
    "search": "tarif recipe üretim kilit",
    "syntax": "/recipe <give|take> <oyuncu> <tarif>",
    "example": "/recipe give @s *",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help recipe ile kontrol et."
  },
  {
    "id": "reload",
    "name": "Paketleri yenileme",
    "cmd": "/reload",
    "category": "Sunucu",
    "desc": "Davranış paketlerindeki fonksiyon ve script dosyalarını yeniden yükler.",
    "search": "reload yenile script function",
    "syntax": "/reload",
    "example": "/reload",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help reload ile kontrol et."
  },
  {
    "id": "reloadconfig",
    "name": "Sunucu yapılandırması",
    "cmd": "/reloadconfig",
    "category": "Sunucu",
    "desc": "Değişken, gizli değer ve izinlerle ilgili yapılandırma dosyalarını yeniden yükler.",
    "search": "config yapılandırma yenile",
    "syntax": "/reloadconfig",
    "example": "/reloadconfig",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help reloadconfig ile kontrol et."
  },
  {
    "id": "reloadpacketlimitconfig",
    "name": "Paket sınırı ayarı",
    "cmd": "/reloadpacketlimitconfig",
    "category": "Sunucu",
    "desc": "Sunucu paket sınırı yapılandırmasını dosyadan yeniden yükler.",
    "search": "packet limit ağ sunucu",
    "syntax": "/reloadpacketlimitconfig",
    "example": "/reloadpacketlimitconfig",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help reloadpacketlimitconfig ile kontrol et."
  },
  {
    "id": "replaceitem",
    "name": "Eşya yuvası değiştirme",
    "cmd": "/replaceitem",
    "category": "Eşya",
    "desc": "Bir varlığın veya bloğun envanter yuvasındaki eşyayı değiştirir.",
    "search": "eşya değiştir yuva replaceitem",
    "syntax": "/replaceitem <block|entity> ...",
    "example": "/replaceitem entity @s slot.weapon.mainhand 0 diamond_sword",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help replaceitem ile kontrol et."
  },
  {
    "id": "ride",
    "name": "Binme ve bindirme",
    "cmd": "/ride",
    "category": "Dünya",
    "desc": "Varlıkları başka varlıklara bindirir, indirir veya binek ilişkisini yönetir.",
    "search": "binmek at ride",
    "syntax": "/ride <hedef> <komut> ...",
    "example": "/ride @s start_riding @e[type=horse,c=1]",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help ride ile kontrol et."
  },
  {
    "id": "save",
    "name": "Dünya kaydı",
    "cmd": "/save",
    "category": "Sunucu",
    "desc": "Dünyanın kaydetme işlemlerini kontrol eder.",
    "search": "kaydet kayıt dünya save",
    "syntax": "/save <hold|query|resume>",
    "example": "/save query",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help save ile kontrol et."
  },
  {
    "id": "say",
    "name": "Sohbet mesajı",
    "cmd": "/say",
    "category": "Sohbet",
    "desc": "Tüm oyunculara genel sohbet mesajı gönderir.",
    "search": "mesaj duyuru sohbet",
    "syntax": "/say <mesaj>",
    "example": "/say Herkese merhaba!",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help say ile kontrol et."
  },
  {
    "id": "scoreboard",
    "name": "Skor tablosu",
    "cmd": "/scoreboard",
    "category": "Veri/Mantık",
    "desc": "Amaçlar ve oyuncu puanları oluşturur, değiştirir ve gösterir.",
    "search": "skor puan scoreboard sayaç",
    "syntax": "/scoreboard <objectives|players> ...",
    "example": "/scoreboard objectives add Puan dummy",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help scoreboard ile kontrol et."
  },
  {
    "id": "schedule",
    "name": "Zamanlanmış fonksiyon",
    "cmd": "/schedule",
    "category": "Veri/Mantık",
    "desc": "Bir fonksiyonu alan yüklendiğinde veya belirli süre sonra çalıştırır.",
    "search": "schedule zamanla fonksiyon gecikme",
    "syntax": "/schedule <on_area_loaded|delay> ...",
    "example": "/schedule delay 10s function baslangic",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help schedule ile kontrol et."
  },
  {
    "id": "scriptevent",
    "name": "Script olayı",
    "cmd": "/scriptevent",
    "category": "Script",
    "desc": "Belirli olay kimliği ve mesajla script tarafında olay tetikler.",
    "search": "scriptevent script olay",
    "syntax": "/scriptevent <olay_kimliği> <mesaj>",
    "example": "/scriptevent ornek:basla merhaba",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help scriptevent ile kontrol et."
  },
  {
    "id": "script",
    "name": "Script hata ayıklama",
    "cmd": "/script",
    "category": "Script",
    "desc": "Minecraft script sistemi için hata ayıklama seçenekleri sunar.",
    "search": "script hata ayıklama",
    "syntax": "/script <komut> ...",
    "example": "/script",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help script ile kontrol et."
  },
  {
    "id": "setblock",
    "name": "Blok yerleştirme",
    "cmd": "/setblock",
    "category": "Dünya",
    "desc": "Belirttiğin koordinattaki bloğu değiştirir.",
    "search": "blok koy yerleştir değiştir",
    "syntax": "/setblock <x> <y> <z> <blok>",
    "example": "/setblock 10 64 10 gold_block",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help setblock ile kontrol et."
  },
  {
    "id": "setmaxplayers",
    "name": "Oyuncu sınırı",
    "cmd": "/setmaxplayers",
    "category": "Sunucu",
    "desc": "Özel sunucudaki azami oyuncu sayısını ayarlar.",
    "search": "maksimum oyuncu sınır",
    "syntax": "/setmaxplayers <sayı>",
    "example": "/setmaxplayers 20",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help setmaxplayers ile kontrol et."
  },
  {
    "id": "setworldspawn",
    "name": "Dünya doğma noktası",
    "cmd": "/setworldspawn",
    "category": "Dünya",
    "desc": "Yeni oyuncuların ve yeniden doğanların dünya doğma noktasını ayarlar.",
    "search": "spawn dünya doğma başlangıç",
    "syntax": "/setworldspawn [x] [y] [z]",
    "example": "/setworldspawn 0 64 0",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help setworldspawn ile kontrol et."
  },
  {
    "id": "spawnpoint",
    "name": "Oyuncu doğma noktası",
    "cmd": "/spawnpoint",
    "category": "Oyuncu",
    "desc": "Bir oyuncunun yeniden doğma noktasını ayarlar.",
    "search": "spawnpoint doğma yatak nokta",
    "syntax": "/spawnpoint <oyuncu> [x] [y] [z]",
    "example": "/spawnpoint @s 100 64 100",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help spawnpoint ile kontrol et."
  },
  {
    "id": "spreadplayers",
    "name": "Oyuncuları dağıtma",
    "cmd": "/spreadplayers",
    "category": "Oyuncu",
    "desc": "Hedef varlıkları belirli bir alan içinde farklı konumlara dağıtır.",
    "search": "dağıt oyuncular rastgele",
    "syntax": "/spreadplayers <x> <z> <mesafe> <yarıçap> <hedef>",
    "example": "/spreadplayers 0 0 5 30 @a",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help spreadplayers ile kontrol et."
  },
  {
    "id": "stopsound",
    "name": "Sesi durdurma",
    "cmd": "/stopsound",
    "category": "Ses/Görsel",
    "desc": "Bir oyuncuda çalmakta olan sesi veya belirli sesleri durdurur.",
    "search": "ses durdur stopsound",
    "syntax": "/stopsound <oyuncu> [ses]",
    "example": "/stopsound @s",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help stopsound ile kontrol et."
  },
  {
    "id": "stop",
    "name": "Sunucuyu durdurma",
    "cmd": "/stop",
    "category": "Sunucu",
    "desc": "Dedicated Server oturumunu durdurur.",
    "search": "sunucu kapat durdur",
    "syntax": "/stop",
    "example": "/stop",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help stop ile kontrol et."
  },
  {
    "id": "structure",
    "name": "Yapı kaydetme ve yükleme",
    "cmd": "/structure",
    "category": "Dünya",
    "desc": "Yapıları kaydeder, yükler veya yönetir.",
    "search": "structure yapı kaydet yükle",
    "syntax": "/structure <save|load|delete> ...",
    "example": "/structure save ev 0 60 0 10 70 10",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help structure ile kontrol et."
  },
  {
    "id": "summon",
    "name": "Varlık çağırma",
    "cmd": "/summon",
    "category": "Dünya",
    "desc": "Belirttiğin konumda bir varlık oluşturur.",
    "search": "canlı çağır mob yarat hayvan",
    "syntax": "/summon <varlık> [konum]",
    "example": "/summon cow ~ ~ ~",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help summon ile kontrol et."
  },
  {
    "id": "tag",
    "name": "Etiket yönetimi",
    "cmd": "/tag",
    "category": "Veri/Mantık",
    "desc": "Varlıklara etiket ekler, kaldırır veya etiketlerini listeler.",
    "search": "etiket tag takım",
    "syntax": "/tag <hedef> <add|remove|list> [etiket]",
    "example": "/tag @s add Takim1",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help tag ile kontrol et."
  },
  {
    "id": "tell",
    "name": "Özel mesaj",
    "cmd": "/tell",
    "category": "Sohbet",
    "desc": "Bir oyuncuya veya oyunculara özel mesaj gönderir.",
    "search": "özel mesaj whisper msg",
    "syntax": "/tell <oyuncu> <mesaj>",
    "example": "/tell OyuncuAdi Merhaba",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help tell ile kontrol et."
  },
  {
    "id": "tellraw",
    "name": "Biçimli mesaj",
    "cmd": "/tellraw",
    "category": "Sohbet",
    "desc": "JSON biçimindeki mesajı hedef oyuncuların sohbetine gönderir.",
    "search": "tellraw json renkli mesaj",
    "syntax": "/tellraw <hedef> <json>",
    "example": "/tellraw @a {\"rawtext\":[{\"text\":\"Merhaba!\"}]}",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help tellraw ile kontrol et."
  },
  {
    "id": "teleport",
    "name": "Işınlanma",
    "cmd": "/teleport",
    "category": "Oyuncu",
    "desc": "Oyuncuları veya varlıkları koordinata ya da başka bir hedefe ışınlar.",
    "search": "ışınlan tp teleport taşı",
    "syntax": "/tp <hedef> <konum veya hedef>",
    "example": "/tp @s 100 70 100",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help teleport ile kontrol et."
  },
  {
    "id": "testfor",
    "name": "Varlık testi",
    "cmd": "/testfor",
    "category": "Veri/Mantık",
    "desc": "Belirtilen koşullara uyan varlıkları sayar veya kontrol eder.",
    "search": "testfor varlık kontrol say",
    "syntax": "/testfor <hedef>",
    "example": "/testfor @e[type=cow]",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help testfor ile kontrol et."
  },
  {
    "id": "testforblock",
    "name": "Blok testi",
    "cmd": "/testforblock",
    "category": "Veri/Mantık",
    "desc": "Belirli koordinatta istenen bloğun bulunup bulunmadığını kontrol eder.",
    "search": "blok kontrol testforblock",
    "syntax": "/testforblock <x> <y> <z> <blok>",
    "example": "/testforblock 0 64 0 stone",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help testforblock ile kontrol et."
  },
  {
    "id": "testforblocks",
    "name": "Alan karşılaştırma",
    "cmd": "/testforblocks",
    "category": "Veri/Mantık",
    "desc": "İki bölgedeki blokların aynı olup olmadığını kontrol eder.",
    "search": "alan karşılaştır testforblocks",
    "syntax": "/testforblocks <başlangıç> <bitiş> <hedef>",
    "example": "/testforblocks 0 64 0 5 69 5 20 64 20",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help testforblocks ile kontrol et."
  },
  {
    "id": "tickingarea",
    "name": "Etkin alan",
    "cmd": "/tickingarea",
    "category": "Dünya",
    "desc": "Belirtilen alanın oyuncu uzaktayken de çalışır durumda kalmasını sağlar.",
    "search": "tickingarea yüklü alan chunk",
    "syntax": "/tickingarea <add|remove|list> ...",
    "example": "/tickingarea list",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help tickingarea ile kontrol et."
  },
  {
    "id": "time",
    "name": "Zaman ayarlama",
    "cmd": "/time",
    "category": "Dünya",
    "desc": "Dünyanın saatini değiştirir veya zamanı ilerletir.",
    "search": "zaman saat gündüz gece sabah",
    "syntax": "/time <set|add|query> ...",
    "example": "/time set day",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help time ile kontrol et."
  },
  {
    "id": "title",
    "name": "Ekran yazısı",
    "cmd": "/title",
    "category": "Sohbet",
    "desc": "Oyuncunun ekranında başlık, alt başlık veya kısa eylem yazısı gösterir.",
    "search": "yazı mesaj başlık ekran",
    "syntax": "/title <oyuncu> <title|subtitle|actionbar> <metin>",
    "example": "/title @a title Merhaba!",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help title ile kontrol et."
  },
  {
    "id": "titleraw",
    "name": "JSON ekran yazısı",
    "cmd": "/titleraw",
    "category": "Sohbet",
    "desc": "Ekran başlığında JSON biçimli metin gösterir.",
    "search": "titleraw json başlık",
    "syntax": "/titleraw <oyuncu> <title|subtitle|actionbar> <json>",
    "example": "/titleraw @a title {\"rawtext\":[{\"text\":\"Merhaba\"}]}",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help titleraw ile kontrol et."
  },
  {
    "id": "toggledownfall",
    "name": "Hava durumunu değiştirme",
    "cmd": "/toggledownfall",
    "category": "Dünya",
    "desc": "Desteklenen sürümlerde yağış durumunu tersine çevirir.",
    "search": "yağmur hava toggle downfall",
    "syntax": "/toggledownfall",
    "example": "/toggledownfall",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help toggledownfall ile kontrol et."
  },
  {
    "id": "transfer",
    "name": "Sunucuya aktarma",
    "cmd": "/transfer",
    "category": "Sunucu",
    "desc": "Dedicated Server ortamında oyuncuyu başka sunucuya aktarır.",
    "search": "server transfer sunucu taşı",
    "syntax": "/transfer <sunucu_adresi> [port] [oyuncu]",
    "example": "/transfer play.example.net 19132 @s",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help transfer ile kontrol et."
  },
  {
    "id": "weather",
    "name": "Hava durumu",
    "cmd": "/weather",
    "category": "Dünya",
    "desc": "Dünyadaki hava durumunu değiştirir.",
    "search": "hava yağmur kar güneş fırtına",
    "syntax": "/weather <clear|rain|thunder> [süre]",
    "example": "/weather clear",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help weather ile kontrol et."
  },
  {
    "id": "wsserver",
    "name": "WebSocket bağlantısı",
    "cmd": "/wsserver",
    "category": "Sunucu",
    "desc": "Desteklenen WebSocket sunucusuna bağlanmayı dener.",
    "search": "websocket wsserver bağlantı",
    "syntax": "/wsserver <sunucu_adresi> [port]",
    "example": "/wsserver localhost 3000",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help wsserver ile kontrol et."
  },
  {
    "id": "xp",
    "name": "Deneyim verme",
    "cmd": "/xp",
    "category": "Oyuncu",
    "desc": "Oyuncuya deneyim puanı veya seviye ekler.",
    "search": "xp deneyim tecrübe seviye",
    "syntax": "/xp <miktar>L [oyuncu]",
    "example": "/xp 10L @s",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help xp ile kontrol et."
  },
  {
    "id": "alwaysday",
    "name": "Sürekli gündüz (takma ad)",
    "cmd": "/alwaysday",
    "category": "Dünya",
    "desc": "Gündüz kilidi komutunun alternatif adıdır.",
    "search": "alwaysday gündüz kilit",
    "syntax": "/alwaysday <true|false>",
    "example": "/alwaysday true",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help alwaysday ile kontrol et."
  },
  {
    "id": "?",
    "name": "Yardım kısayolu",
    "cmd": "/?",
    "category": "Bilgi",
    "desc": "/help komutunun Bedrock Edition kısayoludur.",
    "search": "soru işareti yardım kısa yol",
    "syntax": "/? [sayfa veya komut]",
    "example": "/?",
    "details": [
      "Komutu sohbet alanına / işaretiyle yazarak çalıştır.",
      "Açılı ayraç içindeki alanları kendi hedefin, koordinatın veya değerlerinle değiştir.",
      "Köşeli ayraç içindeki parametreler isteğe bağlıdır; komutun alt kullanımı sürüme göre değişebilir."
    ],
    "tip": "Komutun tüm alt seçenekleri ve kullanılabilir parametreleri Minecraft sürümüne, dünyadaki yetkine ve sunucu türüne bağlı olabilir. Oyundaki güncel sözdizimini /help ? ile kontrol et."
  },
  {
    "id": "tp",
    "name": "Işınlanma kısa adı",
    "cmd": "/tp",
    "category": "Oyuncu",
    "desc": "/teleport komutunun kısa yazımıdır.",
    "search": "tp ışınlan teleport",
    "syntax": "/tp <hedef> <konum veya hedef>",
    "example": "/tp @s 100 70 100",
    "details": [
      "Bu komut her Bedrock platformunda veya her dünya türünde kullanılmayabilir.",
      "Komutu sohbet alanına / işaretiyle yazarak dene; tanınmıyorsa kullandığın sürüm ya da ortam desteklemiyor olabilir.",
      "Güncel alt kullanımları oyun içindeki /help komutuyla kontrol et."
    ],
    "tip": "Bu ad, Microsoft'un Bedrock komut yardımında veya özel ortam komutlarında geçen bir komut/alternatif addır. Platform, sürüm ve sunucu türüne göre kullanılamayabilir."
  },
  {
    "id": "msg",
    "name": "Özel mesaj kısa adı",
    "cmd": "/msg",
    "category": "Sohbet",
    "desc": "/tell komutunun kısa adıdır; oyuncuya özel mesaj gönderir.",
    "search": "msg özel mesaj tell whisper",
    "syntax": "/msg <oyuncu> <mesaj>",
    "example": "/msg OyuncuAdi Merhaba",
    "details": [
      "Bu komut her Bedrock platformunda veya her dünya türünde kullanılmayabilir.",
      "Komutu sohbet alanına / işaretiyle yazarak dene; tanınmıyorsa kullandığın sürüm ya da ortam desteklemiyor olabilir.",
      "Güncel alt kullanımları oyun içindeki /help komutuyla kontrol et."
    ],
    "tip": "Bu ad, Microsoft'un Bedrock komut yardımında veya özel ortam komutlarında geçen bir komut/alternatif addır. Platform, sürüm ve sunucu türüne göre kullanılamayabilir."
  },
  {
    "id": "w",
    "name": "Özel mesaj kısa adı",
    "cmd": "/w",
    "category": "Sohbet",
    "desc": "/tell komutunun kısa adıdır; oyuncuya özel mesaj gönderir.",
    "search": "w özel mesaj tell",
    "syntax": "/w <oyuncu> <mesaj>",
    "example": "/w OyuncuAdi Merhaba",
    "details": [
      "Bu komut her Bedrock platformunda veya her dünya türünde kullanılmayabilir.",
      "Komutu sohbet alanına / işaretiyle yazarak dene; tanınmıyorsa kullandığın sürüm ya da ortam desteklemiyor olabilir.",
      "Güncel alt kullanımları oyun içindeki /help komutuyla kontrol et."
    ],
    "tip": "Bu ad, Microsoft'un Bedrock komut yardımında veya özel ortam komutlarında geçen bir komut/alternatif addır. Platform, sürüm ve sunucu türüne göre kullanılamayabilir."
  },
  {
    "id": "whitelist",
    "name": "İzin listesi kısa adı",
    "cmd": "/whitelist",
    "category": "Sunucu",
    "desc": "Sunucu izin listesini yönetmek için kullanılan alternatif addır.",
    "search": "whitelist allowlist beyaz liste",
    "syntax": "/whitelist <komut> ...",
    "example": "/whitelist list",
    "details": [
      "Bu komut her Bedrock platformunda veya her dünya türünde kullanılmayabilir.",
      "Komutu sohbet alanına / işaretiyle yazarak dene; tanınmıyorsa kullandığın sürüm ya da ortam desteklemiyor olabilir.",
      "Güncel alt kullanımları oyun içindeki /help komutuyla kontrol et."
    ],
    "tip": "Bu ad, Microsoft'un Bedrock komut yardımında veya özel ortam komutlarında geçen bir komut/alternatif addır. Platform, sürüm ve sunucu türüne göre kullanılamayabilir."
  },
  {
    "id": "connect",
    "name": "WebSocket bağlantısı kısa adı",
    "cmd": "/connect",
    "category": "Sunucu",
    "desc": "WebSocket sunucusuna bağlanma komutunun alternatif adıdır.",
    "search": "connect websocket wsserver",
    "syntax": "/connect <sunucu_adresi>",
    "example": "/connect localhost",
    "details": [
      "Bu komut her Bedrock platformunda veya her dünya türünde kullanılmayabilir.",
      "Komutu sohbet alanına / işaretiyle yazarak dene; tanınmıyorsa kullandığın sürüm ya da ortam desteklemiyor olabilir.",
      "Güncel alt kullanımları oyun içindeki /help komutuyla kontrol et."
    ],
    "tip": "Bu ad, Microsoft'un Bedrock komut yardımında veya özel ortam komutlarında geçen bir komut/alternatif addır. Platform, sürüm ve sunucu türüne göre kullanılamayabilir."
  },
  {
    "id": "gettopsolidblock",
    "name": "En üst katı blok",
    "cmd": "/gettopsolidblock",
    "category": "Bilgi",
    "desc": "Belirtilen konumdaki en üst katı bloğun koordinatını sorgular; sürüm/ortama bağlıdır.",
    "search": "gettopsolidblock üst blok koordinat",
    "syntax": "/gettopsolidblock <x> <z>",
    "example": "/gettopsolidblock 0 0",
    "details": [
      "Bu komut her Bedrock platformunda veya her dünya türünde kullanılmayabilir.",
      "Komutu sohbet alanına / işaretiyle yazarak dene; tanınmıyorsa kullandığın sürüm ya da ortam desteklemiyor olabilir.",
      "Güncel alt kullanımları oyun içindeki /help komutuyla kontrol et."
    ],
    "tip": "Bu ad, Microsoft'un Bedrock komut yardımında veya özel ortam komutlarında geçen bir komut/alternatif addır. Platform, sürüm ve sunucu türüne göre kullanılamayabilir."
  },
  {
    "id": "listd",
    "name": "Oyuncu listesi ayrıntısı",
    "cmd": "/listd",
    "category": "Sunucu",
    "desc": "Bazı sunucu ortamlarında oyuncu listesiyle ilişkili yönetim komutudur; standart dünyalarda bulunmayabilir.",
    "search": "listd dedicated server",
    "syntax": "/listd",
    "example": "/listd",
    "details": [
      "Bu komut her Bedrock platformunda veya her dünya türünde kullanılmayabilir.",
      "Komutu sohbet alanına / işaretiyle yazarak dene; tanınmıyorsa kullandığın sürüm ya da ortam desteklemiyor olabilir.",
      "Güncel alt kullanımları oyun içindeki /help komutuyla kontrol et."
    ],
    "tip": "Bu ad, Microsoft'un Bedrock komut yardımında veya özel ortam komutlarında geçen bir komut/alternatif addır. Platform, sürüm ve sunucu türüne göre kullanılamayabilir."
  },
  {
    "id": "ops",
    "name": "Operatör listesi",
    "cmd": "/ops",
    "category": "Sunucu",
    "desc": "Bazı sunucu ortamlarında operatör listesini görüntülemek için kullanılır.",
    "search": "ops operatör listesi",
    "syntax": "/ops",
    "example": "/ops",
    "details": [
      "Bu komut her Bedrock platformunda veya her dünya türünde kullanılmayabilir.",
      "Komutu sohbet alanına / işaretiyle yazarak dene; tanınmıyorsa kullandığın sürüm ya da ortam desteklemiyor olabilir.",
      "Güncel alt kullanımları oyun içindeki /help komutuyla kontrol et."
    ],
    "tip": "Bu ad, Microsoft'un Bedrock komut yardımında veya özel ortam komutlarında geçen bir komut/alternatif addır. Platform, sürüm ve sunucu türüne göre kullanılamayabilir."
  },
  {
    "id": "querytarget",
    "name": "Hedef bilgisi sorgulama",
    "cmd": "/querytarget",
    "category": "Bilgi",
    "desc": "Hedef varlıkların teknik bilgilerini sorgular; bazı sürümlerde veya özel ortamlarda bulunabilir.",
    "search": "querytarget hedef bilgi",
    "syntax": "/querytarget <hedef>",
    "example": "/querytarget @s",
    "details": [
      "Bu komut her Bedrock platformunda veya her dünya türünde kullanılmayabilir.",
      "Komutu sohbet alanına / işaretiyle yazarak dene; tanınmıyorsa kullandığın sürüm ya da ortam desteklemiyor olabilir.",
      "Güncel alt kullanımları oyun içindeki /help komutuyla kontrol et."
    ],
    "tip": "Bu ad, Microsoft'un Bedrock komut yardımında veya özel ortam komutlarında geçen bir komut/alternatif addır. Platform, sürüm ve sunucu türüne göre kullanılamayabilir."
  },
  {
    "id": "agent",
    "name": "Agent komutu",
    "cmd": "/agent",
    "category": "Eğitim",
    "desc": "Minecraft Education ve Code Builder ortamındaki Agent varlığını yönetir; normal Bedrock dünyalarında bulunmayabilir.",
    "search": "agent education code builder",
    "syntax": "/agent <komut> ...",
    "example": "/agent help",
    "details": [
      "Bu komut her Bedrock platformunda veya her dünya türünde kullanılmayabilir.",
      "Komutu sohbet alanına / işaretiyle yazarak dene; tanınmıyorsa kullandığın sürüm ya da ortam desteklemiyor olabilir.",
      "Güncel alt kullanımları oyun içindeki /help komutuyla kontrol et."
    ],
    "tip": "Bu ad, Microsoft'un Bedrock komut yardımında veya özel ortam komutlarında geçen bir komut/alternatif addır. Platform, sürüm ve sunucu türüne göre kullanılamayabilir."
  },
  {
    "id": "codebuilder_actorinfo",
    "name": "Code Builder bilgisi",
    "cmd": "/codebuilder_actorinfo",
    "category": "Eğitim",
    "desc": "Minecraft Education Code Builder ortamındaki aktör bilgilerini gösterir.",
    "search": "codebuilder actorinfo education",
    "syntax": "/codebuilder_actorinfo",
    "example": "/codebuilder_actorinfo",
    "details": [
      "Bu komut her Bedrock platformunda veya her dünya türünde kullanılmayabilir.",
      "Komutu sohbet alanına / işaretiyle yazarak dene; tanınmıyorsa kullandığın sürüm ya da ortam desteklemiyor olabilir.",
      "Güncel alt kullanımları oyun içindeki /help komutuyla kontrol et."
    ],
    "tip": "Bu ad, Microsoft'un Bedrock komut yardımında veya özel ortam komutlarında geçen bir komut/alternatif addır. Platform, sürüm ve sunucu türüne göre kullanılamayabilir."
  },
  {
    "id": "clearrealmevents",
    "name": "Realms olaylarını temizleme",
    "cmd": "/clearrealmevents",
    "category": "Özel",
    "desc": "Realms yönetim altyapısına ait özel komut; normal oyuncu dünyalarında kullanılmaz.",
    "search": "realms event clear",
    "syntax": "/clearrealmevents",
    "example": "/clearrealmevents",
    "details": [
      "Bu komut her Bedrock platformunda veya her dünya türünde kullanılmayabilir.",
      "Komutu sohbet alanına / işaretiyle yazarak dene; tanınmıyorsa kullandığın sürüm ya da ortam desteklemiyor olabilir.",
      "Güncel alt kullanımları oyun içindeki /help komutuyla kontrol et."
    ],
    "tip": "Bu ad, Microsoft'un Bedrock komut yardımında veya özel ortam komutlarında geçen bir komut/alternatif addır. Platform, sürüm ve sunucu türüne göre kullanılamayabilir."
  },
  {
    "id": "sendshowstoreoffer",
    "name": "Mağaza teklifi gönderme",
    "cmd": "/sendshowstoreoffer",
    "category": "Özel",
    "desc": "Dedicated Server yönetim ortamına ait özel mağaza teklifi komutu; normal oyuncu dünyalarında kullanılamaz.",
    "search": "store offer dedicated server",
    "syntax": "/sendshowstoreoffer <...>",
    "example": "/sendshowstoreoffer",
    "details": [
      "Bu komut her Bedrock platformunda veya her dünya türünde kullanılmayabilir.",
      "Komutu sohbet alanına / işaretiyle yazarak dene; tanınmıyorsa kullandığın sürüm ya da ortam desteklemiyor olabilir.",
      "Güncel alt kullanımları oyun içindeki /help komutuyla kontrol et."
    ],
    "tip": "Bu ad, Microsoft'un Bedrock komut yardımında veya özel ortam komutlarında geçen bir komut/alternatif addır. Platform, sürüm ve sunucu türüne göre kullanılamayabilir."
  }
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
