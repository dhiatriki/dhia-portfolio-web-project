# Dhia Triki — Personal Website

A standalone, responsive personal website made with HTML, CSS and vanilla JavaScript for the Web Programming I mini-project.

## Run locally

No package installation or build step is required. From this folder, run:

```powershell
python -m http.server 8000
```

Then open <http://localhost:8000>. You can also open `index.html` directly, but a local web server is recommended for consistent media and browser behavior.

## Pages

| Page | Contents |
| --- | --- |
| `index.html` | Welcome, short biography, navigation and social links |
| `academics.html` | Degrees, current studies, course areas, a table and AWS badge |
| `skills.html` | Programming, frameworks, QA, data, delivery tools and languages |
| `experience.html` | Internships and professional experience |
| `events.html` | IEEE, ACM and robotics activities; photos, video and milestones |
| `interests.html` | Passions, personal qualities and community learning |
| `quiz.html` | Ten required web-development questions, score and answer review |
| `contact.html` | Accessible contact form that opens a prefilled email draft |
| `iit.html` | Personal student testimonial about IIT Sfax |

Each page uses the shared `styles.css` and `script.js`. The site uses semantic page landmarks, responsive navigation, accessible form labels and visible keyboard focus styles.

## How to modify the site

- Change a page's text and images in its matching `.html` file.
- Change colors and layout in `styles.css`. The colors are near the top of the file.
- Add or change quiz questions in `quiz.html`, then update the matching answers in `script.js`.
- Navigation is plain HTML on each page. If you add a page, add its navigation link to the other pages and give its `<body>` a matching `data-page` value.

The project uses only HTML, CSS and browser JavaScript. It needs no framework, package installation, external fonts or build step.

## Publish with GitHub Pages

Repository: <https://github.com/dhiatriki/dhia-portfolio-web-project>

The workflow in `.github/workflows/pages.yml` deploys the project when changes are pushed to the `main` branch.

1. In this repository, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source.
2. Wait for the **Deploy to GitHub Pages** action to finish, then copy the published URL from the deployment summary.

The published website URL will be available after GitHub Pages is enabled and the workflow deploys successfully.

## Contact form

The email links open Gmail's compose page. Submitting the form opens a Gmail draft addressed to the site owner with the visitor's name, email and message filled in. Sign in to Gmail if prompted, then review and send the message; this website does not send or store it. Change the recipient in the form's `data-email` attribute and the direct email links in `contact.html` and `index.html` if needed.
