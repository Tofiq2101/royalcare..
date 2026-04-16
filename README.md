# RoyalCore Hospital — veb sayt

Müasir, minimalist **RoyalCore** xəstəxana təqdimatı: **React**, **Tailwind CSS**, **Lucide Icons**.

## Xüsusiyyətlər

- Prioritetli **növbə simulyasiyası** (təcili → qazi/veteran → standart).
- **Həkim kartları** (mövcud/məşğul).
- **AI semptom yoxlayıcısı** (açar sözlər əsasında məsləhət, brauzerdə işləyir).
- **24/7 təcili** düyməsi və **WhatsApp** əlaqəsi: [WhatsApp](https://wa.me/994703920232) · `+994 70 392 02 32`
- Xəstəxana **naviqasiya** ikonları.

## Qurulum

```bash
cd Desktop/RoyalCore
npm install
npm run dev
```

Brauzer: `http://localhost:5173`

## İstehsal quruluşu

```bash
npm run build
npm run preview
```

`dist/` qovluğu statik faylları ehtiva edir.

## Public link (ən tez — ~2 dəqiqə, Git lazım deyil)

1. PowerShell-də layihə qovluğunda: `npm run build`
2. Brauzerdə [Netlify Drop](https://app.netlify.com/drop) açın (pulsuz hesab yaradın / daxil olun).
3. **`dist` qovluğunun özünü** (içindəki faylları deyil, bütün qovluğu) sürükləyib buraxın.
4. Bir neçə saniyə sonra sizə **`https://random-ad.netlify.app`** kimi public ünvan verilir (adı dəyişmək mümkündür).

**Niyə mən avtomatik edə bilmirəm:** Vercel/Netlify sizin hesabınızda deploy üçün brauzer girişi və ya şəxsi token tələb edir; bu mühitdə sizin hesabınıza daxil ola bilmirəm.

## İctimai yerləşdirmə (tövsiyə)

| Platform | Addımlar |
|----------|----------|
| **Vercel** | Repo əlavə edin və ya `vercel` CLI; build: `npm run build`, output: `dist`. Layihə kökündə `vercel.json` mövcuddur. |
| **Netlify** | Yeni sayt → build `npm run build`, publish `dist`. `netlify.toml` mövcuddur. |
| **GitHub Pages** | `package.json`-da `base` artıq `./` üçün uyğunlaşdırılıb; `dist`-i `gh-pages` branch-ına və ya Actions ilə yükləyin. |

**Qeyd:** WhatsApp linki `https://wa.me/994703920232` formatındadır (ölkə kodu və nömrə, + işarəsi olmadan).

## Texniki qeyd

Növbə və AI məsləhəti **yalnız brauzerdə** saxlanılır; real xəstəxana üçün backend və təhlükəsizlik tələb olunur.
