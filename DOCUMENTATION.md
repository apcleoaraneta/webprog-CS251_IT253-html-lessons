# Website Resource & AI Usage Documentation

**Author**: Leo Donn Araneta (BSCS-251, Asia Pacific College)  
**Live GitHub Pages**: https://apcleoaraneta.github.io/webprog-CS251_IT253-html-lessons/introduction/  
**Repository Branch**: https://github.com/apcleoaraneta/webprog-CS251_IT253-html-lessons/tree/feature/2_LDA_customize_my_website  
**Google AI Studio Chat Link**: [View Google AI Studio Chat](https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221G66d9PGoLD5abc-vB0bDg2DnRQV0equb%22%5D,%22action%22:%22open%22,%22userId%22:%22111751195284324435443%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing)

---

## Part 1: Resource Documentation (Grouped & Alphabetical)

### Frameworks, Fonts & Hosting
1. **Bootstrap 5.3.8** (`https://getbootstrap.com/`)
2. **GitHub & GitHub Pages** (`https://github.com/`, `https://pages.github.com/`)
3. **Google Fonts** (`https://fonts.google.com/`): `Cormorant Garamond`, `JetBrains Mono`, `Plus Jakarta Sans`
4. **Vue.js 3** (`https://vuejs.org/`)

### Code References & Design Inspirations
1. **FreeFrontend** (`https://freefrontend.com/css-forms/`, `https://freefrontend.com/css-hover-effects/`, `https://freefrontend.com/javascript-animations/`)
2. **Gayane Gasparyan - 3D Card** (`https://codepen.io/gayane-gasparyan/pen/wvxewXO`)
3. **Hyperplexed / Palette.supply** (`https://youtu.be/GHZBa_R93ag`, `https://palette.supply`, `https://codepen.io/Hyperplexed/pen/MWQeYLW`)
4. **One Page Love** (`https://onepagelove.com/`)
5. **Typespiration** (`https://typespiration.com/design/passion/`)

### AI Tools
1. **Google AI Studio** (`https://aistudio.google.com/`): Vue 3 Guestbook and Hobbies showcase generation and styling
2. **Google Antigravity**: CSS/JS debugging, animation adaptation, font/color research, anime character cutouts, and Zen hero backdrop generation

### Media, Graphics & Quotes
1. **Personal Photography & Project Screenshots**: Original media by Leo Donn Araneta
2. **School Logos**: AMA Online Education and Asia Pacific College
3. **Socrates Quote (*Apology*)**: *"The unexamined life is not worth living."*
4. **Zen Horizon Hero Backdrop**: Custom sumi-e mountain landscape generated via Google Antigravity

### Validation Tools
1. **W3C CSS Validation Service** (`https://jigsaw.w3.org/css-validator/`): Verified `style.css` with 0 errors
2. **W3C Markup Validation Service** (`https://validator.w3.org/`): Verified `index.html` with 0 errors

---

## Part 2: Breakdown by Website Section

| Section | Resources Used | How AI Was Used |
| :--- | :--- | :--- |
| **Navbar** | Bootstrap 5, `Plus Jakarta Sans` | Coded manually |
| **Hero (`#hero`)** | Google Fonts, Socrates quote, Typespiration, One Page Love | Generated custom `zen-horizon.jpg` backdrop and assisted with editorial layout styling (Google Antigravity) |
| **About (`#about`)** | Bootstrap 5, Vue.js 3 (`<about-card>`), Hyperplexed `.hover-card` | Assisted with CSS Grid alignment and `.hover-card` glow (Google Antigravity) |
| **Education (`#education`)** | Bootstrap 5 cards, APC & AMA logos | Coded manually |
| **Projects (`#projects`)** | Bootstrap 5 grid, Hyperplexed `.hover-card`, project screenshots | Assisted with `.hover-card` border glow (Google Antigravity) |
| **Hobbies (`#hobbies`)** | Vue.js 3 (`<hobbies-showcase>`), Bootstrap 5, Gayane Gasparyan 3D Card, Google AI Studio | Generated Vue 3 Anime 3D pop-out cards and Books quote switcher (Google AI Studio) |
| **Gallery (`#gallery`)** | FreeFrontend, Hyperplexed / Palette.supply, personal photos | Adapted panning canvas into section and added mobile fallback (Google Antigravity) |
| **Guestbook (`#guestbook`)** | Vue.js 3 (`<guestbook-board>`, `<guestbook-entry>`), Bootstrap 5, Google AI Studio, FreeFrontend Forms | Generated Vue 3 Guestbook with `localStorage` persistence (Google AI Studio) |
