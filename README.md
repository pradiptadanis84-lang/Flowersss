<div align="center">

# 🌸 Flowers for Someone

**A charming, animated web experience for gifting flowers to someone you love.**

Pure HTML, CSS & JavaScript — no frameworks, no build step.

[![Live Demo](https://img.shields.io/badge/Live_Demo-fiqtor.github.io/flowers--for--someone-00AEFF?style=for-the-badge&logo=googlechrome&logoColor=white&labelColor=0D1117)](https://fiqtor.github.io/flowers-for-someone/)
[![License](https://img.shields.io/badge/License-MIT-00AEFF?style=for-the-badge&logo=opensourceinitiative&logoColor=white&labelColor=0D1117)](LICENSE)
[![Stars](https://img.shields.io/github/stars/FIQTOR/flowers-for-someone?style=for-the-badge&color=00AEFF&labelColor=0D1117&logo=github)](https://github.com/FIQTOR/flowers-for-someone/stargazers)

<br />

<img src="docs/preview-landing.png" alt="Landing page" width="49%" />
<img src="docs/preview-flower.png" alt="Flower animation" width="49%" />

<sub>Landing page → click **Open** → a CSS-animated bouquet blooms and types out *I LOVE YOU, GORGEOUS*.</sub>

</div>

---

## ✨ What is this?

**Flowers for Someone** is a tiny, self-contained website you can send to someone special. It opens on a quiet, starry night scene with a single glowing button. One click reveals a bouquet built entirely from CSS — petals, stems, leaves and lights — while a message types itself out letter by letter.

No backend. No dependencies. No build tools. Just open it and it works.

## 🎬 How it works

| Step | Page | What happens |
| :--: | :--- | :----------- |
| 1 | `index.html` | Starry night background, glowing **"I Have Something"** title with staggered fade-in, and an **Open** button. |
| 2 | `flower.html` | A bouquet animates into bloom (pure CSS `@keyframes`), then **"I LOVE YOU, GORGEOUS"** types out one character at a time. |

## 🛠️ Tech Stack

<p>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/Sass-CC6699?style=for-the-badge&logo=sass&logoColor=white" alt="Sass" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
</p>

- **HTML5** — semantic markup
- **CSS3 / SCSS** — all animation, gradients and the flower itself
- **JavaScript** — the title/typing effects (`js/index.js`, `js/main.js`)

## 🚀 Run locally

### Run in Chrome from VS Code

Open the project folder in VS Code, select **Launch Chrome** in **Run and Debug**, and press **F5**. This opens `index.html` directly in Chrome; no local server is required.

You can also open `index.html` directly in Chrome from File Explorer.

### Run with a local server

```bash
# 1. Clone
git clone https://github.com/FIQTOR/flowers-for-someone.git
cd flowers-for-someone

# 2. Serve (any static server works)
npx serve .
# or: python3 -m http.server 8000
```

Then open <http://localhost:8000> and click **Open**.

> 💡 A local server is recommended over opening `index.html` directly, so the SCSS/CSS and relative asset paths resolve cleanly.

## 🌐 Deploy / Public Access

Want to share it with someone via a public link? Deploy it with GitHub Pages:

1. Push this project to a GitHub repository on the `main` branch.
2. Open the repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment**, select **Source: GitHub Actions**.
4. Push a commit or open **Actions** and run **Deploy static content to Pages**.
5. Once deployment finishes, open the URL shown under **Settings → Pages**.

The included [GitHub Actions workflow](.github/workflows/static.yml) deploys the project automatically.

For a one-off link, you can also serve the folder with a static hosting service such as Netlify or Vercel.

## 📁 Project structure

```
flowers-for-someone/
├── index.html            # landing page ("I Have Something")
├── flower.html           # the animated bouquet + "I LOVE YOU, GORGEOUS"
├── css/
│   ├── index.css         # landing page styles
│   └── style.css         # flower animation styles
├── scss/
│   └── style.scss        # source for style.css
├── js/
│   ├── index.js          # staggered title animation
│   └── main.js           # typing effect for the message
├── images/
│   └── gift.png          # favicon
└── docs/                 # README screenshots
```

## 🎨 Customize it

Want to make it yours? A few one-line tweaks:

| What | Where | Change |
| :--- | :--- | :--- |
| The message | `js/main.js` | `('YOU CAN DO IT, GORGEOUS')` → your own text |
| The intro line | `js/index.js` | `I Have Something` → your own text |
| Typing speed | `js/main.js` | the `setTimeout(..., 180)` delay |
| Colors | `scss/style.scss` | recompile to `css/style.css` |

## 💬 Have a message to send?

This repo gets a lot of love letters 🙂 — and that's wonderful! To keep the issue tracker focused on bugs and features, **personal messages and customisation requests go to [Discussions](https://github.com/FIQTOR/flowers-for-someone/discussions)**.

Issue tracker = 🐛 bugs & ✨ feature requests only.

## 🤝 Contributing

Contributions, ideas and forks are welcome! Please open an issue (bug/feature) or submit a pull request.

1. Fork the project
2. Create your branch (`git checkout -b feature/amazing-idea`)
3. Commit your changes (`git commit -m 'feat: add amazing idea'`)
4. Push and open a Pull Request

## ☕ Support this project

If this template helped you make someone smile, your support keeps the flowers blooming 🌸

<div align="center">

<a href="https://saweria.co/fiqtor" target="_blank"><img src="https://img.shields.io/badge/Saweria-Support_Developer-FAAD14?style=for-the-badge&logo=ko-fi&logoColor=black" alt="Saweria" height="45" /></a>

</div>

## 📄 License

Released under the [MIT License](LICENSE) — free to use, modify and share.

<div align="center">

Made with ❤️ and a little CSS magic by [FIQTOR](https://github.com/FIQTOR)

</div>
