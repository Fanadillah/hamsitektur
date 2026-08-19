# HamSitektur - Website Arsitektur Profesional

Website arsitektur modern dengan fitur slideshow interaktif, SEO-friendly, dan mobile responsive.

## 🎨 Fitur Utama

- **Slideshow Interaktif**: Navigasi antar section dengan scroll atau touch gesture
- **Section Indicator**: Navigasi visual di sisi kiri (desktop)
- **Mobile Responsive**: Tampilan optimal di semua perangkat
- **SEO Optimized**: Meta tags lengkap untuk search engine
- **Professional Design**: Desain modern dan clean
- **5 Halaman Lengkap**: Beranda, Portfolio, Layanan, Tentang, Kontak

## 📁 Struktur Folder

```
hamsitektur/
├── index.html          # Halaman utama dengan slideshow
├── portfolio.html      # Halaman portfolio proyek
├── layanan.html        # Halaman layanan
├── tentang.html        # Halaman tentang perusahaan
├── kontak.html         # Halaman kontak dengan form
├── css/
│   └── style.css       # Custom styling
├── js/
│   └── slideshow.js    # JavaScript untuk slideshow
└── images/             # Folder untuk gambar
    ├── hero-bg.jpg
    ├── about.jpg
    ├── project1.jpg
    ├── project2.jpg
    ├── project3.jpg
    ├── project4.jpg
    ├── project5.jpg
    ├── project6.jpg
    ├── service-residential.jpg
    ├── service-commercial.jpg
    ├── about-story.jpg
    ├── team1.jpg
    ├── team2.jpg
    ├── team3.jpg
    └── team4.jpg
```

## 🖼️ Cara Mengganti Gambar

### 1. Persiapan Gambar

Siapkan gambar dengan ukuran yang sesuai:
- **Hero Background**: 1920x1080px (landscape)
- **About/Service Images**: 800x600px 
- **Portfolio Projects**: 800x600px (landscape)
- **Team Photos**: 600x800px (portrait)

### 2. Lokasi File Gambar

Semua gambar disimpan di folder `images/`. Berikut daftar gambar yang perlu disiapkan:

#### Halaman Beranda (index.html)
- `hero-bg.jpg` - Background hero section
- `about.jpg` - Gambar section tentang
- `project1.jpg` - Portfolio highlight 1
- `project2.jpg` - Portfolio highlight 2
- `project3.jpg` - Portfolio highlight 3

#### Halaman Portfolio (portfolio.html)
- `project1.jpg` - Modern Villa
- `project2.jpg` - Corporate Office
- `project3.jpg` - Eco House
- `project4.jpg` - Luxury Apartment
- `project5.jpg` - Boutique Hotel
- `project6.jpg` - Garden Design

#### Halaman Layanan (layanan.html)
- `service-residential.jpg` - Gambar desain residensial
- `service-commercial.jpg` - Gambar desain komersial

#### Halaman Tentang (tentang.html)
- `about-story.jpg` - Gambar cerita perusahaan
- `team1.jpg` - Foto Principal Architect
- `team2.jpg` - Foto Senior Architect
- `team3.jpg` - Foto Design Director
- `team4.jpg` - Foto Project Manager

### 3. Cara Mengganti Gambar

**Opsi 1: Ganti Nama File**
1. Siapkan gambar baru Anda
2. Rename gambar sesuai nama di atas
3. Copy ke folder `images/`
4. File akan otomatis terganti

**Opsi 2: Edit HTML**
1. Buka file HTML yang ingin diubah
2. Cari tag `<img src="images/nama-file.jpg">`
3. Ganti `nama-file.jpg` dengan nama gambar baru Anda
4. Simpan file

Contoh:
```html
<!-- Sebelum -->
<img src="images/hero-bg.jpg" alt="Architecture Background">

<!-- Sesudah -->
<img src="images/my-custom-image.jpg" alt="Architecture Background">
```

### 4. Format Gambar yang Disarankan

- **Format**: JPG untuk foto, PNG untuk gambar dengan transparansi
- **Kompresi**: Gunakan tools seperti TinyPNG untuk optimasi ukuran
- **Resolusi**: Minimal 72 DPI untuk web
- **Aspect Ratio**: 
  - Landscape: 16:9 atau 3:2
  - Portrait: 2:3 atau 4:5

## 🎯 Fitur Slideshow (Halaman Beranda)

### Navigasi
- **Desktop**: 
  - Mouse wheel untuk scroll
  - Arrow keys (↑ ↓)
  - Page Up / Page Down
  - Home / End
  - Click pada indicator di kiri
  
- **Mobile/Tablet**:
  - Swipe up/down
  - Touch gesture

### Section Indicator
Indicator di sisi kiri menampilkan:
1. Hero
2. Tentang
3. Layanan
4. Portfolio
5. Proses
6. Testimoni
7. Kontak

Warna berubah otomatis saat berpindah section.

## 📱 Mobile Responsive

Website otomatis menyesuaikan tampilan untuk:
- Desktop (≥1024px)
- Tablet (768px - 1023px)
- Mobile (<768px)

Pada mobile:
- Menu hamburger
- Slideshow disabled (scroll normal)
- Layout stack vertical
- Touch-optimized buttons

## 🔧 Customisasi

### Mengubah Warna Brand

Edit file `css/style.css`:

```css
/* Primary Color (Blue) */
background-color: #2563eb;  /* Ganti dengan warna Anda */

/* Gradient */
background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
```

### Mengubah Font

Edit di `<head>` setiap file HTML:

```html
<link href="https://fonts.googleapis.com/css2?family=Your+Font:wght@400;600;700&display=swap" rel="stylesheet">
```

Kemudian update di CSS:
```css
body {
    font-family: 'Your Font', sans-serif;
}
```

### Mengubah Konten

Semua konten dapat diubah langsung di file HTML:
- Teks: Edit langsung di tag HTML
- Gambar: Ganti di tag `<img>`
- Link: Update di tag `<a href="">`

## 📧 Form Kontak

Form kontak saat ini menggunakan validasi JavaScript sederhana. 

Untuk integrasi dengan backend:
1. Tambahkan atribut `action` di tag `<form>`
2. Set `method="POST"`
3. Hubungkan dengan server/email service

Contoh integrasi dengan Formspree:
```html
<form action="https://formspree.io/f/your-form-id" method="POST">
```

## 🚀 Deploy Website

### Hosting Gratis
- **GitHub Pages**: Upload ke repository GitHub
- **Netlify**: Drag & drop folder
- **Vercel**: Connect repository

### Hosting Berbayar
- Niagahoster
- Hostinger
- DomaiNesia

## 📊 SEO Tips

Website sudah dilengkapi dengan:
- Meta description
- Meta keywords
- Open Graph tags
- Semantic HTML
- Alt text pada gambar
- Mobile-friendly

Untuk optimasi lebih lanjut:
1. Submit sitemap ke Google Search Console
2. Optimalkan kecepatan loading
3. Tambahkan schema markup
4. Buat konten berkualitas

## 🛠️ Browser Support

Website kompatibel dengan:
- Chrome (terbaru)
- Firefox (terbaru)
- Safari (terbaru)
- Edge (terbaru)
- Mobile browsers

## 📝 Lisensi

Website ini dibuat untuk HamSitektur. Anda bebas memodifikasi sesuai kebutuhan.

## 💡 Tips Penggunaan

1. **Testing**: Selalu test di berbagai device sebelum publish
2. **Backup**: Simpan backup file sebelum edit
3. **Optimasi Gambar**: Compress gambar untuk loading lebih cepat
4. **Update Konten**: Update portfolio secara berkala
5. **Analytics**: Tambahkan Google Analytics untuk tracking

## 🆘 Troubleshooting

**Gambar tidak muncul?**
- Periksa path file gambar
- Pastikan nama file sesuai (case-sensitive)
- Cek format file (jpg, png)

**Slideshow tidak berfungsi?**
- Periksa file `js/slideshow.js` ter-load
- Cek console browser untuk error
- Pastikan tidak ada JavaScript conflict

**Layout rusak di mobile?**
- Clear browser cache
- Periksa viewport meta tag
- Test di berbagai device

---

**Butuh bantuan?** Hubungi developer atau konsultasikan dengan web developer profesional.

**© 2025 HamSitektur. All rights reserved.**
