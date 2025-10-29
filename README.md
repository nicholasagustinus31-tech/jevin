# Jevindo Company Profile

Website statis modern untuk Jevindo sebagai distributor resmi Bluetti Indonesia. Proyek ini menggunakan HTML5, CSS3, dan JavaScript murni tanpa backend sehingga siap diunggah ke layanan hosting statis seperti Hostinger `public_html`.

## Struktur Proyek

```
/
├── index.html           # Beranda dengan hero, produk unggulan, testimoni, dan CTA
├── about.html           # Profil perusahaan, visi misi, timeline, dan galeri
├── products.html        # Katalog produk Bluetti lengkap + kalkulator daya dan FAQ
├── use-cases.html       # Grid masonry studi kasus dengan filter kategori
├── contact.html         # Form EmailJS, peta Google Maps, dan informasi kontak
├── css/styles.css       # Styling global, responsif, animasi, dan utilitas UI
├── js/main.js           # Logika interaktif, fetch produk, kalkulator, filter, lightbox
├── data/products.json   # Spesifikasi produk untuk memudahkan update konten
├── images/              # Placeholder visual (dihasilkan dinamis via canvas ke WebP)
├── favicon.svg          # Ikon situs berbasis vektor
├── sitemap.xml          # Sitemap untuk SEO
└── robots.txt           # Instruksi crawling mesin pencari
```

## Fitur Utama

- **UI Modern & Responsif** dengan warna korporat `#3152a7` dan `#8cb8dd`, tipografi Poppins, animasi halus (AOS, CSS).
- **Navigasi Lengkap** mencakup sticky header, menu mobile, scroll-to-top, dan tombol WhatsApp mengapung.
- **Katalog Dinamis** memanfaatkan `data/products.json` sehingga kartu produk, paket bundle, dan tabel perbandingan diperbarui otomatis.
- **Kalkulator Daya** menghitung estimasi kebutuhan Wh dan merekomendasikan power station Bluetti.
- **Use Case Masonry** dengan filter kategori dan lightbox sederhana.
- **Kontak Tanpa Backend** melalui EmailJS + reCAPTCHA v3, serta embed Google Maps.
- **SEO & Schema** mencakup meta tag, Open Graph, sitemap, robots, Organization/Product/FAQ/Breadcrumb schema, dan alt text aksesibel.
- **Optimasi Media** placeholder visual dihasilkan sebagai WebP melalui kanvas JavaScript dan lazy styling.

## Dependensi CDN

- [Google Fonts](https://fonts.google.com/specimen/Poppins)
- [AOS 2.3.4](https://michalsnik.github.io/aos/)
- [EmailJS SDK 3.x](https://www.emailjs.com/docs/sdk/installation/)
- [Google reCAPTCHA v3](https://developers.google.com/recaptcha/docs/v3)
- [Google Analytics GA4](https://developers.google.com/analytics/devguides/collection/ga4)

Pastikan koneksi internet tersedia saat halaman dimuat agar semua dependensi CDN bekerja.

## Konfigurasi EmailJS & reCAPTCHA

1. Daftarkan akun EmailJS, buat *Email Service* dan *Email Template*.
2. Salin **Service ID**, **Template ID**, dan **Public Key** ke `js/main.js` pada fungsi `initContactForm()` menggantikan placeholder:
   ```js
   emailjs.send('service_id', 'template_id', formData, 'public_key');
   ```
3. Aktifkan Google reCAPTCHA v3, lalu ganti `reCAPTCHA_site_key_placeholder` pada file HTML dan `js/main.js` dengan site key produksi.
4. Setelah mengganti kredensial, unggah berkas ke hosting dan lakukan pengujian formulir.

## Menambah atau Memperbarui Produk

1. Buka `data/products.json` dan tambahkan entri baru pada kategori yang sesuai (`powerStations`, `solarPanels`, `batteryModules`, `accessories`).
2. Setiap entri produk mendukung atribut berikut:
   - `id`, `name`, `category`
   - `capacityWh`, `outputW`, `surgeW`, `weight`, `dimensions`
   - `ports`, `rechargeMethods`, `rechargeTime`
   - `highlights`, `useCases`, atau `compatible`
   - `buyLink`, `consultLink`
3. Simpan berkas. JavaScript akan otomatis memperbarui kartu produk, paket, dan kalkulator tanpa mengubah HTML.
4. Untuk gambar nyata, unggah file WebP ke `images/products/` dan ganti logika placeholder di `js/main.js` bila diperlukan.

## Checklist SEO Sebelum Go-Live

- [ ] Perbarui meta title dan description sesuai strategi kata kunci.
- [ ] Isi URL Open Graph (`og:url`, `og:image`) dengan domain final.
- [ ] Pastikan `sitemap.xml` dan `robots.txt` tersedia di root hosting.
- [ ] Verifikasi Google Analytics dan reCAPTCHA menggunakan site key produksi.
- [ ] Jalankan [PageSpeed Insights](https://pagespeed.web.dev/) untuk memastikan kinerja optimal.

## Build & Deploy

Tidak diperlukan proses build. Unggah seluruh folder ke direktori `public_html` Hostinger atau layanan hosting statis lain. Pastikan struktur folder tetap sama agar tautan relatif berfungsi.
