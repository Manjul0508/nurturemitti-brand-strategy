# Nurture Mitti Digital Marketing Proposal

A production-ready, single-page digital marketing proposal prepared for **Nurture Mitti** by **Msuvach Creative Catalyst**.

The project uses semantic HTML, modern CSS, and vanilla JavaScript. It has no framework, build step, package manager, or backend.

## Project structure

```text
/
├── index.html
├── styles.css
├── script.js
├── README.md
└── assets/
    ├── favicon.png
    ├── nurture-mitti-logo.png
    ├── msuvach-logo.png
    └── product-images/
        ├── brand-collection.webp
        ├── face-pack.webp
        ├── hair-care.webp
        ├── haldi-chandan-soap.webp
        ├── herbal-soaps.webp
        ├── mint-oudh-soap.webp
        └── product-ritual.webp
```

## Open locally

No installation is required.

1. Download or clone this repository.
2. Open `index.html` in any current browser.

For the most accurate GitHub Pages preview, you can optionally serve the folder with any simple static file server. This is not required for the site to work.

## Required contact setup

Before publishing, open `script.js` and replace the two editable constants at the top of the file:

```javascript
const AGENCY_EMAIL = "replace-with-agency-email@example.com";
const AGENCY_PHONE = "replace-with-phone-number";
```

The **Approve Proposal** form does not store or send data through a server. It creates a preformatted `mailto:` message and opens the visitor's default email application.

## Required URL setup

Before publishing, replace `your-github-username` in the following tags inside `index.html`:

- Canonical URL
- `og:url`
- `og:image`
- `twitter:image`

If the repository name changes, also update `nurture-mitti-proposal` in those URLs.

Example for the GitHub account `msuvach`:

```html
<link rel="canonical" href="https://msuvach.github.io/nurture-mitti-proposal/">
```

## Deploy to GitHub Pages

### Option A — GitHub website

1. Sign in to [GitHub](https://github.com/) and create a new repository.
2. Name the repository `nurture-mitti-proposal` or use another name of your choice.
3. Keep the repository public if you are using the standard free GitHub Pages setup.
4. Upload `index.html`, `styles.css`, `script.js`, `README.md`, and the complete `assets` folder to the repository root.
5. Commit the uploaded files to the `main` branch.
6. Open the repository's **Settings** tab.
7. In the left sidebar, select **Pages** under **Code and automation**.
8. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
9. Select the `main` branch and the `/ (root)` folder.
10. Click **Save**.
11. Wait for GitHub to finish the first deployment. The Pages screen will show the public website URL when it is ready.

The default address will follow this pattern:

```text
https://YOUR-USERNAME.github.io/REPOSITORY-NAME/
```

### Option B — Git command line

Run the following commands from the project folder after creating an empty GitHub repository. Replace the example repository URL with your own:

```bash
git init
git add .
git commit -m "Publish Nurture Mitti proposal"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/nurture-mitti-proposal.git
git push -u origin main
```

Then enable Pages using steps 6–11 from Option A.

## Updating the published proposal

Edit the local files, commit the changes, and push them to the `main` branch. GitHub Pages will automatically redeploy the site.

```bash
git add .
git commit -m "Update proposal"
git push
```

Deployment updates usually appear after GitHub completes the Pages workflow. You can monitor progress in the repository's **Actions** tab.

## Custom domain (optional)

1. Open **Settings → Pages** in the GitHub repository.
2. Enter the domain under **Custom domain** and save it.
3. Add the DNS records requested by GitHub at the domain provider.
4. Enable **Enforce HTTPS** when GitHub makes the option available.
5. Update the canonical and social-sharing URLs in `index.html` to use the custom domain.

Refer to the current [GitHub Pages custom-domain documentation](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site) when changing DNS settings.

## Content and asset notes

- Nurture Mitti product and brand imagery is stored locally under `assets/`; the published page does not hotlink product images.
- The Nurture Mitti brand imagery remains the property of its respective owner and is included for this brand-specific proposal.
- The supplied Msuvach image is a neutral typographic lockup created for the proposal. Replace `assets/msuvach-logo.png` if an official agency logo is available.
- Google Fonts are loaded for Cormorant Garamond and Manrope. The CSS includes system fallbacks if the font request is unavailable.
- The proposal intentionally contains no invented metrics, testimonials, certifications, sales guarantees, or growth promises.

## Print or save as PDF

Use either **Print Proposal** button on the page, then choose **Save as PDF** in the browser's print dialog. The print stylesheet hides navigation and controls, expands all terms, preserves the investment, and adds sensible page breaks.

For the best colour reproduction, enable **Background graphics** in the browser's print options.

## Browser support

The page is designed for current versions of Chrome, Edge, Firefox, and Safari. It includes keyboard navigation, accessible accordions and modal behaviour, reduced-motion support, responsive layouts, and native lazy loading for below-the-fold imagery.
