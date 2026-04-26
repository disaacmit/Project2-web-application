# 🇱🇷 Liberia Constitution Web App

A production-style web application built with React + Vite + React Router v6  that provides Liberian citizens with full access to the 1986 Constitution of Liberia. The app features civic education tools, user authentication, cloud-synced bookmarks, and interactive quizzes  all backed by Supabase as the Backend-as-a-Service (BaaS).

---

## App Preview

| Page | Description |

|  Home | Dashboard with stats, progress, and quick access |
|  Constitution | Full constitution text by chapter and article |
|  Search | Keyword search with chapter filters |
|  Bookmarks | Cloud-synced saved articles |
|  Quiz | Civic quiz, scenarios, and amendment tracker |
| Profile | User account, settings, and logout |

---

## Tools & Technologies Used

### Languages
 **JavaScript (ES6+)** — primary programming language
 **JSX** — React component syntax
 **CSS** — styling with CSS variables (no external UI library)
 **SQL** — Supabase database setup

### Frameworks & Libraries
 **React 18** component-based UI framework
 **Vite 5**  fast development server and build tool
 **React Router v6** client-side routing and navigation
 **Supabase** Backend-as-a-Service (auth + database)

### Key Packages
| Package | Purpose |
|
| `@supabase/supabase-js` | Supabase client for auth and database |
| `react-router-dom` | Client-side routing, URL params, navigation |
| `react` + `react-dom` | Core UI framework |
| `@vitejs/plugin-react` | Vite plugin for React JSX support |
| `vite` | Build tool and dev server |

### Development Tools
 **Visual Studio Code** code editor
 **Node.js** JavaScript runtime
 **npm** package manager
 **Browser DevTools** debugging and testing
 **Supabase Dashboard** database and auth management
 **Git** version control


## Project Structure

```
liberia-constitution-web/
├── index.html
├── vite.config.js
├── package.json
├── README.md
├── PRODUCT.md
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── lib/
    │   └── supabase.js
    ├── context/
    │   ├── AuthContext.jsx
    │   ├── BookmarkContext.jsx
    │   └── ProgressContext.jsx
    ├── components/
    │   ├── Navbar.jsx
    │   ├── ArticleCard.jsx
    │   ├── ProgressBar.jsx
    │   └── ProtectedRoute.jsx
    ├── pages/
    │   ├── Home.jsx
    │   ├── Constitution.jsx
    │   ├── ArticleDetail.jsx
    │   ├── TagDetail.jsx
    │   ├── Search.jsx
    │   ├── Bookmarks.jsx
    │   ├── Quiz.jsx
    │   ├── QuizResult.jsx
    │   ├── Amendments.jsx
    │   ├── Scenarios.jsx
    │   ├── Login.jsx
    │   ├── Signup.jsx
    │   └── Profile.jsx
    └── data/
        ├── constitution.js
        ├── tagsData.js
        ├── quizData.js
        ├── amendments.js
        └── scenarios.js
```

---

## Step-by-Step Setup Guide

### Step 1 — Install Node.js
1. Go to https://nodejs.org
2. Download the **LTS version**
3. Run the installer — click Next until done
4. Verify installation:
```bash
node -v
npm -v
```

---

### Step 2 — Install VS Code
1. Go to https://code.visualstudio.com
2. Download and install for your OS
3. Install these recommended extensions:
   - **ES7+ React/Redux Snippets**
   - **Prettier — Code Formatter**
   - **JavaScript (ES6) Code Snippets**

---

### Step 3 — Create the Project Folder
Open a terminal and run:
```bash
mkdir liberia-constitution-web
cd liberia-constitution-web
code .
```

---

### Step 4 — Create the Folder Structure
In the VS Code terminal run:
```bash
mkdir -p src/lib src/context src/components src/pages src/data
```

Then create all files at once:

**Windows (PowerShell):**
```bash
New-Item index.html, vite.config.js, package.json -ItemType File
New-Item src/main.jsx, src/App.jsx, src/index.css -ItemType File
New-Item src/lib/supabase.js -ItemType File
New-Item src/context/AuthContext.jsx, src/context/BookmarkContext.jsx, src/context/ProgressContext.jsx -ItemType File
New-Item src/components/Navbar.jsx, src/components/ArticleCard.jsx, src/components/ProgressBar.jsx, src/components/ProtectedRoute.jsx -ItemType File
New-Item src/pages/Home.jsx, src/pages/Constitution.jsx, src/pages/ArticleDetail.jsx, src/pages/TagDetail.jsx -ItemType File
New-Item src/pages/Search.jsx, src/pages/Bookmarks.jsx, src/pages/Quiz.jsx, src/pages/QuizResult.jsx -ItemType File
New-Item src/pages/Amendments.jsx, src/pages/Scenarios.jsx, src/pages/Login.jsx, src/pages/Signup.jsx, src/pages/Profile.jsx -ItemType File
New-Item src/data/constitution.js, src/data/tagsData.js, src/data/quizData.js, src/data/amendments.js, src/data/scenarios.js -ItemType File
```

**Mac / Linux:**
```bash
touch index.html vite.config.js package.json
touch src/main.jsx src/App.jsx src/index.css
touch src/lib/supabase.js
touch src/context/AuthContext.jsx src/context/BookmarkContext.jsx src/context/ProgressContext.jsx
touch src/components/Navbar.jsx src/components/ArticleCard.jsx src/components/ProgressBar.jsx src/components/ProtectedRoute.jsx
touch src/pages/Home.jsx src/pages/Constitution.jsx src/pages/ArticleDetail.jsx src/pages/TagDetail.jsx
touch src/pages/Search.jsx src/pages/Bookmarks.jsx src/pages/Quiz.jsx src/pages/QuizResult.jsx
touch src/pages/Amendments.jsx src/pages/Scenarios.jsx src/pages/Login.jsx src/pages/Signup.jsx src/pages/Profile.jsx
touch src/data/constitution.js src/data/tagsData.js src/data/quizData.js src/data/amendments.js src/data/scenarios.js
```

---

### Step 5 — Install All Dependencies
Run these commands one by one:
```bash
npm install
```
```bash
npm install @supabase/supabase-js
```
```bash
npm install react react-dom react-router-dom
```
```bash
npm install vite @vitejs/plugin-react --save-dev
```

---

### Step 6 — Set Up Supabase (Free Backend)

#### Create Your Supabase Account
1. Go to https://supabase.com
2. Click **"Start your project"** — sign up free
3. Click **"New Project"**
4. Name it: `liberia-constitution`
5. Set a strong database password
6. Choose the closest region to you
7. Click **"Create new project"** — wait 2 minutes

#### Get Your API Keys
1. Go to **Project Settings → API**
2. Copy your **Project URL** (looks like `https://xxxx.supabase.co`)
3. Copy your **anon public** key (long string of characters)

#### Add Keys to Your App
Open `src/lib/supabase.js` and replace:
```javascript
const SUPABASE_URL  = 'https://YOUR_PROJECT_URL.supabase.co';
const SUPABASE_ANON = 'YOUR_ANON_PUBLIC_KEY';
```

#### Create Database Tables
In Supabase, go to **SQL Editor** and run:
```sql
-- Bookmarks table
create table bookmarks (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  article_id text not null,
  article_data jsonb not null,
  saved_at timestamp default now()
);

-- Quiz scores table
create table quiz_scores (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  score int not null,
  total int not null,
  played_at timestamp default now()
);

-- Enable Row Level Security
alter table bookmarks enable row level security;
alter table quiz_scores enable row level security;

-- Security policies
create policy "Users can manage own bookmarks"
  on bookmarks for all using (auth.uid() = user_id);

create policy "Users can manage own scores"
  on quiz_scores for all using (auth.uid() = user_id);
```
Click **Run** — you should see "Success" for each statement.

#### Disable Email Confirmation (for development)
1. Go to **Authentication → Providers → Email**
2. Turn **OFF** "Confirm email"
3. Click **Save**

---

### Step 7 — write your  Source Code
Open each file in VS Code by clicking it in the left sidebar.
Write your corresponding code and save with **Ctrl+S**.

Write code in this order:
1. `package.json`
2. `vite.config.js`
3. `index.html`
4. `src/index.css`
5. `src/lib/supabase.js`
6. `src/context/AuthContext.jsx`
7. `src/context/BookmarkContext.jsx`
8. `src/context/ProgressContext.jsx`
9. `src/components/Navbar.jsx`
10. `src/components/ArticleCard.jsx`
11. `src/components/ProgressBar.jsx`
12. `src/components/ProtectedRoute.jsx`
13. `src/data/constitution.js`
14. `src/data/tagsData.js`
15. `src/data/quizData.js`
16. `src/data/amendments.js`
17. `src/data/scenarios.js`
18. `src/pages/Login.jsx`
19. `src/pages/Signup.jsx`
20. `src/pages/Home.jsx`
21. `src/pages/Constitution.jsx`
22. `src/pages/ArticleDetail.jsx`
23. `src/pages/TagDetail.jsx`
24. `src/pages/Search.jsx`
25. `src/pages/Bookmarks.jsx`
26. `src/pages/Quiz.jsx`
27. `src/pages/QuizResult.jsx`
28. `src/pages/Amendments.jsx`
29. `src/pages/Scenarios.jsx`
30. `src/pages/Profile.jsx`
31. `src/App.jsx`
32. `src/main.jsx` 

---

### Step 8 — Run the App
```bash
npm run dev
```

Open **http://localhost:5173** in your browser.

| Command | Action |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

---

### Step 9 — Test the App
1. **Sign Up** — create a new account with your email
2. **Log In** — enter your credentials
3. **Read** — browse chapters and articles
4. **Tags** — click any tag on an article to read topic content
5. **Bookmark** — save articles and check they sync to Supabase
6. **Quiz** — test your civic knowledge
7. **Search** — find articles by keyword
8. **Profile** — view your stats and sign out

---

## Key Features

### Constitution Reader
- Full 1986 Constitution of Liberia
- Organized by chapters and articles
- Expandable chapter accordion layout
- Clickable tags open topic-specific content
- Plain language summaries for every article
- Audio narration via browser Web Speech API

###  Smart Search
- Real-time keyword search
- Filter by chapter
- URL-based queries (`/search?q=freedom`) for shareable links
- Tags are searchable

###  Cloud Bookmarks
- Save articles with one click
- Synced to Supabase — accessible on any device
- Offline fallback via localStorage

###  Civic Learning
- 10-question quiz with 3 difficulty levels
- Shake animation on wrong answers
- Detailed explanations referencing constitution articles
- Real-world civic scenarios ("What Would You Do?")
- Amendment tracker showing old vs new text

### User Authentication
- Email + password signup and login
- Inline error messages (no popups — web safe)
- Session persistence — stay logged in across refreshes
- Personal profile with reading and quiz stats
- Secure logout using `window.confirm`

### Settings
- Dark mode toggle (updates CSS variables globally)
- Text size adjustment (Small/Medium/Large)
- Clear all local data option

---

## Database Schema

### `bookmarks` table
| Column | Type | Description |
|---|---|---|
| id | uuid | Primary key |
| user_id | uuid | References auth.users |
| article_id | text | Article identifier |
| article_data | jsonb | Full article object |
| saved_at | timestamp | When bookmarked |

### `quiz_scores` table
| Column | Type | Description |
|---|---|---|
| id | uuid | Primary key |
| user_id | uuid | References auth.users |
| score | int | Number correct |
| total | int | Total questions |
| played_at | timestamp | When played |

---

## Course Requirements Met

| Requirement | Implementation |
|---|---|
| **Component Design** | `ArticleCard`, `ProgressBar`, `Navbar`, `ProtectedRoute` — reusable props-based components |
| **State Management** | React Context API: `AuthContext`, `BookmarkContext`, `ProgressContext` |
| **Routing** | React Router v6: 13 routes, URL params, `useSearchParams`, `useNavigate` |
| **Authentication** | Supabase Auth: signup, login, logout, session persistence, protected routes |
| **Server Communication** | Supabase API: GET/POST/DELETE bookmarks and quiz scores |
| **BaaS Integration** | Supabase: PostgreSQL database + Row Level Security |

---

## Deployment

### Build for Production
```bash
npm run build
```

### Deploy Free on Netlify (Easiest)
1. Run `npm run build`
2. Go to https://netlify.com/drop
3. Drag the `dist/` folder onto the page
4. Get a live URL instantly 

### Deploy on Vercel
```bash
npm install -g vercel
vercel --prod
```

---

## Common Issues & Fixes

| Error | Fix |
|---|---|
| `Failed to resolve import "@supabase/supabase-js"` | Run `npm install @supabase/supabase-js` |
| `Failed to resolve import "react-router-dom"` | Run `npm install react-router-dom` |
| Blank screen after login | Check Supabase keys in `src/lib/supabase.js` |
| Bookmarks not saving | Verify Supabase SQL tables were created |
| Can't log in after signup | Disable email confirmation in Supabase Auth settings |
| Page not found on refresh | Add `_redirects` file in `public/` with `/* /index.html 200` |

---

## Support

If you encounter any issues:
1. Check the **Common Issues** table above
2. Look at the browser console error message carefully
3. Make sure all files are saved (**Ctrl+S**)
4. Try stopping and restarting: **Ctrl+C** then `npm run dev`

---

Throughout the development of this app, Claude AI was like a steady companion, helping me understand concepts when I got stuck and guiding me through debugging errors step by step.

---

"The love of liberty brought us here"