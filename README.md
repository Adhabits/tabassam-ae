# TABASSAM Decoration — Website 2027

Yeh TABASSAM Decoration LLC ki nayi website hai. Ise scratch se banaya gaya hai: premium, 3D aur motion ke saath, Dubai ke liye SEO-ready.
Tech stack: **Astro 5** (static site), **Three.js** (real-time 3D), **GSAP + Lenis** (motion / smooth scroll).

---

## 1. Website mein kya kya hai

| Feature | Detail |
|---|---|
| **3D Hero** | Real-time 3D villa living room. Ismein 3-tier gypsum ceiling, cove LED glow, polished marble reflection aur window ke bahar palms hain. Mouse se camera halka sa move hota hai. "Lights" switch dabane par ceiling ki lights ek-ek tier karke on/off hoti hain. |
| **Anatomy of a Ceiling (3D)** | Scroll karne par ceiling ki layers khulti hain: slab → hangers → channels → grid → board → joints → LED. Aakhir mein cove light on hoti hai. Yeh section client ko dikhata hai ki TABASSAM ka kaam crack kyon nahi hota. |
| **Motion** | Preloader, line-by-line heading reveal, image reveal, parallax, scroll pe chalne wale words, horizontal project gallery, magnetic buttons, custom cursor, smooth scroll. |
| **Pages (43)** | Home, 12 Service pages, 13 Area pages (Dubai Hills, Palm Jumeirah, Arabian Ranches…), Projects (4), Process, About, FAQ, Journal (3 SEO articles), Contact, Privacy, 404. |
| **SEO** | Har page ka unique title/description, canonical, Open Graph images, Schema.org (LocalBusiness, Service, FAQPage, Breadcrumb, Article, HowTo…), sitemap.xml, robots.txt, llms.txt (AI search ke liye). |
| **Lead capture** | Contact form ka message seedha WhatsApp par jaata hai (+971 50 530 0753), aur floating WhatsApp button bhi hai. Iske liye koi server nahi chahiye. |
| **Mobile** | Saare pages 375px par check kiye gaye. Mobile par 3D halka chalta hai. Jinhone phone par "reduce motion" on rakha hai, unhe 3D animation nahi, seedha final assembled view milta hai. |
| **Speed** | 3D sirf tab load hota hai jab woh section screen par aata hai. Images WebP mein hain. Fonts bundle ke andar hain, Google Fonts par depend nahi. |

---

## 2. GitHub par deploy kaise karein (step by step)

### A) Pehli baar

1. GitHub par ek **naya repository** banayein, jaise `tabassam-website`. Ise Public ya Private kuch bhi rakh sakte hain (Private ke liye GitHub Pro chahiye).
2. Is folder (`4-New-Website-2027`) ke andar terminal kholein aur yeh chalayein:

```bash
git init
```

```bash
git add .
```

```bash
git commit -m "TABASSAM website 2027"
```

```bash
git branch -M main
```

```bash
git remote add origin https://github.com/<aapka-username>/tabassam-website.git
```

```bash
git push -u origin main
```

3. GitHub repo mein jaayein → **Settings → Pages → Build and deployment → Source: "GitHub Actions"** select karein.
4. **Actions** tab mein "Deploy to GitHub Pages" chalega, jismein 1–2 minute lagte hain. Uske baad site is address par live hogi:
   `https://<aapka-username>.github.io/tabassam-website/`

> Sub-folder (`/tabassam-website/`) wale address par saare links aur images apne aap sahi chalenge. Workflow yeh khud set karta hai.

### B) Custom domain lagana (jaise `www.tabassamdecoration.ae`)

1. `public/` folder mein `CNAME` naam ki file banayein. Usmein sirf ek line likhein: `www.tabassamdecoration.ae`
2. Domain ke DNS mein yeh record add karein: **CNAME** `www` → `<aapka-username>.github.io`
3. GitHub → Settings → Pages → Custom domain mein domain daalein → **Enforce HTTPS** tick karein.
4. Agar domain alag hai, to `astro.config.mjs` mein default domain badal dein (line 8), ya repo → Settings → Secrets and variables → Actions → **Variables** mein `SITE_URL` = `https://www.aapkadomain.ae` aur `BASE_PATH` = `/` set karein.

### C) Baad mein koi bhi change

File edit karein → `git add .` → `git commit -m "update"` → `git push`. Site 2 minute mein apne aap update ho jaayegi.

---

## 3. ⚠ Live karne se pehle client se yeh confirm karein

Yeh saari cheezein ek hi file mein hain: **`src/data/site.ts`**

| Field | Abhi kya hai | Kya karna hai |
|---|---|---|
| `email` | Tabassamdecorerak@gmail.com | Domain email lein (info@…) aur yahan daalein |
| `phones` labels | Main / Projects / Office | Yeh labels maine rakhe hain. Client se poochein kaunsa number kis kaam ka hai |
| `address.street` | khaali | Office ka exact address |
| `mapsUrl` | Google search link | Google Business Profile ka Maps link |
| `googleReviewUrl` | khaali | GBP ka "Write a review" link. Isse reviews section mein button aa jaata hai |
| `hours` | khaali (hidden) | Working hours |
| `social` | sab khaali (hidden) | Instagram, TikTok, FB, YouTube, LinkedIn ke links. Bharte hi footer mein icons aa jaate hain |

**Process claims bhi client se confirm karein.** Yeh baatein website par likhi hain aur sach honi chahiye:
galvanised steel framing, joints par tape + multiple coats, moisture-resistant board (kitchen/bathroom), daily site cleaning, low-angle light se inspection, WhatsApp par photo updates.
Agar inmein se koi baat sahi nahi hai, to `src/data/content.ts` aur `src/data/services.ts` mein us line ko hata dein.

---

## 4. Asli photos, projects aur reviews kaise add karein

### Photos
- Abhi website par client ki purani 6 brand images hain. Inhe "Design study" likh kar dikhaya gaya hai, taaki koi jhootha claim na bane.
- Asli project ki photo `public/images/` mein daalein, **.jpg aur .webp dono** (same naam se, 2400px wide tak).
- Phir `src/data/site.ts` mein `IMG`, `IMG_ALT` aur `IMG_SIZE` mein naya key add karein.

### Completed project
`src/data/content.ts` → `PROJECTS` mein ek naya object jodein aur `kind: "Completed project"` rakhein. Project ka page aur listing apne aap ban jaayenge.

### Reviews (sirf ASLI)
`src/data/content.ts` → `REVIEWS` mein jodein:
```ts
{ name: "Ahmed K.", area: "Dubai Hills Estate", text: "…client ke exact words…", rating: 5, source: "Google" },
```
Jab tak list khaali hai, home page par reviews section nahi dikhega. **Kabhi bhi fake review mat daaliye.** Google ki policy aur UAE consumer law dono ise galat maante hain.

---

## 5. Ads / Analytics (baad mein)

`src/scripts/site.ts` mein form submit par `gtag("event","generate_lead")` aur `fbq("track","Lead")` pehle se lage hain.
Jab GA4 aur Meta Pixel ID mil jaayein, to unka script `src/layouts/Base.astro` ke `<head>` mein paste karein. Har WhatsApp lead conversion ke roop mein track hone lagegi.

---

## 6. Apne computer par chalana

```bash
npm install
```

```bash
npm run dev
```

Browser mein `http://localhost:4321` kholein. Production build ke liye `npm run build` chalayein. Output `dist/` folder mein aata hai.

## Folder structure
```
src/
  data/        ← saara content yahin hai (site.ts, services.ts, content.ts, journal.ts)
  pages/       ← har page / route
  components/  ← Header, Footer, Form, FAQ…
  scripts/     ← site.ts (motion), hero3d.ts, anatomy3d.ts (3D)
  styles/      ← global.css (design system)
public/        ← images, logo, OG images, favicon
.github/workflows/deploy.yml ← GitHub Pages auto-deploy
```
