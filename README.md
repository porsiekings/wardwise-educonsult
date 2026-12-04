# Wardwise EduConsult: registration page

People enter their **full name**, **course** and **WhatsApp number**. Each registration becomes a new row in your Google Sheet.

## Files

| File | What it is |
| --- | --- |
| `index.html`, `styles.css`, `app.js` | The page |
| `courses.js` | The course list. Add or remove courses here. |
| `config.js` | Where you paste your Google Sheet link (step 3) |
| `google-apps-script/Code.gs` | The small script that writes rows into your Google Sheet |

## Connect it to Google Sheets (about 5 minutes)

1. **Make the sheet.** Go to sheets.google.com and create a blank sheet. Name it "EduConsult Registrations".
2. **Add the script.** In the sheet, click **Extensions > Apps Script**. Delete what is there, paste everything from `google-apps-script/Code.gs`, then click **Save**.
3. **Publish the script.** Click **Deploy > New deployment**. Click the gear icon and choose **Web app**. Set:
   - Execute as: **Me**
   - Who has access: **Anyone**

   Click **Deploy** and allow access when Google asks (this is your own script). Copy the **Web app URL**, which ends in `/exec`.
4. **Paste the link.** Open `config.js` and paste the link between the quotes:
   `window.SHEET_URL = "https://script.google.com/macros/s/.../exec";`
5. **Test it.** Open the page, register with a fake name and the number 0800 000 0001, then check your sheet. A "Registrations" tab appears with the new row.

If you change `Code.gs` later, use **Deploy > Manage deployments > Edit > New version** so the same link keeps working.

## Columns in the sheet

Date · Full name · Course · Faculty · Phone · WhatsApp number (234… format, ready for automation) · Message sent? (starts as "No")

## Put it online

Drag the whole folder onto **app.netlify.com/drop** (free), or upload it to Vercel. You get a link to share.

## Try it on your laptop

```powershell
python -m http.server 5510 --directory "C:\Users\User\Desktop\wardwise-educonsult"
```

Then open http://localhost:5510.
