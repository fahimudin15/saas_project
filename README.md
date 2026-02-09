# SaaS Dashboard Application

A comprehensive, production-ready SaaS dashboard built with Next.js 16, Supabase, and React.

## 🚀 Quick Start

```bash
# Install dependencies
npm install --legacy-peer-deps

# Start development server
npm run dev
```

Visit `http://localhost:3000`

## 📋 Prerequisites

- Node.js 18+
- Supabase account
- Environment variables configured

## ⚙️ Environment Variables

Create `.env.local` with:

```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

## 🎯 Features

- User authentication via Supabase
- Real-time analytics dashboard
- Revenue tracking
- Team management
- Admin panel
- Dark mode support
- Data export to CSV
- Responsive design

## 🛠️ Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Backend**: Supabase (PostgreSQL)
- **Styling**: Tailwind CSS, shadcn/ui
- **Charts**: Recharts
- **Authentication**: Supabase Auth

## 📁 Project Structure

```
app/
├── page.tsx                 # Landing page
├── layout.tsx              # Root layout
├── auth/                   # Authentication pages
└── dashboard/              # Dashboard pages

components/
├── dashboard/              # Dashboard components
└── ui/                     # UI components

lib/
├── supabase/              # Supabase setup
└── api.ts                 # API utilities
```

## 🔐 Security

- Row-Level Security (RLS)
- Protected routes
- Secure authentication
- Admin verification

## 🚀 Deployment

```bash
# Build for production
npm run build
npm run start
```

## 📞 Support

For issues and questions, check the component files for inline comments.
