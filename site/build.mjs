import { copyFile, mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { profile, projects } from './content.mjs';

const root = resolve(fileURLToPath(new URL('../', import.meta.url)));
const output = process.argv[2] ? resolve(process.argv[2]) : root;
const canonical = 'https://varsha430.github.io/portfolio/';
const nav = [['Home', ''], ['Work', 'work/'], ['Experience', 'experience/'], ['About', 'about/'], ['Certifications', 'certifications/'], ['Resume', 'resume/'], ['Contact', 'contact/']];
const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const list = (items, className = '') => `<ul class="${className}">${items.map(item => `<li>${escape(item)}</li>`).join('')}</ul>`;
const tags = items => list(items, 'tags');
const arrow = '<svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15m-6-6 6 6-6 6"/></svg>';
const external = '<span aria-hidden="true">↗</span>';
const wordmark = '<span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 30 30" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h4l6 16 7-16h5m-5 11h5m-2.5-2.5v5"/></svg></span>';

function link(label, path, className = 'text-link', icon = arrow) {
  return `<a class="${className}" href="${escape(path)}">${escape(label)} ${icon}</a>`;
}

function pageIntro(label, title, description) {
  return `<header class="page-intro"><p class="eyebrow">${escape(label)}</p><h1>${escape(title)}</h1><p class="lede">${escape(description)}</p></header>`;
}

function sectionHeader(title, action = '') {
  return `<div class="section-header reveal"><h2>${escape(title)}</h2>${action}</div>`;
}

function wrap({ route, title, description, content }) {
  const prefix = '../'.repeat(route.split('/').filter(Boolean).length) || './';
  const current = route.split('/')[0];
  const url = canonical + route;
  const pageTitle = route ? `${title} | Varsha R A` : 'Varsha R A | Software Development & Cybersecurity';
  const navLinks = nav.map(([label, path]) => {
    const selected = path.replace('/', '') === current;
    const aria = selected ? ` aria-current="${route === path ? 'page' : 'location'}"` : '';
    return `<a href="${prefix + path}"${aria}>${label}</a>`;
  }).join('');
  return `<!doctype html>
<html lang="en" data-appearance="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#100E19">
<title>${escape(pageTitle)}</title>
<meta name="description" content="${escape(description)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${escape(pageTitle)}">
<meta property="og:description" content="${escape(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${canonical}assets/Varsha.webp">
<meta property="og:image:alt" content="Professional portrait of Varsha R A">
<link rel="canonical" href="${url}">
<link rel="icon" href="${prefix}assets/favicon.svg" type="image/svg+xml">
<script>
  try {
    const choice = localStorage.getItem('varsha-appearance');
    if (choice === 'light') {
      document.documentElement.dataset.appearance = 'light';
      document.querySelector('meta[name="theme-color"]').content = '#F8F6FC';
    }
  } catch {}
</script>
<link rel="stylesheet" href="${prefix}styles.css">
<script src="${prefix}portfolio.js" defer></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="topbar">
  <div class="progress" aria-hidden="true"></div>
  <div class="shell header-inner">
    <a class="brand" href="${prefix}">${wordmark}<span>Varsha R A</span></a>
    <nav class="desktop-nav" aria-label="Primary navigation">${navLinks}</nav>
    <div class="header-controls">
      <details class="mobile-nav"><summary>Menu</summary><nav aria-label="Mobile navigation">${navLinks}</nav></details>
      <button class="theme-toggle" type="button" aria-label="Switch to light mode" title="Switch to light mode" hidden>
        <svg class="sun-icon" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42m-11.3 11.3-1.42 1.42"/></svg>
        <svg class="moon-icon" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20.9 13.3A9 9 0 1 1 10.7 3.1a7 7 0 0 0 10.2 10.2Z"/></svg>
      </button>
    </div>
  </div>
</header>
<main id="main" tabindex="-1">
${content(prefix)}
</main>
<footer class="shell footer"><a href="${prefix}" class="brand">${wordmark}Varsha R A</a>
  <div class="footer-links">${link('Resume', prefix + 'resume/')}${link('Contact', prefix + 'contact/')}</div>
</footer>
</body>
</html>
`;
}

function projectGraphic(project, heading = false) {
  const { style, summary } = project.visual;
  const graphics = {
    clinic: `<rect class="diagram-panel" x="94" y="21" width="412" height="178" rx="13"/><path class="guide" d="M94 55h412M208 55v144"/>
      <text x="115" y="45" class="diagram-label">MedOne</text><path class="motif" d="M118 82h31m-31 13h41m-41 13h26"/>
      ${project.visual.steps.map((step, index) => {
        const x = 224 + index % 2 * 137;
        const y = 69 + Math.floor(index / 2) * 59;
        return `<rect class="node" x="${x}" y="${y}" width="128" height="50" rx="7"/><text x="${x + 12}" y="${y + 30}">${escape(step)}</text>`;
      }).join('')}`,
    search: `<rect class="diagram-panel" x="122" y="23" width="356" height="173" rx="12"/><rect class="node" x="144" y="45" width="312" height="36" rx="7"/>
      <circle class="motif" cx="163" cy="62" r="5"/><path class="motif" d="m167 66 5 5m43-18v19"/><text x="182" y="67" class="diagram-label">doc</text>
      <path class="guide" d="M144 113h312m-312 30h312"/><text x="160" y="107">document</text><text x="160" y="136">documentation</text><text x="160" y="166">documents</text>
      <path class="connector" d="M435 95v61m-5-5 5 5 5-5"/>`,
    rag: `<path class="connector" d="M190 108h43m-7-5 7 5-7 5m144-5h38m-7-5 7 5-7 5"/>
      <rect class="diagram-panel" x="52" y="70" width="138" height="76" rx="11"/><path class="motif" d="M86 85h21v24H86zm5 8h11m-11 7h11"/>
      <text x="121" y="128" text-anchor="middle">University docs</text>
      <rect class="node" x="234" y="64" width="136" height="88" rx="11"/><path class="motif" d="M282 102h39m-34-9 9 9-9 9m25-18-9 9 9 9"/><text x="302" y="132" text-anchor="middle">FAISS retrieval</text>
      <rect class="diagram-panel" x="410" y="70" width="138" height="76" rx="11"/><path class="motif" d="M466 87h31v17h-20l-7 5v-5h-4z"/><text x="479" y="128" text-anchor="middle">Contextual answer</text>`,
    model: `<path class="connector" d="M174 109h41m-7-5 7 5-7 5m175-5h42m-7-5 7 5-7 5"/>
      <rect class="diagram-panel" x="37" y="72" width="137" height="74" rx="11"/><path class="motif" d="M95 85h24v20H95zm0 7h24m-16-7v20"/><text x="106" y="128" text-anchor="middle">Clinical datasets</text>
      <rect class="node" x="217" y="64" width="166" height="90" rx="11"/><text x="300" y="101" text-anchor="middle">Model comparison</text><text x="300" y="124" text-anchor="middle">Regression + ML</text>
      <rect class="diagram-panel" x="427" y="72" width="136" height="74" rx="11"/><path class="motif" d="M486 86h27m-27 8h23m-23 8h15"/><text x="495" y="128" text-anchor="middle">Risk-factor analysis</text>`
  };
  const label = ['clinic', 'search'].includes(style) ? 'Conceptual product preview' : 'Conceptual workflow';
  return `<figure class="diagram diagram-${style}${heading ? ' diagram-large reveal' : ''}">
    <svg viewBox="0 0 600 220" role="img" aria-label="${escape(summary)}">${graphics[style]}</svg>
    <figcaption>${label}${heading && style === 'model' ? ' · No measured data shown' : ''}</figcaption>
  </figure>`;
}

function projectCards(prefix, items = projects) {
  return `<div class="project-grid stagger">${items.map(project => `<article class="project reveal">
    ${projectGraphic(project)}
    <div class="project-copy">
      <p class="eyebrow">${escape(project.label)}</p><h3><a href="${prefix}work/${project.slug}/">${escape(project.name)}</a></h3>
      <p>${escape(project.lede)}</p>${tags(project.stack.slice(0, 3))}
      <a class="text-link" href="${prefix}work/${project.slug}/" aria-label="Read the case study for ${escape(project.name)}">Read case study ${arrow}</a>
    </div></article>`).join('')}</div>`;
}

function contactBand(prefix) {
  return `<section class="contact-band reveal"><div><h2>Let’s connect.</h2><p>For opportunities in software development, cybersecurity, and security operations.</p></div>
    ${link('Get in touch', prefix + 'contact/', 'button primary magnetic')}</section>`;
}

function internshipCard(prefix, detailed = false) {
  const internship = profile.internship;
  return `<ol class="timeline"><li class="timeline-entry reveal">
    <p class="eyebrow"><time datetime="2026-02">February 2026</time> – <time datetime="2026-05">May 2026</time></p>
    <article class="timeline-card panel"><div><h3>${internship.role}</h3><p class="employer">${internship.employer}</p><p>${internship.summary}</p>${tags(['SBOM', 'SCA', 'Black Duck', 'Syft', 'Docker'])}</div>
    ${detailed ? `<div class="disclosures">${internship.activities.map(([title, text], index) => `<details${index === 0 ? ' open' : ''}><summary>${escape(title)}</summary><p>${escape(text)}</p></details>`).join('')}</div>` : link('View internship', prefix + 'experience/', 'text-link')}</article>
  </li></ol>`;
}

function workflow(steps, label) {
  const nodes = steps.map((step, index) => {
    const x = 300 + (index - (steps.length - 1) / 2) * 146;
    const connector = index === 0 ? '' : `<path class="connector" d="M${x - 80} 93h13m-5-4 5 4-5 4"/>`;
    return `${connector}<rect class="node" x="${x - 65}" y="58" width="130" height="70" rx="10"/><text x="${x}" y="98" text-anchor="middle">${escape(step)}</text>`;
  }).join('');
  return `<figure class="diagram diagram-large reveal">
    <svg viewBox="0 0 600 190" role="img" aria-label="${escape(label + ': ' + steps.join(', '))}">${nodes}</svg>
    <figcaption>${escape(label)}</figcaption>
    <ol class="diagram-key">${steps.map(step => `<li>${escape(step)}</li>`).join('')}</ol>
  </figure>`;
}

const socialLinks = () => profile.links.map(([label, href]) => link(label, href, 'text-link', external)).join('');

const pages = [
  {
    route: '', title: profile.name, description: profile.summary,
    content: prefix => `<div class="hero">
      <div class="hero-mesh" aria-hidden="true"></div>
      <div class="shell hero-layout">
        <div class="hero-copy">
          <p class="eyebrow intro"><span class="status-dot" aria-hidden="true"></span>MCA Cybersecurity Graduate</p>
          <h1 class="intro">Varsha <em>R A</em></h1>
          <p class="headline intro">Building intelligent applications with security at the core.</p>
          ${list(profile.roles, 'roles intro')}
          <p class="hero-summary intro">${profile.summary}</p>
          <div class="actions intro">${link('Explore my work', prefix + 'work/', 'button primary magnetic')}${link('View resume', prefix + 'resume/', 'button magnetic')}</div>
          <div class="hero-meta intro"><span>Bengaluru, India</span>${socialLinks()}</div>
        </div>
        <figure class="portrait intro"><img src="${prefix}assets/Varsha.webp" srcset="${prefix}assets/Varsha-small.webp 420w, ${prefix}assets/Varsha.webp 760w" sizes="(max-width: 680px) 215px, (max-width: 1020px) 34vw, 352px" width="760" height="1013" alt="Varsha R A in a dark blazer and white shirt" fetchpriority="high"></figure>
      </div>
    </div>
    <div class="shell">
      <dl class="stats stagger" aria-label="Career highlights">${profile.stats.map(([value, label]) => `<div class="reveal"><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>
      <section class="section">${sectionHeader('Selected work', link('View all projects', prefix + 'work/'))}${projectCards(prefix, [projects[0], projects[2]])}</section>
      <section class="section">${sectionHeader('Featured experience')}${internshipCard(prefix)}</section>
      ${contactBand(prefix)}
    </div>`
  },
  {
    route: 'work/', title: 'Selected work', description: 'Four academic projects in full stack development, document search, applied AI, and machine learning.',
    content: prefix => `<div class="shell page">${pageIntro('Work', 'Selected work', 'Four academic projects in full stack development, document search, applied AI, and machine learning.')}${projectCards(prefix)}${contactBand(prefix)}</div>`
  },
  ...projects.map((project, index) => ({
    route: `work/${project.slug}/`, title: project.name, description: project.lede,
    content: prefix => `<article class="shell page case-study">
      ${link('All projects', prefix + 'work/', 'back-link', '')}
      ${pageIntro(project.label, project.name, project.lede)}
      ${project.source ? `<div class="case-source">${link('View project on GitHub', project.source, 'text-link', external)}</div>` : ''}
      ${projectGraphic(project, true)}
      <section class="section case-layout">
        <div class="case-copy">
          <section class="reveal"><h2>Project overview</h2><p>${escape(project.lede)}</p></section>
          <section class="reveal"><h2>Problem statement</h2><p>${escape(project.problem)}</p></section>
          <section class="reveal"><h2>Technical approach</h2><p>${escape(project.approach)}</p></section>
          <section class="reveal"><h2>Outcome</h2><p>${escape(project.outcome)}</p></section>
        </div>
        <div class="panel case-facts reveal">
          <h2>Technology stack</h2>${tags(project.stack)}
          <h2>Key features</h2>${list(project.features, 'feature-list')}
          <h2>Conceptual workflow</h2><ol class="feature-list">${project.visual.steps.map(step => `<li>${escape(step)}</li>`).join('')}</ol>
        </div>
      </section>
      ${['clinic', 'search'].includes(project.visual.style) ? `<section class="section">${sectionHeader('How it works')}${workflow(project.visual.steps, 'Conceptual workflow')}</section>` : ''}
      <nav class="next-project" aria-label="Case study navigation">${link('All projects', prefix + 'work/')}${link('Next project', prefix + 'work/' + projects[(index + 1) % projects.length].slug + '/')}</nav>
    </article>`
  })),
  {
    route: 'experience/', title: 'Professional experience', description: 'Varsha’s cybersecurity internship at Alstom Transport India Ltd., February to May 2026.',
    content: prefix => `<div class="shell page">${pageIntro('Experience', 'Professional experience', 'Software supply chain security, vulnerability assessment, and open-source compliance.')}${internshipCard(prefix, true)}
      <section class="section">${sectionHeader('Software supply chain security')}${workflow(['Components & images', 'SBOM inventory', 'SCA & Docker review', 'Risk & OSS compliance'], 'Conceptual software supply chain security workflow')}
      <p class="diagram-note">Illustrates the types of activities described in the resume. It contains no internal Alstom system details.</p></section>${contactBand(prefix)}</div>`
  },
  {
    route: 'about/', title: 'About Varsha', description: profile.summary,
    content: prefix => `<div class="shell page">${pageIntro('About', 'About Varsha', profile.summary)}
      <section class="section">${sectionHeader('Technical skills')}<div class="detail-grid stagger">${profile.skills.map(([title, text]) => `<article class="panel reveal"><h3>${escape(title)}</h3><p>${escape(text)}</p></article>`).join('')}</div></section>
      <section class="section">${sectionHeader('Education')}<div class="education-grid stagger">
        <article class="panel reveal"><p class="eyebrow">October 2024 – June 2026</p><h3>Master of Computer Applications</h3><p>Cybersecurity · Chanakya University, Bangalore</p><dl class="semester-scores">${['7.29', '7.50', '8.75', '9.00'].map((score, index) => `<div><dt>Sem ${index + 1} SGPA</dt><dd>${score}</dd></div>`).join('')}</dl></article>
        <article class="panel reveal"><p class="eyebrow">2021 – 2024</p><h3>Bachelor of Computer Applications</h3><p>Srinivas Institute of Computer Science and Information Science, Mangalore</p><dl class="semester-scores"><div><dt>CGPA</dt><dd>8.02</dd></div></dl></article>
      </div></section>
      <section class="section">${sectionHeader('Languages')}<dl class="language-grid stagger">${profile.languages.map(([name, level]) => `<div class="panel reveal"><dt>${name}</dt><dd>${level}</dd></div>`).join('')}</dl></section>
      ${contactBand(prefix)}</div>`
  },
  {
    route: 'certifications/', title: 'Certifications & achievements', description: 'Certifications in cybersecurity, professional computing, and web development, and competitive hackathon participation.',
    content: prefix => `<div class="shell page">${pageIntro('Certifications', 'Certifications & achievements', 'Professional training, an academic project certification, and competitive hackathon participation.')}
      <div class="detail-grid credential-grid stagger">${profile.credentials.map(([title, text]) => `<article class="panel reveal"><h2>${escape(title)}</h2><p>${escape(text)}</p></article>`).join('')}</div>${contactBand(prefix)}</div>`
  },
  {
    route: 'resume/', title: 'Resume', description: 'View or download the public resume of Varsha R A, an MCA Cybersecurity graduate.',
    content: prefix => `<div class="shell page">${pageIntro('Resume', 'Varsha R A', 'MCA Cybersecurity graduate · Full Stack Developer · Cybersecurity Analyst · Security Operations Analyst')}
      <div class="actions resume-actions">${link('Open PDF', 'Varsha_R_A_Public_Resume.pdf', 'button magnetic', external)}
      <a class="button primary magnetic" href="Varsha_R_A_Public_Resume.pdf" download>Download PDF <span aria-hidden="true">↓</span></a></div>
      <section class="section resume-section"><h2>Resume preview</h2>
      <object class="resume-preview" data="Varsha_R_A_Public_Resume.pdf" type="application/pdf" aria-label="Varsha R A resume PDF"><p>${link('Read the resume PDF', 'Varsha_R_A_Public_Resume.pdf')}</p></object>
      <p class="diagram-note">For an HTML overview, see the ${link('experience', prefix + 'experience/', 'inline-link', '')} and ${link('education and skills', prefix + 'about/', 'inline-link', '')} pages.</p></section></div>`
  },
  {
    route: 'contact/', title: 'Contact', description: 'Connect with Varsha R A through LinkedIn or GitHub.',
    content: () => `<div class="shell page">${pageIntro('Contact', 'Let’s connect.', 'Get in touch about software development, cybersecurity, or security operations roles.')}
      <div class="detail-grid stagger">${profile.links.map(([label, href]) => `<article class="panel reveal"><h2>${label}</h2><p>${label === 'LinkedIn' ? 'Message Varsha about opportunities or collaboration.' : 'Explore Varsha’s public GitHub profile.'}</p>${link(label === 'LinkedIn' ? 'Message on LinkedIn' : 'View GitHub profile', href, 'text-link', external)}</article>`).join('')}</div></div>`
  }
];

for (const page of pages) {
  const file = resolve(output, page.route, 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, wrap(page));
}
await writeFile(resolve(output, '.nojekyll'), '');
if (output !== root) {
  const assets = ['styles.css', 'portfolio.js', 'assets/favicon.svg', 'assets/Varsha.webp', 'assets/Varsha-small.webp', 'resume/Varsha_R_A_Public_Resume.pdf'];
  for (const path of assets) {
    const destination = resolve(output, path);
    await mkdir(dirname(destination), { recursive: true });
    await copyFile(resolve(root, path), destination);
  }
}
console.log(`Generated ${pages.length} pages in ${output}`);
