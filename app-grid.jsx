// app-grid.jsx: the home page. Levra's style. PROFILE (links, resume) comes from components.jsx.
// The project text here is written for this page; each project's longer page is project.html?slug=<slug>.
const { useState: gS } = React;

const mailTo = PROFILE.email.replace("mailto:", "");
const page = (slug) => `project.html?slug=${slug}`;

function Chips({ items }) {
  return <div className="chips">{items.map((x) => <span key={x}>{x}</span>)}</div>;
}

const NAV = [["levra", "Levra"], ["easybillsplitting", "EasyBillSplitting"], ["sideplaza", "SidePlaza"], ["pocketmmt", "Pocket MMT"], ["photolog", "PhotoLog"], ["scratch", "Scratch Paper"]];

function TopBar() {
  // highlights the project(s) crossing a line 40% down the window
  const [active, setActive] = gS([]);
  React.useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.4;
      setActive(NAV.filter(([id]) => {
        const el = document.getElementById(id);
        if (!el) return false;
        const r = el.getBoundingClientRect();
        return r.top <= line && r.bottom > line;
      }).map(([id]) => id));
    };
    update();
    const late = setTimeout(update, 1200); // images and fonts shift the layout after first paint
    window.addEventListener("load", update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { clearTimeout(late); window.removeEventListener("load", update); window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  return (
    <div className="topbar"><div className="wrap">
      <nav>
        <a className="navlink" href="#contact">Contact</a>
        <div className="pills" aria-label="Projects">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active.includes(id) ? "pill on" : "pill"}>{label}</a>
          ))}
        </div>
        <a className="btn" href={PROFILE.resume} style={{ justifySelf: "end" }}>Resume</a>
      </nav>
    </div></div>
  );
}

function Hero() {
  return (
    <div className="wrap">
      <header className="hero">
        <div>
          <h1>Akash Saha</h1>
          <p className="lede">Computer science student at Rutgers, graduating December 2026, and a sergeant in the U.S. Army Reserve.</p>
          <div className="row">
            <a className="btn" href="#projects">See my projects</a>
            <a className="btn soft" href={PROFILE.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="btn soft" href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
        <div className="portrait"><img src="me.jpg" alt="Akash Saha" /></div>
      </header>
    </div>
  );
}

function Projects() {
  return (
    <div id="projects">
      <div id="levra" className="th th-lev"><section className="wrap feature flip">
        <div className="text">
          <div className="meta">iPhone app, 2026</div>
          <h2 className="brand"><img src="levrapics/levra-icon.svg" alt="" />Levra</h2>
          <p>Type your workout in plain English. Levra turns it into logged lifts, cardio, and body weight.</p>
          <Chips items={["Swift", "SwiftUI", "Flask", "PostgreSQL"]} />
          <div className="row">
            <a className="btn" href={page("gymllm")}>How it works</a>
            <a className="btn soft" href="https://levraapp.com/" target="_blank" rel="noreferrer">levraapp.com</a>
          </div>
        </div>
        <div className="phone"><video src="levrapics/levra-clip.mp4" poster="levrapics/levra-poster.png" autoPlay muted loop playsInline /></div>
      </section></div>

      <div id="easybillsplitting" className="th th-ebs"><section className="wrap feature">
        <div className="text">
          <div className="meta">iPhone and web app, 2026</div>
          <h2 className="brand"><img src="easybillsplittingpics/page-icon.png" alt="" />EasyBillSplitting</h2>
          <p>Scan the receipt, hand out the items, and see who owes what. No accounts.</p>
          <Chips items={["React", "Capacitor", "Swift", "Tesseract.js"]} />
          <div className="row">
            <a className="btn" href={page("easybillsplitting")}>How it works</a>
            <a className="btn soft" href="https://apps.apple.com/us/app/easybillsplitting/id6832764218" target="_blank" rel="noreferrer">App Store</a>
            <a className="btn soft" href="https://www.easybillsplitting.com" target="_blank" rel="noreferrer">Website</a>
          </div>
        </div>
        <div className="phone"><video src="easybillsplittingpics/page-assign.mp4" poster="easybillsplittingpics/page-poster.jpg" autoPlay muted loop playsInline preload="metadata" /></div>
      </section></div>

      <div id="sideplaza" className="th th-sp"><section className="wrap feature wide">
        <div className="text">
          <div className="meta">Web and Windows app, 2026</div>
          <h2 className="brand"><img src="everythingapp pics/page-icon.svg" alt="" />SidePlaza</h2>
          <p>Planning, focus timers, notes, and stats in one place.</p>
          <Chips items={["Tauri", "React", "TypeScript", "Supabase"]} />
          <div className="row">
            <a className="btn" href={page("everythingapp")}>How it works</a>
            <a className="btn soft" href="https://sideplaza.com/" target="_blank" rel="noreferrer">sideplaza.com</a>
          </div>
        </div>
        <div className="window"><video src="everythingapp pics/home-drag.mp4" poster="everythingapp pics/page-poster.jpg" autoPlay muted loop playsInline preload="metadata" /></div>
      </section></div>

      <div id="pocketmmt" className="th th-mmt"><section className="wrap feature wide">
        <div className="text">
          <div className="meta">Web app, 2026</div>
          <h2 className="brand"><img src="pocketmmtpics/page-icon.svg" alt="" />Pocket MMT</h2>
          <p>A muscle testing study reference for PT and OT students, with anatomy that moves in 3D.</p>
          <Chips items={["React", "TypeScript", "Three.js", "Python"]} />
          <div className="row">
            <a className="btn" href={page("pocketmmt")}>How it works</a>
            <a className="btn soft" href="https://pocket-mmt.vercel.app" target="_blank" rel="noreferrer">pocket-mmt.vercel.app</a>
          </div>
        </div>
        <div className="window"><video src="pocketmmtpics/pocketmmt.mp4" poster="pocketmmtpics/pocketmmt-poster.jpg" autoPlay muted loop playsInline preload="metadata" /></div>
      </section></div>

      <div className="th-after"><div className="wrap">
        <section className="small">
          <div id="photolog" className="card th-pl">
            <h3 className="brand"><img src="photologanalyticspics/page-icon.svg" alt="" />PhotoLog Analytics</h3>
            <p>Turns a Google Takeout export into charts of when you take photos and videos, and flags the unusually busy days.</p>
            <div className="links"><a href={page("photolog")}>Read more</a><a href="https://photolog-analytics.onrender.com" target="_blank" rel="noreferrer">Live demo</a></div>
          </div>
          <div id="scratch" className="card th-sc">
            <h3 className="brand"><img src="scratchpaperpics/page-icon.png" alt="" />Scratch Paper</h3>
            <p>A Chrome extension notepad with pages, folders, and six colour themes.</p>
            <div className="links"><a href={page("scratch")}>Read more</a><a href="https://chromewebstore.google.com/detail/scratch-paper/omlgcphcnbplaaiolgnpkdhdkgkjedel" target="_blank" rel="noreferrer">Chrome Web Store</a></div>
          </div>
        </section>
      </div></div>
    </div>
  );
}

function Contact() {
  const [copied, setCopied] = gS(false);
  const copy = () => navigator.clipboard.writeText(mailTo).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1800); });
  return (
    <div className="wrap">
      <section id="contact" className="close">
        <h2>Get in touch.</h2>
        <div className="row">
          <button className="btn" onClick={copy}>{copied ? "Copied" : "Copy email"}</button>
          <a className="btn soft" href={PROFILE.github} target="_blank" rel="noreferrer">GitHub</a>
          <a className="btn soft" href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="btn soft" href={PROFILE.resume}>Resume</a>
        </div>
      </section>
      <footer><span>© Akash Saha, 2026</span><span>{PROFILE.location}</span></footer>
    </div>
  );
}

function GApp() {
  // EasyBillSplitting's font, same as its project page
  React.useEffect(() => {
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = "https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600,700&display=swap";
    document.head.appendChild(l);
  }, []);
  return (
    <React.Fragment>
      <TopBar />
      <Hero />
      <Projects />
      <Contact />
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById("app")).render(<GApp />);
