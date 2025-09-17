/ (root)
|-- /pages
|    |-- index.js (wizard onboarding)
|    |-- admin.js (admin UI)
|    |-- data.js (data table)
|    |-- /api
|          |-- users.js (user POST/GET handlers)
|          |-- config.js (admin config POST/GET handlers)
|-- /components
|    |-- Wizard.js
|    |-- StepForm.js
|    |-- AdminConfig.js
|    |-- DataTable.js
|-- /lib
|    |-- db.js (DB connect)
|    |-- models.js (User/Config models)
|-- package.json
|-- README.md



***Implementation***

1.Scaffold Next.js app:
    npx create-next-app zealthy-onboarding

2.Set up MongoDB (Atlas, free cluster).

3.Create Models (/lib/models.js): User, Config.

4.Build API routes:
    /api/users: POST (save onboarding), GET (get all users)

    /api/config: POST (save config), GET (get config)

5.Create Components:
    Wizard.js: Manages steps, renders forms based on config from backend.

    StepForm.js: Renders fields for step.

    AdminConfig.js: Lets admin select which components for step 2/3, enforces at least 1 per step, saves to backend.

    DataTable.js: Fetches and displays all users.

6.Handle Resume Onboarding:

    After email+password, save temp user with onboardingStep.

    On reload, frontend checks backend for existing temp user and resumes at right step.

7.Deploy:

    Push to GitHub.

    Deploy to Vercel, link to MongoDB Atlas.

    Submit both GitHub and live URL.


# Zealthy Custom Onboarding Flow

- Onboarding wizard (multi-step, fields configurable by admin)
- `/admin` for admin config
- `/data` to view user table
- Next.js, MongoDB/Mongoose, API routes

**Live URL:** [your-vercel-link]  
**Repo:** [your-github-link]
