const content = {"experience": "<h2 id=\"detail-heading\">Experience.</h2><h3>EDU-REVO | Full-time Volunteer</h3><p>EdTech &amp; skill development | Jun 2022 – Oct 2026</p><details class=\"record\" open><summary>Chief Marketing Officer<small>Jun 2024 – Oct 2026</small></summary><p>Coordinated statewide publicity and built a student community spanning government engineering colleges across Kerala.</p></details><details class=\"record\" open><summary>Assistant Chief Executive Officer<small>Oct 2023 – Jun 2024</small></summary><p>Managed a 12-member team and overall operations; bridged technical development and implementation, including Smart CRM initiatives.</p></details><details class=\"record\" open><summary>Video Production Team Lead<small>Jun 2022 – Oct 2023</small></summary><p>Coordinated production tasks, monitored workflows and supported timely content delivery and smooth operations.</p></details>", "technical-stack": "<h2 id=\"detail-heading\">Technical Stack.</h2><h3>CAD &amp; CAE</h3><ul><li>Fusion 360 — Intermediate</li><li>Creo — Intermediate</li><li>AutoCAD — Intermediate</li><li>ANSYS — Beginner</li></ul><h3>Multidisciplinary tools</h3><p>Arduino, embedded systems, n8n, AI-assisted development and basic C++, JavaScript, Python and HTML.</p>", "skill-set": "<h2 id=\"detail-heading\">Skill Set.</h2><h3>Mechanical Design</h3><ul><li>2D drafting &amp; 3D modelling</li><li>Parametric modelling</li><li>Assembly design</li><li>Sheet metal &amp; surface modelling</li><li>Reverse engineering</li><li>Engineering drawings</li></ul><h3>Engineering Analysis</h3><ul><li>FEA</li><li>Load &amp; stability analysis</li><li>Tolerances &amp; fits</li><li>Design optimisation</li></ul><h3>Product Development</h3><ul><li>Rapid prototyping</li><li>DFM &amp; DFA</li><li>Design validation</li><li>BOM &amp; cost estimation</li></ul><h3>Manufacturing Knowledge</h3><ul><li>3D printing</li><li>CNC &amp; conventional machining</li><li>Welding &amp; fabrication</li></ul><h3>Multidisciplinary Skills</h3><ul><li>Robotics &amp; automation</li><li>Arduino &amp; embedded systems</li><li>Electronics &amp; IoT</li><li>Hardware–software integration</li><li>System architecture</li></ul><h3>Professional Skills</h3><ul><li>Project coordination</li><li>Team management</li><li>Requirement analysis</li><li>Technical documentation</li></ul>", "education": "<h2 id=\"detail-heading\">Education.</h2><h3>B.Tech – Mechanical Engineering</h3><p>Government Engineering College, Kozhikode<br>2020–2024<br>CGPA: 7.0</p><h3>Languages</h3><p>Malayalam — Native<br>English — Working proficiency<br>Hindi &amp; Tamil — Basic conversational</p>"};
const html = document.documentElement;

const storedTheme = (() => {
  try {
    return localStorage.getItem('portfolio-theme');
  } catch {
    return null;
  }
})();

const initialTheme =
  storedTheme === 'dark' || storedTheme === 'light'
    ? storedTheme
    : 'light';

function setTheme(theme) {
  html.dataset.theme = theme;

  document.querySelectorAll('.theme-toggle').forEach(button => {
    button.textContent = theme === 'light' ? '☾' : '☀';
    button.setAttribute(
      'aria-label',
      `Switch to ${theme === 'light' ? 'dark' : 'light'} theme`
    );
  });

  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) {
    themeColor.content = theme === 'light' ? '#ffffff' : '#050a15';
  }

  try {
    localStorage.setItem('portfolio-theme', theme);
  } catch {}
}

setTheme(initialTheme);

document.querySelectorAll('.theme-toggle').forEach(button => {
  button.addEventListener('click', () => {
    setTheme(html.dataset.theme === 'light' ? 'dark' : 'light');
  });
});

// ----------------------------------------------------
// MOBILE MENU
// ----------------------------------------------------

const menu = document.querySelector('#mobile-menu');
const menuButton = document.querySelector('.menu-toggle');

if (menu && menuButton) {
  menuButton.addEventListener('click', () => {
    menu.hidden = !menu.hidden;
    menuButton.setAttribute('aria-expanded', String(!menu.hidden));
    menuButton.textContent = menu.hidden ? '☰' : '×';
  });

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menu.hidden = true;
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.textContent = '☰';
    });
  });
}

// ----------------------------------------------------
// DETAIL PAGES — BROWSER BACK / FORWARD SUPPORT
// ----------------------------------------------------

const overlay = document.querySelector('#detail-overlay');
const detailBody = document.querySelector('#detail-body');
const closeButton = document.querySelector('#detail-close');

const detailKeys = new Set(Object.keys(content));
const detailPrefix = '#';

function detailFromLocation() {
  const key = decodeURIComponent(window.location.hash.slice(1));
  return detailKeys.has(key) ? key : null;
}

let previousScroll = 0;
let activeDetail = null;
function renderDetail(key) {
  if (!overlay || !detailBody || !closeButton) return;
  if (key && content[key]) {
    if (activeDetail === key) return;
    if (!activeDetail) previousScroll = window.scrollY;
    activeDetail = key;
    detailBody.innerHTML = content[key];
    overlay.hidden = false;
    document.body.classList.add('detail-active');
    window.scrollTo({top:0, behavior:'instant'});
    closeButton.focus({preventScroll:true});
  } else if (activeDetail) {
    activeDetail = null;
    overlay.hidden = true;
    document.body.classList.remove('detail-active');
    window.scrollTo({top:previousScroll, behavior:'instant'});
  }
}

function syncDetailWithLocation() {
  renderDetail(detailFromLocation());
}

// Open a detail page and create a browser history entry.
function openDetail(key) {
  if (!detailKeys.has(key)) return;

  if (detailFromLocation() === key) {
    renderDetail(key);
    return;
  }

  const url = new URL(window.location.href);
  url.hash = key;

  window.history.pushState(
    { portfolioDetail: key },
    '',
    url
  );

  renderDetail(key);
}

// Close the detail page.
// If opened from the portfolio, Back returns to the previous state.
function closeDetail() {
  if (!overlay || overlay.hidden) return;

  if (window.history.state?.portfolioDetail) {
    window.history.back();
  } else {
    const url = new URL(window.location.href);
    url.hash = 'about';

    window.history.replaceState(null, '', url);
    renderDetail(null);
  }
}

// Clicking an About Me shortcut opens its detail page.
document.querySelectorAll('[data-open]').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    openDetail(link.dataset.open);
  });
});

// Close button.
if (closeButton) {
  closeButton.addEventListener('click', closeDetail);
}

// Escape key closes the detail page.
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && overlay && !overlay.hidden) {
    closeDetail();
  }
});

// Native browser Back and Forward navigation.
window.addEventListener('popstate', syncDetailWithLocation);
window.addEventListener('hashchange', syncDetailWithLocation);

// Support direct links and page refreshes, e.g. #technical-stack.
syncDetailWithLocation();

// ----------------------------------------------------
// PROJECT CAROUSEL
const track=document.querySelector('#project-track');
if(track){
 const cards=[...track.children], dots=document.querySelector('.project-dots');
 const key='portfolio-project-index'; let active=0;
 const target=i=>track.scrollLeft+cards[i].getBoundingClientRect().left-track.getBoundingClientRect().left-(track.clientWidth-cards[i].offsetWidth)/2;
 const go=(i,behavior='smooth')=>{i=Math.max(0,Math.min(cards.length-1,i));track.scrollTo({left:target(i),behavior});};
 cards.forEach((c,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Show project '+(i+1));b.onclick=()=>go(i);dots.append(b);c.querySelector('.project-expand').addEventListener('click',()=>{try{sessionStorage.setItem(key,String(i));sessionStorage.setItem('portfolio-project-position',String(window.scrollY))}catch(e){}});});
 function update(){active=cards.reduce((best,c,i)=>Math.abs(target(i)-track.scrollLeft)<Math.abs(target(best)-track.scrollLeft)?i:best,0);[...dots.children].forEach((b,i)=>b.setAttribute('aria-current',i===active?'true':'false'));}
 function restore(){let i=0;try{i=Number(sessionStorage.getItem(key))||0}catch(e){};go(i,'instant');update();}
 track.addEventListener('scroll',update,{passive:true});track.addEventListener('keydown',e=>{if(e.target===track&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();go(active+(e.key==='ArrowRight'?1:-1))}});
 function restoreReturn(){
  restore();
  let returning=false, y=0;
  try{returning=sessionStorage.getItem('portfolio-project-return')==='1';y=Number(sessionStorage.getItem('portfolio-project-position'));}catch(e){}
  if(!returning)return;
  document.documentElement.classList.add('project-return');
  history.scrollRestoration='manual';
  window.scrollTo({top:Number.isFinite(y)?y:document.querySelector('#projects').offsetTop,behavior:'instant'});
  requestAnimationFrame(()=>{restore();window.scrollTo({top:y,behavior:'instant'});document.documentElement.classList.remove('project-return');try{sessionStorage.removeItem('portfolio-project-return')}catch(e){};history.scrollRestoration='auto';});
 }
 window.addEventListener('pageshow',restoreReturn);restoreReturn();
}
// ----------------------------------------------------
// CONTACT FORM
// ----------------------------------------------------

const contactForm = document.querySelector('#contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', event => {
    event.preventDefault();

    const data = new FormData(event.currentTarget);

    const subject = encodeURIComponent(
      'Portfolio enquiry from ' + data.get('name')
    );

    const message = encodeURIComponent(
      `Name: ${data.get('name')}
Email: ${data.get('email')}
Contact: ${data.get('contact')}

${data.get('message')}`
    );

    window.location.href = `mailto:muhdyasinp@gmail.com?subject=${subject}&body=${message}`;
  });
}

// ----------------------------------------------------
// FAVICON SYNCHRONIZATION
// ----------------------------------------------------

(function () {
  const icon = document.getElementById('site-favicon');
  if (!icon) return;

  function syncFavicon() {
    icon.href =
      document.documentElement.getAttribute('data-theme') === 'dark'
        ? 'assets/logo-dark.png'
        : 'assets/logo-light.png';
  }

  new MutationObserver(syncFavicon).observe(
    document.documentElement,
    {
      attributes: true,
      attributeFilter: ['data-theme']
    }
  );

  syncFavicon();
})();



// Temporarily disable all project Explore buttons
document.addEventListener("click", function (event) {
    if (event.target.closest(".project-expand")) {
        event.preventDefault();
        event.stopImmediatePropagation();
    }
}, true);