// TODO: replace names, text and links with your real ones
export const projects = [
  { name: "PixTools", title: "PixTools: free image tools in the browser, built at Builtinsoft", text: "A free image tools website where people can compress, resize and convert photos (JPG, PNG, WebP, AVIF), remove backgrounds and create the right sizes for social media. Everything runs in the user's browser, so photos are never uploaded to a server. No signup, no watermark and no daily limit.", tags: ["Next.js", "TypeScript", "Tailwind CSS"], href: "https://pixtools.store/", cta: "Visit live site", bg: "var(--mint)", fg: "#0b2a2c" },
  { name: "EasyLoanCalc", title: "EasyLoanCalc: loan and savings calculators", text: "A financial calculator website with interactive tools for loans, loan payments, interest, amortization schedules, auto loans, student loan payoff, loan consolidation, HELOCs and compound interest. Users adjust the amount, rate and term and instantly see the monthly payment, total interest and live charts. It also has downloadable payment schedules.", tags: ["Next.js", "TypeScript", "Tailwind css"], href: "https://easyloancalc.site/", cta: "Visit live site", bg: "var(--gold)", fg: "#0b2a2c" },
  { name: "PixShift", title: "Private image tools app, built with Flutter", text: "A free Android app with 89 image tools: compress, resize, convert, crop, edit, and make passport photos, collages and PDFs. Everything runs on the phone, so photos are never uploaded. No sign-up, no ads, no tracking.", tags: ["Flutter", "Dart", "Android", "Google Play"], href: "https://play.google.com/store/apps/details?id=com.pixshift.app", cta: "View on Google Play", bg: "var(--pink)", fg: "#fff" },
  { name: "Fitscan", title: "Fitscan: see your resume the way ATS software does", text: "Upload your resume and a job description, and Fitscan gives you an ATS match score, missing keywords and exactly what to fix before you apply.", tags: ["Next.js", "TypeScript", "Tailwind", "Gemini API"], href: "https://fitscan-beryl.vercel.app/", cta: "Try Fitscan", bg: "#cdbbf7", fg: "#0b2a2c" },
  { name: "Pétale", title: "Pétale: botanical skincare store", text: "A responsive skincare store landing page with product cards, a cart counter and an interactive 60-second skin quiz that recommends a product based on your answers.", tags: ["Next.js", "Tailwind CSS"], href: "https://polite-fenglisu-8666aa.netlify.app/", cta: "Visit live site", bg: "#ffb98f", fg: "#0b2a2c" },
  { name: "DevSpots", title: "DevSpots: business growth website", text: "This is a professional business growth website designed to establish a strong digital presence, attract clients, and showcase our capabilities. It features smooth animated gradient backgrounds, a services showcase, portfolio section, and a consultation form all built for performance and visual impact.", tags: ["React", "Vite", "Tailwind CSS"], href: "https://dev-spots.vercel.app/", cta: "Open site", bg: "var(--bg2)", fg: "var(--ink)" },
];
export const jobs = [
  { role: "Software Developer, Builtinsoft (CMIT Program)", when: "06/2026 to 12/2026", text: "Built and deployed websites with Next.js, TypeScript and PostgreSQL, and mobile apps with Flutter and Dart, for the company's live projects. Worked with mentors and took part in code reviews. Several projects went live." },
  { role: "Web Developer, Tech Solutions", when: "03/2025 to 01/2026", text: "Responsive React interfaces and a clinic management dashboard." },
  { role: "Junior Software Developer, Enovatorz", when: "2025", text: "E-commerce dashboard modules on the MERN stack." },
  { role: "Software Developer Intern, Enovatorz", when: "2023 to 2024", text: "MERN features, React components and code reviews with a team of four." },
];
export const skills = [
  { t: "Frontend", d: "React, Next.js, TypeScript, Tailwind, Material UI", c: "bg-[var(--mint)] text-[#0b2a2c]" },
  { t: "Mobile", d: "Flutter, Dart", c: "bg-[var(--gold)] text-[#0b2a2c]" },
  { t: "Backend", d: "Node.js, Express, MongoDB, PostgreSQL", c: "bg-[var(--pink)] text-white" },
  { t: "Also", d: "Gemini API, Git, Figma, Canva, Project Management", c: "bg-[var(--bg2)]" },
];
export const ribbon = ["Next.js", "Flutter", "React", "TypeScript", "Dart", "Node.js", "PostgreSQL", "Tailwind", "Gemini API", "Express", "MongoDB", "Figma"];
export const links = {
  email: "amnai1899@gmail.com", linkedin: "http://www.linkedin.com/in/amna-irfan-a16669257"
  // phone: "0316 8541871", tel: "+923168541871", linkedin: "#", github: "#"
};

// Add screenshots in /public/shots and set img: "/shots/name.png" on a project to replace the animated mockup
export type Project = (typeof projects)[number] & { img?: string };
export const stats = [
  { n: "2+", t: "Years building for the web" },
  { n: "3", t: "Teams worked with" },
  { n: "Web + Mobile", t: "Next.js and Flutter" },
];
