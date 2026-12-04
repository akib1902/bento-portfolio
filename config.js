/* =====================================================================
   EDIT THIS FILE to customize your portfolio. You never need to touch
   index.html. Save, refresh the page, done.

   - Links starting with https:// open in a new tab.
   - "mailto:" and "tel:" links work too.
   - To change your photo or CV, replace photo.jpg / the PDF file in the
     same folder (or change the file names below). The CV can also be an
     online link, for example a Google Drive share URL.
   - Delete a whole { ... } item to remove it, copy one to add another.
   ===================================================================== */

const SITE = {
  pageTitle: "Akib Ahmed | QA & Test Automation Engineer",
  name: "Akib Ahmed",
  role: "QA & Test Automation, API & Web Security Testing",
  badge: "Open to work",            // set to "" to hide the green badge on the photo
  photo: "Formal Portrait on White Background_compressed.png",
  bio: "CSE graduate (2026) from DIU. I automate browsers with Playwright, validate APIs with Postman, and test web apps for security flaws with OWASP ZAP. You can find my work on GitHub, or Below 👇",

  // Buttons in the hero. primary:true = the amber one. download:true = saves the file.
  // Set "url" to "" or delete the item to hide a button.
  buttons: [
    { label: "Contact",      url: "mailto:ahmed22205101902@diu.edu.bd", primary: true },
    { label: "Download CV",  url: "CV_Akib_Ahmed.pdf", download: true },
    { label: "GitHub",       url: "https://github.com/akib1902" }
  ],

  // Lines shown as passing tests in the "Test report" card.
  tests: [
    "automates browsers with Playwright",
    "validates REST APIs with Postman and Swagger/OpenAPI",
    "scans web apps with OWASP ZAP",
    "finds XSS and SQL injection issues",
    "GitHub Projects below Summary"
  ],

  // Shown in the swipeable stack AND as links in the Test report card.
  projectsIntro: "Three things I built and published.",
  projects: [
    {
      name: "swagQA_automation",
      points: [
        "Automated API testing around Swagger/OpenAPI-documented endpoints.",
        "Node.js tooling validates requests and checks API responses."
      ],
      url: "https://github.com/akib1902/swagQA_automation"
    },
    {
      name: "OWASP_juice_shop_automation",
      points: [
        "Automated tests for OWASP Juice Shop, a deliberately vulnerable app.",
        "Playwright drives the browser and OWASP ZAP scans for OWASP Top 10 issues."
      ],
      url: "https://github.com/akib1902/OWASP_juice_shop_automation"
    },
    {
      name: "DiuGym Website",
      points: [
        "A gym website built for a web engineering project.",
        "We interviewed the gym master first, so the site fits how the gym really works."
      ],
      url: "https://github.com/shouvikofficial/web-engineering-project"
    }
  ],

  skills: [
    { group: "Testing and QA", items: ["Playwright", "Postman", "Newman", "OWASP ZAP", "API testing", "Test automation", "Test management", "XSS", "SQL injection"] },
    { group: "Languages",      items: ["JavaScript", "Python", "Java", "C"] },
    { group: "Web",            items: ["HTML", "CSS", "Tailwind CSS", "React", "Node.js"] },
    { group: "Data and tools", items: ["MySQL", "SQL", "Docker", "AWS", "Nginx", "Git and GitHub", "Machine Learning", "Jupyter Notebook"] }
  ],

  // Delete the whole block (publication: { ... }) to hide this card.
  publication: {
    title: "An Optuna-Optimized Hybrid EfficientNetB4–SE Vision Transformer Architecture with Explainable AI for Sugarcane Leaf Disease Classification",
    venue: "IEEE ICCIT 2026 Proceedings. Submitted to IEEE Xplore for publication.",
    tags: ["Optuna", "EfficientNetB4", "Vision Transformer", "Explainable AI"],
    url: ""                          // optional: paper link, adds a "Read paper" link
  },

  Knowledge_of: [
    { title: "Test Management", note: "Coursera" },
    { title: "Backend Engineering from First Principles", note: "self-study" },
    { title: "Problem solving", note: "regular DSA practice" }
  ],
  learningNow: ["Apache JMeter", "Appium", 'jenkins'],

  education: [
    { degree: "B.Sc. in CSE", school: "DIU", year: "2026" },
    { degree: "HSC", school: "BGFSC", year: "2021" },
    { degree: "SSC", school: "AGHS", year: "2019" }
  ],

  contact: {
    headline: "Have a build that needs testing?",
    links: [
      { label: "Email",    value: "ahmed22205101902@diu.edu.bd", url: "mailto:ahmed22205101902@diu.edu.bd" },
      { label: "Phone",    value: "01604325065",                 url: "tel:+8801604325065" },
      { label: "GitHub",   value: "github.com/akib1902",         url: "https://github.com/akib1902" },
      { label: "LinkedIn", value: "linkedin.com/in/akib-ahmed-b49399286", url: "https://linkedin.com/in/akib-ahmed-b49399286" }
    ]
  },

  footerHint: "Drag any tile around. On a phone, press and hold a tile first.\n© 2026 Akib Ahmed. All rights reserved. • Protected by reCAPTCHA."
};
