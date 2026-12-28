# noseemods.github.io

Nosee modlarının sitesi. [Eleventy](https://www.11ty.dev/) ile üretilir, GitHub Pages'te yayınlanır.

## Bilgisayarda görmek

```
npm install
npm start
```

Sonra tarayıcıda `http://localhost:8080` açılır. Dosya kaydedilince sayfa yenilenir.

## Moda değişiklik eklemek

`src/mods/` içinde modun dosyasını aç, `log:` listesinin en üstüne ekle:

```
log:
  - v: 0.1.15
    date: 2026-12-29
    untried: true
    items:
      - [new, "Yeni gelen şey."]
      - [changed, "Değişen şey."]
      - [fixed, "Düzelen şey."]
```

`untried: true`, "Not tried in the game yet" yazısını gösterir. Oyunda denenince o satırı sil. Yalnız tek bir madde denenmediyse onun sonuna ekle: `- [new, "Yeni şey.", untried]`.

Yapım aşamasındaki modlarda ayrıca:

- `stage`: 0 Idea, 1 Building, 2 Testing, 3 Release
- `works`, `testing`, `next`: "Where it stands" bölümündeki üç liste
- `gallery`: görseller. Dosyalar `src/img/` içine konur.

## Yeni mod

`src/mods/` içindeki bir dosyayı kopyala ve değiştir.

- `repo` satırı varsa mod çıkmış sayılır: üstteki kartlara girer ve indirme düğmesi olur. Yoksa "In progress" bölümüne girer.
- `order` sıradır.
- `key` kısa addır. `src/img/glow-<key>.webp` sayfanın arkasındaki ışıktır: kapağın çok küçük ve bulanık hâli.
- `focus`, geniş bir kapağın kartta hangi kısmının görüneceğidir (0% sol, 100% sağ).
- `version` ana sayfada görünür, yeni sürümde elle yükselt. Mod sayfası son sürümü GitHub'dan kendisi okur.

## Yeni blog yazısı

`src/blog/` içine bir `.md` dosyası ekle. Dosya adı adres olur.

```
---
title: Başlık
date: 2026-12-28
mod: nosee-graffiti
summary: Listede görünen bir iki cümle.
cover: resim.webp
coverAlt: Resimde ne olduğu
---

Yazı buraya. Resim: ![Açıklama](/img/resim.webp)
```

`mod`, `src/mods/` içindeki dosyanın adıdır (`.md` olmadan). Modla ilgisi yoksa satırı sil.

## Yorumlar

Mod sayfalarındaki yorumlar [giscus](https://giscus.app) ile bu reponun Discussions bölümünde durur. Her modun tartışması ilk yorumda kendiliğinden açılır. Yorum silmek, gizlemek ya da birini engellemek Discussions sayfasından yapılır. Tartışma modun `title` alanına bağlıdır: başlık değişirse yorumlar sayfada görünmez olur.

## Öneriler

`/ideas/` sayfası Discussions'taki **Ideas** kategorisini canlı okur, yeni başlık için yayın gerekmez. Yıldız sayısı başlığa verilen 👍 sayısıdır.

## Yayın

`main` dalına gönderilen her değişiklik `.github/workflows/pages.yml` ile yayınlanır. Repoda bir kez ayarlanır: Settings > Pages > Source: GitHub Actions.
