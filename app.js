(() => {
  'use strict';

  const WA_PHONE = '905383785353';
  const EMAIL = 'profauto53@gmail.com';

  const STAGE_ITEMS = [
    {
      img: 'assets/paint-correction.jpg',
      alt: 'Seramik kaplama sonrası parlak araç kaputu',
      title: 'Seramik Kaplama & Boya Düzeltme',
      desc: 'Kılcal fırça çizikleri, kuş pisliği ve ağaç reçinesine karşı derin parlaklık ve uzun süreli yüzey koruması.'
    },
    {
      img: 'assets/steam-cleaning.jpg',
      alt: 'Detaylı iç temizlik sonrası temiz deri koltuklar',
      title: 'Kapsamlı İç Temizlik & Oto Kuaför',
      desc: 'Koltuk, taban, torpido ve kapı panellerinde hijyenik temizlik ve doğal mat yüzey koruması.'
    },
    {
      img: 'assets/full-detail.jpg',
      alt: 'Profesyonel oto yıkama sonrası temiz araç',
      title: 'Güvenli Köpüklü Dış Yıkama',
      desc: 'Boya dostu el yıkaması, jant temizliği, lekesiz camlar ve özenli kurulama.'
    },
    {
      img: 'assets/headlight-restoration.jpg',
      alt: 'Temiz ön far ve cam yüzeyi',
      title: 'Cam Filmi & Dış Yüzey Bakımı',
      desc: 'Güneş ve ısı koruması sağlayan cam filmi uygulaması ile net sürüş konforu.'
    }
  ];

  let vehicle = 'Sedan / Hatchback';
  let service = 'Seramik Kaplama ve Pasta Cila';

  const tabBtns = Array.from(document.querySelectorAll('.tab-btn'));
  const stageImg = document.getElementById('stage-img');
  const stageTitle = document.getElementById('stage-title');
  const stageDesc = document.getElementById('stage-desc');

  const vehicleBtns = Array.from(document.querySelectorAll('[data-vehicle]'));
  const serviceBtns = Array.from(document.querySelectorAll('[data-service]'));
  const cardPickBtns = Array.from(document.querySelectorAll('[data-pick-service]'));
  const modelInput = document.getElementById('vehicle-model');
  const previewEl = document.getElementById('quote-preview');
  const waLink = document.getElementById('wa-link');
  const emailLink = document.getElementById('email-link');

  function updateQuote() {
    const model = modelInput ? modelInput.value.trim() : '';
    const vehicleText = model ? `${model} (${vehicle})` : vehicle;
    const msg = `Merhaba Prof Auto Detailing, ${vehicleText} aracım için ${service} hakkında fiyat ve randevu bilgisi almak istiyorum.`;

    if (previewEl) previewEl.textContent = msg;
    if (waLink) waLink.href = `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(msg)}`;
    if (emailLink) {
      emailLink.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Fiyat ve Randevu Talebi: ${service}`)}&body=${encodeURIComponent(msg)}`;
    }
    for (const btn of vehicleBtns) btn.setAttribute('aria-pressed', String(btn.dataset.vehicle === vehicle));
    for (const btn of serviceBtns) btn.setAttribute('aria-pressed', String(btn.dataset.service === service));
  }

  for (const btn of tabBtns) {
    btn.addEventListener('click', () => {
      const item = STAGE_ITEMS[Number(btn.dataset.tab)];
      if (!item) return;
      for (const other of tabBtns) other.setAttribute('aria-selected', String(other === btn));
      if (stageImg) { stageImg.src = item.img; stageImg.alt = item.alt; }
      if (stageTitle) stageTitle.textContent = item.title;
      if (stageDesc) stageDesc.textContent = item.desc;
    });
  }

  for (const btn of vehicleBtns) btn.addEventListener('click', () => { vehicle = btn.dataset.vehicle; updateQuote(); });
  for (const btn of serviceBtns) btn.addEventListener('click', () => { service = btn.dataset.service; updateQuote(); });
  for (const btn of cardPickBtns) {
    btn.addEventListener('click', () => {
      service = btn.dataset.pickService;
      updateQuote();
      document.getElementById('teklif')?.scrollIntoView({ behavior: 'smooth' });
    });
  }
  if (modelInput) modelInput.addEventListener('input', updateQuote);

  updateQuote();
})();
