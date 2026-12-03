# 1Moby Competency Assessment & LMS Engagement System

Full-stack web app for **1Moby**: competency assessment (Self + Manager + KPI), gap analysis, AI-recommended IDP, a mini LMS (pre/post-test, in-lesson quiz, certificates), and gamification (missions, points, badges, leaderboard, rewards). The UI follows the **Project-1MOBY** Figma file and is bilingual (TH / EN).

| | |
|---|---|
| Frontend / Backend | Next.js 16 (App Router, Server Components, Server Actions), React 19, TypeScript |
| Database | PostgreSQL + Drizzle ORM (SQL migrations in `db/migrations`) |
| Auth | Auth.js v5 — Microsoft Entra ID / Google SSO restricted to `@1moby.co.th`, e-mail + password, optional demo personas |
| E-mail | Nodemailer (SMTP). Without SMTP, e-mails are written to the *Sent Notification Log* |
| Excel | ExcelJS (import `.xlsx` / `.csv`, Google Sheet CSV sync, export reports) |
| Hosting | Vercel + Neon (or any Node host + Postgres) |

---

## 1. Run locally

```bash
cp .env.example .env          # set DATABASE_URL + AUTH_SECRET at minimum
npm install
npm run db:migrate            # create tables (or: npm run db:push)
npm run db:seed               # import db/data/Mock_Data_1Moby.xlsx + demo content
npm run dev                   # http://localhost:3000
```

**Seeded accounts.** The password for every account is `1Moby@2026` (change it with `SEED_PASSWORD`).

| Role | E-mail |
|---|---|
| Admin (HR) | `admin@1moby.co.th` |
| Manager | `emp8539@1moby.co.th` (Internal Software Manager)<br>`emp871@1moby.co.th`<br>`emp405@1moby.co.th` (Director) |
| Team Lead | `emp8529@1moby.co.th`<br>`emp8530@1moby.co.th` |
| Employee | `emp<Employee_ID>@1moby.co.th`, for example `emp8542@1moby.co.th` |

When `DEMO_MODE=true`, the login page shows one-click persona buttons.

---

## 2. Deploy to Vercel + Neon (≈15 minutes)

1. **Database.** Create a Neon project and copy its two connection strings:
   - the **pooled** string goes in `DATABASE_URL`
   - the **direct** string goes in `DIRECT_URL`
2. **Create the schema and data** from your machine:
   ```bash
   DATABASE_URL=<direct> DIRECT_URL=<direct> npm run db:migrate
   DATABASE_URL=<direct> npm run db:seed        # optional: demo data from the Excel file
   ```
3. **Vercel.** Import the repository, framework *Next.js*, then add the variables from `.env.example`. At minimum:
   - `DATABASE_URL`
   - `AUTH_SECRET` (generate it with `npx auth secret`)
   - `AUTH_URL=https://<your-domain>`
   - `ALLOWED_EMAIL_DOMAIN=1moby.co.th`
   - `DEMO_MODE=false`
   - `CRON_SECRET`
4. **Microsoft SSO** (Azure Portal → Entra ID → App registrations → New):
   - Redirect URI: `https://<your-domain>/api/auth/callback/microsoft-entra-id`
   - Copy the Client ID, a Client Secret, and the Tenant ID into the `AUTH_MICROSOFT_ENTRA_ID_*` variables.
   - The login page shows **Sign in with Microsoft** automatically once these are set.
   - Only users that already exist in the system (imported by Admin) with an `@1moby.co.th` e-mail can sign in.
   - *Google Workspace* works the same way with `AUTH_GOOGLE_ID` and `AUTH_GOOGLE_SECRET`. Its redirect URI is `/api/auth/callback/google`.
5. **E-mail (optional).** Set the `SMTP_*` variables, for example Microsoft 365 `smtp.office365.com:587`.
6. **Reminders.** `vercel.json` schedules `/api/cron/reminders` daily at 01:00 UTC (08:00 Bangkok).
7. **Before go-live:** set `DEMO_MODE=false`, then import the real employee list in **Admin → User & Organization → Import**.

## 2a. Deploy to Railway

`railway.json` configures the deploy for you:

- **Build:** `npm run build`
- **Pre-deploy:** `npm run db:migrate`, so the schema is migrated automatically on every deploy
- **Start:** `npm start`
- **Healthcheck:** `/login`

1. **Create the project.**
   - In Railway, choose **New Project → Deploy from GitHub repo**, then select `1Moby`. This creates the web service.
   - Click **+ New → Database → PostgreSQL** to add a database.
2. **Set the web service variables** (Variables tab).

   | Variable | Value |
   |---|---|
   | `DATABASE_URL` | `${{Postgres.DATABASE_URL}}` (a reference variable; it uses the internal network, and SSL is turned off automatically) |
   | `AUTH_SECRET` | Generate with `npx auth secret` |
   | `AUTH_URL` | `https://<service>.up.railway.app` (Settings → Networking → **Generate Domain**) |
   | `AUTH_TRUST_HOST` | `true` |
   | `ALLOWED_EMAIL_DOMAIN` | `1moby.co.th` |
   | `DEMO_MODE` | `true` while testing, `false` for production |
   | `CRON_SECRET` | Any random string |

   Add the SSO (`AUTH_MICROSOFT_ENTRA_ID_*`) and `SMTP_*` variables when you are ready. The Microsoft redirect URI is `https://<service>.up.railway.app/api/auth/callback/microsoft-entra-id`.
3. **Deploy.** The first deploy migrates the database automatically.
4. **Seed demo data (once).** From your computer, with the Railway CLI linked to the project:
   ```bash
   railway run --service Postgres -- sh -c 'DATABASE_URL=$DATABASE_PUBLIC_URL npm run db:seed'
   ```
   Alternatively, copy `DATABASE_PUBLIC_URL` from the Postgres service and run `DATABASE_URL=<public url> npm run db:seed`.
5. **Daily reminders.**
   1. Add another service from the same repo (**+ New → GitHub Repo → 1Moby**) and name it `cron`.
   2. In its Settings, set **Custom Start Command** to `npm run cron:reminders`.
   3. Set **Cron Schedule** to `0 1 * * *`, which is 08:00 Bangkok time.
   4. Remove the pre-deploy command for this service.
   5. Add these variables: `APP_URL=https://<service>.up.railway.app` and `CRON_SECRET` (the same value as the web service).

---

## 2b. Turn on Microsoft 365 SSO

The code is ready; SSO only needs an app registration in the company's Microsoft Entra ID (needs an Entra admin).

1. Azure portal → **Microsoft Entra ID → App registrations → New registration**
   - Name: `1Moby Competency`
   - Supported account types: **Accounts in this organizational directory only (single tenant)**
   - Redirect URI: platform **Web**, `https://<your-domain>/api/auth/callback/microsoft-entra-id`
2. On the app's **Overview** copy the *Application (client) ID* and *Directory (tenant) ID*.
3. **Certificates & secrets → New client secret** and copy the secret **Value** (shown once).
4. **API permissions**: keep `Microsoft Graph → User.Read` (delegated); click **Grant admin consent** so staff are not asked.
5. Set these variables on the web service (Railway → Variables) and redeploy:

   | Variable | Value |
   |---|---|
   | `AUTH_MICROSOFT_ENTRA_ID_ID` | Application (client) ID |
   | `AUTH_MICROSOFT_ENTRA_ID_SECRET` | client secret **Value** |
   | `AUTH_MICROSOFT_ENTRA_ID_ISSUER` | `https://login.microsoftonline.com/<Directory (tenant) ID>/v2.0` |

The "Sign in with Microsoft" button appears automatically. Only `@1moby.co.th` accounts that already exist in **Admin → Users** (and are active) can sign in, so add or import people first; they need no password.
Optional: under **Enterprise applications → 1Moby Competency → Properties** set *Assignment required* = Yes to limit who can use the app.

Google Workspace instead: create an OAuth client (Web) in Google Cloud with redirect `https://<your-domain>/api/auth/callback/google` and set `AUTH_GOOGLE_ID` / `AUTH_GOOGLE_SECRET`.

## 3. What is in the system

### Employee and Manager personal pages (`/me/*`)

These pages are shared by employees and managers.

- **Dashboard.**
  - KPI cards: assessment status, competency score, IDP progress, learning progress
  - Competency radar chart and My Tasks
  - Learning & IDP rings, points summary, daily missions, rewards shortcut and recent activity
- **My Assessment.**
  - Current cycle banner and Core / Managerial / Functional / KPI sections
  - Rating 1–4 (no decimals) with Behavioral Indicators for every level
  - Save draft, review, then submit. History tab and result view (Self vs Manager vs Expected, gap, KPI, final score).
- **My Competency Profile.**
  - Radar chart and Gap Analysis table (Critical / Competency Fit / Strength)
  - Strengths and development areas
  - **AI-recommended courses** with one-click enroll, plus "Generate IDP from gaps"
  - Competency detail page: BI levels, score history and related courses
- **My IDP.**
  - Overview, goals and progress, activities, learning resources and timeline
  - Create an IDP (AI or manual) and add, edit or delete goals and activities (Online Course / Coaching / OJT / Self-learning)
  - Upload evidence (file or link) and update progress
  - Course activities update automatically from the LMS.
- **My Learning.**
  - Continue learning, my courses, catalog with search and filters
  - Learning paths: a roadmap of 5 courses plus a project, delivered as an OJT activity in the IDP
  - Recommended courses, completed courses and certificates
- **Course flow:**
  1. Pre-test (baseline)
  2. Lessons (Video or PDF) with a **Kahoot-style quiz**: 15-second reading phase, timed answer, 1 attempt, 8/6/5/4 points by speed, +10 for all correct, max 50 per lesson
  3. Post-test: 10 random questions from the course bank, max 3 attempts, 30/20/10 points. After 3 fails the course **locks** and the manager is notified.
  4. Certificate is issued automatically and can be printed or saved as PDF.
- **Missions.** Daily, weekly and special missions, with streak and history.
- **Points & Badges.** Points history, badges, and how to earn. Limits: 500 points per day, points expire after 12 months. Assessments award badges, not points.
- **Leaderboard / Top Learner.** Ranked by month, last 90 days or all time, for the whole company or one department.
- **Rewards.**
  - Catalog by tier (Bronze 300 → Platinum 5,000)
  - Redeem, then track Pending Approval → Pending Pickup → History. Employees can cancel before approval and get the points back.
- **Notifications.** In-app notifications; e-mail is sent when the template enables it.

### Manager team pages (`/team/*`)

A manager sees their whole reporting line, including the reports of their team leads.

- **Team Dashboard.** Built from the Figma frame: completion, averages, gap overview, Needs Attention, insights.
- **Team Assessment.** To-evaluate list, whole team, latest results and reminders.
  - **Evaluate employee:** the employee's self score is shown next to each item. The manager can edit KPIs.
  - On submit, the system calculates the gap and generates a recommended IDP for the employee.
- **Team Competency Profile.** Team average radar, "where the team lacks skills", and a **Heatmap** of each person vs their expected level.
- **Team IDP.**
  - Review evidence (approve or return)
  - Set development goals with a timeline for a gap competency (requirement 2.2), optionally assigning a course and coaching
- **Team Learning.** Progress by member and **unlock** of locked post-tests.
- **Team Members / Member Profile.**

### Admin (`/admin/*`)

- **Dashboard.** Built from the Figma frame.
- **User & Organization.**
  - Search, filter and paginate. Add, edit, activate or deactivate users.
  - Import Excel/CSV, sync from Google Sheet, export Excel.
  - Org tree and manager mapping, with loop protection.
- **Role & Permission.** Permission matrix and role assignment. Users cannot pick their own role.
- **Competency.**
  - Framework: Core / Managerial / Functional with behavioral indicators per score and sub-competency
  - Expected level by job level, and weighting (KPI vs Competency, and Core / Managerial / Functional) per level
  - Rating scale and gap definitions
- **Assessment.**
  - Create or edit a cycle with self and manager deadlines
  - Assign by all, department, level or individual people; activate or close; send reminders
  - Monitoring tabs and Excel export
  - Admin can evaluate people who have no manager (for example the Director).
- **Result & Analytics.** Company gap analysis, gap by division / department / level (heatmap), gap distribution, high gaps to prioritise, export.
- **IDP.** Progress tracking, evidence review, explanation of the AI rules, and bulk "generate recommended IDPs".
- **LMS.**
  - Courses with competency mapping (this drives AI recommendations). When a course is mapped to an IDP competency, the people concerned are notified.
  - Lessons (Video/PDF by URL or upload), quiz and test bank (max 5 quiz questions per lesson, bank of 25+ recommended)
  - Learning paths, learning progress with unlock, certificates with revoke
- **Engagement.** Mission templates, point rules (including daily cap and expiry), point adjustment, transaction log, badges.
- **Rewards.** Approval → mark ready → picked up (reject refunds the points), catalog CRUD, redemption history.
- **Notifications.** E-mail and in-app templates, reminder settings and "send now", sent log.
- **Reports.** Export center (Excel): gap analysis, assessment, learning, IDP, points and redemptions, employees.
- **Settings.** SSO and security status, **Activity Log** and **Audit Trail** (before/after for every important change).

---

## 4. Business rules implemented

- **Rating scale:** 1–4, no decimals.
- **Gap = Manager score − Expected.**

  | Gap | Label |
  |---|---|
  | ≤ −1 | Critical |
  | −0.9 … −0.1 | Development |
  | 0 | Competency Fit |
  | > 0 | Strength |

  The values come from the *ความหมายและคำนิยาม* sheet.
- **Expected levels:**
  - Core: 3 for everyone
  - Managerial: per job level from the *Map Level* sheet. The Executive level is not assessed on Managerial competencies.
  - Functional (SE): 3
- **Final score = KPI × w + Competency × w** (default 50/50).
  - Competency = weighted Core / Managerial / Functional (defaults per level).
  - Groups that are not assessed are removed and the remaining weights are re-normalized.
  - All weights are editable by Admin.
- **AI recommendation:** negative gaps, largest first → courses mapped to that competency → one IDP goal per gap with up to 2 online courses + Coaching (Core/Managerial) or OJT (Functional).
- **LMS → IDP sync:** lesson and test progress updates the IDP activity. A goal closes when all its activities are completed, which gives +25 points.
- **Points:**

  | Activity | Points |
  |---|---|
  | In-lesson quiz | 8 / 6 / 5 / 4 by speed, +10 if all correct, max 50 per lesson |
  | Post-test passed | 30 / 20 / 10 by attempt |
  | Course completed | 100 |
  | IDP goal closed | 25 |
  | Missions | 10–100 |

  Daily cap is 500 points. Points expire after 12 months and expired points are removed first-in, first-out. Assessments give **badges only**.
- **Access rules:**
  - Employees see only their own results.
  - Managers see their reporting line.
  - Admin configures everything.
  - Every page and server action checks the role on the server.

---

## 5. About the data (`db/data/Mock_Data_1Moby.xlsx`)

- **Employees.** 22 employees from *Namelist_SE Mockup*; their 3–4 digit Employee IDs are kept. E-mails are generated as `emp<ID>@1moby.co.th` because the file has no e-mail column.
- **Names.** The names in the file are anonymised (`ENTITY_0057` …). The seed replaces them with readable pseudonyms and keeps the original tokens in *Remark*. Set `SEED_KEEP_ENTITY_NAMES=true` to keep the original tokens instead.
- **Reporting lines.** The file has no *Report to* column, so the seed infers reporting lines from Division:
  - The Director heads the department.
  - A Manager heads each division.
  - Team Leads share the remaining members.

  Change this in **Admin → Org & Manager Mapping**, or import a file with a `Report to` column.
- **Competency framework.** Core, Managerial and Functional-SE competencies, their behavioral indicators and the expected levels are imported as-is.
- **Assessment results.** The *Result* sheet's Self, Manager and Expected values become the completed **Annual Assessment 2026** cycle. **KPI scores are sample values** because the file has no KPI data.
- **Current cycle.** A **Year-end Assessment 2026** cycle (active) is created for the demo flow.
- **Courses and questions.** The 13 courses, their lessons and their question banks (quiz and test) are **generated from the competency framework text**. The video lessons use a sample video URL. Replace the content in **Admin → LMS**.
- **Engagement history.** Sample enrollments, points and redemptions are added so the dashboards are not empty.

---

## 6. Project structure

```
app/
  login/                 sign-in (SSO / password / demo)
  me/                    personal pages (employee & manager) + actions.ts
  team/                  manager team pages + actions.ts
  admin/                 admin console + actions.ts
  api/                   auth, files, export (xlsx), cron reminders, logout
components/              UI kit (cards, tables, charts, quiz, forms)
db/                      schema.ts, migrations/, seed.ts, import-excel.ts, data/
lib/services/            assessment, recommend (AI), lms, gamification, notify, reminders, log
lib/                     session/RBAC, constants, nav, i18n, queries
```

### UI versions (original v1 design + new pages)

Employee and manager pages use the **original v1 design** (from the first prototype), now fed by the database:

- `components/v1/employee/*`, `components/v1/login/*` — original main version (dashboard, my assessment, competency profile, IDP, learning, missions, login)
- `components/v1/nested/*` — original nested version (course catalog/detail, lesson player, certificate, learning history, points & badges, point history, notifications, team dashboard/assessment/competency/IDP/learning/members)
- `components/v1/shell.tsx` — v1 sidebar/topbar with TH/EN and light/dark toggle
- Pages listed in `components/v1/ported.ts` render the v1 UI; every other page (admin console, rewards, assessment form, manager evaluation, IDP goal detail, leaderboard, pre/post-test) keeps the new design inside a `.nx` island.

CSS: the source files live in `styles/` and are scoped by scripts so the two designs never clash. After editing anything in `styles/`, run:

```bash
npm run css   # regenerates app/globals.css, app/v1.css, app/v1-team.css
```
