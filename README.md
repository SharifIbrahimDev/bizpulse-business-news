# BizPulse — Business News & Insights Platform

<p align="center">
  <strong>Stay Ahead of Business.</strong><br>
  A responsive business news and insights website built by Group 3.
</p>

<p align="center">
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white">
  <img alt="CSS3" src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white">
  <img alt="Figma" src="https://img.shields.io/badge/Design-Figma-F24E1E?style=for-the-badge&logo=figma&logoColor=white">
  <img alt="GitHub" src="https://img.shields.io/badge/Version_Control-GitHub-181717?style=for-the-badge&logo=github&logoColor=white">
</p>

## Overview

**BizPulse** is a business news and insights website created to present business-related stories in a clear, organised and accessible digital experience. The platform is intended to help readers keep up with developments across business, finance, markets, technology, entrepreneurship and the wider economy.

The project combines a consistent visual identity with a responsive layout and reusable page patterns. The homepage highlights featured stories and recent articles, while a shared article-page template provides a consistent reading experience across individual news stories.

This is a collaborative **Group 3 class project**. The interface is designed in Figma and the frontend is implemented using **HTML5 and CSS3 only**. JavaScript and frontend frameworks are not part of the project's current technology scope.

## Project Objectives

- Create a professional and recognisable identity for a business news platform.
- Design a clean homepage that makes important stories easy to discover.
- Establish a consistent layout for individual news articles.
- Make the website usable across desktop, tablet and mobile screen sizes.
- Use reusable design patterns and organised code to support collaboration.
- Practise teamwork, Git, GitHub, code reviews and collaborative project management.

## Core Website Sections

| Section | Purpose |
| --- | --- |
| Homepage | Introduces BizPulse and highlights featured and recent stories. |
| Featured story | Gives a leading article prominent placement on the homepage. |
| Latest stories | Displays a selection of recent business articles. |
| Business topics | Provides topic links for areas such as markets, technology, finance and entrepreneurship. |
| Article pages | Presents an individual story with its category, headline, summary, author details, reading time, image and article content. |
| Footer | Displays the BizPulse identity and project information. |

## Technology Stack

| Technology / Tool | Usage |
| --- | --- |
| HTML5 | Semantic page structure and content. |
| CSS3 | Visual styling, layouts, responsive behaviour and reusable styles. |
| Figma | UI/UX design, page layouts and reusable design components. |
| Git and GitHub | Source control, collaboration, issue tracking and project management. |

> **Frontend scope:** HTML and CSS only. Please do not add JavaScript, React, Vue, Bootstrap or other frameworks unless the project requirements are formally changed by the team.

## Brand Identity

The current visual direction uses a restrained editorial style to communicate credibility, clarity and professionalism.

| Element | Current direction |
| --- | --- |
| Brand name | BizPulse |
| Slogan | Stay Ahead of Business. |
| Primary colour | Navy — `#0F172A` |
| Accent colour | Gold — `#D9A441` |
| Background | White — `#FFFFFF` |
| Supporting background | Soft grey — `#F5F7FA` |
| Typography | Inter |

The design system may be refined as the team finalises the Figma designs. Keep colour, typography, spacing, buttons, cards and navigation consistent across all pages.

## Repository Structure

```text
bizpulse-business-news/
├── index.html
├── articles/
│   └── article-template.html
├── css/
│   └── style.css
├── images/
│   └── .gitkeep
└── README.md
```

### Directory guide

- **`index.html`** — Main BizPulse homepage.
- **`articles/article-template.html`** — Reusable starting point for individual article pages. Duplicate this file when creating each article and replace its placeholder content.
- **`css/style.css`** — Shared styles for the homepage and article pages, including responsive layouts.
- **`images/`** — Location for project-owned image assets.
- **`README.md`** — Project documentation and contribution guide.

As article pages are added, place them inside the `articles/` directory using clear, consistent filenames, for example `article-01.html`, `article-02.html` and so on.

## Getting Started

No package manager, build process or JavaScript runtime is required.

1. Clone the repository:

   ```bash
   git clone https://github.com/SharifIbrahimDev/bizpulse-business-news.git
   ```

2. Open the project folder:

   ```bash
   cd bizpulse-business-news
   ```

3. Open `index.html` directly in a web browser.

4. To work on an article, duplicate `articles/article-template.html`, rename the copy and update its content.

5. Keep the shared stylesheet linked correctly. From the homepage use `css/style.css`; from files inside `articles/` use `../css/style.css`.

You can also open the repository in Visual Studio Code and use the browser of your choice to preview your changes.

## Responsive Design

The layout uses CSS media queries to adapt content for different screen sizes. When contributing, check your page at:

- Desktop and laptop widths.
- Tablet widths.
- Narrow mobile widths.

Make sure headings remain readable, images keep appropriate proportions, cards fit the available width and navigation links remain accessible. The current mobile navigation uses a CSS layout rather than a JavaScript-driven menu.

## Team Workflow & Contribution Guidelines

All contributors should work through GitHub so changes can be reviewed and the main branch remains organised.

1. **Pick a task:** Check the repository Issues or agree on a task with the team leader.
2. **Create a branch:** Use a short, descriptive branch name.
3. **Make focused changes:** Work only on the files related to your assigned task.
4. **Preview your work:** Open the relevant HTML page in a browser and check desktop and mobile layouts.
5. **Commit clearly:** Use a concise message that explains the change.
6. **Open a Pull Request:** Describe what changed and link the related Issue where applicable.
7. **Request a review:** Allow another team member to review the work before merging into `main`.

### Suggested branch names

- `feature/homepage-layout`
- `feature/article-pages`
- `feature/responsive-design`
- `feature/navigation-and-footer`
- `docs/readme-improvements`

### Commit message examples

- `Add homepage featured story section`
- `Create article page template`
- `Improve mobile layout for news cards`
- `Update BizPulse brand styles`
- `Document project setup and workflow`

### Code contribution standards

- Use semantic HTML elements such as `header`, `nav`, `main`, `section`, `article` and `footer`.
- Use meaningful class names and keep indentation consistent.
- Reuse the shared stylesheet instead of creating unnecessary duplicate styles.
- Keep page titles, headings, image descriptions and links meaningful.
- Use descriptive `alt` text for informative images.
- Check that internal links point to the correct article files.
- Avoid committing unrelated files, generated files or unfinished experiments.
- Do not overwrite another contributor's work without discussing it first.

## Article Publishing Checklist

Before an article page is considered ready, check that it includes:

- [ ] A clear, accurate headline.
- [ ] A relevant category.
- [ ] A concise introduction or summary.
- [ ] Author and publication details, where applicable.
- [ ] A suitable featured image with appropriate alternative text.
- [ ] Well-structured article content with meaningful subheadings.
- [ ] Working links back to the homepage and between relevant pages.
- [ ] Consistent BizPulse typography, colours and spacing.
- [ ] A layout checked on desktop, tablet and mobile.

## Content & Image Credits

Article contributors should use accurate information and verify facts before publication. Credit external sources appropriately and do not present another publisher's work as original BizPulse reporting.

Use images that the team has permission to use. Record required attribution and licensing information. Replace temporary or sample imagery with approved project assets before final submission.

## Project Status

The repository currently contains the initial homepage, shared CSS stylesheet and reusable article-page template. The remaining article pages, final Figma deliverables, content and any deployment configuration should be added and reviewed as the team progresses.

## Deployment

The website is made of static HTML and CSS files and can be hosted using GitHub Pages or another static website hosting service.

To publish with GitHub Pages, open the repository's **Settings → Pages**, select the deployment source and branch according to the team's agreed setup, then save. Once GitHub Pages finishes deploying, the published site URL will be shown in that section.

## Team

**Group 3 — Business Project**

This project is developed collaboratively. Add the names and responsibilities of all team members here once the team has confirmed the final contributor list.

## Repository

[https://github.com/SharifIbrahimDev/bizpulse-business-news](https://github.com/SharifIbrahimDev/bizpulse-business-news)

---

<p align="center">
  <strong>BizPulse — Stay Ahead of Business.</strong><br>
  <sub>Group 3 Business Project · Built with HTML and CSS</sub>
</p>
