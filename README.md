# FReelance-website-I.T-Support
Creating my own path in my I.t journey
# Yaw Owusu-Manu — IT Support & Network Services

A responsive, static website for freelance IT support and network services in the Bronx, Manhattan, Brooklyn, and Queens.

## Website files

- `index.html` contains the page content and sections.
- `style.css` contains the colors, layout, and responsive styles.
- `script.js` controls the mobile navigation and the optional LinkedIn and appointment buttons.

The site uses plain HTML, CSS, and JavaScript. It has no build step or external dependencies.

## Preview locally

Open this folder in Visual Studio Code, then open `index.html` in a web browser. For a local web server, you can use the Live Server extension in VS Code and select **Open with Live Server**.

## Configure profile and booking links

Open `script.js` and update these two values when you have the real URLs:

```js
const LINKEDIN_PROFILE_URL = "";
const GOOGLE_CALENDAR_BOOKING_URL = "";
```

Use your actual LinkedIn profile URL and Google Calendar appointment scheduling URL. Leave a value empty until that page is ready; its button will remain inactive. The site only activates these links when they use HTTPS.

## Publish with GitHub Pages

1. Create a GitHub repository for the website.
2. Add `index.html`, `style.css`, `script.js`, and this `README.md` to the repository's top level.
3. Push the files to the branch you want to publish, such as `main`.
4. In the repository, go to **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**, select your branch and the `/(root)` folder, then save.
6. Wait for GitHub Pages to finish deploying, then open the URL shown on the Pages settings screen.

The appointment scheduler and LinkedIn profile are not connected until you configure their URLs. Payment methods are informational only; this website does not collect payment or banking details.
