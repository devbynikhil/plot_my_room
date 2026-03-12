import type { Route } from "./+types/home";
import Navbar from "../../components/Navbar";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Download,
  Layers,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Wand2,
} from "lucide-react";
import Upload from "../../components/Upload";
import { useNavigate } from "react-router";
import { useEffect, useRef, useState } from "react";
import { createProject, getProjects } from "../../lib/puter.action";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Plot My Room" },
    {
      name: "description",
      content:
        "Plot My Room helps you convert floor plans into clean AI room visualizations.",
    },
  ];
}

export default function Home() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<DesignItem[]>([]);
  const isCreatingProjectRef = useRef(false);

  const workflow = [
    {
      icon: Layers,
      title: "Upload your layout",
      description:
        "Start with a clean JPG or PNG floor plan and keep the exact room geometry intact.",
    },
    {
      icon: Wand2,
      title: "Generate the render",
      description:
        "The visualizer transforms the plan into a polished room view without changing your existing flow.",
    },
    {
      icon: ScanLine,
      title: "Compare and export",
      description:
        "Review before-and-after output, then export the rendered image when it is ready.",
    },
  ];

  const featureCards = [
    {
      icon: Sparkles,
      title: "Cleaner concept previews",
      description:
        "Create client-ready visuals that feel more refined than a raw floor plan screenshot.",
    },
    {
      icon: ShieldCheck,
      title: "Same safe workflow",
      description:
        "Uploads, generation, history, and project navigation remain unchanged under the new UI.",
    },
    {
      icon: Clock,
      title: "Faster project review",
      description:
        "Surface recent layouts quickly and jump back into the visualizer with one click.",
    },
    {
      icon: Download,
      title: "Export-ready results",
      description:
        "Keep the same export behavior while presenting it inside a clearer workspace.",
    },
  ];

  const supportCards = [
    {
      title: "Best upload format",
      body: "Use a flat top-down room plan with visible walls and openings for cleaner output.",
    },
    {
      title: "Theme aware workspace",
      body: "Light and dark themes now stay readable across landing, upload, project cards, and editor views.",
    },
    {
      title: "Project continuity",
      body: "Saved items, routing, and generation continue using the same underlying data structure.",
    },
  ];

  const handleUploadComplete = async (base64Image: string) => {
    try {
      if (isCreatingProjectRef.current) return false;
      isCreatingProjectRef.current = true;
      const newId = Date.now().toString();
      const name = `Layout ${newId}`;

      const newItem = {
        id: newId,
        name,
        sourceImage: base64Image,
        renderedImage: undefined,
        timestamp: Date.now(),
      };

      const saved = await createProject({
        item: newItem,
        visibility: "private",
      });

      if (!saved) {
        console.error("Failed to create project");
        return false;
      }

      setProjects((prev) => [saved, ...prev]);

      navigate(`/visualizer/${newId}`, {
        state: {
          initialImage: saved.sourceImage,
          initialRendered: saved.renderedImage || null,
          name,
        },
      });

      return true;
    } finally {
      isCreatingProjectRef.current = false;
    }
  };

  useEffect(() => {
    const fetchProjects = async () => {
      const items = await getProjects();

      setProjects(items);
    };

    fetchProjects();
  }, []);

  return (
    <div className="home">
      <Navbar />

      <section className="hero">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="announce">
              <div className="dot">
                <div className="pulse"></div>
              </div>

              <p>Introducing Plot My Room</p>
            </div>

            <h1>Sharper room visualization for layouts that need to be seen fast</h1>

            <p className="subtitle">
              Upload a plan, generate a render, compare the result, and keep
              your saved work organized in one clean interface.
            </p>

            <div className="actions">
              <a href="#upload" className="cta">
                Start Visualizing <ArrowRight className="icon" />
              </a>

              <a href="#workflow" className="secondary-link">
                See Workflow
              </a>
            </div>

            <div className="hero-stats">
              <div className="stat-card">
                <span className="value">2D to Render</span>
                <span className="label">Structured input, polished output</span>
              </div>
              <div className="stat-card accent">
                <span className="value">Theme Ready</span>
                <span className="label">Light and dark modes stay consistent</span>
              </div>
              <div className="stat-card muted">
                <span className="value">Projects Saved</span>
                <span className="label">Return to any layout from your dashboard</span>
              </div>
            </div>
          </div>

          <div className="hero-spotlight">
            <div className="spotlight-panel">
              <div className="panel-kicker">
                <Sparkles className="kicker-icon" />
                <span>Live Workflow</span>
              </div>

              <h3>Built for quick room studies, iteration, and visual review.</h3>

              <div className="spotlight-list">
                {workflow.map(({ icon: Icon, title, description }) => (
                  <div key={title} className="spotlight-item">
                    <div className="spotlight-icon">
                      <Icon size={18} />
                    </div>

                    <div>
                      <h4>{title}</h4>
                      <p>{description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="spotlight-foot">
                <div className="mini-card">
                  <span>Responsive layout</span>
                  <strong>Desktop and mobile ready</strong>
                </div>
                <div className="mini-card">
                  <span>Existing app flow</span>
                  <strong>Preserved and intact</strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div id="upload" className="upload-shell">
          <div className="grid-overlay" />

          <div className="upload-card">
            <div className="upload-head">
              <div className="upload-icon">
                <Layers className="icon" />
              </div>

              <h3>Upload your room layout</h3>
              <p>Supports JPG and PNG files up to 50 MB</p>
            </div>

            <Upload onComplete={handleUploadComplete} />

            <div className="upload-notes">
              <div>
                <CheckCircle2 size={16} />
                <span>Original layout preserved</span>
              </div>
              <div>
                <CheckCircle2 size={16} />
                <span>Project saved before generation starts</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="workflow" className="workflow-section">
        <div className="section-inner">
          <div className="section-head split">
            <div className="copy">
              <p className="eyebrow">Workflow</p>
              <h2>One clear path from plan upload to final render</h2>
            </div>

            <p className="section-note">
              The interface is more structured now, but the app still follows
              the same creation, storage, and visualizer logic underneath.
            </p>
          </div>

          <div className="workflow-grid">
            {workflow.map(({ icon: Icon, title, description }, index) => (
              <div key={title} className="workflow-card">
                <div className="step-number">0{index + 1}</div>
                <div className="step-icon">
                  <Icon size={18} />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="feature-section">
        <div className="section-inner">
          <div className="section-head split">
            <div className="copy">
              <p className="eyebrow">Why It Feels Better</p>
              <h2>Better hierarchy, better spacing, better review flow</h2>
            </div>

            <p className="section-note">
              The refreshed interface emphasizes upload, recent work, and
              comparison views without adding complexity to the existing system.
            </p>
          </div>

          <div className="feature-grid">
            {featureCards.map(({ icon: Icon, title, description }) => (
              <article key={title} className="feature-card">
                <div className="feature-icon">
                  <Icon size={18} />
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="projects">
        <div className="section-inner">
          <div className="section-head">
            <div className="copy">
              <p className="eyebrow">Recent Work</p>
              <h2>Projects</h2>
              <p>
                Your latest saved layouts and renders, organized in one place.
              </p>
            </div>
          </div>

          <div className="projects-grid">
            {projects.length === 0 ? (
              <div className="empty">
                No saved projects yet. Upload a room layout above to generate
                your first visualization.
              </div>
            ) : (
              projects.map(({ id, name, renderedImage, sourceImage, timestamp }) => (
                <div
                  key={id}
                  className="project-card group"
                  onClick={() => navigate(`/visualizer/${id}`)}
                >
                  <div className="preview">
                    <img src={renderedImage || sourceImage} alt="Project" />

                    <div className="badge">
                      <span>Saved</span>
                    </div>
                  </div>

                  <div className="card-body">
                    <div>
                      <h3>{name}</h3>

                      <div className="meta">
                        <Clock size={12} />
                        <span>{new Date(timestamp).toLocaleDateString()}</span>
                        <span>By Nikhil Kumar</span>
                      </div>
                    </div>
                    <div className="arrow">
                      <ArrowUpRight size={18} />
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      <section id="support" className="support-section">
        <div className="section-inner">
          <div className="support-banner">
            <div className="copy">
              <p className="eyebrow">Workspace Notes</p>
              <h2>Designed to feel more complete without changing behavior</h2>
            </div>

            <a href="#upload" className="banner-link">
              Upload a Layout <ArrowRight className="icon" />
            </a>
          </div>

          <div className="support-grid">
            {supportCards.map(({ title, body }) => (
              <article key={title} className="support-card">
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
