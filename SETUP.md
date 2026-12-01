# Gas Dynamics course site: setup guide

The site is plain HTML, CSS and JavaScript with no build step. It costs nothing to run:

- **Hosting:** GitHub Pages (free; the address is `https://YOUR-NAME.github.io/gas-dynamics/`).
- **Sign-in and storage:** Firebase free "Spark" plan (Authentication + Firestore).

Until you fill in `js/config.js`, the site runs in **demo mode**. Everything is stored in your own browser, so you can try the whole flow first. Open `index.html` through any local web server, or use the preview link.

Setup takes about 15 minutes, once.

---

## 1. Create the Firebase project (5 min)

1. Go to <https://console.firebase.google.com>, sign in with any Google account, and click **Create a project**. Name it, e.g. `gas-dynamics-2027`. You can turn Google Analytics off.
2. Add a web app to the project. The button moves around between versions of the console, so use the route that always works: click the **gear icon** next to "Project Overview" (top left), then **Project settings**. On the **General** tab, scroll down to **Your apps** and click the **</>** button (it may say **Add app** first; then pick the **</>** Web icon, not the Apple or Android ones). Name it `course-site`, leave "Firebase Hosting" unticked, and click **Register app**.
3. Firebase shows a `firebaseConfig = { apiKey: ..., ... }` block (if you closed it, it stays on the same **Project settings → General → Your apps** page under "SDK setup and configuration → Config"). Copy the values into `FIREBASE` in `js/config.js`. These keys are meant to be public; the security rules below are what protect the data.

## 2. Turn on sign-in and create your instructor account (3 min)

1. In the left panel, go to **Security → Authentication** (click **Get started** if asked). On the **Sign-in method** tab, enable the **Email/password** provider, then click **Save**.
2. **Users → Add user.** Enter your real email and a strong password. This is your instructor login.
3. Copy the new user's **User UID** into:
   - `INSTRUCTOR_UID` in `js/config.js`
   - `INSTRUCTOR_UID_HERE` in `firestore.rules`

Create your instructor account before you share the site.

## 3. Create the database and publish the rules (3 min)

1. In the left panel, go to **Databases & Storage → Firestore** and click **Create database**. Pick a location near you (e.g. `nam5` or `us-east1`) and choose **production mode**.
2. Open the **Rules** tab and replace everything with the contents of `firestore.rules` (with your UID filled in). Click **Publish**.

The rules enforce:

- Each student can read and write **only their own** responses and score.
- Only you can read everyone's responses, the nickname list and the answer keys.
- The class can read only what you publish: poll totals after you close a vote, revealed answers, and the top 5.

## 4. Put the site on GitHub Pages (4 min)

1. Create a free account at <https://github.com> if you don't have one.
2. **New repository** → name `gas-dynamics` → Public → Create.
3. **Add file → Upload files.** Drag in everything in this folder **except the `instructor-files` folder**: the answer keys must not be public. Commit.
4. **Settings → Pages → Build and deployment:** Source "Deploy from a branch", branch `main`, folder `/ (root)` → Save. After a minute the site is at `https://YOUR-NAME.github.io/gas-dynamics/`.
5. Back in Firebase: **Security → Authentication → Settings → Authorized domains → Add domain** → `YOUR-NAME.github.io`. Without this step, sign-in fails.

To change the site later, upload the changed files to the repository again.

## 5. Load the answer keys (1 min)

Open `…/instructor.html` and sign in with your instructor email. Under **Answer keys**, choose `instructor-files/keys.json` from your computer. The keys go into the database where only you can read them.

## 6. Test before class

1. Open the site in a private window and create a test nickname. Check that your instructor page sees the test vote.
2. Delete the test account afterwards in **Authentication → Users**, plus its `nicknames/…` and `users/…` documents in **Firestore**.

---

## Running a session

| In class | What you click (instructor page, or projector view) | What students see |
| --- | --- | --- |
| Warm-up poll | **Open vote** | Options on their phone. Faster correct answers earn more points. |
| After about 90 s | **Close vote, show class histogram** | The class distribution, with no answer shown: "Convince your neighbour." |
| Re-vote | **Open re-vote** | They vote again. |
| Reveal | **Reveal answer** (also recomputes scores) | The correct answer, the explanation, their points and the session top 5 |
| Exit ticket | **Open exit ticket** … **Close exit ticket** | A text box for the answer and the muddiest point |
| Optional | **Share model answer with students** | The model answer under their exit ticket |

**Projector view** shows big bars and the top 5. While a vote is open it shows only the count of votes, so the live tally doesn't sway the class.

**Week 1:** students create a nickname at their first check-in. Ask them to submit it through a **D2L survey**, so you have the nickname-to-student list. Export that list as CSV with a `nickname` column plus name or ID columns.

## Grades: attendance and participation

**Instructor page → Attendance and participation → Download CSV.** It has one row per nickname. For each session it gives a *present* flag (any poll or exit ticket answered) and *points*, then totals and rank. If you first choose your roster CSV under **Roster**, its name and ID columns are added to the download.

The roster stays in your browser and is never uploaded. The website itself only ever stores nicknames.

**Scoring** (edit `SCORING` in `js/config.js`):

- **Correct final vote:** 500 points + a speed bonus of up to 500, shrinking to 0 over 30 s.
- **Exit ticket:** 200 points.
- **Leaderboard:** shows the top 5.

Participation for grading should use the *present* flags, not points. Points are for the leaderboard fun.

## Adding sessions (Week 4 onward)

Session content lives in `js/data.js` (questions, options, exit prompts, plan, widget). Answer keys live in `instructor-files/keys.json`. Add new sessions to both, upload `js/data.js` to GitHub, and load the new `keys.json` on the instructor page.

## Things to know

- **Forgotten passwords.** There is no email reset, because nickname logins have no real email. To reset a student:
  1. Delete their account in **Authentication → Users**. It is listed as `nickname@students.gasdynamics.example`.
  2. Delete their `nicknames/<nickname>` document in **Firestore**.
  3. The student creates the same nickname again.

  Their earlier points stay attached to the old account. The CSV shows both rows; add them up by hand, or ask Claude to add a merge button.
- **Inappropriate nicknames.** A small block-list rejects the obvious ones. To remove one, delete the account as above and ask the student to choose another.
- **Free-tier limits.** About 50,000 reads and 20,000 writes per day. A class of 40–60 uses a small fraction of that.
- **Privacy.** The site stores nicknames, poll choices, exit-ticket text and timestamps; no names or emails of students. Keep the nickname list in D2L or your own files. Mention the setup to your campus privacy or IT office. The rules are enforced by Firebase, but you, as project owner, can always change them.
- **Late answers.** The page only accepts answers while a poll is open. A determined student could still write to their own record afterwards through the API. The timestamps show when each answer arrived, if that ever matters.
