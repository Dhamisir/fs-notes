export const htmlDays = [
  {
    slug: "day-1",
    title: "Day 1 – HTML Fundamentals",
    description:
      "Document structure, text, links, media, tables, and semantic page layout.",
    lessons: [
      {
        slug: "html-basics",
        title: "HTML, Elements, Tags & Attributes",
        intro: "HTML gives web content its structure and meaning. Elements are written with tags and can be configured with attributes.",
        points: ["The browser reads HTML from top to bottom.", "Most elements have an opening tag, content, and a closing tag.", "Attributes such as id, class, href, and src add information to an element."],
        example: `<!doctype html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8" />\n    <title>My first page</title>\n  </head>\n  <body>\n    <h1>Hello, HTML!</h1>\n    <p>This is my first web page.</p>\n  </body>\n</html>`,
      },
      {
        slug: "text-content",
        title: "Headings, Paragraphs & Text Formatting",
        intro: "Text elements describe the role of content rather than only changing how it looks.",
        points: ["Use one clear h1 followed by logically nested h2–h6 headings.", "Use p for paragraphs and br only for meaningful line breaks.", "Use strong and em for importance and emphasis; use CSS for visual styling."],
        example: `<h1>Web Development</h1>\n<h2>HTML</h2>\n<p>HTML provides the <strong>structure</strong> of a page.</p>\n<p>Write markup with <em>meaning</em>, not just appearance.</p>`,
      },
      {
        slug: "links-images",
        title: "Links, Images & File Paths",
        intro: "Links connect resources, while images add visual content. Both depend on correct URLs or file paths.",
        points: ["Use relative paths for files inside the same project.", "Use descriptive link text instead of “click here”.", "Every meaningful image needs useful alternative text."],
        example: `<a href="about.html">About our team</a>\n<a href="https://example.com" target="_blank" rel="noreferrer">External site</a>\n<img src="/team.jpeg" alt="Our development team" width="600" />`,
      },
      {
        slug: "lists-tables",
        title: "Lists & Tables",
        intro: "Lists group related items. Tables represent data that has meaningful rows and columns.",
        points: ["Use ul when order is unimportant and ol when sequence matters.", "Build tables with caption, thead, tbody, tr, th, and td.", "Use scope on header cells to help screen-reader users understand the table."],
        example: `<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n</ul>\n\n<table>\n  <caption>Course schedule</caption>\n  <thead><tr><th scope="col">Day</th><th scope="col">Topic</th></tr></thead>\n  <tbody><tr><td>1</td><td>HTML</td></tr></tbody>\n</table>`,
      },
      {
        slug: "semantic-html",
        title: "Block, Inline & Semantic Elements",
        intro: "Semantic elements communicate the purpose of each region to browsers, search engines, and assistive technology.",
        points: ["Common landmarks include header, nav, main, aside, and footer.", "Use section for a themed group and article for self-contained content.", "Use div and span only when no meaningful semantic element fits."],
        example: `<header><h1>FS Notes</h1></header>\n<nav aria-label="Main navigation"><a href="/html">HTML</a></nav>\n<main>\n  <article>\n    <h2>Semantic HTML</h2>\n    <p>Meaningful structure improves every page.</p>\n  </article>\n</main>\n<footer><p>&copy; 2026 FS Notes</p></footer>`,
      },
      {
        slug: "assignment",
        title: "Day 1 Assignment – Personal Profile",
        intro: "Create a complete personal profile page using only semantic HTML.",
        points: ["Add a header, navigation, main content, at least two sections, and a footer.", "Include a profile image with alt text, lists for skills, and links for contact details.", "Add a table showing your learning schedule.", "Validate heading order and avoid using div when a semantic element fits."],
        assignment: {
          goal: "Build a one-page profile that introduces you, presents your skills, and shows your weekly learning schedule.",
          steps: ["Create the document structure and add a meaningful page title.", "Build the header and navigation, then add About, Skills, and Schedule sections inside main.", "Add your profile image, contact links, a skills list, and a schedule table.", "Finish with a footer, test every link, and validate your HTML."],
          checklist: ["index.html opens without errors", "Semantic header, nav, main, section, and footer elements", "One accessible image and descriptive links", "Skills list and schedule table with headings", "Logical heading order beginning with one h1"],
          preview: `<header><h1>Alex Sharma</h1><p>Student & aspiring web developer</p></header>\n<nav><a href="#about">About</a> · <a href="#skills">Skills</a> · <a href="#schedule">Schedule</a></nav>\n<main>\n  <section id="about"><h2>About Me</h2><p>I am learning to build accessible websites.</p></section>\n  <section id="skills"><h2>My Skills</h2><ul><li>HTML</li><li>Problem solving</li></ul></section>\n  <section id="schedule"><h2>Learning Schedule</h2><table><tr><th>Day</th><th>Topic</th></tr><tr><td>Monday</td><td>HTML</td></tr></table></section>\n</main>\n<footer><p>Contact: alex@example.com</p></footer>`,
        },
      },
    ],
  },
  {
    slug: "day-2",
    title: "Day 2 – HTML Forms",
    description:
      "Form structure, input controls, accessible labels, and browser validation.",
    lessons: [
      {
        slug: "form-basics",
        title: "Forms, Labels & Input Types",
        intro: "Forms collect user data and submit name-value pairs to a server.",
        points: ["The label for value must match its input id.", "Choose the correct input type to improve keyboards and validation.", "The name attribute identifies a field when the form is submitted."],
        example: `<form action="/register" method="post">\n  <label for="name">Full name</label>\n  <input id="name" name="name" type="text" />\n\n  <label for="email">Email</label>\n  <input id="email" name="email" type="email" />\n\n  <button type="submit">Register</button>\n</form>`,
      },
      {
        slug: "form-controls",
        title: "Textarea, Select, Radio & Checkbox",
        intro: "Specialized controls make choices clear and make submitted data predictable.",
        points: ["Use textarea for multi-line text.", "Use select for a compact list of options.", "Radio buttons sharing one name allow one choice; checkboxes allow independent choices."],
        example: `<label for="bio">Short bio</label>\n<textarea id="bio" name="bio" rows="4"></textarea>\n\n<label for="track">Learning track</label>\n<select id="track" name="track">\n  <option value="frontend">Frontend</option>\n  <option value="backend">Backend</option>\n</select>\n\n<label><input type="checkbox" name="terms" /> I accept the terms</label>`,
      },
      {
        slug: "form-grouping",
        title: "Buttons, Fieldset & Legend",
        intro: "Grouping related controls gives a form a clearer visual and accessible structure.",
        points: ["Use fieldset and legend for related controls.", "Set button type explicitly: submit, reset, or button.", "Do not rely on placeholder text as a replacement for a label."],
        example: `<fieldset>\n  <legend>Preferred contact method</legend>\n  <label><input type="radio" name="contact" value="email" /> Email</label>\n  <label><input type="radio" name="contact" value="phone" /> Phone</label>\n</fieldset>\n<button type="submit">Save</button>`,
      },
      {
        slug: "validation",
        title: "HTML Form Validation",
        intro: "Built-in constraints provide fast feedback, but the server must always validate submitted data too.",
        points: ["required prevents an empty submission.", "minlength, maxlength, min, and max define acceptable ranges.", "pattern checks text against a regular expression.", "Use clear instructions so users know the expected format."],
        example: `<label for="username">Username</label>\n<input id="username" name="username" required minlength="3" maxlength="20" />\n\n<label for="age">Age</label>\n<input id="age" name="age" type="number" min="13" max="120" required />`,
      },
      {
        slug: "assignment",
        title: "Day 2 Assignment – Registration Form",
        intro: "Build an accessible student registration form using native HTML validation.",
        points: ["Collect name, email, password, date of birth, course, and a short introduction.", "Group related radio buttons and checkboxes with fieldset and legend.", "Apply appropriate input types and validation attributes.", "Include clear submit and reset buttons."],
        assignment: {
          goal: "Create a student registration form that collects useful information and clearly tells users what is required.",
          steps: ["Create a form and divide the fields into Personal details, Course details, and Preferences.", "Connect every visible label to its input using for and id.", "Choose suitable input types and add required, minlength, min, or max where appropriate.", "Add submit and reset buttons, then test the form with empty and invalid values."],
          checklist: ["Name, email, password, date of birth, and course fields", "Textarea for the student's introduction", "At least one radio group and one checkbox", "Fieldset and legend for grouped choices", "Working browser validation and correctly typed buttons"],
          preview: `<main><h1>Student Registration</h1><p>Fields marked * are required.</p>\n<form>\n<label>Full name *<input required placeholder="Your full name" /></label>\n<label>Email *<input type="email" required placeholder="you@example.com" /></label>\n<label>Course<select><option>Choose a course</option><option>Full-stack development</option></select></label>\n<label>About you<textarea rows="3" placeholder="Tell us about yourself"></textarea></label>\n<fieldset><legend>Learning mode</legend><label><input type="radio" name="mode" /> Online</label><label><input type="radio" name="mode" /> Classroom</label></fieldset>\n<div><button type="submit">Register</button> <button type="reset">Reset</button></div>\n</form></main>`,
        },
      },
    ],
  },
  {
    slug: "day-3",
    title: "Day 3 – Advanced HTML",
    description:
      "Media, metadata, accessibility, SEO, responsive images, and modern elements.",
    lessons: [
      {
        slug: "media-embeds",
        title: "Audio, Video & iframe",
        intro: "HTML can play native media and embed external documents or services.",
        points: ["Provide controls and fallback text for audio and video.", "Add captions to video when speech is important.", "Give every iframe a descriptive title and only embed trusted sources."],
        example: `<video controls width="640">\n  <source src="lesson.mp4" type="video/mp4" />\n  <track kind="captions" src="captions.vtt" srclang="en" label="English" />\n</video>\n<iframe src="map.html" title="Campus location map" loading="lazy"></iframe>`,
      },
      {
        slug: "metadata-entities",
        title: "Metadata, Favicon & HTML Entities",
        intro: "Head metadata describes the document, controls mobile rendering, and supplies previews and icons.",
        points: ["Every page needs a unique title and useful meta description.", "The viewport meta tag enables responsive layouts on mobile.", "Entities safely represent reserved characters such as <, >, and &."],
        example: `<head>\n  <meta charset="UTF-8" />\n  <meta name="viewport" content="width=device-width, initial-scale=1" />\n  <meta name="description" content="Learn practical HTML fundamentals." />\n  <link rel="icon" href="/favicon.ico" />\n  <title>HTML Fundamentals</title>\n</head>\n<p>Use &lt;h1&gt; for the main heading &amp; keep it meaningful.</p>`,
      },
      {
        slug: "accessibility",
        title: "Accessibility & ARIA Fundamentals",
        intro: "Accessible HTML allows more people to perceive, navigate, and operate a website.",
        points: ["Start with semantic HTML; use ARIA only when native HTML cannot express the behavior.", "Keep controls keyboard accessible and maintain visible focus.", "Associate inputs with labels and images with appropriate alt text.", "Use aria-label only when a visible accessible name is unavailable."],
        example: `<nav aria-label="Course navigation">\n  <a href="/html">HTML lessons</a>\n</nav>\n<button type="button" aria-expanded="false" aria-controls="topics">Topics</button>\n<ul id="topics" hidden>\n  <li>Accessibility</li>\n</ul>`,
      },
      {
        slug: "seo-responsive-images",
        title: "SEO & Responsive Images",
        intro: "Good structure helps search engines understand content, while responsive images reduce unnecessary downloads.",
        points: ["Use descriptive titles, headings, links, and semantic landmarks.", "Use srcset and sizes to offer multiple image widths.", "Use picture when the crop or image format should change by condition.", "Set width and height to reduce layout movement."],
        example: `<picture>\n  <source media="(min-width: 800px)" srcset="hero-wide.webp" />\n  <img\n    src="hero-small.webp"\n    srcset="hero-small.webp 480w, hero-medium.webp 800w"\n    sizes="(max-width: 600px) 100vw, 800px"\n    alt="Students learning web development"\n    width="800" height="450"\n  />\n</picture>`,
      },
      {
        slug: "modern-elements",
        title: "Details, Dialog, Progress & Best Practices",
        intro: "Modern HTML includes interactive elements that work without recreating common controls from scratch.",
        points: ["details and summary create a disclosure widget.", "dialog represents modal or non-modal dialog content.", "progress shows task completion with a known maximum.", "Validate markup, keep nesting correct, and prefer simple semantic structures."],
        example: `<details>\n  <summary>View course requirements</summary>\n  <p>A browser and a text editor are enough.</p>\n</details>\n<label for="course-progress">Course progress</label>\n<progress id="course-progress" value="2" max="3">2 of 3 days</progress>`,
      },
      {
        slug: "assignment",
        title: "Final Assignment – Multi-page Website",
        intro: "Create a three-page semantic website that brings together the complete HTML course.",
        points: ["Build Home, About, and Contact pages with consistent navigation.", "Use semantic landmarks, accessible media, a data table, and a validated contact form.", "Add unique titles, descriptions, a favicon, and responsive images.", "Test keyboard navigation, validate the HTML, and check every link and image path."],
        assignment: {
          goal: "Build a small course or business website with three connected pages and a consistent structure.",
          steps: ["Choose a website idea and sketch the content for Home, About, and Contact pages.", "Create the three HTML files and add the same header, navigation, and footer to each.", "Add a hero and featured content to Home, detailed information and a table to About, and a validated form to Contact.", "Add metadata and responsive images, then test navigation, keyboard access, and every file path."],
          checklist: ["index.html, about.html, and contact.html", "Navigation links work from every page", "Unique title and description on each page", "Semantic structure, accessible images, table, and form", "Favicon, responsive image, and valid HTML"],
          preview: `<header><h1>BrightPath Academy</h1><nav><a href="#">Home</a> · <a href="#">About</a> · <a href="#">Contact</a></nav></header>\n<main>\n<section><h2>Learn skills that move you forward</h2><p>Practical courses, supportive mentors, and project-based learning.</p><p><a href="#courses">Explore courses</a></p></section>\n<section id="courses"><h2>Featured Courses</h2><article><h3>Web Development</h3><p>Build modern, accessible websites from scratch.</p></article><article><h3>Database Fundamentals</h3><p>Organize and query real-world data.</p></article></section>\n</main>\n<footer><p>© 2026 BrightPath Academy</p></footer>`,
        },
      },
    ],
  },
];

export function findHtmlDay(daySlug) {
  return htmlDays.find((day) => day.slug === daySlug);
}

export function findHtmlLesson(daySlug, lessonSlug) {
  return findHtmlDay(daySlug)?.lessons.find(
    (lesson) => lesson.slug === lessonSlug,
  );
}
