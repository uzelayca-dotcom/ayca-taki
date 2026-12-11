/* ===== Ayça Takı — site etkileşimleri ===== */

/* ----------------------------------------------------------------
   1) İLETİŞİM — WhatsApp numaranızı buradan değiştirin
      (ülke kodu + numara, boşluksuz; TR: baştaki 0 olmadan 90...)
   ---------------------------------------------------------------- */
const WHATSAPP = "905352370710";

/* ----------------------------------------------------------------
   2) KATEGORİLER — galeri filtre butonları bu listeden üretilir.
      key: ürünlerde kullanılan etiket · label: ekranda görünen ad
   ---------------------------------------------------------------- */
const CATEGORIES = [
  { key: "yuzuk",    label: "Yüzük" },
  { key: "kolye",    label: "Kolye" },
  { key: "kupe",     label: "Küpe" },
  { key: "bileklik", label: "Bileklik & Halhal" },
];

/* ----------------------------------------------------------------
   3) ÜRÜNLER — yeni ürün eklemek için listeye satır ekleyin.
      cat:   yukarıdaki kategorilerden biri (yuzuk/kolye/kupe/bileklik)
      price: fiyat metni (boş "" bırakılırsa "Fiyat için yazın" gösterilir)
      image: images/ klasöründeki dosya yolu (boşsa yer tutucu ikon)
   ---------------------------------------------------------------- */
/* Not: "price" alanları 2 haftada bir GitHub Actions ile otomatik güncellenir —
   bkz. scripts/update-prices.mjs ve pricing.config.json.
   Fiyatı elle değiştirmek istersen buradan ya da pricing.config.json'dan yapabilirsin. */
const PRODUCTS = [
  { id: "kupe-yaprak-halka", name: "Yaprak Sarkıtlı Halka Küpe", cat: "kupe",  desc: "Yaprak sarkıtlı, el yapımı zarif halka küpe. Çift olarak satılır. Kargo ücreti dahildir.",                     price: "₺3.400", image: "images/kupe-yaprak-halka.jpg", page: "urun/yaprak-sarkitli-halka-kupe.html" },
  { id: "kupe-gunes",        name: "Güneş Küpe",                 cat: "kupe",  desc: "Işıltılı güneş motifli, hafif sarkıt küpe. Tek küpe (adet) olarak satılır; kombininizi siz oluşturun. Kargo ücreti dahildir.",       price: "₺1.800", image: "images/kupe-gunes.jpg" },
  { id: "kupe-sarmal-yaprak", name: "Sarmal Yaprak Küpe",        cat: "kupe",  desc: "Yaprak formunda, içi sarmal oymalı el yapımı küpe. Tek küpe (adet) olarak satılır; kombininizi siz oluşturun. Kargo ücreti dahildir.",  price: "₺2.000", image: "images/kupe-sarmal-yaprak.jpg", page: "urun/sarmal-yaprak-kupe.html" },
  { id: "kupe-oymali-yaprak", name: "Oymalı Yaprak Küpe",        cat: "kupe",  desc: "Yaprak formunda, oymalı el yapımı küpe. Tek küpe (adet) olarak satılır; kombininizi siz oluşturun. Kargo ücreti dahildir.",           price: "₺2.200",   image: "images/kupe-oymali-yaprak.jpg" },
  { id: "kupe-cinar-yaprak", name: "Çınar Yaprağı Küpe",         cat: "kupe",  desc: "Dokulu çınar yaprağı formunda el yapımı küpe. Tek küpe (adet) olarak satılır; kombininizi siz oluşturun. Kargo ücreti dahildir.", price: "₺3.000", image: "images/kupe-cinar-yaprak.jpg", page: "urun/cinar-yapragi-kupe.html" },
  { id: "yuzuk-yaprak-tas",  name: "Taş Mozaik Yaprak Yüzük",    cat: "yuzuk", desc: "Doğal taş mozaik işlemeli, yaprak formunda yüzük. Kargo ücreti dahildir.",   price: "₺5.250", image: "images/yuzuk-yaprak-tas.jpg", page: "urun/tas-mozaik-yaprak-yuzuk.html" },
  { id: "kolye-cinar-yaprak", name: "Çınar Yaprağı Kolye",       cat: "kolye", desc: "Çınar yaprağı formunda el yapımı kolye ucu, ince zincirle. Kargo ücreti dahildir.", price: "₺3.000", image: "images/cinar-kolye-card.jpg", page: "urun/cinar-yapragi-kolye.html" },
  { id: "kupe-kucuk-sarmal",  name: "Küçük Sarmal Küpe",         cat: "kupe",  desc: "Küçük boy, sarmal (spiral) formunda el yapımı küpe. Tek küpe (adet) olarak satılır; kombininizi siz oluşturun. Kargo ücreti dahildir.", price: "₺1.150", image: "images/kucuk-sarmal-1.jpg", page: "urun/kucuk-sarmal-kupe.html" },
  { id: "kolye-cam-agaci",   name: "Büyük Çam Ağacı Kolye",     cat: "kolye", desc: "Çam ağacı formunda el yapımı kolye ucu, ince zincirle. Kargo ücreti dahildir.", price: "₺750", image: "images/cam-kolye-card.jpg", page: "urun/buyuk-cam-agaci-kolye.html" },
  { id: "kupe-cam-agaci",    name: "Küçük Çam Ağacı Küpe",      cat: "kupe",  desc: "Çam ağacı formunda el yapımı küpe. Tek küpe (adet) olarak satılır; kombininizi siz oluşturun. Kargo ücreti dahildir.", price: "₺550", image: "images/cam-kupe.jpg", page: "urun/kucuk-cam-agaci-kupe.html" },
  { id: "kolye-mabet-yaprak", name: "Mabet Ağacı Yaprağı Kolye", cat: "kolye", desc: "Mabet ağacı (ginkgo) yaprağı formunda el yapımı kolye ucu, ince zincirle. Kargo ücreti dahildir.", price: "₺2.850", image: "images/mabet-kolye-card.jpg", page: "urun/mabet-agaci-yapragi-kolye.html" },
  { id: "kupe-kucuk-cinar",  name: "Küçük Çınar Yaprağı Küpe",  cat: "kupe",  desc: "Küçük boy, çınar yaprağı formunda el yapımı küpe. Tek küpe (adet) olarak satılır; kombininizi siz oluşturun. Kargo ücreti dahildir.", price: "₺1.650", image: "images/kucuk-cinar-kupe.jpg", page: "urun/kucuk-cinar-yapragi-kupe.html" },
  { id: "kupe-zeytin-duz",   name: "Düz Zeytin Dalı Küpe",      cat: "kupe",  desc: "Zeytin dalı formunda el yapımı küpe (düz diziliş). Tek küpe (adet) olarak satılır; kombininizi siz oluşturun. Kargo ücreti dahildir.", price: "₺1.200", image: "images/zeytin-duz.jpg", page: "urun/duz-zeytin-dali-kupe.html" },
  { id: "kupe-zeytin-yay",   name: "Yay Zeytin Dalı Küpe",      cat: "kupe",  desc: "Zeytin dalı formunda el yapımı küpe (hafif yay/kavisli). Tek küpe (adet) olarak satılır; kombininizi siz oluşturun. Kargo ücreti dahildir.", price: "₺1.200", image: "images/zeytin-yay.jpg", page: "urun/yay-zeytin-dali-kupe.html" },
  { id: "kupe-kalp",         name: "Kalp Küpe",                 cat: "kupe",  desc: "Kalp formunda el yapımı stud (çıtçıt) küpe. Çift olarak satılır. Kargo ücreti dahildir.", price: "₺1.350", image: "images/kalp-kupe.jpg", page: "urun/kalp-kupe.html" },
  { id: "kupe-yildiz",       name: "Yıldız Küpe",               cat: "kupe",  desc: "Yıldız formunda el yapımı stud (çıtçıt) küpe. Çift olarak satılır. Kargo ücreti dahildir.", price: "₺1.200", image: "images/yildiz-kupe.jpg", page: "urun/yildiz-kupe.html" },
  { id: "bileklik-kazaze",       name: "Kazaze Bileklik",       cat: "bileklik", desc: "El örgüsü (kazaze) tekniğiyle, tel tel örülerek yapılmış bileklik. Kargo ücreti dahildir.", price: "₺1.500", image: "images/kazaze-bileklik.jpg", page: "urun/kazaze-bileklik.html" },
  { id: "bileklik-bakir-kazaze", name: "Bakır Kazaze Bileklik", cat: "bileklik", desc: "Bakır telin el örgüsü (kazaze) tekniğiyle örülmesiyle yapılmış bileklik. Kargo ücreti dahildir.", price: "₺1.000", image: "images/bakir-kazaze-bileklik-2.jpg", page: "urun/bakir-kazaze-bileklik.html" },
  { id: "kupe-kazaze",           name: "Kazaze Küpe",           cat: "kupe",  desc: "El örgüsü (kazaze) tekniğiyle örülmüş sarkıt küpe. Tek küpe (adet) olarak satılır; kombininizi siz oluşturun. Kargo ücreti dahildir.", price: "₺850", image: "images/kazaze-kupe.jpg", page: "urun/kazaze-kupe.html" },
  { id: "kupe-bakir-kazaze",     name: "Bakır Kazaze Küpe",     cat: "kupe",  desc: "Bakır telin el örgüsü (kazaze) tekniğiyle örülmesiyle yapılmış sarkıt küpe. Tek küpe (adet) olarak satılır; kombininizi siz oluşturun. Kargo ücreti dahildir.", price: "₺650", image: "images/bakir-kazaze-kupe.jpg", page: "urun/bakir-kazaze-kupe.html" },
  { id: "yuzuk-ozel-imza",   name: "Özel Tasarım Yüzük",        cat: "yuzuk", desc: "Kişiye özel tasarlanmış, imza baş harfi yüzük. Tek ve eşsiz — bu tasarım bir daha üretilmiyor. Siz de kendinize özel tasarım yaptırabilirsiniz.", price: "₺4.000", image: "images/ozel-tasarim-yuzuk.jpg", page: "urun/ozel-tasarim-yuzuk.html", linkLabel: "Hikâyesini gör →" },
];

/* ----------------------------------------------------------------
   Aşağısı otomatik çalışır — düzenlemeye gerek yok.
   ---------------------------------------------------------------- */

function waLink(message) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
}

// GA4 WhatsApp tıklama olayı (gtag varsa)
function trackWA(location, params) {
  try {
    if (typeof gtag === "function") {
      gtag("event", "whatsapp_click", Object.assign({ event_category: "engagement", location: location }, params || {}));
    }
  } catch (e) {}
}

const catLabel = (key) => (CATEGORIES.find((c) => c.key === key) || {}).label || "";

// Galeriyi oluştur
const grid = document.getElementById("galleryGrid");
if (grid) {
  grid.innerHTML = PRODUCTS.map((p) => {
    const imgTag = p.image
      ? `<img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.closest('.product-img').textContent='💍'" />`
      : "💍";
    const media = p.image && p.page
      ? `<a class="product-img" href="${p.page}" aria-label="${p.name} — üretilenler & stok">${imgTag}</a>`
      : `<div class="product-img">${imgTag}</div>`;
    const hasPrice = p.price && p.price.trim() !== "";
    const priceText = hasPrice ? p.price : "Fiyat için yazın";
    const msg = hasPrice
      ? `Merhaba! "${p.name}" (${p.price}) ürünüyle ilgileniyorum.`
      : `Merhaba! "${p.name}" ürününü ve fiyatını merak ediyorum.`;
    return `
      <article class="product" data-cat="${p.cat}">
        ${media}
        <div class="product-body">
          <span class="product-tag">${catLabel(p.cat)}</span>
          <h3>${p.page ? `<a href="${p.page}">${p.name}</a>` : p.name}</h3>
          <p class="product-desc">${p.desc}</p>
          ${p.page ? `<a class="product-link" href="${p.page}">${p.linkLabel || "Üretilenler &amp; stok →"}</a>` : ""}
          <div class="product-foot">
            <span class="product-price${hasPrice ? "" : " ask"}">${priceText}</span>
            <a class="wa-btn" data-name="${p.name}" data-price="${priceText}" target="_blank" rel="noopener" href="${waLink(msg)}">Sipariş İçin Yaz</a>
          </div>
        </div>
      </article>`;
  }).join("");
}

// Kategori filtre butonları
const filters = document.getElementById("filters");
if (filters) {
  const usedCats = new Set(PRODUCTS.map((p) => p.cat));
  const buttons = [{ key: "all", label: "Tümü" }, ...CATEGORIES.filter((c) => usedCats.has(c.key))];
  filters.innerHTML = buttons
    .map((b, i) => `<button class="filter-btn${i === 0 ? " active" : ""}" data-filter="${b.key}">${b.label}</button>`)
    .join("");

  filters.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    const key = btn.getAttribute("data-filter");
    filters.querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
    document.querySelectorAll(".product").forEach((card) => {
      const show = key === "all" || card.getAttribute("data-cat") === key;
      card.style.display = show ? "" : "none";
    });
  });
}

// data-wa taşıyan tüm linkleri WhatsApp'a bağla
document.querySelectorAll("[data-wa]").forEach((el) => {
  const msg = el.getAttribute("data-wa-msg") || "Merhaba!";
  el.setAttribute("href", waLink(msg));
  el.setAttribute("target", "_blank");
  el.setAttribute("rel", "noopener");
  el.addEventListener("click", () => trackWA(el.getAttribute("data-wa-loc") || "other"));
});

// Ürün "Sipariş İçin Yaz" butonları: GA4 takibi
if (grid) {
  grid.querySelectorAll(".wa-btn").forEach((btn) => {
    btn.addEventListener("click", () =>
      trackWA("product", { item_name: btn.getAttribute("data-name"), price: btn.getAttribute("data-price") })
    );
  });
}

// Görsel lightbox (ürün fotoğrafına tıklayınca büyük görünüm)
if (grid) {
  const lb = document.createElement("div");
  lb.className = "lightbox";
  lb.innerHTML = '<button class="lightbox-close" aria-label="Kapat">&times;</button><img alt="" />';
  document.body.appendChild(lb);
  const lbImg = lb.querySelector("img");
  const closeLb = () => { lb.classList.remove("open"); document.body.style.overflow = ""; };
  lb.addEventListener("click", (e) => {
    if (e.target === lb || e.target.classList.contains("lightbox-close")) closeLb();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLb(); });
  grid.addEventListener("click", (e) => {
    const img = e.target.closest(".product-img img");
    if (!img) return;
    if (img.closest("a")) return; // detay sayfasına giden kart: lightbox yerine linke bırak
    lbImg.src = img.src;
    lbImg.alt = img.alt || "";
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
  });
}

// Mobil menü aç/kapat
const toggle = document.getElementById("navToggle");
const menu = document.getElementById("navMenu");
if (toggle && menu) {
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });
  menu.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      menu.classList.remove("open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );
}

// Ziyaretçi yorum formu — yıldız seç + WhatsApp ile gönder (onaya)
const revForm = document.getElementById("reviewForm");
if (revForm) {
  const starBtns = [...revForm.querySelectorAll(".star-btn")];
  const nameEl = document.getElementById("revName");
  const textEl = document.getElementById("revText");
  const sendEl = document.getElementById("revSend");
  const noteEl = document.getElementById("revNote");
  let rating = 0;

  const paint = (n) => starBtns.forEach((b, i) => b.classList.toggle("on", i < n));
  starBtns.forEach((b) => {
    b.addEventListener("mouseenter", () => paint(+b.dataset.v));
    b.addEventListener("click", () => { rating = +b.dataset.v; paint(rating); });
  });
  revForm.querySelector(".star-input").addEventListener("mouseleave", () => paint(rating));

  const showNote = (msg) => { noteEl.textContent = msg; noteEl.hidden = false; };

  sendEl.addEventListener("click", () => {
    const ad = (nameEl.value || "").trim();
    const yorum = (textEl.value || "").trim();
    if (!rating) return showNote("Lütfen önce yıldız (puan) seçin.");
    if (!ad) return showNote("Lütfen adınızı yazın.");
    if (yorum.length < 5) return showNote("Lütfen yorumunuzu yazın.");
    const yildiz = "★".repeat(rating) + "☆".repeat(5 - rating);
    const msg = `Yeni müşteri yorumu ⭐\nPuan: ${yildiz} (${rating}/5)\nAd: ${ad}\nYorum: ${yorum}`;
    trackWA("review_form", { rating: rating });
    window.open(waLink(msg), "_blank", "noopener");
    showNote("Teşekkürler! Yorumunuz WhatsApp'tan bize iletiliyor; onayladıktan sonra sayfada yayınlanacak.");
  });
}

// Yorum fotoğrafı da lightbox'ta büyütülsün (galeri lightbox'ını yeniden kullanır)
document.querySelectorAll(".review-photo").forEach((img) => {
  img.addEventListener("click", () => {
    const lb = document.querySelector(".lightbox");
    if (!lb) return;
    const lbImg = lb.querySelector("img");
    lbImg.src = img.src;
    lbImg.alt = img.alt || "";
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
  });
});

// Footer yılı
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
