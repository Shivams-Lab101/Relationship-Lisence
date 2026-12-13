# 💖 Bestie Relationship License

A cute, customizable, single-page website to surprise your best friend with an **official Relationship License** — perfect for celebrating your friendship in a fun, wholesome way.

> **Why a "Relationship License"?**  
> It's a playful way to show your bestie how much they mean to you — with unlimited hugs, laughter, and zero hidden intentions. Think of it as a **friendship certificate with sass**. 😎

---

## 🎯 What is this?

This is a **template** you can personalize to create a surprise website for your best friend. It includes:

- 🎬 **Animated loading screen** with a photo and a dedication
- 🎵 **Background music** (with a toggle button, autoplay-blocked-safe)
- 📜 **A beautifully styled "Relationship License"** card with:
  - License number, issued-to, date, validity, authority, class
  - Signatures from both besties + the "Issuing Officer"
  - Floating hearts, confetti, and a fun "Seal the Deal" button
- 🎉 **Confetti celebration** on load and on button click
- 🖼️ **A profile page** (`shivam.html`) to introduce yourself — so your bestie (and their partner 😅) knows this is **100% friendly, no funny business**
- 📱 **Fully responsive** — works on mobile and desktop

---

## 🧠 The "No Funny Business" Disclaimer

> **"My bestie's BF shouldn't think I'm trying to steal them."**

This site makes your intentions **crystal clear**:

- The license says **"Class: Premium ❤️"** and **"Validity: Lifetime ♾️"** — but the terms clearly state:  
  *"Unlimited hugs, laughter & understanding."*
- Your profile page (e.g., `shivam.html`) literally says:  
  *"I am Ishi's Bestesttttt wala Friend 🤭"*
- The credit line says: **"Made by [You] for [Bestie] ❤️ [Partner]"**

So even if the BF is suspicious, one look at this site will tell them: **it's just friendship.**

---

## 📁 Project Structure

```
bestie-license/
│
├── index.html          # Main landing page (loader + "What??" button)
├── lisence.html        # The Relationship License page (main event)
├── shivam.html         # Your profile / introduction page
├── style.css           # Styles for index.html
├── script.js           # Music + navigation logic
│
├── bg.PNG              # Background for landing page
├── shivambg.png        # Background for profile page
├── shivam.png          # Your photo (profile page)
├── shivam.PNG          # Your photo (loader screen)
├── bgmusic.mp3         # Background music
└── README.md
```

---

## 🛠️ How to Customize (For Your Own Bestie)

### 1. **Clone / Download this repo**

```bash
git clone https://github.com/yourusername/bestie-license.git
cd bestie-license
```

### 2. **Replace the images**
| File | What to put |
|------|-------------|
| `shivam.PNG` | Your photo (loader screen) |
| `shivam.png` | Your photo (profile page) |
| `bg.PNG` | Background for landing page |
| `shivambg.png` | Background for profile page |

### 3. **Replace the music**
Drop in your own `bgmusic.mp3` (keep the same filename).

### 4. **Edit the names & details**

**In `index.html`:**
- Loader text: *"Made by [You] for [Bestie] ❤️ [Partner]"*
- Footer credit

**In `lisence.html`:**
- License number, issued-to, date, etc.
- Signatures (Bestie 1, Bestie 2, You)
- Terms text

**In `shivam.html`:**
- Your name, photo, and intro message
- Change the `shivam.png` references to your own

### 5. **Update the profile page name (optional)**
If your name isn't Shivam, rename `shivam.html` → `yourname.html` and update the link in `index.html` (footer) and `lisence.html` (footer).

### 6. **Test locally**
Just open `index.html` in your browser. That's it. No build tools, no server needed.

### 7. **Host it for free**

#### Option A: GitHub Pages (recommended)
```bash
git add .
git commit -m "My bestie's license site"
git push origin main
```
Then go to **Settings → Pages → Source: Deploy from branch → main → /root** and save. Your site will be live at:
```
https://yourusername.github.io/bestie-license/
```

#### Option B: Netlify Drop
Drag the folder into [netlify.com/drop](https://app.netlify.com/drop) — done.

#### Option C: Vercel
```bash
npm i -g vercel
vercel
```

---

## 🎨 Customization Tips

| Want to change... | Where to look |
|-------------------|---------------|
| Colors / gradients | `style.css` and the `<style>` block in `lisence.html` |
| Confetti colors | `CONFETTI_COLORS` array in `lisence.html` |
| Floating hearts | `heartEmojis` array and `heartCount` in `lisence.html` |
| Button text | Search for `"Seal the Deal"` in `lisence.html` |
| Loader delay | `setTimeout(..., 2000)` in `script.js` |
| Music volume | `bgm.volume = 0.3` in `script.js` |

---

## 🎵 A Note on Autoplay

Modern browsers **block autoplay** of audio. This site handles that gracefully:

1. It tries to autoplay immediately.
2. If blocked, it starts on the **first user interaction** (click, tap, scroll, keypress).
3. There's also a **🔊 / 🔇 toggle button** in the top-right corner.

So the music will always start — just maybe not instantly. That's a browser thing, not a bug.

---

## ⚠️ Known Quirks (and why they're fine)

- **`lisence.html` has a duplicated script block** at the bottom (the music logic is pasted twice). It's harmless — the second copy just re-declares `const bgm`... which **will throw an error** if both run. ⚠️ If you want, delete the second copy (from `const bgm = new Audio...` onward) so only one runs. Or just leave it — but check your console.

  **Fix:** In `lisence.html`, remove the duplicated block starting at `const bgm = new Audio('bgmusic.mp3');` (the second one, inside the `<script>` tag) and ending at the final `setTimeout(...)` for the loader. Keep only the confetti/hearts/button logic there.

- **`inside.html` is referenced in `script.js`** but doesn't exist in this repo. The `whatBtn` also has an `<a href="lisence.html">` inside it, so clicking navigates to `lisence.html` via the anchor. If you want the JS redirect to work instead, remove the anchor or create an `inside.html`.

- **`script.js` loader logic** looks for `#loader` and `#whatBtn` — these exist only on `index.html`. So `script.js` should only be loaded on `index.html` (which it is). Good.

---

## 📜 License

This project is free to use, modify, and share for personal, non-commercial purposes.  
If you make something cool with it, tag me — I'd love to see it! ❤️

---

## 💌 Final Words

This site is meant to make your bestie smile, laugh, and feel special — without any awkwardness with their partner. The "Relationship License" is a **joke**, and the site makes that clear with its playful tone, signatures, and "Ministry of Love" authority.

Go make someone's day. 🎉

---

**Made with ❤️ by Shivam for My Bestie & Jija**  
*Feel free to replace this line with your own credit.*
