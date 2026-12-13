import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Camera,
  Code2,
  Database,
  Facebook,
  FolderCode,
  GitBranch,
  Github,
  MapPin,
  Mail,
  MessageCircle,
  Package,
  Smartphone,
  Trophy,
  UserRound,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import profile from "./assets/john-lee-cutout-v2.png";
import appHome from "./assets/diskartech-home.jpg";
import schedule from "./assets/diskartech-schedule.png";
import { projects } from "./projects";
import TechnologyIcon from "./TechnologyIcon";
import aiCertificate from "./assets/ai-innovation-certificates.jpg";
import hack4govCertificate from "./assets/hack4gov-certificate.jpg";
import aiAwardPhoto from "./assets/ai-innovation-second-place.jpg";
import aiTeamPhoto from "./assets/ai-innovation-team.jpg";
import hack4govGroupPhoto from "./assets/hack4gov-event-group.jpg";
import hack4govCompetitionCover from "./assets/hack4gov-competition-cover.png";
import ojtCover from "./assets/ojt-camera-cover-enhanced.jpg";
import ojtCamera from "./assets/ojt-camera-side.jpg";
import ojtLab from "./assets/ojt-computer-lab.jpg";
import ojtWorkstation from "./assets/ojt-workstation.jpg";
import ojtGroup from "./assets/ojt-dict-group.jpg";

const github = "https://github.com/mogsss";
const facebook = "https://www.facebook.com/ugh.mogs/";
const technologies = [
  "React",
  "React Native",
  "Laravel",
  "PHP",
  "MySQL",
  "JavaScript",
  "Tailwind CSS",
];

function Eyebrow({ children, icon }) {
  return (
    <p className="eyebrow">
      {icon && (
        <span className="section-icon" aria-hidden="true">
          {icon}
        </span>
      )}
      {children}
    </p>
  );
}

function ProjectVisual({ project }) {
  if (project.visual === "phones")
    return (
      <div className="project-visual phone-visual">
        <span className="visual-wordmark">
          DiskarTech<span>.</span>
        </span>
        <span className="visual-caption">SMART JOBS. REAL POSSIBILITIES.</span>
        <div className="phone phone-one">
          <img
            src={appHome}
            alt="DiskarTech employer dashboard showing job posts and applicants"
            loading="lazy"
          />
        </div>
        <div className="phone phone-two">
          <img
            src={schedule}
            alt="DiskarTech student weekly availability interface"
            loading="lazy"
          />
        </div>
        <span className="visual-label">DESIGNED FOR WORKING STUDENTS ↗</span>
      </div>
    );
  if (project.visual === "api")
    return (
      <div className="project-visual api-visual">
        <div className="api-window">
          <div className="window-bar">
            <span />
            <span />
            <span />
            <small>diskartech / routes / api.php</small>
          </div>
          <div className="code-body">
            <p className="code-comment">
              // The foundation behind the experience
            </p>
            <p>
              <span>Route</span>::middleware(<em>'auth:sanctum'</em>)
            </p>
            <p className="code-indent">→ group(function () {"{"}</p>
            <br />
            <p className="code-indent">
              <span>GET</span> <em>/student/profile</em>
            </p>
            <p className="code-indent">
              <span>GET</span> <em>/student/applications</em>
            </p>
            <p className="code-indent">
              <span>POST</span> <em>/jobs</em>
            </p>
            <p className="code-indent">
              <span>GET</span> <em>/employer/applicants</em>
            </p>
            <br />
            <p>{"});"}</p>
            <div className="api-status">
              <span className="status-dot" /> LARAVEL + MYSQL{" "}
              <Database size={18} />
            </div>
          </div>
        </div>
        <span className="visual-label">STRUCTURED. CONNECTED. PURPOSEFUL.</span>
      </div>
    );
  return (
    <div className={`project-visual screenshot-visual ${project.id}`}>
      <img
        src={project.image}
        alt={`${project.title} interface preview`}
        loading="lazy"
      />
    </div>
  );
}

function ProjectDialog({ project, onClose }) {
  const dialog = useRef(null);
  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = oldOverflow;
    };
  }, []);
  return (
    <dialog
      ref={dialog}
      className="project-dialog"
      aria-labelledby="project-dialog-title"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="dialog-content">
        <button
          className="icon-button dialog-close"
          onClick={onClose}
          aria-label="Close project details"
        >
          <X />
        </button>
        <Eyebrow>{project.label}</Eyebrow>
        <h2 id="project-dialog-title">
          {project.title}
          <span>.</span>
        </h2>
        <p>{project.detail}</p>
        <ul className="feature-list">
          {project.features.map((feature) => (
            <li key={feature}>
              <Check size={17} />
              {feature}
            </li>
          ))}
        </ul>
        <div className="tags">
          {project.tech.map((tech) => (
            <span key={tech}>
              <TechnologyIcon name={tech} />
              {tech}
            </span>
          ))}
        </div>
        {project.website || project.github ? (
          <a
            className="button button-primary"
            href={project.website || project.github}
            target="_blank"
            rel="noreferrer"
          >
            {project.website ? "Visit website" : "Explore repository"}
            {project.website ? (
              <ArrowUpRight size={18} />
            ) : (
              <Github size={18} />
            )}
          </a>
        ) : (
          <p className="project-note">
            An earlier learning project. Preview shown from the original
            portfolio.
          </p>
        )}
      </div>
    </dialog>
  );
}

function ProjectPreview({ project, onOpen }) {
  const frame = useRef(null);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const reset = (event) => {
    cancelAnimationFrame(frame.current);
    for (const name of ["--tilt-x", "--tilt-y", "--pointer-x", "--pointer-y"])
      event.currentTarget.style.removeProperty(name);
  };
  const followPointer = (event) => {
    if (
      event.pointerType !== "mouse" ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const target = event.currentTarget;
    const bounds = target.parentElement.getBoundingClientRect();
    const x = Math.max(
      0,
      Math.min(1, (event.clientX - bounds.left) / target.offsetWidth),
    );
    const y = Math.max(
      0,
      Math.min(1, (event.clientY - bounds.top) / target.offsetHeight),
    );
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      target.style.setProperty("--tilt-x", `${(x - 0.5) * 6}deg`);
      target.style.setProperty("--tilt-y", `${(0.5 - y) * 6}deg`);
      target.style.setProperty("--pointer-x", `${x * 100}%`);
      target.style.setProperty("--pointer-y", `${y * 100}%`);
    });
  };
  return (
    <button
      className="project-preview"
      onClick={onOpen}
      onPointerMove={followPointer}
      onPointerLeave={reset}
      onPointerCancel={reset}
      aria-label={`View ${project.title} details`}
    >
      <ProjectVisual project={project} />
      <span className="preview-arrow">
        <ArrowUpRight size={22} />
      </span>
    </button>
  );
}

function ProjectSection({ preview = false }) {
  const [filter, setFilter] = useState("All projects");
  const [selected, setSelected] = useState(null);
  const visible = preview
    ? projects.slice(0, 2)
    : projects.filter(
        (project) => filter === "All projects" || project.category === filter,
      );
  return (
    <section className="work-section section-pad" id="work">
      <div className="container">
        <div className="section-heading">
          <div>
            <Eyebrow icon={<FolderCode size={15} strokeWidth={1.7} />}>
              Selected projects
            </Eyebrow>
            <h2>
              Mobile experiences.
              <br />
              <span className="muted-heading">Connected systems.</span>
            </h2>
          </div>
          {preview ? (
            <Link className="text-link" to="/projects">
              Explore all projects <ArrowUpRight size={19} />
            </Link>
          ) : (
            <p className="section-description">
              A collection of mobile apps, web experiences, and the systems that
              bring them to life.
            </p>
          )}
        </div>
        {!preview && (
          <div className="filter-bar" aria-label="Filter projects">
            {["All projects", "Mobile", "Web"].map((item) => (
              <button
                key={item}
                className={filter === item ? "filter active" : "filter"}
                onClick={() => setFilter(item)}
                aria-pressed={filter === item}
              >
                {item}
                {item === "All projects" && <span>{projects.length}</span>}
              </button>
            ))}
          </div>
        )}
        <div className="project-grid">
          {visible.map((project) => (
            <article className="project-card" key={project.id}>
              <ProjectPreview
                project={project}
                onOpen={() => setSelected(project)}
              />
              <div className="project-meta">
                <span>{project.label}</span>
                <span>{project.year}</span>
              </div>
              <div className="project-title-row">
                <h3>
                  <button onClick={() => setSelected(project)}>
                    {project.title}
                  </button>
                </h3>
                {(project.website || project.github) && (
                  <a
                    href={project.website || project.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={
                      project.website
                        ? `Visit ${project.title} website`
                        : `${project.title} on GitHub`
                    }
                  >
                    {project.website ? (
                      <ArrowUpRight size={21} />
                    ) : (
                      <Github size={21} />
                    )}
                  </a>
                )}
              </div>
              <p>{project.description}</p>
              <div className="tags">
                {project.tech.map((tech) => (
                  <span key={tech}>
                    <TechnologyIcon name={tech} />
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
        {selected && (
          <ProjectDialog project={selected} onClose={() => setSelected(null)} />
        )}
      </div>
    </section>
  );
}

function Skills() {
  const tools = [
    {
      name: "VS Code",
      description: "Code editing & debugging",
      icon: <Code2 size={23} />,
    },
    {
      name: "Git",
      description: "Version control",
      icon: <GitBranch size={23} />,
    },
    {
      name: "GitHub",
      description: "Repositories & collaboration",
      icon: <Github size={23} />,
    },
    {
      name: "Expo",
      description: "Mobile development & previews",
      icon: <TechnologyIcon name="Expo" />,
    },
    {
      name: "npm",
      description: "Package management",
      icon: <Package size={23} />,
    },
    {
      name: "Vite",
      description: "Web development & builds",
      icon: <Zap size={23} />,
    },
  ];
  const services = [
    {
      icon: <Code2 size={27} strokeWidth={1.5} />,
      title: "Web development",
      text: "Responsive websites and practical web applications, from the interface to the database.",
      stack: "REACT / LARAVEL / TAILWIND CSS",
    },
    {
      icon: <Smartphone size={27} strokeWidth={1.5} />,
      title: "Mobile experiences",
      text: "Thoughtful mobile interfaces that make everyday workflows feel straightforward.",
      stack: "REACT NATIVE / EXPO",
    },
    {
      icon: <Database size={27} strokeWidth={1.5} />,
      title: "Backend & data",
      text: "APIs and relational databases that connect the moving parts of an application.",
      stack: "PHP / MYSQL / REST APIS",
    },
  ];
  return (
    <section className="skills-section section-pad">
      <div className="container">
        <div className="section-heading">
          <div>
            <Eyebrow icon={<Wrench size={15} strokeWidth={1.7} />}>
              How I build
            </Eyebrow>
            <h2>From screen to server.</h2>
          </div>
          <p className="section-description">
            I work across the stack to connect good design with useful
            functionality.
          </p>
        </div>
        <div className="service-grid">
          {services.map(({ icon, title, text, stack }) => (
            <article className="service" key={title}>
              <div className="service-top">{icon}</div>
              <h3>{title}</h3>
              <p>{text}</p>
              <small>{stack}</small>
            </article>
          ))}
        </div>
        <div className="toolkit">
          <span>Technologies I use</span>
          <div>
            {technologies.map((tech) => (
              <span key={tech}>
                <TechnologyIcon name={tech} />
                {tech}
              </span>
            ))}
          </div>
        </div>
        <div className="tools-section">
          <div className="tools-heading">
            <h3>The tools I use</h3>
            <p>
              My setup for writing code, collaborating, and building web and
              mobile apps.
            </p>
          </div>
          <ul className="development-tools" aria-label="Development tools">
            {tools.map((tool) => (
              <li key={tool.name}>
                <span className="tool-icon" aria-hidden="true">
                  {tool.icon}
                </span>
                <div>
                  <h4>{tool.name}</h4>
                  <p>{tool.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function AboutSection({ full = false }) {
  const Heading = full ? "h1" : "h2";
  return (
    <section className="about-section section-pad">
      <div className="container about-grid">
        <div className="about-photo">
          <img
            src={profile}
            alt="John Lee Mogol in a black shirt"
            loading="lazy"
          />
          <div className="photo-caption">
            <MapPin size={15} /> Oriental Mindoro, Philippines
          </div>
        </div>
        <div className="about-copy">
          <Eyebrow icon={<UserRound size={15} strokeWidth={1.7} />}>
            A little about me
          </Eyebrow>
          <Heading className="about-heading">
            Hi, I’m John Lee.
            <br />
            <span className="muted-heading">
              Curious by nature.
              <br />A builder at heart.
            </span>
          </Heading>
          <p>
            I’m an Information Technology student and developer based in
            Oriental Mindoro, Philippines. I enjoy turning real-world problems
            into useful web and mobile experiences.
          </p>
          <p>
            My work in freelance telecom sales taught me to listen first,
            understand what people need, and communicate clearly. I bring that
            same mindset to every project I build.
          </p>
          {full ? (
            <div className="education">
              <span className="eyebrow">Education</span>
              <h3>BS in Information Technology</h3>
              <p>
                Pinamalayan Maritime Foundation and Technological College Inc.
              </p>
            </div>
          ) : (
            <Link className="text-link" to="/about">
              A little more about me <ArrowUpRight size={18} />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

function AchievementsSection() {
  const achievements = [
    {
      title: "AI Innovation Challenge MIMAROPA",
      category: "Student category · Team SYSTAINABLE",
      date: "December 1–2, 2026",
      dateTime: "2026-12-01",
      description:
        "Our team placed second in the student category, among 6 student participants. The challenge brought together 12 participants across the student and professional categories.",
      image: aiCertificate,
      cover: aiAwardPhoto,
      coverAlt:
        "Team SYSTAINABLE holding their second-place recognition and participation certificates at the AI Innovation Challenge",
      coverLabel: "2nd-place recognition · Team SYSTAINABLE",
      photos: [
        {
          image: aiTeamPhoto,
          caption: "Team SYSTAINABLE at the event",
          alt: "Team SYSTAINABLE on stage at the AI Innovation Challenge",
          width: 1536,
          height: 2048,
        },
        {
          image: aiCertificate,
          caption: "Participation certificates",
          alt: "AI Innovation Challenge participation certificates for John Lee F. Mogol and Team SYSTAINABLE",
          width: 2040,
          height: 1530,
        },
      ],
      tags: ["AI innovation", "Student category"],
    },
    {
      title: "Hack4Gov MIMAROPA",
      category: "Regional cybersecurity competition",
      date: "September 28, 2026",
      dateTime: "2026-09-28",
      description:
        "Our team earned second place in the Hack4Gov MIMAROPA competition, among 12 participants.",
      image: hack4govCertificate,
      cover: hack4govCompetitionCover,
      coverAlt:
        "John Lee and teammates working at laptops during the Hack4Gov MIMAROPA competition",
      coverLabel: "Hack4Gov MIMAROPA · In competition",
      photos: [
        {
          image: hack4govGroupPhoto,
          caption: "Hack4Gov event group photo",
          alt: "Group of participants on stage at the Hack4Gov MIMAROPA event",
          width: 2048,
          height: 1536,
        },
        {
          image: hack4govCertificate,
          caption: "Certificate of Participation",
          alt: "John Lee F. Mogol's Hack4Gov MIMAROPA Certificate of Participation",
          width: 2040,
          height: 1530,
        },
      ],
      tags: ["Cybersecurity", "Team competition"],
    },
  ];

  return (
    <section
      className="achievements-section section-pad"
      aria-labelledby="achievements-heading"
    >
      <div className="container">
        <div className="section-heading">
          <div>
            <Eyebrow>Competitions & recognition</Eyebrow>
            <h2 id="achievements-heading">
              Learning together.
              <br />
              <span className="muted-heading">Achieving as a team.</span>
            </h2>
          </div>
          <p className="section-description">
            Team achievements, event photos, and participation certificates from
            AI innovation and cybersecurity competitions in MIMAROPA.
          </p>
        </div>
        <div className="achievement-grid">
          {achievements.map((achievement) => (
            <article className="achievement-card" key={achievement.title}>
              <a
                className="achievement-photo"
                href={achievement.cover}
                target="_blank"
                rel="noreferrer"
                aria-label={`View ${achievement.title} event photo (opens in a new tab)`}
              >
                <img
                  src={achievement.cover}
                  alt={achievement.coverAlt}
                  loading="lazy"
                  width="2048"
                  height="1536"
                />
                <span className="achievement-photo-label">
                  {achievement.coverLabel} <ArrowUpRight size={17} />
                </span>
              </a>
              <div className="achievement-copy">
                <div className="achievement-result">
                  <Trophy size={18} aria-hidden="true" />
                  <span>2nd place · Team achievement</span>
                </div>
                <h3>{achievement.title}</h3>
                <p className="achievement-category">{achievement.category}</p>
                <time dateTime={achievement.dateTime}>{achievement.date}</time>
                <p className="achievement-description">
                  {achievement.description}
                </p>
                <div className="tags">
                  {achievement.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <a
                  className="text-link"
                  href={achievement.image}
                  target="_blank"
                  rel="noreferrer"
                >
                  View participation certificate <ArrowUpRight size={17} />
                </a>
              </div>
              <div className="achievement-gallery">
                <p>FROM THE EVENT</p>
                {achievement.photos.map((photo) => (
                  <a
                    href={photo.image}
                    target="_blank"
                    rel="noreferrer"
                    key={photo.caption}
                    aria-label={`${photo.caption} (opens full-size photo in a new tab)`}
                  >
                    <figure>
                      <img
                        src={photo.image}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        loading="lazy"
                      />
                      <figcaption>
                        {photo.caption}
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </figcaption>
                    </figure>
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function OjtPhotoViewer({ photos, index, onChange, onClose, returnFocus }) {
  const dialog = useRef(null);
  useEffect(() => {
    const element = dialog.current;
    const trigger = returnFocus.current;
    element.showModal();
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = oldOverflow;
      trigger?.focus({ preventScroll: true });
    };
  }, [returnFocus]);
  const step = (direction) =>
    onChange((index + direction + photos.length) % photos.length);
  const photo = photos[index];
  return (
    <dialog
      ref={dialog}
      className="ojt-viewer"
      aria-labelledby="ojt-photo-title"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          step(event.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      <div className="ojt-viewer-inner">
        <div className="ojt-viewer-top">
          <span>DICT / FIELD NOTES</span>
          <button
            className="icon-button"
            onClick={onClose}
            aria-label="Close OJT photo viewer"
          >
            <X size={22} />
          </button>
        </div>
        <img src={photo.src} alt={photo.alt} />
        <div className="ojt-viewer-bottom">
          <div aria-live="polite">
            <h3 id="ojt-photo-title">{photo.label}</h3>
            <p>
              {index + 1} / {photos.length} · DICT Oriental Mindoro
            </p>
          </div>
          <div className="ojt-viewer-controls">
            <button
              className="icon-button"
              aria-label="Previous OJT photo"
              onClick={() => step(-1)}
            >
              <ArrowRight className="previous-photo" size={21} />
            </button>
            <button
              className="icon-button"
              aria-label="Next OJT photo"
              onClick={() => step(1)}
            >
              <ArrowRight size={21} />
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}

function OjtExperience() {
  const [colorVisible, setColorVisible] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(null);
  const galleryTrigger = useRef(null);
  const photos = [
    {
      src: ojtCamera,
      alt: "John Lee photographing a DICT training activity",
      label: "Activity documentation",
    },
    {
      src: ojtLab,
      alt: "John Lee standing in the DICT computer laboratory",
      label: "Inside the computer lab",
    },
    {
      src: ojtWorkstation,
      alt: "John Lee using a laptop at a DICT workstation",
      label: "At the workstation",
    },
    {
      src: ojtGroup,
      alt: "OJT group photo with DICT staff in the computer laboratory",
      label: "With the DICT team",
    },
  ];
  return (
    <article className="ojt-card" aria-labelledby="ojt-heading">
      <button
        type="button"
        className={`ojt-cover${colorVisible ? " is-color" : ""}`}
        aria-label="Reveal color in the DICT OJT cover photo"
        aria-pressed={colorVisible}
        onClick={() => setColorVisible(!colorVisible)}
      >
        <img
          src={ojtCover}
          alt="John Lee, viewed from behind, holding a camera during an activity at DICT Oriental Mindoro"
          loading="lazy"
          width="2610"
          height="3480"
        />
        <span className="ojt-field-tag">
          FIELD NOTES <ArrowUpRight size={16} aria-hidden="true" />
        </span>
        <span className="ojt-cover-caption">
          <Camera size={20} aria-hidden="true" />
          <span>
            Learning, in action.<small>Hover or tap to reveal color</small>
          </span>
        </span>
      </button>
      <div className="ojt-copy">
        <p className="eyebrow">
          <Camera size={15} aria-hidden="true" /> On-the-job training
        </p>
        <h3 id="ojt-heading">DICT Oriental Mindoro</h3>
        <p className="ojt-organization">
          Department of Information and Communications Technology
        </p>
        <span className="ojt-hours">
          <strong>500</strong> hours
        </span>
        <p className="ojt-description">
          A look at my 500-hour on-the-job training experience at DICT Oriental
          Mindoro, through moments from the office, computer lab, and training
          activities.
        </p>
        <p className="ojt-gallery-heading">
          Moments from the field <span>PHOTO JOURNAL</span>
        </p>
        <div className="ojt-gallery" aria-label="DICT OJT photo gallery">
          {photos.map(({ src, alt, label }, index) => (
            <a
              key={src}
              href={src}
              target="_blank"
              rel="noreferrer"
              aria-label={`View ${label.toLowerCase()} photo`}
              onClick={(event) => {
                if (
                  event.metaKey ||
                  event.ctrlKey ||
                  event.shiftKey ||
                  event.altKey
                )
                  return;
                event.preventDefault();
                galleryTrigger.current = event.currentTarget;
                setPhotoIndex(index);
              }}
            >
              <div className="ojt-thumbnail">
                <img src={src} alt={alt} loading="lazy" />
                <span aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
              </div>
              <span>
                {label}
                <ArrowUpRight size={13} aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </div>
      {photoIndex !== null && (
        <OjtPhotoViewer
          photos={photos}
          index={photoIndex}
          onChange={setPhotoIndex}
          onClose={() => setPhotoIndex(null)}
          returnFocus={galleryTrigger}
        />
      )}
    </article>
  );
}

function ExperienceSection() {
  const certifications = [
    {
      title: "CyberSafety Seminar",
      year: "2025",
      note: "Certificate of Participation",
    },
    {
      title: "From Basics to Brilliance: A Seminar on Essential Tech Skills",
      year: "2025",
      note: "Seminar",
    },
    {
      title: "Open-Source Intelligence Workshop - OSINT",
      year: "2024",
      note: "Workshop",
    },
  ];

  return (
    <section
      className="experience-section section-pad"
      aria-labelledby="experience-heading"
    >
      <div className="container">
        <div className="section-heading">
          <div>
            <Eyebrow>Experience & learning</Eyebrow>
            <h2 id="experience-heading">
              Working with people.
              <br />
              <span className="muted-heading">Growing through experience.</span>
            </h2>
          </div>
          <p className="section-description">
            On-the-job training, client-facing experience, and continued
            learning shape how I communicate, collaborate, and build.
          </p>
        </div>
        <OjtExperience />
        <div className="experience-grid">
          <div>
            <h3 className="career-label">Work experience</h3>
            <article className="experience-card">
              <div className="experience-date">
                <span className="status-dot" />
                <span>
                  <time dateTime="2025-03">March 2025</time> — Present
                </span>
              </div>
              <h4>Freelance Sales Agent</h4>
              <p className="experience-company">Myfi Network</p>
              <ul className="experience-highlights">
                <li>
                  Generated and qualified leads for internet services,
                  converting prospects into paying customers through direct
                  outreach and clear product explanations.
                </li>
                <li>
                  Collaborated with team members to meet sales targets and
                  maintain consistent performance in a competitive field
                  environment.
                </li>
                <li>
                  Managed around 100+ inquiries and follow-ups, ensuring timely
                  responses and increasing client engagement.
                </li>
              </ul>
              <div className="tags">
                <span>Lead generation</span>
                <span>Client relations</span>
                <span>Team collaboration</span>
              </div>
            </article>
          </div>
          <div>
            <h3 className="career-label">Certifications & learning</h3>
            <div className="certification-list">
              {certifications.map((certificate) => (
                <article className="certification" key={certificate.title}>
                  <span className="certificate-year">{certificate.year}</span>
                  <div>
                    <h4>{certificate.title}</h4>
                    <p>{certificate.note}</p>
                  </div>
                  <Check size={18} aria-hidden="true" />
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection({ full = false }) {
  const Heading = full ? "h1" : "h2";
  return (
    <section
      className={`contact-section section-pad ${full ? "contact-full" : ""}`}
    >
      <div className="container">
        <Eyebrow icon={<MessageCircle size={15} strokeWidth={1.7} />}>
          Let’s connect
        </Eyebrow>
        <div className="contact-grid">
          <div>
            <Heading className="contact-heading">
              Have something
              <br />
              in mind<span>?</span>
              <br />
              <span className="muted-heading">Let’s build it.</span>
            </Heading>
            <p>
              Have a project, an opportunity, or just a good idea?
              <br />
              I’d love to hear about it.
            </p>
            <a
              className="button button-primary"
              href={facebook}
              target="_blank"
              rel="noreferrer"
            >
              Start a conversation <ArrowUpRight size={19} />
            </a>
          </div>
          <div className="contact-links">
            <a href="mailto:mogoljohnlee@gmail.com">
              <span className="contact-icon">
                <Mail size={23} />
              </span>
              <span>
                <small>Email me</small>
                <strong>mogoljohnlee@gmail.com</strong>
              </span>
              <ArrowUpRight size={22} />
            </a>
            <a href={facebook} target="_blank" rel="noreferrer">
              <span className="contact-icon">
                <MessageCircle size={23} />
              </span>
              <span>
                <small>Message me</small>
                <strong>Connect on Facebook</strong>
              </span>
              <ArrowUpRight size={22} />
            </a>
            <a href={github} target="_blank" rel="noreferrer">
              <span className="contact-icon">
                <Github size={23} />
              </span>
              <span>
                <small>Explore the code</small>
                <strong>github.com/mogsss</strong>
              </span>
              <ArrowUpRight size={22} />
            </a>
            <div className="location-line">
              <MapPin size={16} />
              <span>
                Based in the Philippines · Open to remote collaboration
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <>
      <section className="hero container">
        <div className="hero-copy">
          <div className="intro-label">Web & mobile developer</div>
          <h1>
            John Lee
            <br />
            Mogol<span>.</span>
          </h1>
          <p>
            I build web and mobile experiences that connect people to
            opportunities. From the first screen to the API behind it.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/projects">
              Explore projects <ArrowUpRight size={19} />
            </Link>
            <Link className="button button-text" to="/contact">
              Let’s connect <ArrowRight size={18} />
            </Link>
          </div>
          <div className="hero-social">
            <span>Find me on</span>
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              aria-label="John Lee on GitHub"
            >
              <Github size={19} />
            </a>
            <a
              href={facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="John Lee on Facebook"
            >
              <Facebook size={19} />
            </a>
            <span className="hero-location">
              <MapPin size={14} /> Philippines
            </span>
          </div>
        </div>
        <div className="hero-portrait">
          <div className="portrait-frame">
            <img
              src={profile}
              alt="Portrait of John Lee Mogol"
              fetchPriority="high"
              width="1127"
              height="1396"
            />
          </div>
          <div className="portrait-bottom">
            <span>Based in Oriental Mindoro</span>
            <Code2 size={20} />
          </div>
        </div>
        <div className="hero-bottom">
          <a href="#work">
            Explore my projects <ArrowDown size={15} />
          </a>
          <span>React Native. Laravel. Built around people.</span>
        </div>
      </section>
      <div className="stack-strip">
        <div className="container">
          <span>My development stack</span>
          {["React", "React Native", "Laravel", "MySQL"].map((tech) => (
            <span key={tech}>
              <TechnologyIcon name={tech} />
              {tech}
            </span>
          ))}
        </div>
      </div>
      <ProjectSection preview />
      <section className="highlights-section section-pad">
        <div className="container">
          <div className="section-heading">
            <div>
              <Eyebrow icon={<Trophy size={15} strokeWidth={1.7} />}>
                Beyond the code
              </Eyebrow>
              <h2>Built in practice.</h2>
            </div>
            <p className="section-description">
              Hands-on experience, regional competitions, and the people I learn
              alongside.
            </p>
          </div>
          <div className="highlights-list">
            <Link to="/about#experience-heading">
              <Camera size={27} strokeWidth={1.5} aria-hidden="true" />
              <div>
                <span>500-hour internship</span>
                <h3>DICT Oriental Mindoro</h3>
                <p>Field documentation and time with the DICT team.</p>
              </div>
              <ArrowUpRight size={22} aria-hidden="true" />
            </Link>
            <Link to="/about#achievements-heading">
              <Zap size={27} strokeWidth={1.5} aria-hidden="true" />
              <div>
                <span>2nd place · Student category</span>
                <h3>AI Innovation Challenge</h3>
                <p>Team SYSTAINABLE, MIMAROPA.</p>
              </div>
              <ArrowUpRight size={22} aria-hidden="true" />
            </Link>
            <Link to="/about#achievements-heading">
              <Trophy size={27} strokeWidth={1.5} aria-hidden="true" />
              <div>
                <span>2nd place · Team achievement</span>
                <h3>Hack4Gov MIMAROPA</h3>
                <p>Cybersecurity challenges in a field of 12 participants.</p>
              </div>
              <ArrowUpRight size={22} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      <Skills />
      <AboutSection />
      <ContactSection />
    </>
  );
}
export function Projects() {
  return (
    <>
      <div className="page-intro container">
        <Eyebrow>Projects</Eyebrow>
        <h1>
          Built to be <span>useful.</span>
        </h1>
        <p>
          Selected mobile and backend projects built around real-world needs.
          Every build is a chance to solve a problem and learn something new.
        </p>
      </div>
      <ProjectSection />
      <ContactSection />
    </>
  );
}
export function About() {
  return (
    <>
      <AboutSection full />
      <AchievementsSection />
      <ExperienceSection />
      <Skills />
      <ContactSection />
    </>
  );
}
export function Contact() {
  return <ContactSection full />;
}
export function NotFound() {
  return (
    <section className="not-found container">
      <Eyebrow>404 / PAGE NOT FOUND</Eyebrow>
      <h1>
        A little off track<span>.</span>
      </h1>
      <p>Let’s get you back to the work.</p>
      <Link className="button button-primary" to="/">
        Back home <ArrowRight size={18} />
      </Link>
    </section>
  );
}
