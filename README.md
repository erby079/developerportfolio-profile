# DeveloperPortfolio — Bablu Kumar

> **Beginner Developer Ecosystem Portfolio & DevOps Capstone Documentation**  
> A structured developer portfolio demonstrating Linux system profiling, Bash automation scripting, Git & GitHub workflows, REST API inspection with `curl` and `jq`, a technical resume, a semester-wise DevOps learning roadmap, and a live portfolio webpage.

---

## Student Details

| Field | Details |
| :--- | :--- |
| **Name** | Bablu Kumar |
| **Roll Number** | `2601730322` |
| **University** | K.R. Mangalam University |
| **Email** | `erby079@gmail.com` |
| **GitHub** | [github.com/erby079](https://github.com/erby079) |
| **GitHub Repository** | [github.com/erby079/developerportfolio-profile](https://github.com/erby079/developerportfolio-profile) |
| **LinkedIn** | *(Add your personal LinkedIn URL)* |
| **Career Direction** | DevOps Engineering |
| **Portfolio Live Site** | [erby079.github.io/developerportfolio-profile](https://erby079.github.io/developerportfolio-profile/) |

---

## About Me

I am a computer science student at **K.R. Mangalam University** building practical engineering foundations in Linux administration, Bash shell scripting, Git/GitHub version control, REST APIs, and responsive web development. My long-term career focus is **DevOps Engineering**—specifically automation, CI/CD pipelines, containers, cloud platforms, Infrastructure as Code, and reliable software delivery.

---

## Repository Structure

```text
developerportfolio-profile/
├── index.html                      # Static portfolio homepage (GitHub Pages entry point)
├── README.md                       # Complete repository documentation
├── Linux/
│   ├── README.md                   # Evidence collection commands
│   ├── system_profile.md           # Hardware/OS specs & binary conversion notes
│   └── commands_output.txt         # Real workstation outputs (lscpu, free, lsblk, uname, etc.)
├── ShellScripts/
│   ├── README.md                   # Script usage and verification guide
│   ├── sysinfo.sh                  # Formatted system information report generator
│   ├── sysinfo_output.txt          # Captured output of sysinfo.sh
│   └── backup.sh                   # Timestamped .tar.gz folder backup & logging script
├── API/
│   ├── README.md                   # curl & jq lab workflow
│   ├── api_summary.md              # REST API explanation, HTTP codes, jq filter & results
│   ├── github_profile.json         # GitHub API response for user erby079
│   └── sample_posts.json           # JSONPlaceholder sample posts response
├── Portfolio/
│   ├── README.md                   # Resume, roadmap & profile checklist
│   ├── resume.pdf                  # One-page technical resume
│   ├── resume_template.md          # Markdown resume source
│   └── learning_roadmap.md         # Semester-wise DevOps specialization plan
└── Screenshots/
    ├── README.md                   # Required genuine screenshots list
    ├── backup_demo.png             # Terminal showing successful backup filename & size
    ├── github_profile.png          # Completed GitHub profile with DeveloperPortfolio pinned
    └── linkedin_profile.png        # Completed LinkedIn profile with education, skills & project
```

---

## Repository Sections

### 1. [Linux (`Linux/`)](Linux/)
Documents workstation hardware, operating system details, and binary number fundamentals:
- **System Evidence Collection**: Runs `lscpu`, `free -h`, `lsblk -o NAME,SIZE,ROTA,TYPE,MODEL`, `uname -a`, `cat /etc/os-release`, `ls -la ~`, `ps aux | head -10`, and `df -h` into `Linux/commands_output.txt`.
- **Binary Representation**: Step-by-step conversion of decimal `75₁₀ = 1001011₂` (repeated division by 2), binary `110101₂ = 53₁₀` (positional weights), and why digital hardware relies on binary states.

```bash
{
  echo '===== lscpu ====='; lscpu
  echo '===== free -h ====='; free -h
  echo '===== lsblk ====='; lsblk -o NAME,SIZE,ROTA,TYPE,MODEL
  echo '===== uname -a ====='; uname -a
  echo '===== OS release ====='; cat /etc/os-release
  echo '===== ls -la ~ ====='; ls -la ~
  echo '===== ps aux | head -10 ====='; ps aux | head -10
  echo '===== df -h ====='; df -h
} > Linux/commands_output.txt
```

### 2. [Shell Scripts (`ShellScripts/`)](ShellScripts/)
Two defensive Bash automation scripts authored with `set -euo pipefail`:
- **`sysinfo.sh`**: Prints author metadata, timestamp, CPU model/logical cores, total vs. used RAM, and top 3 CPU-consuming processes.
- **`backup.sh`**: Validates the target directory, creates a timestamped compressed archive (`backup_YYYY-MM-DD_HH-MM-SS.tar.gz`) in `~/DeveloperPortfolio_Backups/`, reports archive size, and logs `SUCCESS` / `FAILURE` entries to `backup.log`.

```bash
chmod +x ShellScripts/sysinfo.sh ShellScripts/backup.sh
./ShellScripts/sysinfo.sh | tee ShellScripts/sysinfo_output.txt
./ShellScripts/backup.sh "$HOME/DeveloperPortfolio"
```

### 3. [API Interaction (`API/`)](API/)
Demonstrates HTTP GET requests, status-code checks, and JSON transformation using `curl` and `jq`:
- Fetches public GitHub profile metadata from `https://api.github.com/users/erby079` and extracts `{name, repos, followers, joined}`.
- Fetches sample posts from `https://jsonplaceholder.typicode.com/posts` and verifies array length with `jq length`.
- Documents REST principles, `200 OK` vs. `404 Not Found`, and observed API metrics in `API/api_summary.md`.

```bash
curl -fL "https://api.github.com/users/erby079" -o API/github_profile.json
jq '{name: .name, repos: .public_repos, followers: .followers, joined: .created_at}' API/github_profile.json
curl -fL "https://jsonplaceholder.typicode.com/posts" -o API/sample_posts.json
jq length API/sample_posts.json
curl -sS -o /dev/null -w '%{http_code}\n' "https://api.github.com/users/erby079"
```

### 4. [Portfolio Deliverables (`Portfolio/`)](Portfolio/)
- **Technical Resume (`resume.pdf` / `resume_template.md`)**: One-page resume covering career objective, education, verified technical skills, and capstone projects.
- **Personalised DevOps Learning Roadmap (`learning_roadmap.md`)**: Structured progression from Semester 1 through Semester 5+.

### 5. [Screenshots (`Screenshots/`)](Screenshots/)
Genuine evidence captures taken directly on the workstation and personal profiles:
- `backup_demo.png` — Terminal execution showing backup filename and archive size.
- `github_profile.png` — Completed GitHub profile with `DeveloperPortfolio` pinned.
- `linkedin_profile.png` — Completed LinkedIn profile displaying education, skills, and project link.

---

## Technical Skills & DevOps Roadmap

| Area | Current Skills | Planned / Learning Focus |
| :--- | :--- | :--- |
| **Operating Systems & CLI** | Linux command line, system inspection (`lscpu`, `lsblk`, `free`, `ps`, `df`) | Users/permissions, systemd services, logs, package management |
| **Scripting & Automation** | Bash (`sysinfo.sh`, `backup.sh`), `tar`, `awk`, `grep` | Python scripting for log analysis & health checks |
| **Version Control** | Git commits, branching, GitHub repositories, GitHub Pages | Team Git workflows, GitHub Actions CI/CD, GitHub Foundations cert |
| **APIs & Data** | REST APIs, `curl`, `jq`, JSON inspection | Automated API testing & pipeline integration |
| **Web & Documentation** | Semantic HTML5, CSS3 (Flexbox & Grid), Responsive Design, Markdown | JavaScript, SQL & relational databases, Data Structures |
| **Cloud & Infrastructure** | DevOps fundamentals | Docker containers, AWS/Azure/GCP, Terraform (IaC), Kubernetes, Monitoring |

---

## Featured Projects

1. **DeveloperPortfolio** — [github.com/erby079/developerportfolio-profile](https://github.com/erby079/developerportfolio-profile)  
   Capstone repository documenting Linux workstation profiling, Bash system-report and backup automation scripts, REST API retrieval with `curl`/`jq`, a DevOps learning roadmap, and a GitHub Pages portfolio homepage.
2. **Foodie — Responsive Food Delivery App** — [github.com/erby079/food-delivery-app-](https://github.com/erby079/food-delivery-app-)  
   Web Dev I Lab Assignment 5 responsive food delivery interface built with semantic HTML5, CSS Grid & Flexbox, multi-breakpoint media queries, interactive category/menu filtering, promo codes, and an accessible checkout & inquiry workflow.

---

## Recommended Commit Workflow

Commit each section separately to maintain a clean, auditable Git history:

```bash
git add Linux/
git commit -m "docs: add system profile and Linux command outputs"

git add ShellScripts/
git commit -m "feat: add system report and backup automation scripts"

git add API/
git commit -m "data: add GitHub and JSONPlaceholder API responses and summary"

git add Portfolio/
git commit -m "docs: add technical resume and personalised learning roadmap"

git add Screenshots/
git commit -m "docs: add GitHub and LinkedIn profile screenshots"

git add index.html README.md
git commit -m "feat: publish DeveloperPortfolio homepage and documentation"
```

---

## Publishing on GitHub Pages

1. Push all files to the `main` branch of your public `developerportfolio-profile` repository (`https://github.com/erby079/developerportfolio-profile`).
2. Open **Settings → Pages → Build and deployment**.
3. Select **Deploy from a branch**, choose **`main`** and **`/(root)`**, then click **Save**.
4. Visit your live site at **`https://erby079.github.io/developerportfolio-profile/`**.

---

## Pre-Submission Checklist

- [ ] Replace all `TODO` entries in `Linux/system_profile.md`, `Linux/commands_output.txt`, `ShellScripts/sysinfo_output.txt`, and `API/api_summary.md` with real outputs from your machine.
- [ ] Update your personal LinkedIn URL, city, degree/program, and graduation year in `Portfolio/resume.pdf` and `index.html`.
- [ ] Capture genuine `backup_demo.png`, `github_profile.png`, and `linkedin_profile.png` screenshots in `Screenshots/`.
- [ ] Verify GitHub Pages loads cleanly at `https://erby079.github.io/developerportfolio-profile/`.
