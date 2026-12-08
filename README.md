# ozzyxbt.xyz

Siyah beyaz manga tarzı kişisel site: paneller, screentone, hız çizgileri, konuşma balonları. Framework yok, build adımı yok: düz HTML/CSS/JS.

## Yapı

```
index.html            Ana sayfa: avatar, konuşma balonu, profil + güç grafiği, yetenekler, projeler, son yazılar
log.html              Blog listesi
posts/*.html          Blog yazıları
assets/js/data.js     ← TÜM İÇERİK BURADA (profil, güç grafiği notları, yetenekler, projeler, yazılar, linkler)
assets/js/main.js     Header/footer, konuşma balonu, güç grafiği, sayfaların doldurulması
assets/js/sound.js    Sakin arka plan müziği + balon/avatar sesleri + ses düğmesi (Web Audio, dosya yok)
assets/css/style.css  Tüm stiller
assets/ozzy.svg       Mürekkep çizimi avatar (favicon.svg de bundan)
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
DNS: `A` kayıtları `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`; `www` için `CNAME` → `ozzyxbt.github.io`.

**Vercel / Netlify / Cloudflare Pages:** klasörü statik site olarak içe aktar (build komutu yok, output dir `.`), sonra panelden alan adını ekle.

## Küçük detaylar

- Avatara tıkla.
- Müzik ilk tıklamada başlar (tarayıcılar sesi ancak bir etkileşimden sonra açabiliyor). Sağ alttaki düğme sesi kapatır, tercih hatırlanır.
