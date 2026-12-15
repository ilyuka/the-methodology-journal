# PROJECT BRIEF — THE METHODOLOGY JOURNAL

## 1. Project overview

Create a premium editorial-style educational website called **The Methodology Journal**.

The website explores the history, theoretical foundations, principles and classroom applications of approaches and methods in English Language Teaching (ELT).

This must NOT look like:
- A generic university website.
- A standard Bootstrap template.
- A SaaS landing page.
- A conventional blog with identical article cards.
- A Notion-style knowledge base.

The goal is to create something that looks like a professionally art-directed digital magazine, an academic journal or a contemporary cultural archive.

The visual quality should be comparable to high-quality editorial websites featured on Awwwards and Dribbble.

**Project constraints:**
- Budget: strictly $0.
- Hosting: GitHub Pages.
- No purchased domain.
- No paid templates.
- No paid APIs.
- No backend or database.
- No subscription-dependent features.
- The website must be completely static.
- The owner has access to Codex and can use it to maintain the project.

## 2. Technology stack

Use:

- Astro (static site generation).
- HTML5.
- CSS3.
- Vanilla JavaScript.
- Markdown for article content.
- GitHub Pages for hosting.
- GitHub Actions for deployment.

Avoid unnecessary dependencies.

Do not use React unless there is a compelling technical reason.

The website must generate static HTML/CSS/JS files and work on GitHub Pages without a server.

## 3. Art direction

### Overall aesthetic

Dark Editorial / Dark Academia / Vintage Academic Journal.

The website should combine:
- Contemporary editorial web design.
- Vintage academic publications.
- Historical language textbooks.
- Archival photography.
- Museum exhibition layouts.
- Swiss-inspired typography and grid systems.

It should feel sophisticated, intellectual, visually rich and carefully art-directed.

Avoid excessive decoration and generic UI components.

### Color palette

Use CSS variables:

- Background: #11100F
- Secondary background: #1B1917
- Elevated surfaces: #24211F
- Primary text: #EEE7D8
- Secondary text: #A79D8D
- Burgundy accent: #81333C
- Muted brass: #B69A69
- Borders: rgba(238, 231, 216, 0.16)

Use the ivory color for primary typography rather than pure white.

Burgundy and brass should be restrained accent colors.

### Typography

Use free Google Fonts:

- Cormorant Garamond — editorial headings and large titles.
- DM Sans — body text and interface elements.
- IBM Plex Mono — metadata, issue numbers, categories and labels.

Include appropriate system fallbacks.

Create strong typographic contrast:
- Very large editorial headlines.
- Small uppercase metadata.
- Elegant serif subheadings.
- Readable body text.
- Carefully controlled line lengths.

### Textures and imagery

Use:
- Archival photographs.
- Historical textbooks and manuscripts.
- Vintage classroom photography.
- Linguistic diagrams.
- Dictionary and typography details.

Add a very subtle paper grain/noise texture using CSS or a lightweight local asset.

Do not make the entire website look like an old parchment document.

The design should remain modern and readable.

Use properly licensed imagery only. Prefer Wikimedia Commons, Unsplash or other resources with suitable usage permissions.

Keep image assets locally in `public/images/` where possible.

If appropriate images are not available, create elegant visual placeholders rather than inserting random or broken images.

## 4. Website architecture

Create the following pages:

1. Home page (`/`)
2. Approaches Archive (`/approaches/`)
3. Individual article pages (`/approaches/[slug]/`)
4. Comparative Studies (`/comparisons/`)
5. About the Project (`/about/`)
6. Custom 404 page.

The navigation should be consistent throughout the website.

### 4.1 Home page

The home page is the most important design element.

It should resemble the cover and opening spread of an editorial journal.

Required sections:

**A. Masthead**
- Journal name.
- Small publication descriptor.
- Navigation.
- Issue number or edition label.
- Thin editorial divider.

**B. Hero section**

Use an asymmetric editorial composition.

Include:
- Large headline: "The Methodology Journal".
- Subtitle: "Exploring the evolution of language teaching."
- Short introductory paragraph.
- One prominent archival-style image.
- Large issue number or editorial identifier.
- CTA: "Explore the Archive".

Do not use a generic centered hero with a standard button.

**C. Featured article**

A visually distinctive editorial feature.

Include:
- Large image.
- Article title.
- Short description.
- Category and seminar number.
- Link to the article.

**D. Explore the approaches**

Create a visually rich section representing the major thematic groups.

Use an asymmetric editorial grid rather than identical cards.

Each group should have:
- Large section number.
- Title.
- Short description.
- Relevant image or visual treatment.
- Link to its archive section.

**E. Selected articles**

Create an editorial list with different visual weights.

Use:
- Article numbers.
- Titles.
- Short descriptions.
- Category labels.
- Arrows or other subtle navigation indicators.

**F. Project information**

Briefly explain the purpose of the journal.

**G. Footer**

Include project title, author attribution placeholder, navigation and copyright information.

### 4.2 Approaches Archive

This page contains the complete index of the educational materials.

It should feel like an academic archive or an editorial table of contents.

Do not simply display a uniform grid of cards.

Use:
- Numbered article rows.
- Category dividers.
- Different image sizes.
- Editorial typography.
- Hover interactions.
- Clearly visible seminar references.

Each entry must be clickable.

On hover, an article row may reveal an image preview, change its typography or subtly shift its background.

Make these interactions accessible using keyboard focus as well.

Include a simple search/filter interface if it can be implemented without unnecessary complexity.

### 4.3 Individual article template

Create a reusable article layout.

Every article should support:

1. Seminar number.
2. Article category.
3. Main title.
4. Subtitle or introduction.
5. Author attribution.
6. Publication date placeholder.
7. Hero image.
8. Table of contents.
9. Main article sections.
10. Highlighted quotations or key ideas.
11. Classroom application.
12. Advantages and limitations.
13. Connections to other approaches.
14. Further reading and references.
15. Previous/next article navigation.

Use a two-column editorial layout on desktop:
- Narrow sidebar for navigation and metadata.
- Main reading column.

The sidebar may be sticky.

The article body must remain comfortable to read. Do not make paragraphs excessively wide.

Use distinct visual components for:
- Key concepts.
- Historical context.
- Teaching techniques.
- Classroom examples.
- Comparisons.
- References.

Not every component needs to appear in every article.

### 4.4 Comparative Studies

Create a separate page for comparing approaches.

Potential content:
- Comparison of teacher and learner roles.
- Views of language and language learning.
- Treatment of grammar and vocabulary.
- Classroom interaction.
- Focus on accuracy and fluency.
- Historical relationships between methods.

Use well-designed comparison tables and editorial diagrams.

Do not imply that all methods form a simple linear progression or that newer approaches automatically replace older ones.

### 4.5 About page

Explain:
- The purpose of the journal.
- Its academic focus.
- The scope of the materials.
- The author.

Keep it concise.

## 5. Required academic content structure

The website must cover all 15 seminars from the course.

Create the following article entries:

### Section 01 — Foundations

1. Approach, Method, Procedure and Technique: The Conceptual Framework.
2. Grammar-Translation Method: Language as a System.

### Section 02 — Structural and Oral Methods

3. The Oral Approach and Situational Language Teaching.
4. The Direct Method: Language as Communication.
5. The Audiolingual Method: Language as Habit.

### Section 03 — Cognitive and Alternative Methods

6. Cognitive-Code Learning: Language as Mental Processing.
7. Total Physical Response: Learning Through Movement.
8. The Silent Way: Learner Autonomy and Discovery.

### Section 04 — Communicative and Task-Based Learning

9. Communicative Language Teaching.
10. Task-Based Language Teaching.
11. Project-Based Learning in ELT.

### Section 05 — Lexical and Cognitive Perspectives

12. The Lexical Approach.
13. Usage-Based Perspectives.
14. Contemporary Cognitive Approaches to Language Learning.

### Section 06 — Contemporary Approaches

15. The Communicative-Cognitive Approach: Principles, Model and Lesson Design.
16. AI and ICT Integration in the Communicative-Cognitive Approach.

### Section 07 — Assessment

17. Pass and Fail Test: Assessment in Language Education.

Important:
- Preserve the original seminar numbering in the metadata.
- Articles 1 and 2 both belong to Seminar 1.
- Articles 12 and 13 cover the topics from Seminars 11–12.
- Articles 15 and 16 both belong to Seminar 14.
- Article 17 is an assessment topic, NOT a language teaching approach.

All article titles and website interface text should be in English.

For the initial implementation, create all article entries with correct titles, categories and concise introductory descriptions.

Do NOT fabricate academic references or pretend that placeholder content is a completed academic article.

Use clearly marked placeholders for detailed article content that will be added separately.

## 6. Content management

Keep content separate from the website layout.

Use Astro content collections or an equally simple Markdown-based system.

Recommended structure:

```text
src/
  components/
    Header.astro
    Footer.astro
    ArticleRow.astro
    EditorialImage.astro
    TableOfContents.astro
    FeaturedArticle.astro

  layouts/
    BaseLayout.astro
    ArticleLayout.astro

  pages/
    index.astro
    approaches/
      index.astro
      [slug].astro
    comparisons.astro
    about.astro

  content/
    approaches/
      approach-method-procedure-technique.md
      grammar-translation-method.md
      oral-approach-slt.md
      direct-method.md
      audiolingual-method.md
      cognitive-code-learning.md
      tpr.md
      silent-way.md
      clt.md
      tblt.md
      project-based-learning.md
      lexical-approach.md
      usage-based-perspectives.md
      cognitive-approaches.md
      communicative-cognitive-approach.md
      ai-ict-in-cca.md
      pass-fail-assessment.md

  styles/
    global.css

  data/
    site.ts

public/
  images/

.github/
  workflows/
```

The actual implementation may adjust this structure if Astro conventions require it.

Use frontmatter metadata for:
- Title.
- Slug.
- Seminar number.
- Category.
- Description.
- Author.
- Featured image.
- Related articles.
- Publication status.

Make it easy to add or edit articles without changing the layout components.

## 7. Interaction and animation

Interaction level: MODERATE.

Include:
- Smooth scrolling.
- Subtle hover effects.
- Image scale transitions.
- Animated navigation indicators.
- Small entrance animations for selected sections.
- A mobile navigation menu.
- Optional reading progress indicator on article pages.
- Functional search/filter if practical.

Avoid:
- Excessive parallax.
- Constant movement.
- Heavy animation libraries.
- Custom cursor gimmicks.
- Excessive scrolling effects.
- Animations that interfere with reading.

Respect `prefers-reduced-motion`.

Ensure all navigation works with keyboard input.

## 8. Responsive design

The website must work on:
- Desktop.
- Laptop.
- Tablet.
- Mobile.

Do not simply shrink the desktop layout.

Reorganize the editorial grid for mobile:
- Stack asymmetric layouts appropriately.
- Preserve typography hierarchy.
- Make article navigation usable.
- Avoid horizontal overflow.
- Ensure images scale correctly.

## 9. Performance and accessibility

Requirements:
- Semantic HTML.
- Proper heading hierarchy.
- Descriptive image alt text.
- Accessible navigation.
- Visible keyboard focus.
- Sufficient color contrast.
- Optimized images.
- Lazy loading for non-critical images.
- No unnecessary JavaScript.
- No broken internal links.
- No console errors.

Add basic SEO metadata and Open Graph tags.

## 10. GitHub Pages deployment

Configure the project for GitHub Pages.

Requirements:
- Static build.
- GitHub Actions deployment workflow.
- Correct base path configuration for a repository-based Pages URL.
- Correct handling of internal links and asset paths.
- No custom domain required.
- No paid services.

Inspect the existing Git remote if available to determine the repository owner and name.

If the remote is unavailable, make the GitHub Pages configuration easy to update and document exactly which values need to be changed.

Do not create a CNAME file.

Create a README containing:
- How to install dependencies.
- How to run the site locally.
- How to build the site.
- How to add or edit an article.
- How to replace images.
- How to deploy using GitHub Pages.

## 11. Implementation workflow

Do not generate the entire website as one rushed generic template.

Work in phases.

**Phase 1 — Foundation**
- Inspect the repository.
- Set up Astro.
- Establish design tokens.
- Create the typography system.
- Implement global layout and navigation.

**Phase 2 — Homepage**
- Build the complete editorial landing page.
- Focus heavily on visual quality.
- Make the asymmetric composition intentional.
- Avoid generic template aesthetics.

**Phase 3 — Archive and article**
- Build the approaches index.
- Build one fully designed article template.
- Add a representative sample article page.

**Phase 4 — Content structure**
- Add all 17 article entries.
- Add category navigation.
- Add related article links.
- Add comparative studies and About pages.

**Phase 5 — Quality assurance**
- Test responsive layouts.
- Test navigation.
- Test all internal links.
- Test GitHub Pages base paths.
- Run the production build.
- Fix all build errors.

## 12. Design quality requirements

This is especially important.

Do not interpret "editorial design" as simply adding a serif font and a dark background.

The quality must come from:
- Strong composition.
- Asymmetric layouts.
- Intentional whitespace.
- Sophisticated typographic hierarchy.
- Carefully selected imagery.
- Consistent visual rhythm.
- Distinctive section transitions.
- Thoughtful micro-interactions.

Do not use the same section layout repeatedly.

Do not use generic gradients as a substitute for art direction.

Do not make every element a rounded rectangle.

Do not fill every empty space with unnecessary UI elements.

The website should feel like a real publication designed by a professional editorial web designer.

## 13. Final deliverables

Provide:
1. Complete working source code.
2. All website pages.
3. All 17 article entries.
4. Responsive styling.
5. GitHub Pages deployment configuration.
6. README with clear instructions.
7. A successful production build.

First, inspect the project and report the implementation plan. Then implement the website in the current workspace.

Prioritize visual quality and functional completeness over unnecessary technical complexity.