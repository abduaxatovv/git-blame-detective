# Git Blame Detective

GitHub repozitoriyasining commit tarixini tergov qilib, uning "xarakterini"
ochib beruvchi dossiye yaratadi: eng faol soat/kun, tungi kodlovchilar,
yong'in o'chiruvchilar, sirli commit izohlari, asosiy gumonlanuvchilar va h.k.

Faqat ommaviy (public) repozitoriyalar bilan ishlaydi — GitHub token yoki
login shart emas.

## Ishga tushirish

```bash
npm install
npm run dev
```

Brauzerda `http://localhost:3000` ni oching.

## Texnologiyalar

- Next.js (App Router) — frontend + API route
- Tailwind CSS — uslublash
- GitHub REST API — repo, commit, til ma'lumotlari

## Tuzilma

```
src/
  app/
    api/investigate/route.jsx   — GitHub'dan ma'lumot olib, tahlil qiladi
    page.jsx                    — bosh sahifa
    layout.jsx                  — shrift va metadata
  components/
    CaseIntake.jsx               — qidiruv formasi
    Dossier.jsx                  — natija hisoboti
    VerdictStamp.jsx              — har bir "ayb" muhri
    ActivityClock.jsx             — 24 soatlik faollik grafigi
    SuspectList.jsx               — top kontributorlar
  lib/
    github.jsx                   — GitHub API so'rovlari
    analyzer.jsx                  — statistika va verdikt mantiqi
```

## Limitlar

GitHub'ning autentifikatsiyasiz API limiti — soatiga 60 so'rov. Ko'p
sinab ko'rsangiz, bir necha daqiqa kutish kerak bo'lishi mumkin (bu xato
xabarida ko'rsatiladi).
