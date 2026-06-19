# Sharad Kumar Sahu & Bro. — Website

## How to add a new arrival (no coding needed)

1. Open the `images` folder and add your product photo there (jpg, png, or webp all work).
2. Open `products.json` in any text editor (Notepad, TextEdit, or even Word's plain-text mode).
3. Copy one block like this and paste it at the top of the list:

```
  {
    "image": "images/your-photo-name.jpg",
    "name": "Product Name",
    "description": "A short, friendly description of the product."
  },
```

4. Update the `image`, `name`, and `description` values.
5. Save the file. Refresh the website — the new product appears automatically in the "New Arrivals" section.

That's it — no buttons, no pricing, no extra steps. Photos of any shape (square, tall, or wide) will display neatly without stretching or cropping.

## Running the website

Because the site loads `products.json`, most browsers need it to be opened through a simple local server rather than double-clicking the file directly (this is a standard browser security rule for all websites, not specific to this one).

**Easiest option — Python (already on most computers):**
1. Open a terminal/command prompt inside this folder.
2. Run: `python3 -m http.server 8000` (Windows: `python -m http.server 8000`)
3. Open a browser and go to: `http://localhost:8000`

**For real hosting:** upload the entire folder (`index.html`, `style.css`, `script.js`, `products.json`, `images/`) to any standard web hosting provider — no special setup required.

## Files in this folder
- `index.html` — the website
- `style.css` — all design and layout
- `script.js` — loads products and powers small interactions (menu, counters, animations)
- `products.json` — your editable product list
- `images/` — your product photos
