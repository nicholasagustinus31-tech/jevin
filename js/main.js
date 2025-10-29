const DATA_ENDPOINT = 'data/products.json';

const state = {
  products: null,
  currentCategory: 'all'
};

async function fetchProducts() {
  if (state.products) return state.products;
  try {
    const response = await fetch(DATA_ENDPOINT);
    if (!response.ok) throw new Error('Gagal memuat data produk');
    const data = await response.json();
    state.products = data;
    return data;
  } catch (error) {
    console.error(error);
    return null;
  }
}

function initNavigation() {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (!toggle || !links) return;
  toggle.addEventListener('click', () => {
    links.classList.toggle('is-open');
    toggle.classList.toggle('is-open');
  });
  links.querySelectorAll('a').forEach((link) => {
    if (link.href === window.location.href) {
      link.classList.add('active');
    }
    link.addEventListener('click', () => {
      links.classList.remove('is-open');
      toggle.classList.remove('is-open');
    });
  });
}

function initScrollTop() {
  const button = document.querySelector('.scroll-top');
  if (!button) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      button.classList.add('is-visible');
    } else {
      button.classList.remove('is-visible');
    }
  });
  button.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

function initAOS() {
  if (window.AOS) {
    AOS.init({
      once: true,
      offset: 80,
      duration: 700,
      easing: 'ease-out'
    });
  }
}

function initParallax() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  window.addEventListener('scroll', () => {
    const offset = window.scrollY * 0.2;
    hero.style.backgroundPosition = `center calc(50% + ${offset}px)`;
  });
}

function populateHeroProducts(products) {
  const container = document.querySelector('[data-home-products]');
  if (!container || !products) return;
  const topProducts = products.powerStations.slice(0, 4);
  container.innerHTML = topProducts.map((product) => `
    <article class="card" data-aos="fade-up">
      <div class="tag">${product.category}</div>
      <div class="generated-image" data-label="${product.name}" role="img" aria-label="${product.name}">${product.name}</div>
      <h3>${product.name}</h3>
      <p class="badge-icon">⚡ ${product.capacityWh} Wh • ${product.outputW} W</p>
      <ul>
        ${product.highlights.slice(0, 3).map((item) => `<li>${item}</li>`).join('')}
      </ul>
      <div class="actions">
        <a class="btn-secondary" href="${product.buyLink}" target="_blank" rel="noopener">Beli Sekarang</a>
        <a class="btn-ghost" href="${product.consultLink}" target="_blank" rel="noopener">Konsultasi Daya</a>
      </div>
    </article>
  `).join('');
  generatePlaceholders();
}

function renderProductTabs(products) {
  const tabsContainer = document.querySelector('[data-tabs]');
  if (!tabsContainer) return;
  const categories = [
    { key: 'all', label: 'Semua Produk' },
    { key: 'powerStations', label: 'Power Station' },
    { key: 'solarPanels', label: 'Solar Panel' },
    { key: 'batteryModules', label: 'Battery Module' },
    { key: 'accessories', label: 'Aksesori' }
  ];
  tabsContainer.innerHTML = categories.map((cat) => `
    <button class="tab-btn${cat.key === state.currentCategory ? ' is-active' : ''}" data-category="${cat.key}">${cat.label}</button>
  `).join('');
  tabsContainer.addEventListener('click', (event) => {
    const button = event.target.closest('.tab-btn');
    if (!button) return;
    state.currentCategory = button.dataset.category;
    tabsContainer.querySelectorAll('.tab-btn').forEach((btn) => btn.classList.toggle('is-active', btn === button));
    renderProductsGrid(state.products);
  });
}

function renderProductsGrid(data) {
  const grid = document.querySelector('[data-products-grid]');
  if (!grid || !data) return;
  const products = state.currentCategory === 'all'
    ? [...data.powerStations, ...data.solarPanels, ...data.batteryModules, ...data.accessories]
    : data[state.currentCategory];
  const html = products.map((product) => {
    const specs = [];
    if (product.capacityWh) specs.push(`<span>Kapasitas</span><span>${product.capacityWh} Wh</span>`);
    if (product.outputW) specs.push(`<span>Daya</span><span>${product.outputW} W</span>`);
    if (product.surgeW) specs.push(`<span>Surge</span><span>${product.surgeW} W</span>`);
    if (product.weight) specs.push(`<span>Berat</span><span>${product.weight}</span>`);
    if (product.dimensions) specs.push(`<span>Dimensi</span><span>${product.dimensions}</span>`);
    if (product.rechargeTime) specs.push(`<span>Isi Ulang</span><span>${product.rechargeTime}</span>`);
    if (product.powerW) specs.push(`<span>Daya</span><span>${product.powerW} W</span>`);
    if (product.efficiency) specs.push(`<span>Efisiensi</span><span>${product.efficiency}</span>`);
    return `
      <article class="product-card" data-aos="fade-up">
        <span class="badge">Garansi Resmi Bluetti</span>
        <div class="generated-image" data-label="${product.name}" role="img" aria-label="Foto produk ${product.name}">${product.name}</div>
        <h3>${product.name}</h3>
        ${product.highlights ? `<p>${product.highlights.slice(0, 2).join(' • ')}</p>` : ''}
        ${specs.length ? `<div class="specs">${specs.join('')}</div>` : ''}
        ${product.useCases ? `<p class="meta">${product.useCases.join(' • ')}</p>` : ''}
        ${product.compatible ? `<p class="meta">Kompatibel: ${product.compatible.join(', ')}</p>` : ''}
        <div class="product-actions">
          <a class="buy" href="${product.buyLink}" target="_blank" rel="noopener">Beli Sekarang</a>
          <a class="consult" href="${product.consultLink}" target="_blank" rel="noopener">Konsultasi Daya</a>
        </div>
      </article>
    `;
  }).join('');
  grid.innerHTML = html;
  generatePlaceholders();
}

function renderBundles(data) {
  const container = document.querySelector('[data-bundles]');
  if (!container || !data) return;
  container.innerHTML = data.bundles.map((bundle) => `
    <article class="bundle-card" data-aos="fade-up">
      <h3>${bundle.name}</h3>
      <p class="meta">${bundle.items.join(' + ')}</p>
      <p>${bundle.recommendedLoad}</p>
      <a class="btn-primary" href="${bundle.buyLink}" target="_blank" rel="noopener">Konsultasi Paket</a>
    </article>
  `).join('');
}

function renderComparisonTable(data) {
  const table = document.querySelector('[data-comparison]');
  if (!table || !data) return;
  const rows = data.comparison.map((item) => `
    <tr>
      <td>${item.model}</td>
      <td>${item.capacityWh} Wh</td>
      <td>${item.outputW} W</td>
      <td>${item.weight}</td>
      <td>${item.bestFor}</td>
    </tr>
  `).join('');
  table.querySelector('tbody').innerHTML = rows;
}

function setupCalculator(data) {
  const form = document.querySelector('[data-calculator-form]');
  if (!form) return;
  const resultBox = document.querySelector('[data-calculator-result]');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const device = form.device.value.trim();
    const watt = Number(form.watt.value || 0);
    const quantity = Number(form.quantity.value || 1);
    const hours = Number(form.hours.value || 1);
    const totalWh = Math.round(watt * quantity * hours * 1.2);
    const recommended = data.powerStations
      .filter((product) => product.capacityWh >= totalWh)
      .sort((a, b) => a.capacityWh - b.capacityWh)
      .slice(0, 3)
      .map((product) => `<li>${product.name} — ${product.capacityWh} Wh (${product.outputW} W)</li>`) || [];
    resultBox.innerHTML = `
      <h4>Estimasi Kebutuhan Energi</h4>
      <p><strong>${device || 'Perangkat Anda'}</strong> memerlukan sekitar <strong>${totalWh} Wh</strong> per hari.</p>
      ${recommended.length ? `<p>Rekomendasi Bluetti:</p><ul>${recommended.join('')}</ul>` : '<p>Hubungi tim Jevindo untuk rekomendasi terbaik.</p>'}
    `;
    resultBox.scrollIntoView({ behavior: 'smooth' });
  });
}

function setupFAQ() {
  const container = document.querySelector('.accordion');
  if (!container) return;
  container.addEventListener('click', (event) => {
    const header = event.target.closest('.accordion-header');
    if (!header) return;
    const item = header.parentElement;
    const content = item.querySelector('.accordion-content');
    const open = item.classList.contains('is-open');
    container.querySelectorAll('.accordion-item').forEach((el) => {
      el.classList.remove('is-open');
      el.querySelector('.accordion-content').style.maxHeight = null;
    });
    if (!open) {
      item.classList.add('is-open');
      content.style.maxHeight = `${content.scrollHeight}px`;
    }
  });
}

function setupUseCases() {
  const container = document.querySelector('[data-use-cases]');
  const filterBar = document.querySelector('[data-filter-bar]');
  if (!container || !filterBar) return;
  const data = [
    { id: 1, category: 'rumah', title: 'Backup Rumah Tangerang', location: 'Tangerang, Banten', load: 'Kulkas, CCTV, Lampu LED 10 titik', duration: '8 jam', model: 'AC200MAX + B230', label: 'Rumah', alt: 'Instalasi power station di rumah modern' },
    { id: 2, category: 'kantor', title: 'Office Hybrid Sudirman', location: 'Jakarta Pusat', load: 'Komputer, Router, Meeting TV', duration: '6 jam', model: 'AC300 + B300', label: 'Kantor', alt: 'Setup power station untuk kantor modern' },
    { id: 3, category: 'umkm', title: 'Cold Brew Lab Bandung', location: 'Bandung, Jawa Barat', load: 'Mesin kopi, freezer mini', duration: '7 jam', model: 'AC180', label: 'UMKM', alt: 'Bluetti mendukung UMKM kafe' },
    { id: 4, category: 'event', title: 'Festival Musik Bali', location: 'Badung, Bali', load: 'Sound system, lampu panggung', duration: '5 jam', model: 'AC500 + B300S', label: 'Event', alt: 'Power station di festival musik outdoor' },
    { id: 5, category: 'camping', title: 'Glamping Puncak', location: 'Bogor, Jawa Barat', load: 'Lampu, proyektor mini', duration: '10 jam', model: 'AC60 + PV120', label: 'Camping', alt: 'Power station untuk glamping keluarga' },
    { id: 6, category: 'rumah', title: 'Smart Home Surabaya', location: 'Surabaya, Jawa Timur', load: 'Server NAS, pompa air, lampu', duration: '9 jam', model: 'AC500 + B300S', label: 'Rumah', alt: 'Instalasi backup daya smart home' },
    { id: 7, category: 'umkm', title: 'Butik Online Yogyakarta', location: 'Yogyakarta', load: 'Studio foto, komputer kasir', duration: '5 jam', model: 'AC180', label: 'UMKM', alt: 'Power station di studio foto UMKM' },
    { id: 8, category: 'event', title: 'Pameran Teknologi', location: 'ICE BSD', load: 'Booth LED, charging station', duration: '8 jam', model: 'AC300 + PV350', label: 'Event', alt: 'Power station untuk pameran teknologi' }
  ];

  function render(filter = 'all') {
    const filtered = filter === 'all' ? data : data.filter((item) => item.category === filter);
    container.innerHTML = filtered.map((item) => `
      <div class="masonry-item" data-category="${item.category}" data-id="${item.id}">
        <figure>
          <div class="generated-image" data-label="${item.label}" role="img" aria-label="${item.alt}">${item.label}</div>
          <figcaption class="info">
            <strong>${item.title}</strong>
            <p>${item.location}</p>
            <p>Beban: ${item.load}</p>
            <p>Durasi: ${item.duration}</p>
            <p>Model: ${item.model}</p>
          </figcaption>
        </figure>
      </div>
    `).join('');
    generatePlaceholders();
  }

  filterBar.addEventListener('click', (event) => {
    const button = event.target.closest('.filter-btn');
    if (!button) return;
    const category = button.dataset.filter;
    filterBar.querySelectorAll('.filter-btn').forEach((btn) => btn.classList.toggle('is-active', btn === button));
    render(category);
  });

  render();
}

function setupGallery() {
  const gallery = document.querySelector('[data-gallery]');
  const lightbox = document.querySelector('[data-lightbox]');
  if (!gallery || !lightbox) return;
  gallery.addEventListener('click', (event) => {
    const figure = event.target.closest('figure');
    if (!figure) return;
    const clone = figure.cloneNode(true);
    const content = lightbox.querySelector('[data-lightbox-content]');
    content.innerHTML = '';
    content.appendChild(clone);
    lightbox.classList.add('is-active');
  });
  lightbox.querySelector('button').addEventListener('click', () => {
    lightbox.classList.remove('is-active');
  });
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
      lightbox.classList.remove('is-active');
    }
  });
}

function generatePlaceholders() {
  const elements = document.querySelectorAll('.generated-image');
  elements.forEach((element) => {
    const label = element.dataset.label || element.textContent.trim() || 'Bluetti';
    const width = element.offsetWidth || 360;
    const height = element.offsetHeight || 220;
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 600;
    const ctx = canvas.getContext('2d');
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#3152a7');
    gradient.addColorStop(1, '#8cb8dd');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.fillRect(60, 60, canvas.width - 120, canvas.height - 120);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 72px Poppins, Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label.toUpperCase(), canvas.width / 2, canvas.height / 2);
    let dataUrl = '';
    try {
      dataUrl = canvas.toDataURL('image/webp', 0.9);
    } catch (error) {
      dataUrl = '';
    }
    if (!dataUrl || dataUrl === 'data:,') {
      dataUrl = canvas.toDataURL('image/png');
    }
    element.style.backgroundImage = `url(${dataUrl})`;
    element.style.backgroundSize = 'cover';
    element.style.backgroundPosition = 'center';
    element.textContent = '';
    element.setAttribute('role', 'img');
    if (!element.hasAttribute('aria-label')) {
      element.setAttribute('aria-label', label);
    }
    element.style.minHeight = height ? `${height}px` : '220px';
  });
}

function initContactForm() {
  const form = document.querySelector('[data-contact-form]');
  if (!form) return;
  const status = document.querySelector('[data-form-status]');
  if (window.emailjs && typeof emailjs.init === 'function') {
    emailjs.init('public_key_placeholder');
  }
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!window.emailjs) {
      if (status) status.textContent = 'EmailJS belum dimuat. Silakan coba lagi.';
      return;
    }
    if (window.grecaptcha && typeof grecaptcha.execute === 'function') {
      grecaptcha.execute('reCAPTCHA_site_key_placeholder', { action: 'contact' }).then((token) => {
        const input = form.querySelector('[name="g-recaptcha-response"]');
        if (input) input.value = token;
        submitForm();
      });
    } else {
      submitForm();
    }

    function submitForm() {
      const submitBtn = form.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Mengirim...';
    const formData = {
      name: form.name.value,
      email: form.email.value,
      phone: form.phone.value,
      message: form.message.value,
      token: form.querySelector('[name="g-recaptcha-response"]').value
    };
      emailjs.send('service_placeholder', 'template_placeholder', formData, 'public_key_placeholder')
        .then(() => {
          if (status) status.textContent = 'Terima kasih! Pesan Anda sudah kami terima.';
          form.reset();
        })
        .catch(() => {
          if (status) status.textContent = 'Terjadi kesalahan. Silakan hubungi kami melalui WhatsApp.';
        })
        .finally(() => {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Kirim Pesan';
          initRecaptcha();
        });
    }
  });
}

function initRecaptcha() {
  const form = document.querySelector('[data-contact-form]');
  if (!form || !window.grecaptcha) return;
  grecaptcha.ready(() => {
    grecaptcha.execute('reCAPTCHA_site_key_placeholder', { action: 'contact' }).then((token) => {
      const input = form.querySelector('[name="g-recaptcha-response"]');
      if (input) input.value = token;
    });
  });
}

function observeFonts() {
  if ('fonts' in document) {
    document.fonts.ready.then(generatePlaceholders).catch(() => generatePlaceholders());
  } else {
    generatePlaceholders();
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  initNavigation();
  initScrollTop();
  initAOS();
  initParallax();
  observeFonts();

  const data = await fetchProducts();
  if (data) {
    populateHeroProducts(data);
    renderProductTabs(data);
    renderProductsGrid(data);
    renderBundles(data);
    renderComparisonTable(data);
    setupCalculator(data);
  }

  setupFAQ();
  setupUseCases();
  setupGallery();
  initContactForm();
  initRecaptcha();
});
