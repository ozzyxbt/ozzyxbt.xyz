# ozzyxbt.xyz

Cybercore × el konsolu RPG menüleri × pixel art kişisel site. Framework yok, build adımı yok: düz HTML/CSS/JS.

## Yapı

```
index.html            Ana sayfa: avatar, diyalog kutusu, TRAINER CARD, BGM, son yazılar
party.html            Projeler (PARTY menüsü + SUMMARY)
log.html              Blog listesi (dex tarzı)
posts/*.html          Blog yazıları
assets/js/data.js     ← TÜM İÇERİK BURADA (profil, rozetler, projeler, yazılar, linkler)
assets/js/sprites.js  Pixel sprite'lar (string'lerden çiziliyor)
assets/js/main.js     Arka plan, şifreli başlıklar, sayfalar, chiptune, boot ekranı, savaş easter egg'i
assets/css/style.css  Tüm stiller
CNAME                 GitHub Pages için alan adı
```

## Yerelde çalıştırma

```bash
python3 -m http.server 8787
```

Sonra http://localhost:8787 adresini aç.

## Yeni blog yazısı

1. `posts/hello-world.html` dosyasını kopyala, örneğin `posts/yeni-yazi.html`.
2. `<body ... data-slug="yeni-yazi">`, `<title>`, `<h1>` ve içeriği değiştir.
3. `assets/js/data.js` → `posts` dizisinin **başına** bir kayıt ekle (`no`, `slug`, `title`, `date`, `types`, `excerpt`).

## Yayınlama (ozzyxbt.xyz)

**GitHub Pages:** repoya pushla → Settings → Pages → branch: `main` / root. `CNAME` dosyası zaten hazır.
DNS: `A` kayıtları `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`; `www` için `CNAME` → `<kullanıcı>.github.io`.

**Vercel / Netlify / Cloudflare Pages:** klasörü statik site olarak içe aktar (build komutu yok, output dir `.`), sonra panelden alan adını ekle.

## Easter egg'ler

- Avatara tıkla.
- Sayfanın altındaki uzun çimenlere tıkla ya da Konami kodunu gir (↑↑↓↓←→←→BA).
