# VC Dashboard 📊

An AI-powered sales analytics dashboard built with **Next.js 14**, **Tailwind CSS**, and **Recharts**.

## 🚀 Live Deployment (Vercel)

This project is optimized for a zero-config deployment on Vercel.

1.  **Push your code to GitHub**: (Already connected to `https://github.com/kaishen-admin/VC-dashboard.git`).
2.  **Import to Vercel**: Connect your GitHub account and select this repository.
3.  **Configure Environment Variables**: Add the following keys in the Vercel Dashboard:
    - `GEMINI_API_KEY`: Your Google Gemini key.
    - `DATA_SOURCE`: Set to `supabase` (or `csv` for default).
    - `SUPABASE_URL`: Your project URL.
    - `SUPABASE_ANON_KEY`: Your project anon key.
4.  **Deploy**: Vercel will automatically build and serve your professional dashboard.

---

## 🏗️ Technical Architecture

- **Frontend**: Next.js App Router (React 18).
- **Backend**: API Routes (Node.js).
- **Styling**: Tailwind CSS.
- **Charts**: Recharts.
- **AI**: Google Gemini (Direct API integration).
- **Database**: Supabase PostgREST for data persistence.

---

## 🗄️ Database Setup (Supabase)

See the [**Database Guide**](file:///production.md) for detailed instructions on setting up your table and importing data.
