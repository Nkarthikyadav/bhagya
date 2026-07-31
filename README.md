# For Bhagya 💌

A little Lover's Day website — an envelope you tap open, a few love notes, a photo wall, and a letter.

## Add her photos

1. Open the `images` folder.
2. Drop in up to 6 photos, named exactly:
   - `photo1.jpg`
   - `photo2.jpg`
   - `photo3.jpg`
   - `photo4.jpg`
   - `photo5.jpg`
   - `photo6.jpg`
3. That's it — no code to touch. Slots without a matching file just show a soft placeholder, so you can add photos gradually.

   (If your files are `.png` instead of `.jpg`, open `index.html`, find each `<img src="images/photoX.jpg">` line, and change `.jpg` to `.png`.)

## Edit the words

Everything you'll want to personalize further lives in `index.html`:
- The line under her name (`.hero-line`)
- The five quotes in the `#quotes` section
- The letter text in the `#letter` section

Just open the file in any text editor, edit the text between the tags, and save.

## Deploy it on GitHub Pages

1. Create a new **public** repository on GitHub (e.g. `for-bhagya`).
2. Upload all the files in this folder (`index.html`, `styles.css`, `script.js`, and the `images` folder with her photos) — either by dragging them into the GitHub web UI ("Add file" → "Upload files") or via git:
   ```
   git init
   git add .
   git commit -m "for bhagya"
   git branch -M main
   git remote add origin https://github.com/<your-username>/for-bhagya.git
   git push -u origin main
   ```
3. In the repo, go to **Settings → Pages**.
4. Under "Build and deployment", set **Source** to `Deploy from a branch`, branch `main`, folder `/ (root)`, then **Save**.
5. Wait a minute, then your site will be live at:
   `https://<your-username>.github.io/for-bhagya/`
6. Send that link to Bhagya 💛

No build tools, no dependencies to install — it's plain HTML/CSS/JS, so this is all you need.
