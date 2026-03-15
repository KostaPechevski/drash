# 📸 How to Add Portfolio Images

Quick guide for updating your Drash Tattoo Studio portfolio.

## Step-by-Step Guide

### 1. Prepare Your Images

**Name them sequentially:**
```
1.jpg
2.jpg
3.jpg
4.jpg
... and so on
```

**Tips:**
- Use `.jpg` or `.jpeg` format
- Keep file sizes reasonable (< 2MB recommended)
- Images will be automatically optimized for display

### 2. Add Images to Folder

Place your numbered images in:
```
images/portfolio/
```

Your folder should look like:
```
images/portfolio/
├── 1.jpg
├── 2.jpg
├── 3.jpg
├── 4.jpg
└── ... etc
```

### 3. Update the Count

Open `script.js` and find line ~227:

```javascript
const totalImages = 9; // ⚠️ CHANGE THIS NUMBER
```

**Change the number** to match your total images:
```javascript
const totalImages = 15; // If you have 15 images
```

### 4. Refresh Your Browser

Open or refresh `index.html` in your browser - **done!** 🎉

---

## Optional: Change How Many Show Initially

By default, 6 images show immediately and the rest appear when clicking "Show More".

To change this, edit `script.js` line ~228:

```javascript
const visibleCount = 6; // Change this number
```

**Examples:**
- `visibleCount = 9` → Show 9 images initially
- `visibleCount = 3` → Show 3 images initially
- `visibleCount = 100` → Show all images (no "Show More" button)

---

## Troubleshooting

### Images Not Showing?

**Check:**
1. ✅ Images are named correctly: `1.jpg`, `2.jpg`, etc. (not `image1.jpg`)
2. ✅ Images are in `images/portfolio/` folder (not in a subfolder)
3. ✅ `totalImages` in `script.js` matches your actual number of images
4. ✅ You refreshed your browser (Ctrl+R or Cmd+R)

### Wrong Number of Images?

Update `totalImages` in `script.js`:
```javascript
const totalImages = YOUR_ACTUAL_NUMBER;
```

### "Show More" Button Not Working?

Make sure you have more images than `visibleCount`:
- If `totalImages = 9` and `visibleCount = 6` → Button shows ✅
- If `totalImages = 5` and `visibleCount = 6` → Button auto-hides ✅

---

## Quick Reference

| Task | File to Edit | What to Change |
|------|-------------|----------------|
| Add/remove images | `script.js` line ~227 | `totalImages` number |
| Change initial visible | `script.js` line ~228 | `visibleCount` number |
| Add actual images | `images/portfolio/` folder | Upload `1.jpg`, `2.jpg`, etc. |

---

**Need more help?** Check the main [README.md](README.md) file!
