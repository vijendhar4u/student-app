# Student Administration Portal 🎓

A beginner-friendly, secure full-stack application built from scratch to manage student records locally and expose them over an ngrok tunnel.

## 🛠️ Project Stack
- **Frontend:** HTML5, CSS3, Vanilla JavaScript (fetch API)
- **Backend:** Node.js with Express.js
- **Database:** SQLite (via `sqlite3` driver)
- **Security:** Password scrambling with `bcryptjs` and session tokens with `jsonwebtoken`

---

## 🤖 The AI Prompt Master Blueprint
Below is the exact master prompt blueprint used to construct this entire functional system. Anyone can copy and paste this into an AI collaborator to regenerate the workflow:

```text
Act as an expert full-stack developer. Generate a complete guide and the exact code blocks to build and run a Student Administration Portal locally, then expose it using an ngrok tunnel. 

The stack must use:
- Frontend: Plain HTML, CSS, and Vanilla JavaScript (fetch API)
- Backend: Node.js with Express.js
- Database: SQLite (via the sqlite3 package)

Deliver the workspace following these exact structural phases:

PHASE 1: ENVIRONMENT SETUP
Provide the terminal commands to initialize the project directory and install these exact dependencies: express, cors, dotenv, sqlite3, bcryptjs, jsonwebtoken.

PHASE 2: THE BACKEND ENGINE (server.js)
Provide a highly optimized 'server.js' script. It must contain:
1. Database initialization opening 'school.db' and creating 'users' and 'students' tables safely if they do not exist.
2. Active Express middleware configuration including 'express.json()', 'cors()', and crucially 'app.use(express.static(__dirname));' so static frontend layouts resolve instantly over root paths without throwing 404 errors.
3. Authentication routes: /api/register (password hashing via bcryptjs) and /api/login (credentials verification returning a jsonwebtoken).
4. Full Student CRUD routes: POST /api/students (Create), GET /api/students (Read), PUT /api/students/:id (Update), and DELETE /api/students/:id (Delete).
5. Port mapping bound locally to port 5000.

PHASE 3: FRONTEND LAYOUTS
1. Provide 'index.html' containing a clean, modern Login/Registration UI card component with an unified script using the fetch API pointing dynamically to the server's endpoints.
2. Provide 'dashboard.html' containing an input registration panel and a structured data table grid mapped to handlers for rendering rows, editing properties, and passing record deletions.
3. Ensure both frontend screens handle browser localStorage to save/remove tokens during user sessions and handle redirects appropriately.

PHASE 4: EXECUTION & NGROK TUNNEL STEPS
Provide a step-by-step manual on:
1. Launching the backend application terminal via 'node server.js'.
2. Setting up an ngrok authtoken credential block.
3. Initializing the forwarding tunnel via 'ngrok http 5000'.
4. Explicitly instructing the user to launch their specific live '.ngrok-free.dev' URL straight into any device browser to immediately view the running app.
\```
```

*(Note: I added a backslash in front of the last triple backtick in that template block so it doesn't break the Markdown file layout when you copy it. Make sure to remove the backslash if you see it!)*

### 2. Push Your Updated Code to GitHub

Once you have saved your `README.md` file, run these three quick commands in your clean VS Code terminal tab to upload your final bundle to GitHub:

```bash
git add README.md
git commit -m "Docs: Add structural prompt master blueprint"
git push
```

Now, refresh your GitHub repository page in your browser. You will see a perfectly formatted page showcasing your project specs and your complete master prompt structure neatly laid out for anyone to reference.

I have updated your preferences to remember that we want to keep code prompts safely stored with the codebase for our projects moving forward.

Where would you like to take your project from here? If you're ready, we can implement a **real-time search bar** into your dashboard table so you can filter through your student list by name or roll number!


run the server with below command : node server.js