# 🌸 DrapéHaus — Complete Setup Guide
# From Zero to Live Website in ~15 Minutes

===========================================================

## 📁 Project Structure

```
drapehaus/
│
├── index.html                        ← Screen 1: Home / Shop
├── screens/
│   ├── address.html                  ← Screen 2: Delivery Address
│   ├── payment.html                  ← Screen 3: Payment + Photo Upload
│   └── success.html                  ← Screen 4: Order Confirmed
│
├── assets/
│   ├── style.css                     ← All shared styles
│   ├── config.js                     ← ⚙️  YOUR SETTINGS GO HERE
│   └── api.js                        ← Google Sheets API calls
│
└── google-apps-script/
    └── Code.gs                       ← Paste into Google Apps Script
```

===========================================================

## STEP 1 — Create Your Google Sheet

1. Go to https://sheets.google.com
2. Click "+ Blank" to create a new spreadsheet
3. Name it: **DrapéHaus Stock**
4. Keep this tab open — you'll need the URL

===========================================================

## STEP 2 — Set Up Google Apps Script

1. In your Google Sheet, click: **Extensions → Apps Script**
2. A new tab opens (the script editor)
3. **Delete** all the default code in the editor
4. Open the file: `google-apps-script/Code.gs` from this project
5. **Copy the entire contents** and **paste** it into the editor
6. Click the 💾 **Save** button (or Ctrl+S)
7. Name the project: **DrapéHaus Backend**

===========================================================

## STEP 3 — Run the Setup Function (creates sheets automatically)

1. In the Apps Script editor, find the function dropdown (top bar, says "Select function")
2. Select: **setupSheets**
3. Click the ▶️ **Run** button
4. A popup asks for permissions — click **Review Permissions**
5. Choose your Google account
6. Click **Advanced** → **Go to DrapéHaus Backend (unsafe)**
   (This is your own script — it's safe!)
7. Click **Allow**
8. Wait a few seconds — you'll see a popup: ✅ "DrapéHaus sheets set up successfully!"
9. Go back to your Google Sheet — you'll see two new sheets:
   - **Dresses Stock** — with 8 sample dresses already added
   - **Orders** — empty, ready to receive orders

===========================================================

## STEP 4 — Deploy as Web App

1. In the Apps Script editor, click: **Deploy → New Deployment**
2. Click the ⚙️ gear icon next to "Type" → Select **Web app**
3. Fill in the settings:
   - Description: `DrapéHaus API v1`
   - Execute as: **Me** (your Google account)
   - Who has access: **Anyone**  ← IMPORTANT! Must be "Anyone"
4. Click **Deploy**
5. Copy the **Web app URL** that appears
   It looks like: `https://script.google.com/macros/s/AKfycb.../exec`
6. Keep this URL — you'll need it in the next step

===========================================================

## STEP 5 — Connect Your Website to Google Sheets

1. Open the file: `assets/config.js`
2. Replace `YOUR_GOOGLE_APPS_SCRIPT_URL_HERE` with the URL you copied:

```js
const CONFIG = {
  SCRIPT_URL: 'https://script.google.com/macros/s/AKfycb.../exec',
  UPI_ID: 'yourname@upi',        // ← Your UPI ID
  UPI_NAME: 'Your Shop Name',    // ← Your name on UPI apps
  DELIVERY_DAYS: '3–5 business days',
};
```

3. Also update your UPI ID and name
4. Save the file

===========================================================

## STEP 6 — Go Live (Free Hosting on Netlify)

1. Go to https://netlify.com/drop
2. Drag and drop the entire **drapehaus** folder into the page
3. Wait ~30 seconds
4. You get a live URL like: `https://amazing-sunset-123.netlify.app`
5. Share this link with your customers! 🎉

### To use a custom domain (optional):
- On Netlify dashboard → Domain Settings → Add custom domain

===========================================================

## ✅ Test Your Setup

1. Open your live website
2. Add some dresses to cart
3. Click Cart → Enter Address → Go to Payment
4. Complete the order
5. Check your Google Sheet — you should see:
   - Stock reduced in **Dresses Stock** sheet
   - New order row in **Orders** sheet

===========================================================

## 📦 Managing Your Dresses

### To Add a New Dress:
1. Open your Google Sheet → **Dresses Stock** tab
2. Add a new row at the bottom:

| Column | What to enter |
|---|---|
| ID | Next number (e.g. 9, 10, 11…) |
| Name | Dress name |
| Description | Short description |
| Category | Mini / Midi / Maxi |
| Price | Price in ₹ (numbers only) |
| Stock | How many units you have |
| Emoji | Any single emoji (🌸 👗 💃 etc.) |
| Badge | New / Hot / Sale / Bestseller or leave empty |
| BG Color | Hex color for card bg (e.g. #FDE8E0) |
| Status | Active |

3. The website automatically shows it — **no code change needed!**

### To Remove a Dress:
- Change **Status** column to `Inactive`
- Website hides it immediately

### To Update Stock/Price:
- Just edit the number in the Google Sheet
- Website reads it live — updates instantly

===========================================================

## 📊 Managing Orders

All orders are saved automatically to the **Orders** sheet with:
- Order ID, Date & Time
- Customer Name, Phone, Email
- Full Delivery Address
- Items ordered
- Total amount
- Payment Method
- Screenshot uploaded (Yes/No)
- Status (update this manually: Pending → Confirmed → Shipped → Delivered)

### To mark order as shipped:
- Change the **Status** column in Orders sheet from `Pending` to `Shipped`

===========================================================

## 🔁 Updating the Website After Changes

If you make changes to the HTML/CSS files:
1. Re-drag the folder to Netlify Drop — it will update automatically
OR
2. Connect Netlify to GitHub for auto-deploy on save

If you make changes to `Code.gs` (Apps Script):
1. Go to Apps Script editor
2. Make your changes
3. Click **Deploy → Manage Deployments**
4. Click the ✏️ edit icon on your deployment
5. Change version to **New version**
6. Click **Deploy** — the URL stays the same

===========================================================

## 🆘 Troubleshooting

| Problem | Solution |
|---|---|
| Products not loading | Check SCRIPT_URL in config.js is correct |
| "Who has access" error | Re-deploy, set access to "Anyone" (not "Anyone with Google account") |
| Order not saving to sheet | Open Apps Script → View → Logs to see error |
| Stock not deducting | Check stock column is numbers (not text) in Sheet |
| Site not updating | Clear browser cache (Ctrl+Shift+R) |
| Netlify link not working | Check all files are inside one folder before dragging |

===========================================================

## 🎨 Customizing

### Change Colors
Edit `:root` variables in `assets/style.css`:
```css
--wine:  #7A2D3B;   /* Dark main color */
--rose:  #C9705A;   /* Button / accent color */
--blush: #E8C4B8;   /* Light pink */
--cream: #FAF7F2;   /* Background */
```

### Change Hero Text
Edit the `<h1>` and `<p>` inside `.hero` in `index.html`

### Change Delivery States List
Edit the `<option>` tags in `screens/address.html`

### Change UPI / Payment Details
Edit `assets/config.js`

===========================================================

## 📞 Quick Reference

| Task | Where |
|---|---|
| Add/Remove/Edit dresses | Google Sheet → Dresses Stock tab |
| View orders | Google Sheet → Orders tab |
| Change colors | assets/style.css |
| Change UPI ID | assets/config.js |
| Change website text | index.html / screens/*.html |
| Redeploy website | Drag to netlify.com/drop again |
| Update Apps Script | Deploy → Manage → New version |
