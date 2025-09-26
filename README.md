# Nexus Studio - Static Website

Project skeleton and instructions for local development and deployment.

Project structure:

- index.html
- services.html
- about.html
- cases.html
- contact.html
- css/style.css
- js/main.js
- images/ (place logos, hero images, case visuals here)

Local development:

1. Open the project folder in VS Code.
2. Use Live Server extension or Python HTTP server:
   - `python -m http.server 8000` and open http://localhost:8000
3. Edit files and refresh browser.

Netlify (recommended for Netlify Forms):
- Create a GitHub repo and push project.
- Create a Netlify site and link to the repo. Netlify will build and host the static site.
- Netlify Forms works automatically for forms with `data-netlify="true"`.

GitHub Pages:
- Create a GitHub repo and push project.
- Enable GitHub Pages in repo settings (use `main` branch / root folder) and access site at `https://<user>.github.io/<repo>/`.

Cleaning up old files:
- Move any legacy scripts or heavy media into an `archive/` folder or delete after backup.

If you want, I can create the GitHub repo and prepare the project for one-click deploy to Netlify. Just tell me which option you prefer.
