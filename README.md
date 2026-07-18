# Secure Candidate Verification Hub & Portfolio Platform

A modern, high-performance, and secure professional portfolio and client-recruiter sandbox. This application acts as a safe verification gateway for **Jayashwin** (MBA from Stevens Institute of Technology & Indian Institute of Technology, Roorkee), safeguarding contact parameters and verified academic records behind a clean **Firebase Authentication** wrapper.

---

## 🎯 Key Features

- 🔒 **Recruiter Authentication Gate**: Seamless email/password and Google Sign-In options. Prevents automated scrapers from mining contact details or PII.
- 📂 **Interactive Project Showcase**: Dynamic filtering of verified analytical projects, data pipelines, and technical portfolios. Includes this actual platform as a project record!
- 🌓 **Dynamic Theme Engine**: Smooth dark/light theme switcher powered by **Tailwind CSS v4** with zero-flicker CSS `@variant dark` mapping.
- ⚡ **Recruiter Action Hub**: Authenticated clients get direct access to:
  - Stevens Institute of Technology (MBA) Verified GPA Credentials.
  - IIT Roorkee MBA Academic Credentials.
  - Immediate LinkedIn connection portal.
  - Pre-composed outreach templates with secure communication links.
- 🎨 **Premium Aesthetic & Smooth Micro-interactions**: Elegant typography (Space Grotesk & Inter) combined with fluid animation primitives powered by `motion/react`.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite, TypeScript
- **Styling**: Tailwind CSS v4 (Using compiler-level `@variant dark (&:where(.dark, .dark *))` mapping)
- **State & Animations**: React Hooks, Lucide Icons, Motion (`motion/react`)
- **Backend & Auth**: Firebase Auth (Google OAuth, Email/Password sign-in)

---

## 📁 Directory Structure

```text
├── src/
│   ├── components/
│   │   ├── About.tsx        # Personal identity & technical background
│   │   ├── Auth.tsx         # Secure authorization gateway (Google & Email)
│   │   ├── Contact.tsx      # Verified communication links & contact forms
│   │   ├── Dashboard.tsx    # Premium recruiter dashboard with direct action items
│   │   ├── Experience.tsx   # Professional history & timeline visualizer
│   │   ├── Hero.tsx         # Main display page featuring key statistics
│   │   ├── Navbar.tsx       # Main header with layout toggle & navigation controls
│   │   ├── Projects.tsx     # Dynamic portfolio filtering & project cards
│   │   └── Skills.tsx       # Tech skills classification (Strategy, Data, Tools)
│   ├── data.ts              # Centralized configuration & verified professional data
│   ├── firebase.ts          # Core Firebase setup and error wrappers
│   ├── types.ts             # Shared strict TypeScript interfaces
│   ├── main.tsx             # Application mount point
│   └── index.css            # Tailwind CSS imports & global fonts custom tokens
├── public/                  # Public assets & static elements
├── package.json             # Project dependencies and script controls
└── vite.config.ts           # Bundler optimization and asset compiler settings
```

---

## 🚀 Getting Started

### 1. Clone & Install Dependencies
First, clone the repository and install all node packages:
```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env` file at the root of your project:
```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain_here
VITE_FIREBASE_PROJECT_ID=your_project_id_here
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket_here
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id_here
VITE_FIREBASE_APP_ID=your_app_id_here
```

### 3. Firebase Console Configuration
To ensure Google Sign-In and Email Authentication work flawlessly:
1. Navigate to the **Firebase Console** and open your project.
2. Go to **Build** > **Authentication** > **Sign-in method**.
3. Enable **Email/Password** and **Google** sign-in providers.
4. Under **Authorized Domains** (at the bottom of the sign-in methods tab), ensure your domain is added:
   - For local development: `localhost`
   - For your production url: `your-custom-domain.web.app` or your hosting provider's domain.

### 4. Run the Development Server
Fire up the local build on port 3000:
```bash
npm run dev
```

### 5. Build for Production
To bundle optimized static assets:
```bash
npm run build
```

---

## 🌓 Dark/Light Mode Configuration

This project integrates Tailwind CSS v4. To bypass standard media-query boundaries and allow programmatically switching dark/light themes via custom toggle switches, we declared a custom variant inside `/src/index.css`:

```css
@variant dark (&:where(.dark, .dark *));
```

This maps all `dark:*` prefixes directly to children of any element carrying the `.dark` class (such as our document `<html>` tag), avoiding flash or slow state updates during hydration.

---

## 📄 License

This project is licensed under the Apache 2.0 License - see the LICENSE details.

Developed with 💙 by [Jayashwin](https://github.com/jayashwin108).
