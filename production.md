# Production Deployment Guide 🚀

To take your dashboard from local development to the live web on Vercel, follow these exact steps.

### 1. Push to GitHub
If you haven't already, make sure all your recent changes are pushed to your repository:
```bash
git add .
git commit -m "Migrate to Next.js for Vercel deployment"
git push origin main
```

### 2. Connect Vercel
1.  Log in to [Vercel](https://vercel.com).
2.  Click **"Add New"** > **"Project"**.
3.  Choose your **`VC-dashboard`** repository from the list.
4.  Vercel will auto-detect it is a **Next.js** project.

### 3. Set Environment Variables
Before clicking "Deploy", scroll down to the **Environment Variables** section and add these keys (from your [`.env`](file:///.env) file):

| Key | Value |
| :--- | :--- |
| `GEMINI_API_KEY` | `your_api_key_here` |
| `DATA_SOURCE` | `supabase` |
| `SUPABASE_URL` | `https://your-project.supabase.co` |
| `SUPABASE_ANON_KEY` | `your-anon-key-here` |

### 4. Build & Deploy
Click **Deploy**. In about 60 seconds, your professional dashboard will be live at a custom URL (e.g., `vc-dashboard.vercel.app`)!

---

### 🗄️ Live Database (Supabase) Reminder
If you haven't yet, ensure your Supabase table is ready:
1.  Open the **SQL Editor** in Supabase.
2.  Run the `CREATE TABLE` script found in the [README](file:///README.md).
3.  Import your [**`sales_data.csv`**](file:///data/sales_data.csv) using the Supabase **Table Editor**.
