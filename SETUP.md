# Expense Tracker: setup

## 1. Run it on this PC

Open PowerShell in this folder and run:

```powershell
python -m http.server 8080
```

Then open http://localhost:8080 in Chrome or Edge. The app works right away, but data stays on this browser until Google sync is set up.

## 2. Make a Google Client ID (one time, free)

1. Go to https://console.cloud.google.com and create a project (for example "Expense Tracker").
2. Open **APIs & Services > Library**. Enable **Google Sheets API** and **Google Drive API**.
3. Open **APIs & Services > OAuth consent screen**. Choose **External**, fill in the app name and your email, and save. Under **Test users**, add the Gmail account you will use.
4. Open **APIs & Services > Credentials > Create credentials > OAuth client ID**. Choose **Web application**.
5. Under **Authorized JavaScript origins**, add every address the app is opened from, for example `http://localhost:8080`. Add the hosted address later too, if you publish it.
6. Copy the **Client ID** (it ends with `.apps.googleusercontent.com`).
7. Paste it into `config.js`:

```js
window.APP_CONFIG = {
  GOOGLE_CLIENT_ID: 'PASTE-YOUR-ID.apps.googleusercontent.com'
};
```

Reload the page and press **Connect Google**.

## 3. Use it on another PC or phone

- Open the same address (it must be hosted, see below) and press **Connect Google** with the same Gmail account.
- The app finds the sheet **Expense Tracker Data** in that Google Drive and loads the same data.
- On a phone, open the address in Chrome, then choose **Add to Home screen**.

## Hosting (so the phone and other PCs can open it)

The address must be on a web host. Simple free options: GitHub Pages or Netlify (drop this folder in). After you get the address, add it to **Authorized JavaScript origins** in step 5 above.

## Notes

- The data lives in a Google Sheet in your own Drive. The app only accesses files it created (`drive.file` permission).
- Every change is saved on the device at once, and sent to the Sheet within about a second when connected.
- Access tokens last about an hour. If the app asks you to connect again, press **Connect Google**.
