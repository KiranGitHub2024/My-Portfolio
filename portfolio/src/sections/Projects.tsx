import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import React from "react";
import {
  FaBrain, FaLaptopCode, FaChartLine,
  FaGithub, FaExternalLinkAlt, FaStar,
  FaGlobe, FaLock, FaArrowRight, FaShieldAlt, FaFlask,
} from "react-icons/fa";
import { SiOpenai } from "react-icons/si";

type Project = {
  title: string;
  desc: string;
  tech: string[];
  github?: string;
  websiteLink?: string;
  featured?: boolean;
  isOwnProduct?: boolean;
  status: "live" | "github" | "private";
  size: "hero" | "large" | "medium" | "small";
  company?: string;
};

type Category = {
  title: string;
  icon: React.ElementType;
  projects: Project[];
};

const categories: Category[] = [
  {
    title: "LLM Evaluation Projects",
    icon: SiOpenai,
    projects: [
      {
        title: "Turing — Science & Technology Domain Expert",
        desc: "Serve as a subject-matter expert evaluating LLM performance on technical Science & Technology queries. Construct rigorous test cases spanning engineering, patents, regulatory science, and emerging technology. Benchmark model outputs against ground-truth research, identifying factual drift, unsupported claims, and reasoning shortcuts. Produce annotated evaluation reports with transparent, source-cited research trails.",
        tech: ["LLM Evaluation", "Domain Expertise", "Prompt Engineering", "Research Verification"],
        status: "private",
        size: "large",
        company: "Turing",
        featured: true,
      },
      {
        title: "HandShakeAI — Adversarial Prompt Engineering",
        desc: "Designed adversarial, multi-hop research prompts across domains (Health & Medicine, Music, Shopping, Science & Technology, Video Games) engineered to expose factual failure points in LLMs like ChatGPT. Conducted deep-web verification using government databases, patent records (USPTO/Google Patents), and regulatory filings (FDA, CPSC, BIS) to construct fully traceable fact chains. Authored detailed Golden Trajectories documenting the exact step-by-step research path for each prompt.",
        tech: ["Red Teaming", "Adversarial Prompts", "Deep-web Research", "LLM Evaluation", "Golden Trajectories"],
        status: "private",
        size: "large",
        company: "HandShakeAI",
        featured: true,
      },
      {
        title: "Action Extensions",
        desc: "Evaluated and optimized LLM outputs for action-based tasks, improving response accuracy and instruction-following across multi-step workflows.",
        tech: ["LLMs", "Prompt Engineering"],
        status: "private",
        size: "small",
        company: "Deccan AI",
      },
      {
        title: "Project Matrix",
        desc: "Built a structured framework for systematically evaluating LLM outputs across dimensions like coherence, factuality, and task completion.",
        tech: ["Evaluation", "Data Analysis"],
        status: "private",
        size: "small",
        company: "Deccan AI",
      },
      {
        title: "Bluebird",
        desc: "Designed and applied structured evaluation pipelines to improve LLM response quality, reducing hallucinations and improving relevance scores.",
        tech: ["LLMs", "Quality Analysis"],
        status: "private",
        size: "small",
        company: "Deccan AI",
      },
      {
        title: "OTS Prompts",
        desc: "Developed and refined off-the-shelf prompt strategies to ensure consistent, high-quality LLM performance across varied use cases and domains.",
        tech: ["Prompt Engineering"],
        status: "private",
        size: "small",
        company: "Deccan AI",
      },
    ],
  },
  {
    title: "AI & Generative AI Projects",
    icon: FaBrain,
    projects: [
      {
        title: "CareerLens AI",
        desc: "My own product — CareerLens AI is a live AI-powered Resume Analysis and ATS Optimization platform. It helps candidates and recruiters automate resume evaluation using Generative AI and NLP, offering smart scoring, keyword matching, and actionable improvement suggestions.",
        tech: ["React", "Vite", "Tailwind CSS", "Python", "GenAI", "Gemini API"],
        websiteLink: "https://www.careerlens.co.in",
        featured: true,
        isOwnProduct: true,
        status: "live",
        size: "hero",
      },
      {
        title: "AI Powered Talent Scouting Agent",
        desc: "An intelligent AI agent that analyzes candidate profiles, scores them against job requirements, and auto-generates personalized engagement strategies for recruiters.",
        tech: ["Python", "LLMs", "NLP"],
        github: "https://github.com/KiranGitHub2024/AI-Powered-Talent-Scouting-Engagement-Agent",
        featured: true,
        status: "github",
        size: "medium",
      },
      {
        title: "My Portfolio (AI-Assisted Development)",
        desc: "This very portfolio — designed and built end-to-end using advanced prompt engineering and AI-assisted development workflows, showcasing AI-native frontend engineering.",
        tech: ["React", "Vite", "Tailwind CSS", "Framer Motion", "TypeScript"],
        status: "live",
        size: "medium",
      },
    ],
  },
  {
    title: "Data Science Projects",
    icon: FaChartLine,
    projects: [
      {
        title: "Customer Churn Analysis",
        desc: "Predicted customer churn using ML classification models including Random Forest and XGBoost, enabling proactive retention strategies for businesses.",
        tech: ["Python", "Pandas", "Scikit-learn", "XGBoost"],
        github: "https://github.com/KiranGitHub2024/KiranRepo",
        status: "github",
        size: "medium",
      },
      {
        title: "Sales Forecasting & Demand Prediction",
        desc: "Built time series forecasting models using Facebook Prophet to predict daily sales across 1,115 stores, incorporating seasonality, holidays, and promotions. Evaluated using MAE, RMSE, and MAPE.",
        tech: ["Time Series", "Facebook Prophet", "Forecasting"],
        github: "https://github.com/KiranGitHub2024/KiranRepo",
        status: "github",
        size: "medium",
      },
      {
        title: "Prediction of Loan Defaults",
        desc: "Built logistic regression and ensemble models to predict loan default risk, helping financial institutions make data-driven lending decisions.",
        tech: ["Machine Learning", "Logistic Regression"],
        github: "https://github.com/KiranGitHub2024/KiranRepo",
        status: "github",
        size: "small",
      },
      {
        title: "Social Media Tourism",
        desc: "Analyzed tourism trends and traveler sentiment using social media data, uncovering actionable insights through EDA and data visualization.",
        tech: ["EDA", "Visualization"],
        github: "https://github.com/KiranGitHub2024/KiranRepo",
        status: "github",
        size: "small",
      },
      {
        title: "Customer Segmentation & Targeted Advertising",
        desc: "Applied K-Means clustering and PCA to segment customers by behavior and demographics, enabling targeted marketing campaigns with measurably higher conversion.",
        tech: ["K-Means", "PCA", "Clustering"],
        github: "https://github.com/KiranGitHub2024/KiranRepo",
        status: "github",
        size: "small",
      },
    ],
  },
  {
    title: "Full Stack & Design Projects",
    icon: FaLaptopCode,
    projects: [
      {
        title: "Brinx — Instructional Design & QA",
        desc: "Designed and developed learner-centric training courses by transforming complex technical and business concepts into engaging instructional content. Led QA activities ensuring quality, consistency, and compliance. Mentored Instructional Designers on design standards and template usage while coordinating timely project delivery.",
        tech: ["Instructional Design", "LXD", "Quality Assurance", "Curriculum Design", "Content Structuring"],
        status: "private",
        size: "large",
        company: "Brinx",
        featured: true,
      },
      {
        title: "EGERP (Accounting System)",
        desc: "Enterprise-grade ERP system covering accounting, inventory management, and financial reporting — built for multi-department business operations.",
        tech: [".NET", "Angular", "SQL", "C#"],
        status: "private",
        size: "medium",
      },
      {
        title: "Email Campaign Manager",
        desc: "End-to-end email automation and campaign tracking platform with scheduling, open-rate analytics, and subscriber management features.",
        tech: ["ASP.NET", "jQuery", "Angular"],
        status: "private",
        size: "small",
      },
      {
        title: "Contact Manager",
        desc: "Full-featured CRUD contact management system with RESTful APIs, search, tagging, and role-based access control.",
        tech: ["Django", "REST API", "React"],
        status: "private",
        size: "small",
      },
      {
        title: "Grocery Cart System",
        desc: "E-commerce platform for grocery retailers with product listings, cart management, order processing, and customer-facing storefront.",
        tech: ["ASP.NET", "SQL", "jQuery"],
        status: "private",
        size: "small",
      },
    ],
  },
];

const totalProjects = categories.reduce((sum, c) => sum + c.projects.length, 0);

const statusConfig = {
  live:    { label: "Live",    color: "bg-green-500/10 text-green-400 border-green-500/30" },
  github:  { label: "GitHub",  color: "bg-blue-500/10 text-blue-400 border-blue-500/30"   },
  private: { label: "Private", color: "bg-gray-500/10 text-gray-400 border-gray-500/30"   },
};

function StatusBadge({ status }: { status: "live" | "github" | "private" }) {
  const cfg = statusConfig[status];
  return (
    <span className={"flex items-center gap-1 px-2 py-0.5 rounded-full text-xs border " + cfg.color}>
      {status === "live"    && <FaGlobe size={9} />}
      {status === "github"  && <FaGithub size={9} />}
      {status === "private" && <FaLock size={9} />}
      {cfg.label}
    </span>
  );
}

function ProjectModal({
  project,
  categoryIcon,
  onClose,
}: {
  project: Project;
  categoryIcon: React.ElementType;
  onClose: () => void;
}) {
  const Icon = categoryIcon;
  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50 px-4"
      style={{ backgroundColor: "rgba(0,0,0,0.85)" }}
      onClick={onClose}
    >
      <div
        className={
          "relative overflow-hidden bg-[#0f0f13] p-8 rounded-xl w-full max-w-lg border " +
          (project.featured ? "border-primary" : "border-white/20")
        }
        style={project.featured ? { boxShadow: "0 0 40px rgba(201,162,39,0.15)" } : {}}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Watermark */}
        <div className="absolute -bottom-6 -right-6 opacity-5 pointer-events-none">
          <Icon size={160} className="text-primary" />
        </div>

        <div className="relative z-10">
          {/* Badges */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.isOwnProduct && (
              <span className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-primary text-black">
                <FaGlobe size={10} /> Own Product
              </span>
            )}
            {project.featured && !project.isOwnProduct && (
              <span className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-primary/20 text-primary border border-primary/30">
                <FaStar size={10} /> Featured
              </span>
            )}
            {project.company && (
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/5 text-gray-400 border border-white/10">
                {project.company}
              </span>
            )}
            <StatusBadge status={project.status} />
          </div>

          <h3 className="text-2xl font-bold text-primary">{project.title}</h3>
          {project.isOwnProduct && (
            <p className="text-sm text-primary/70 mt-1">🌐 careerlens.co.in</p>
          )}

          <p className="text-gray-300 mt-4 leading-relaxed text-sm">{project.desc}</p>

          <div className="w-full h-[1px] bg-white/10 my-5" />

          <h4 className="text-white font-semibold text-sm mb-2">Tech Stack</h4>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((tech, i) => (
              <span key={i} className="px-3 py-1 bg-primary text-black rounded-full text-xs font-medium">
                {tech}
              </span>
            ))}
          </div>

          <div className="w-full h-[1px] bg-white/10 my-5" />

          <div className="flex flex-wrap gap-3">
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-primary text-black rounded-full text-sm font-semibold hover:scale-105 transition">
                <FaGithub /> View on GitHub
              </a>
            )}
            {project.websiteLink && (
              <a href={project.websiteLink} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-primary text-black rounded-full text-sm font-semibold hover:scale-105 transition">
                <FaExternalLinkAlt /> Visit careerlens.co.in
              </a>
            )}
            <button onClick={onClose}
              className="px-4 py-2 border border-gray-600 text-gray-400 hover:border-primary hover:text-primary rounded-full text-sm transition">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Bento Card Components ────────────────────────────────────────────────

function HeroCard({ project, icon: _icon, onSelect }: { project: Project; icon: React.ElementType; onSelect: (e: React.MouseEvent) => void }) {
  return (
    <div
      className="relative rounded-xl p-[1.5px] col-span-1 md:col-span-2 lg:col-span-3"
      style={{
        background: "linear-gradient(120deg, #c9a227 0%, #ffffff10 40%, #c9a227 100%)",
        backgroundSize: "200% 200%",
        animation: "shimmer 4s linear infinite",
      }}
    >
      <div className="relative overflow-hidden bg-[#0f0f13] rounded-xl p-8 border-l-4 border-primary group min-h-[200px]">
        <div className="absolute -bottom-6 -right-6 opacity-5 group-hover:opacity-10 transition duration-500 pointer-events-none">
          <FaBrain size={200} className="text-primary" />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start">
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-primary text-black">
                <FaGlobe size={10} /> Own Product
              </span>
              <span className="flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-primary/20 text-primary border border-primary/30">
                <FaStar size={10} /> Featured
              </span>
              <StatusBadge status={project.status} />
            </div>
            <h3 className="text-2xl md:text-3xl font-black text-primary">{project.title}</h3>
            <p className="text-xs text-primary/70 mt-1 mb-3">🌐 careerlens.co.in</p>
            <p className="text-gray-300 text-sm leading-relaxed max-w-2xl">{project.desc}</p>
            <div className="flex flex-wrap gap-2 mt-4">
              {project.tech.map((tech, j) => (
                <span key={j} className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20">{tech}</span>
              ))}
            </div>
          </div>
          <div className="flex flex-row md:flex-col gap-3 shrink-0 w-full md:w-auto">
            {project.websiteLink && (
              <a href={project.websiteLink} target="_blank" rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex items-center justify-center gap-2 px-5 py-2.5 bg-primary text-black rounded-full text-sm font-bold hover:brightness-110 hover:scale-105 transition duration-300 flex-1 md:flex-none"
                style={{ boxShadow: "0 0 20px rgba(201,162,39,0.3)" }}>
                <FaExternalLinkAlt size={12} /> Visit careerlens.co.in
              </a>
            )}
            <button onClick={onSelect}
              className="flex items-center justify-center gap-2 px-5 py-2.5 border border-primary/30 text-primary rounded-full text-sm font-semibold hover:border-primary hover:bg-primary/10 transition duration-300 flex-1 md:flex-none">
              <FaArrowRight size={12} /> View Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function LargeCard({ project, icon, onSelect }: { project: Project; icon: React.ElementType; onSelect: (e: React.MouseEvent) => void }) {
  const Icon = icon;
  const companyIconMap: Record<string, React.ElementType> = {
    "Turing": FaFlask,
    "HandShakeAI": FaShieldAlt,
    "Brinx": FaLaptopCode,
  };
  const CompanyIcon = project.company ? (companyIconMap[project.company] || Icon) : Icon;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      onClick={onSelect}
      className={
        "cursor-pointer relative overflow-hidden rounded-xl border transition duration-300 group " +
        "col-span-1 md:col-span-2 lg:col-span-2 min-h-[260px] flex flex-col " +
        "bg-primary/5 border-primary/30 hover:border-primary p-7"
      }
      style={{ boxShadow: "inset 0 0 40px rgba(201,162,39,0.03)" }}
    >
      {/* Background watermark */}
      <div className="absolute -bottom-4 -right-4 opacity-5 group-hover:opacity-10 transition duration-500 pointer-events-none">
        <CompanyIcon size={130} className="text-primary" />
      </div>
      {/* Shimmer overlay */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none rounded-xl"
        style={{ background: "linear-gradient(135deg, rgba(201,162,39,0.05) 0%, transparent 60%)" }} />

      <div className="relative z-10 flex flex-col flex-1">
        {/* Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          {project.featured && (
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold bg-primary/20 text-primary border border-primary/30">
              <FaStar size={9} /> Featured
            </span>
          )}
          {project.company && (
            <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-white/5 text-gray-400 border border-white/10">
              {project.company}
            </span>
          )}
          <StatusBadge status={project.status} />
        </div>

        <h4 className="text-xl font-bold text-primary mb-3 leading-snug">{project.title}</h4>
        <p className="text-gray-400 text-sm leading-relaxed line-clamp-4">{project.desc}</p>

        <div className="w-full h-[1px] bg-white/10 my-4" />

        <div className="flex flex-wrap gap-2">
          {project.tech.slice(0, 5).map((tech, j) => (
            <span key={j} className="px-2.5 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20">{tech}</span>
          ))}
          {project.tech.length > 5 && (
            <span className="px-2.5 py-1 text-xs rounded-full bg-white/5 text-gray-500 border border-white/10">+{project.tech.length - 5} more</span>
          )}
        </div>

        <div className="mt-auto pt-4">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 group-hover:bg-primary group-hover:text-black transition duration-300">
            View Details <FaArrowRight size={9} />
          </span>
        </div>
      </div>
    </motion.div>
  );
}

function MediumCard({ project, icon, index, onSelect }: { project: Project; icon: React.ElementType; index: number; onSelect: (e: React.MouseEvent) => void }) {
  const Icon = icon;
  const cardNumber = String(index + 1).padStart(2, "0");
  return (
    <motion.div
      whileHover={{ y: -3 }}
      onClick={onSelect}
      className={
        "cursor-pointer relative overflow-hidden p-7 rounded-xl border transition duration-300 group flex flex-col min-h-[240px] " +
        "col-span-1 md:col-span-1 lg:col-span-1 " +
        (project.featured
          ? "bg-primary/5 border-primary/40 hover:border-primary"
          : "bg-white/5 border-white/10 hover:border-primary")
      }
    >
      <div className="absolute top-4 right-5 text-5xl font-black text-primary/5 group-hover:text-primary/10 transition duration-500 pointer-events-none select-none leading-none">
        {cardNumber}
      </div>
      <div className="absolute -bottom-4 -right-4 opacity-0 group-hover:opacity-5 transition duration-500 pointer-events-none">
        <Icon size={100} className="text-primary" />
      </div>
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none rounded-xl"
        style={{ background: "linear-gradient(135deg, rgba(201,162,39,0.04) 0%, transparent 60%)" }} />

      <div className="relative z-10 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          {project.featured && (
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-primary/20 text-primary border border-primary/30">
              <FaStar size={9} /> Featured
            </span>
          )}
          <StatusBadge status={project.status} />
        </div>
        <h4 className={
          "text-lg font-bold mb-2 group-hover:text-primary transition duration-200 " +
          (project.featured ? "text-primary" : "text-white")
        }>{project.title}</h4>
        <p className="text-gray-400 text-sm leading-relaxed line-clamp-3">{project.desc}</p>
        <div className="w-full h-[1px] bg-white/10 my-4" />
        <div className="flex flex-wrap gap-1.5">
          {project.tech.slice(0, 4).map((tech, j) => (
            <span key={j} className="px-2 py-0.5 text-xs rounded-full bg-primary/10 text-primary border border-primary/20">{tech}</span>
          ))}
          {project.tech.length > 4 && (
            <span className="px-2 py-0.5 text-xs rounded-full bg-white/5 text-gray-500 border border-white/10">+{project.tech.length - 4}</span>
          )}
        </div>
        <div className="mt-auto pt-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 group-hover:bg-primary group-hover:text-black transition duration-300">
            View Details <FaArrowRight size={9} />
          </span>
        </div>
      </div>
    </motion.div>
  );
}

function SmallCard({ project, icon, index: _index , onSelect }: { project: Project; icon: React.ElementType; index: number; onSelect: (e: React.MouseEvent) => void }) {
  const Icon = icon;
  return (
    <motion.div
      whileHover={{ y: -2 }}
      onClick={onSelect}
      className="cursor-pointer relative overflow-hidden p-5 rounded-xl border border-white/10 bg-white/5 hover:border-primary transition duration-300 group flex flex-col min-h-[180px] col-span-1"
    >
      <div className="absolute -bottom-3 -right-3 opacity-0 group-hover:opacity-5 transition duration-500 pointer-events-none">
        <Icon size={70} className="text-primary" />
      </div>
      <div className="relative z-10 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-2 flex-wrap">
          {project.company && (
            <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/5 text-gray-500 border border-white/10">
              {project.company}
            </span>
          )}
          <StatusBadge status={project.status} />
        </div>
        <h4 className="text-sm font-bold text-white group-hover:text-primary transition duration-200 mb-2 leading-snug">
          {project.title}
        </h4>
        <p className="text-gray-500 text-xs leading-relaxed line-clamp-2">{project.desc}</p>
        <div className="mt-auto pt-3 flex flex-wrap gap-1">
          {project.tech.slice(0, 2).map((tech, j) => (
            <span key={j} className="px-2 py-0.5 text-[10px] rounded-full bg-primary/10 text-primary border border-primary/20">{tech}</span>
          ))}
          {project.tech.length > 2 && (
            <span className="px-2 py-0.5 text-[10px] rounded-full bg-white/5 text-gray-600 border border-white/10">+{project.tech.length - 2}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// ─── Bento Grid ───────────────────────────────────────────────────────────
function BentoGrid({
  projects,
  categoryIcon,
  onSelect,
}: {
  projects: Project[];
  categoryIcon: React.ElementType;
  onSelect: (project: Project, icon: React.ElementType, e: React.MouseEvent) => void;
}) {
  let mediumIndex = 0;
  let smallIndex = 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
      {projects.map((project, i) => {
        if (project.size === "hero") {
          return (
            <HeroCard
              key={i}
              project={project}
              icon={categoryIcon}
              onSelect={(e) => onSelect(project, categoryIcon, e)}
            />
          );
        }
        if (project.size === "large") {
          return (
            <LargeCard
              key={i}
              project={project}
              icon={categoryIcon}
              onSelect={(e) => onSelect(project, categoryIcon, e)}
            />
          );
        }
        if (project.size === "medium") {
          const idx = mediumIndex++;
          return (
            <MediumCard
              key={i}
              project={project}
              icon={categoryIcon}
              index={idx}
              onSelect={(e) => onSelect(project, categoryIcon, e)}
            />
          );
        }
        // small
        const idx = smallIndex++;
        return (
          <SmallCard
            key={i}
            project={project}
            icon={categoryIcon}
            index={idx}
            onSelect={(e) => onSelect(project, categoryIcon, e)}
          />
        );
      })}
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────
export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<number | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedCategoryIcon, setSelectedCategoryIcon] =
    useState<React.ElementType>(() => FaBrain);

  const handleSelectProject = (
    project: Project,
    icon: React.ElementType,
    e: React.MouseEvent
  ) => {
    e.stopPropagation();
    setSelectedCategoryIcon(() => icon);
    setSelectedProject(project);
  };

  return (
    <section id="projects" className="px-4 sm:px-10 py-24">
      <style>{`
        @keyframes shimmer {
          0%   { background-position: 0% 50%;   }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0% 50%;   }
        }
      `}</style>

      <h2 className="text-4xl font-bold text-primary text-center">Projects</h2>
      <div className="w-20 h-1 bg-primary mx-auto mt-4 rounded-full" />
      <p className="text-center text-gray-500 text-sm mt-4 tracking-wide">
        {totalProjects} projects across {categories.length} categories — click a category to explore
      </p>

      {/* CATEGORY TABS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
        {categories.map((category, index) => {
          const Icon = category.icon;
          const isActive = activeCategory === index;
          return (
            <motion.div
              key={index}
              whileHover={{ scale: 1.02, y: -4 }}
              onClick={() => setActiveCategory(isActive ? null : index)}
              className={
                "relative cursor-pointer rounded-xl border text-center " +
                "transition duration-300 overflow-hidden group " +
                (isActive
                  ? "bg-primary text-black border-primary"
                  : "bg-white/5 border-white/10 hover:border-primary text-white")
              }
              style={isActive ? { boxShadow: "0 0 28px rgba(201,162,39,0.35)" } : {}}
            >
              <div className={"absolute top-0 left-0 w-full h-[3px] transition duration-300 " + (isActive ? "bg-black/20" : "bg-primary/40 group-hover:bg-primary")} />
              <div className="absolute inset-0 pointer-events-none" style={{
                background: isActive
                  ? "linear-gradient(180deg, rgba(0,0,0,0.1) 0%, transparent 100%)"
                  : "linear-gradient(180deg, rgba(201,162,39,0.04) 0%, transparent 100%)",
              }} />
              <div className={"absolute -bottom-2 -right-2 transition duration-300 " + (isActive ? "opacity-10" : "opacity-[0.07] group-hover:opacity-[0.12]")}>
                <Icon size={80} />
              </div>
              <div className="relative z-10 p-5">
                <div className="flex justify-center mb-3">
                  <div className={"p-2.5 rounded-full border transition duration-300 " + (isActive ? "bg-black/20 border-black/20" : "bg-primary/10 border-primary/20 group-hover:bg-primary/20")}>
                    <Icon size={20} />
                  </div>
                </div>
                <h3 className="text-xs font-bold leading-snug">{category.title}</h3>
                <div className="mt-2 flex justify-center">
                  <span className={"px-2.5 py-0.5 rounded-full text-xs font-semibold " + (isActive ? "bg-black/20 text-black" : "bg-primary/10 text-primary border border-primary/20")}>
                    {category.projects.length} projects
                  </span>
                </div>
              </div>
              {isActive && (
                <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 w-full h-[3px] bg-black/20" />
              )}
            </motion.div>
          );
        })}
      </div>

      {/* BENTO GRID */}
      <AnimatePresence mode="wait">
        {activeCategory !== null && (
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.4 }}
          >
            <BentoGrid
              projects={categories[activeCategory].projects}
              categoryIcon={categories[activeCategory].icon}
              onSelect={handleSelectProject}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          categoryIcon={selectedCategoryIcon}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}