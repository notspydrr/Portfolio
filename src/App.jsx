import { useCallback, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Aperture,
  Camera,
  Clapperboard,
  Mail,
  MessageCircle,
  Network,
  PanelsTopLeft,
  Play,
  WandSparkles,
  Zap,
  Palette,
  MonitorPlay,
  Layers3,
  CircleDot,
} from "lucide-react";
import { siteConfig } from "./data/siteConfig.js";
import { projects } from "./data/projects.js";
import Loader from "./components/Loader.jsx";
import Navbar from "./components/Navbar.jsx";
import SectionIntro from "./components/SectionIntro.jsx";
import ProjectCard from "./components/ProjectCard.jsx";
import VideoModal from "./components/VideoModal.jsx";

const filters = ["ALL", "CINEMATIC", "GAMING", "COMMERCIAL", "REELS", "MOTION GRAPHICS"];
const services = [
  { number: "01", title: "CINEMATIC VIDEO EDITING", copy: "A clear point of view, shaped through pacing, story and image.", icon: Clapperboard },
  { number: "02", title: "SHORT-FORM CONTENT", copy: "Thoughtful, energetic edits made for the vertical frame.", icon: Zap },
  { number: "03", title: "GAMING MONTAGES", copy: "Rhythm, impact and a strong sense of play in every sequence.", icon: MonitorPlay },
  { number: "04", title: "COLOR GRADING", copy: "A considered visual tone, from natural correction to a full look.", icon: Palette },
  { number: "05", title: "MOTION GRAPHICS", copy: "Expressive titles and graphic details with a reason to move.", icon: WandSparkles },
  { number: "06", title: "COMMERCIAL EDITING", copy: "Focused brand stories built to make the message feel memorable.", icon: Aperture },
];
const process = [
  { number: "01", title: "UNDERSTAND", copy: "We get clear on the idea, audience, references and the feeling the finished piece should leave behind." },
  { number: "02", title: "CREATE", copy: "The footage becomes a story. Structure, pace and visual rhythm find their place in the cut." },
  { number: "03", title: "REFINE", copy: "Color, sound and small motion details bring cohesion and intent to every frame." },
  { number: "04", title: "DELIVER", copy: "A careful final check, then polished exports prepared for the places they need to live." },
];
const tools = [
  { name: "Premiere Pro", family: "ADOBE", code: "Pr", hue: "#b796ff" },
  { name: "After Effects", family: "ADOBE", code: "Ae", hue: "#b796ff" },
  { name: "DaVinci Resolve", family: "BLACKMAGIC", code: "DR", hue: "#ffb35c" },
  { name: "Photoshop", family: "ADOBE", code: "Ps", hue: "#91c7ff" },
  { name: "CapCut", family: "BYTEDANCE", code: "Cc", hue: "#eeeeee" },
];
const socialCatalog = [
  ["instagram", "Instagram", Camera],
  ["youtube", "YouTube", Clapperboard],
  ["behance", "Behance", PanelsTopLeft],
  ["linkedin", "LinkedIn", Network],
  ["whatsapp", "WhatsApp", MessageCircle],
];

function Reveal({ children, className = "", delay = 0, ...props }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

function MagneticLink({ href, children, className = "", external = false }) {
  return (
    <motion.a
      href={href}
      className={className}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
    >
      {children}
    </motion.a>
  );
}

function App() {
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("ALL");
  const [activeVideo, setActiveVideo] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", type: "", budget: "", message: "" });
  const [formError, setFormError] = useState("");
  const [formStatus, setFormStatus] = useState("");
  const visibleProjects = useMemo(
    () => category === "ALL" ? projects : projects.filter((project) => project.category === category),
    [category],
  );
  const finishLoading = useCallback(() => setLoading(false), []);
  const openShowreel = () => setActiveVideo({
    id: null,
    title: "THE ART OF THE CUT",
    categoryLabel: "SHOWREEL",
    description: "A collection of moments, movements and stories brought together through the art of editing.",
    videoUrl: siteConfig.showreelVideo,
    poster: siteConfig.showreelPoster,
  });
  const socialLinks = socialCatalog
    .map(([key, label, Icon]) => ({ key, label, Icon, url: siteConfig.socialLinks[key] }))
    .filter((social) => social.url && (social.url.startsWith("https://") || social.url.startsWith("http://")));

  const handleFormChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    setFormError("");
    setFormStatus("");
  };

  const submitContact = (event) => {
    event.preventDefault();
    const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
    if (!form.name.trim() || !form.message.trim()) {
      setFormError("Please add your name and a short project note.");
      return;
    }
    if (!emailIsValid) {
      setFormError("Add a valid email address so the reply can find you.");
      return;
    }
    const subject = "Project enquiry — " + form.name.trim();
    const details = [
      "Name: " + form.name.trim(),
      "Email: " + form.email.trim(),
      "Project type: " + (form.type || "Not selected"),
      "Budget: " + (form.budget || "Not selected"),
      "",
      form.message.trim(),
    ].join("\n");
    const mailto = "mailto:" + siteConfig.contactEmail +
      "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(details);
    window.location.href = mailto;
    setFormStatus("Your email app should open with the project details ready to send.");
  };

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <AnimatePresence>{loading && <Loader onComplete={finishLoading} initials={siteConfig.initials} />}</AnimatePresence>
      <Navbar brand={siteConfig.brandName} initials={siteConfig.initials} />
      <main id="main-content">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero__image" style={{ backgroundImage: "url(" + siteConfig.heroArtwork + ")" }} />
          <div className="hero__veil" />
          <div className="hero__orange-light" />
          <div className="hero__content page-gutter">
            <motion.div
              className="hero__eyebrow eyebrow mono"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: loading ? 0 : 1, y: loading ? 12 : 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <span className="eyebrow__dot" />
              {siteConfig.heroEyebrow}
            </motion.div>
            <h1 id="hero-title" className="hero__title">
              {siteConfig.heroLines.map((line, index) => (
                <motion.span
                  className={index === 2 ? "hero__line hero__line--accent" : "hero__line"}
                  key={line}
                  initial={{ opacity: 0, y: 54, filter: "blur(10px)" }}
                  animate={{ opacity: loading ? 0 : 1, y: loading ? 54 : 0, filter: loading ? "blur(10px)" : "blur(0px)" }}
                  transition={{ duration: 0.85, delay: 0.16 + index * 0.12, ease: [0.22, 1, 0.36, 1] }}
                >
                  {line}
                </motion.span>
              ))}
            </h1>
            <motion.div
              className="hero__bottom"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: loading ? 0 : 1, y: loading ? 18 : 0 }}
              transition={{ duration: 0.65, delay: 0.57 }}
            >
              <p>{siteConfig.heroDescription}</p>
              <div className="hero__actions">
                <MagneticLink href="#work" className="button button--light">EXPLORE MY WORK <ArrowDownRight size={17} /></MagneticLink>
                <MagneticLink href="#contact" className="text-link">LET’S COLLABORATE <ArrowUpRight size={15} /></MagneticLink>
              </div>
            </motion.div>
          <div className="hero__coordinates mono"><span>INDEPENDENT / YOUR AVAILABILITY</span><span>YOUR LOCATION / WORKING REGION</span></div>
          </div>
          <a href="#work" className="hero__scroll mono"><span>SCROLL TO EXPLORE</span><span className="hero__scroll-line"><ArrowDown size={13} /></span></a>
          <span className="hero__frame-mark hero__frame-mark--one" />
          <span className="hero__frame-mark hero__frame-mark--two" />
        </section>

        <section className="work-section section-pad" id="work">
          <div className="page-gutter">
            <SectionIntro index="01" eyebrow="A FEW THINGS IN MOTION" title={<>SELECTED WORK<span className="accent">.</span></>} detail="Every frame has a story. Here are a few directions, experiments and placeholders for the work that’s yours." />
            <div className="work-toolbar">
              <p className="work-toolbar__count mono"><span>06</span> PROJECT STUDIES / EDITABLE PLACEHOLDERS</p>
              <div className="filters" role="group" aria-label="Filter projects by category">
                {filters.map((filter) => (
                  <button
                    className={category === filter ? "filter-chip is-active" : "filter-chip"}
                    type="button"
                    onClick={() => setCategory(filter)}
                    key={filter}
                    aria-pressed={category === filter}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>
            <motion.div layout className="project-grid">
              <AnimatePresence mode="popLayout">
                {visibleProjects.map((project, index) => (
                  <ProjectCard key={project.id} project={project} index={index} onOpen={setActiveVideo} />
                ))}
              </AnimatePresence>
            </motion.div>
            <Reveal className="work-footnote">
              <span className="work-footnote__line" />
              <span className="mono">THESE ARE VISUAL PLACEHOLDERS — YOUR WORK GOES HERE.</span>
              <span className="work-footnote__line" />
            </Reveal>
          </div>
        </section>

        <section className="showreel-section" aria-labelledby="showreel-title">
          <div className="showreel-section__grid" />
          <div className="page-gutter showreel-section__inner">
            <div className="showreel-section__heading">
              <Reveal>
                <span className="eyebrow mono"><span className="eyebrow__dot" />A SHORT INTRODUCTION</span>
                <h2 id="showreel-title">THE ART<br />OF THE <em>CUT.</em></h2>
              </Reveal>
              <Reveal delay={0.12}>
                <p>A collection of moments, movements and stories brought together through the art of editing.</p>
                <span className="showreel-section__duration mono">SHOWREEL / VIDEO PLACEHOLDER</span>
              </Reveal>
            </div>
            <Reveal className="showreel-frame" delay={0.15}>
              <button type="button" className="showreel-frame__button" onClick={openShowreel} aria-label="Open the showreel preview">
                <img src={siteConfig.showreelPoster} alt="Abstract cinematic showreel poster placeholder" loading="lazy" width="1600" height="900" />
                <div className="showreel-frame__scrim" />
                <div className="showreel-frame__play"><Play size={17} fill="currentColor" /><span>PLAY SHOWREEL</span></div>
                <span className="showreel-frame__corner showreel-frame__corner--left" />
                <span className="showreel-frame__corner showreel-frame__corner--right" />
                <span className="showreel-frame__bottom mono"><span>F/F — MOTION PICTURE</span><span>00:00 / —</span></span>
              </button>
            </Reveal>
          </div>
        </section>

        <section className="about-section section-pad" id="about">
          <div className="page-gutter">
            <SectionIntro index="02" eyebrow="THE PERSON BEHIND THE PLAYHEAD" title={<>BEHIND THE<br />FRAMES<span className="accent">.</span></>} detail="" />
            <div className="about-grid">
              <Reveal className="about-portrait">
                <div className="about-portrait__frame">
                  <img src={siteConfig.profileImage} alt="Replace with a portrait of the video editor" loading="lazy" width="750" height="950" />
                  <span className="about-portrait__label mono">PORTRAIT / PLACEHOLDER</span>
                  <span className="about-portrait__index mono">F—001</span>
                </div>
                <div className="about-portrait__stamp"><span>EDITED<br />WITH<br />INTENTION</span><CircleDot size={18} /></div>
              </Reveal>
              <div className="about-copy">
                <Reveal>
                  <span className="eyebrow mono">A LITTLE ABOUT THE EDITOR</span>
                  <h3>Hello, I’m <span className="about-name">{siteConfig.editorName}.</span></h3>
                  <p className="about-copy__lead">I’m a video editor drawn to the moment a collection of images becomes a feeling.</p>
                  <p>I work across cinematic storytelling, fast-moving short-form and expressive motion. I believe a strong edit gives every frame a purpose, and knows when to let a moment breathe.</p>
                  <p className="about-copy__note">This introduction is editable placeholder copy. Replace it with your own story, perspective and the kind of projects you love to make.</p>
                </Reveal>
                <Reveal className="about-stats" delay={0.12}>
                  <div><span className="about-stats__value">ADD YOUR YEARS</span><span className="about-stats__label mono">YEARS EDITING</span></div>
                  <div><span className="about-stats__value">ADD YOUR COUNT</span><span className="about-stats__label mono">PROJECTS COMPLETED</span></div>
                </Reveal>
                <Reveal className="about-tool-list" delay={0.18}>
                  <span className="eyebrow mono">TOOLS IN THE EDIT SUITE</span>
                  <div className="tool-inline">{tools.map((tool) => <span key={tool.code}>{tool.name}</span>)}</div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section className="services-section section-pad" id="services">
          <div className="page-gutter">
            <SectionIntro index="03" eyebrow="WHAT I CAN BRING TO YOUR PROJECT" title={<>MADE TO<br /><span className="muted">MOVE</span> YOU<span className="accent">.</span></>} detail="A flexible set of services, shaped around the story you need to tell." />
            <div className="services-grid">
              {services.map(({ number, title, copy, icon: Icon }, index) => (
                <Reveal key={number} className="service-card" delay={index % 3 * 0.06}>
                  <div className="service-card__top"><span className="mono">{number}</span><Icon size={20} strokeWidth={1.45} /></div>
                  <div><h3>{title}</h3><p>{copy}</p></div>
                  <span className="service-card__corner"><ArrowUpRight size={17} /></span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="process-section section-pad">
          <div className="page-gutter">
            <SectionIntro index="04" eyebrow="A CLEAR PATH FROM FOOTAGE TO FINAL CUT" title={<>FROM RAW<br />TO REMARKABLE<span className="accent">.</span></>} detail="" />
            <div className="process-intro">
              <p>A considered process leaves space for the unexpected while keeping every decision connected to the story.</p>
              <span className="process-intro__notation mono">PROCESS / 04 STAGES</span>
            </div>
            <div className="process-track">
              <span className="process-track__line" />
              {process.map((step, index) => (
                <Reveal className="process-step" key={step.number} delay={index * 0.08}>
                  <span className="process-step__node">{index === process.length - 1 ? <ArrowUpRight size={15} /> : <span />}</span>
                  <span className="process-step__number mono">{step.number} / STEP</span>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="tools-section section-pad" aria-labelledby="tools-heading">
          <div className="page-gutter">
            <div className="tools-heading-row">
              <div>
                <span className="eyebrow mono">THE TOOLS, IN SERVICE OF THE STORY</span>
                <h2 id="tools-heading">IN THE <span className="muted">TOOLKIT</span><span className="accent">.</span></h2>
              </div>
              <p>Software is just the beginning. The right tool is the one that helps an idea come through clearly.</p>
            </div>
            <div className="tools-grid">
              {tools.map((tool, index) => (
                <Reveal className="tool-card" key={tool.code} delay={index * 0.05}>
                  <span className="tool-card__code" style={{ "--tool-hue": tool.hue }}>{tool.code}</span>
                  <span className="tool-card__name">{tool.name}</span>
                  <span className="tool-card__family mono">{tool.family}</span>
                  <span className="tool-card__ornament"><Layers3 size={19} strokeWidth={1.2} /></span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-section__glow" />
          <div className="page-gutter">
            <SectionIntro index="05" eyebrow="YOUR NEXT IDEA STARTS HERE" title={<>HAVE A STORY?<br /><span className="contact-title-light">LET’S CREATE IT</span><span className="accent">.</span></>} detail="" light />
            <div className="contact-grid">
              <div className="contact-copy">
                <Reveal>
                  <p>Have a brief, a half-formed idea, or just a question? Tell me a little about it and we’ll start there.</p>
                  <MagneticLink href={"mailto:" + siteConfig.contactEmail} className="contact-email">
                    <Mail size={17} />{siteConfig.contactEmail}<ArrowUpRight size={16} />
                  </MagneticLink>
                </Reveal>
                <Reveal className="contact-socials" delay={0.12}>
                  <span className="eyebrow mono">ELSEWHERE, ON THE INTERNET</span>
                  {socialLinks.length ? (
                    <div className="contact-socials__links">
                      {socialLinks.map(({ key, label, Icon, url }) => (
                        <a key={key} href={url} target="_blank" rel="noreferrer" aria-label={label}><Icon size={18} /><span>{label}</span><ArrowUpRight size={12} /></a>
                      ))}
                    </div>
                  ) : (
                    <p className="contact-socials__empty">Add your profile links in <code>src/data/siteConfig.js</code> to display them here.</p>
                  )}
                </Reveal>
              </div>
              <Reveal className="contact-form-wrap" delay={0.1}>
                <form className="contact-form" onSubmit={submitContact} noValidate>
                  <div className="contact-form__heading"><span className="eyebrow mono">TELL ME ABOUT YOUR PROJECT</span><span className="mono">F/F — INQUIRY 001</span></div>
                  <div className="form-row">
                    <label><span>YOUR NAME <b>*</b></span><input name="name" value={form.name} onChange={handleFormChange} autoComplete="name" placeholder="Name" /></label>
                    <label><span>EMAIL ADDRESS <b>*</b></span><input type="email" name="email" value={form.email} onChange={handleFormChange} autoComplete="email" placeholder="you@example.com" /></label>
                  </div>
                  <div className="form-row">
                    <label><span>PROJECT TYPE</span><select name="type" value={form.type} onChange={handleFormChange}><option value="">Choose a direction</option><option>Cinematic video</option><option>Short-form content</option><option>Gaming montage</option><option>Color grading</option><option>Motion graphics</option><option>Commercial edit</option><option>Something else</option></select></label>
                    <label><span>BUDGET RANGE <i>OPTIONAL</i></span><select name="budget" value={form.budget} onChange={handleFormChange}><option value="">Prefer to discuss</option><option>Under $500</option><option>$500 – $1,500</option><option>$1,500 – $5,000</option><option>$5,000+</option></select></label>
                  </div>
                  <label className="form-message"><span>A LITTLE ABOUT THE PROJECT <b>*</b></span><textarea name="message" value={form.message} onChange={handleFormChange} rows="3" placeholder="The idea, the feeling, the deadline — whatever you know so far." /></label>
                  {formError && <p className="form-feedback form-feedback--error" role="alert">{formError}</p>}
                  {formStatus && <p className="form-feedback form-feedback--success" role="status">{formStatus}</p>}
                  <div className="contact-form__footer">
                    <span className="mono">* REQUIRED FIELDS / OPENS YOUR EMAIL APP</span>
                    <button className="button button--orange" type="submit">SEND AN ENQUIRY <ArrowUpRight size={16} /></button>
                  </div>
                </form>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="page-gutter">
          <div className="footer-main">
            <div>
              <a href="#home" className="brand footer__brand"><span className="brand__mark">{siteConfig.initials}</span><span className="brand__name">{siteConfig.brandName}</span></a>
              <p className="footer__tagline">An independent video editor shaping stories, one frame at a time.</p>
              <span className="footer__craft mono">CRAFTED FRAME BY FRAME.</span>
            </div>
            <div className="footer__nav-wrap">
              <span className="eyebrow mono">EXPLORE</span>
              <div className="footer__nav">{[["Work", "work"], ["About", "about"], ["Services", "services"], ["Contact", "contact"]].map(([label, id]) => <a href={"#" + id} key={id}>{label}<ArrowUpRight size={12} /></a>)}</div>
            </div>
            <div className="footer__nav-wrap">
              <span className="eyebrow mono">FOLLOW ALONG</span>
              <div className="footer__nav">{socialLinks.length ? socialLinks.map(({ key, label, url }) => <a href={url} target="_blank" rel="noreferrer" key={key}>{label}<ArrowUpRight size={12} /></a>) : <span className="footer__social-note">Social links can be added in the site config.</span>}</div>
            </div>
          </div>
          <div className="footer-bottom">
            <span className="mono">© {new Date().getFullYear()} {siteConfig.editorName.toUpperCase()} — ALL RIGHTS RESERVED</span>
            <a href="#home" className="back-top mono">BACK TO TOP <ArrowDown size={13} /></a>
            <span className="mono">DESIGNED TO FEEL / BUILT TO MOVE</span>
          </div>
        </div>
      </footer>
      <VideoModal item={activeVideo} onClose={() => setActiveVideo(null)} />
    </>
  );
}

export default App;
