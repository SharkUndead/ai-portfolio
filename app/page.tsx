import Image from "next/image";
import Link from "next/link";

const skills = [
  {
    title: "Programming",
    items: ["Python", "SQL", "JavaScript", "HTML", "CSS"],
  },
  {
    title: "AI & Data",
    items: ["Machine Learning", "Deep Learning", "LLMs", "Computer Vision", "Power BI"],
  },
  {
    title: "Frameworks",
    items: ["ReactJS", "Next.js", "Flask", "TailwindCSS", "Bootstrap"],
  },
  {
    title: "AI Productivity",
    items: ["Prompt Engineering", "ChatGPT", "Claude", "Gemini", "Codex"],
  },
];

const experiences = [
  {
    company: "VinSmart Future - DLKS",
    role: "AI Intern",
    time: "04/2026 - Present",
    points: [
      "Developed interfaces for a RAG-powered AI Search platform, including Search UI, Context UI, and Evaluation Dashboard.",
      "Integrated frontend applications with backend services via REST APIs and data schema mapping.",
      "Designed visualizations for retrieval outputs, metadata, citations, and LLM context.",
      "Collaborated on an AI Assistant platform for travel, hospitality, and entertainment.",
    ],
  },
  {
    company: "National Institute of Digital Technology and Digital Transformation",
    role: "Technology Intern",
    time: "01/2026 - 03/2026",
    points: [
      "Gathered requirements and designed a POC data architecture for an HR management system.",
      "Implemented QR-based attendance tracking for automated employee check-in/check-out.",
      "Optimized database design, workflow automation, technical documentation, and SOPs.",
    ],
  },
  {
    company: "VIA Joint Stock Company",
    role: "Front-end Intern",
    time: "03/2025 - 04/2025",
    points: [
      "Developed responsive web and mobile interfaces using ReactJS, HTML, CSS, and JavaScript.",
      "Built cross-device user interfaces with TailwindCSS and Bootstrap.",
      "Integrated frontend applications with backend APIs and maintained reusable UI components.",
    ],
  },
];

const projects = [
  {
    title: "Vehicle Detection and Traffic Density Estimation",
    href: "/projects/vehicle_detection",
    image: "/images/vehicle_detection/banner.png",
    alt: "Vehicle detection and traffic density estimation system",
    description:
      "End-to-end computer vision system for vehicle detection, tracking, counting, and traffic density visualization on real-world video streams.",
    tags: ["YOLOv8", "YOLOv10", "ByteTrack", "Computer Vision"],
    metric: "98.2% mAP@0.5",
    time: "02/2026 - 06/2026",
  },
  {
    title: "Crop Disease Prediction System",
    href: "/projects/ca_chua",
    image: "/images/ca_chua/data_random.png",
    alt: "Tomato leaf disease classification project",
    description:
      "11-class tomato leaf disease classifier using transfer learning, model comparison, fine-tuning, and Grad-CAM interpretability.",
    tags: ["Python", "Deep Learning", "EfficientNetB0", "Grad-CAM"],
    metric: "96.14% test accuracy",
    time: "08/2025 - 12/2025",
  },
  {
    title: "Student Mental Health Prediction Website",
    href: "/projects/tam_ly",
    image: "/images/tam_ly/banner.png",
    alt: "Student mental health prediction website",
    description:
      "Prediction website using Random Forest, LightGBM, and MLPClassifier with validated questionnaire scoring mechanisms.",
    tags: ["Scikit-learn", "LightGBM", "Flask", "MLP"],
    metric: "Stacking model",
    time: "03/2025 - 07/2025",
  },
  {
    title: "Revenue Analysis Report",
    href: "/projects/sales_analysis",
    image: "/images/sale_analysis/banner.png",
    alt: "E-commerce revenue analysis report",
    description:
      "Automated e-commerce sales analysis pipeline covering peak revenue periods, regional performance, and co-purchased products.",
    tags: ["Python", "Pandas", "Matplotlib", "EDA"],
    metric: "186K+ rows",
    time: "01/2025 - 02/2025",
  },
];

export default function Portfolio() {
  return (
    <main className="min-h-screen bg-gray-950 text-gray-100 font-sans selection:bg-cyan-500 selection:text-white">
      <header className="container mx-auto px-6 py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.35fr_0.65fr] md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
              AI Engineer
            </p>
            <h1 className="mt-3 text-4xl font-bold leading-tight text-white md:text-6xl">
              Nguyễn Duy Hiếu
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-gray-300">
              I build machine learning, computer vision, and data-driven products with Python,
              modern frontend engineering, and practical deployment thinking. My goal is to turn
              raw data and AI models into reliable interfaces that support real-world decisions.
            </p>

            <div className="mt-7 grid gap-3 text-sm text-gray-300 sm:grid-cols-3">
              <a className="hover:text-cyan-300" href="tel:0986082627">
                0986082627
              </a>
              <a className="hover:text-cyan-300" href="mailto:nguyenduyhieu03112003@gmail.com">
                nguyenduyhieu03112003@gmail.com
              </a>
              <span>Hà Đông, Hà Nội</span>
            </div>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="/CV_Nguyen-Duy-Hieu_en.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-cyan-500 px-5 py-3 text-sm font-semibold text-gray-950 transition hover:bg-cyan-400"
              >
                View CV
              </a>
              <a
                href="https://github.com/SharkUndead"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-gray-700 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-300"
              >
                GitHub Profile
              </a>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <div className="relative h-64 w-64 overflow-hidden rounded-full border border-cyan-400/60 bg-gray-900 shadow-2xl md:h-80 md:w-80">
              <Image
                src="/images/avatar.jpg"
                alt="Portrait of Nguyễn Duy Hiếu"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </header>

      <section className="border-y border-gray-800 bg-gray-900/50">
        <div className="container mx-auto grid gap-5 px-6 py-8 sm:grid-cols-3">
          <div>
            <p className="text-2xl font-bold text-white">2.98 / 4.0</p>
            <p className="mt-1 text-sm text-gray-400">GPA, Thuy Loi University</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white">3 internships</p>
            <p className="mt-1 text-sm text-gray-400">Frontend, technology, and AI roles</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white">4 projects</p>
            <p className="mt-1 text-sm text-gray-400">Data analysis, ML, deep learning, CV</p>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-white">Skills</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {skills.map((group) => (
            <div key={group.title} className="rounded-lg border border-gray-800 bg-gray-900 p-5">
              <h3 className="font-semibold text-white">{group.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-gray-800 bg-gray-950 px-3 py-1 text-sm text-cyan-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-gray-800">
        <div className="container mx-auto px-6 py-16">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="text-3xl font-bold text-white">Work Experience</h2>
              <p className="mt-3 max-w-2xl text-gray-400">
                Recent roles from the latest CV, focused on AI product interfaces, data systems,
                API integration, and operational automation.
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-5">
            {experiences.map((experience) => (
              <article
                key={`${experience.company}-${experience.time}`}
                className="rounded-lg border border-gray-800 bg-gray-900 p-6"
              >
                <div className="flex flex-col justify-between gap-2 md:flex-row md:items-start">
                  <div>
                    <h3 className="text-xl font-semibold text-white">{experience.role}</h3>
                    <p className="mt-1 text-cyan-300">{experience.company}</p>
                  </div>
                  <p className="rounded-md border border-gray-800 px-3 py-1 text-sm text-gray-300">
                    {experience.time}
                  </p>
                </div>
                <ul className="mt-5 grid gap-2 text-sm leading-relaxed text-gray-300 md:grid-cols-2">
                  {experience.points.map((point) => (
                    <li key={point} className="border-l border-cyan-500/50 pl-3">
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-gray-800">
        <div className="container mx-auto px-6 py-16">
          <h2 className="text-3xl font-bold text-white">Featured Projects</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <Link key={project.title} href={project.href} className="group block">
                <article className="h-full overflow-hidden rounded-lg border border-gray-800 bg-gray-900 transition group-hover:border-cyan-400/70">
                  <div className="relative h-56 bg-gray-800">
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <h3 className="text-xl font-bold text-white group-hover:text-cyan-300">
                        {project.title}
                      </h3>
                      <span className="w-fit rounded-md bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-200">
                        {project.metric}
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-gray-400">{project.description}</p>
                    <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-cyan-300">
                      {project.time}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-gray-800 bg-gray-950 px-3 py-1 text-xs font-semibold text-gray-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-gray-800">
        <div className="container mx-auto px-6 py-16">
          <h2 className="text-3xl font-bold text-white">Education</h2>
          <div className="mt-8 rounded-lg border border-gray-800 bg-gray-900 p-6">
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-start">
              <div>
                <h3 className="text-xl font-semibold text-white">Thuy Loi University</h3>
                <p className="mt-1 text-gray-300">Bachelor of Information Technology</p>
                <p className="mt-3 text-sm text-gray-400">GPA: 2.98 / 4.0</p>
              </div>
              <p className="rounded-md border border-gray-800 px-3 py-1 text-sm text-gray-300">
                2021 - 2025
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-800 px-6 py-8 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Nguyễn Duy Hiếu. Built with Next.js and Tailwind CSS.
      </footer>
    </main>
  );
}
