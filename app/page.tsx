import Image from "next/image";
import Link from "next/link";

const skills = [
  {
    title: "Lập trình",
    items: ["Python", "SQL", "JavaScript", "HTML", "CSS"],
  },
  {
    title: "AI & Dữ liệu",
    items: ["Machine Learning", "Deep Learning", "LLMs", "Computer Vision", "Power BI"],
  },
  {
    title: "Framework",
    items: ["ReactJS", "Next.js", "Flask", "TailwindCSS", "Bootstrap"],
  },
  {
    title: "Công cụ AI",
    items: ["Prompt Engineering", "ChatGPT", "Claude", "Gemini", "Codex"],
  },
];

const experiences = [
  {
    company: "VinSmart Future - DLKS",
    role: "Thực tập sinh AI",
    time: "04/2026 - Hiện tại",
    points: [
      "Phát triển giao diện cho nền tảng AI Search sử dụng RAG, gồm Search UI, Context UI và Evaluation Dashboard.",
      "Tích hợp frontend với backend thông qua REST API và ánh xạ schema dữ liệu.",
      "Thiết kế phần trực quan hóa kết quả truy xuất, metadata, citations và ngữ cảnh dùng cho LLM.",
      "Tham gia xây dựng nền tảng AI Assistant cho lĩnh vực du lịch, khách sạn và giải trí.",
    ],
  },
  {
    company: "National Institute of Digital Technology and Digital Transformation",
    role: "Thực tập sinh Công nghệ",
    time: "01/2026 - 03/2026",
    points: [
      "Thu thập yêu cầu và thiết kế kiến trúc dữ liệu POC cho hệ thống quản lý nhân sự.",
      "Triển khai tính năng chấm công bằng mã QR nhằm tự động hóa quy trình check-in/check-out.",
      "Tối ưu thiết kế cơ sở dữ liệu, quy trình tự động hóa, tài liệu kỹ thuật và SOP.",
    ],
  },
  {
    company: "VIA Joint Stock Company",
    role: "Thực tập sinh Front-end",
    time: "03/2025 - 04/2025",
    points: [
      "Phát triển giao diện web/mobile responsive bằng ReactJS, HTML, CSS và JavaScript.",
      "Xây dựng giao diện đa thiết bị với TailwindCSS và Bootstrap.",
      "Tích hợp frontend với backend API và duy trì các component có thể tái sử dụng.",
    ],
  },
];

const projects = [
  {
    title: "Phát hiện phương tiện và ước lượng mật độ giao thông",
    href: "/projects/vehicle_detection",
    image: "/images/vehicle_detection/banner.png",
    alt: "Hệ thống phát hiện phương tiện và ước lượng mật độ giao thông",
    description:
      "Hệ thống thị giác máy tính xử lý video giao thông thực tế, kết hợp YOLO và ByteTrack để phát hiện, theo dõi, đếm phương tiện và ước lượng mật độ lưu thông.",
    tags: ["YOLOv8", "YOLOv10", "ByteTrack", "Computer Vision"],
    metric: "98.2% mAP@0.5",
    time: "02/2026 - 06/2026",
  },
  {
    title: "Hệ thống dự đoán bệnh lá cà chua",
    href: "/projects/ca_chua",
    image: "/images/ca_chua/data_random.png",
    alt: "Dự án phân loại bệnh lá cà chua",
    description:
      "Mô hình phân loại 11 lớp bệnh lá cà chua, kết hợp transfer learning, fine-tuning, so sánh kiến trúc và giải thích bằng Grad-CAM.",
    tags: ["Python", "Deep Learning", "EfficientNetB0", "Grad-CAM"],
    metric: "96.14% accuracy",
    time: "08/2025 - 12/2025",
  },
  {
    title: "Website dự đoán sức khỏe tinh thần học sinh",
    href: "/projects/tam_ly",
    image: "/images/tam_ly/banner.png",
    alt: "Website dự đoán sức khỏe tinh thần học sinh",
    description:
      "Website dự đoán sử dụng Random Forest, LightGBM và MLPClassifier, kết hợp bộ câu hỏi đánh giá và cơ chế tính điểm tâm lý.",
    tags: ["Scikit-learn", "LightGBM", "Flask", "MLP"],
    metric: "Mô hình Stacking",
    time: "03/2025 - 07/2025",
  },
  {
    title: "Báo cáo phân tích doanh thu",
    href: "/projects/sales_analysis",
    image: "/images/sale_analysis/banner.png",
    alt: "Báo cáo phân tích doanh thu e-commerce",
    description:
      "Pipeline tự động phân tích dữ liệu bán hàng e-commerce, tập trung vào xu hướng doanh thu, hiệu suất theo khu vực và sản phẩm thường mua kèm.",
    tags: ["Python", "Pandas", "Matplotlib", "EDA"],
    metric: "186K+ rows",
    time: "01/2025 - 02/2025",
  },
];

const education = [
  {
    school: "Đại học Thủy Lợi",
    program: "Cử nhân Công nghệ thông tin",
    time: "2021 - 2025",
    description:
      "Tập trung vào nền tảng công nghệ thông tin, lập trình, cơ sở dữ liệu, thuật toán, học máy và các bài toán ứng dụng AI.",
  },
  {
    school: "VinUni",
    program: "Quá trình học tập và phát triển chuyên môn",
    time: "04/2026 - 05/2026",
    description:
      "Tham gia quá trình học tập, trao đổi và rèn luyện kỹ năng liên quan đến sản phẩm AI, tư duy triển khai giải pháp và làm việc trong môi trường công nghệ chuyên nghiệp.",
  },
];

export default function Portfolio() {
  return (
    <main className="min-h-screen bg-white text-neutral-950 font-sans selection:bg-sky-200">
      <header className="border-b border-neutral-200 bg-white">
        <div className="container mx-auto grid gap-12 px-6 py-16 md:grid-cols-[1.25fr_0.75fr] md:items-center md:py-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-700">
              AI Engineer / Data Analyst
            </p>
            <h1 className="mt-3 text-4xl font-bold leading-tight text-neutral-950 md:text-6xl">
              Nguyễn Duy Hiếu
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-neutral-700">
              Tôi định hướng phát triển trong lĩnh vực AI Engineering, với trọng tâm là Machine
              Learning, Computer Vision và phân tích dữ liệu. Tôi quan tâm đến việc xây dựng các
              giải pháp có tính ứng dụng thực tế, trình bày kết quả rõ ràng và chuyển đổi mô hình
              AI thành những sản phẩm dễ sử dụng, đáng tin cậy cho người dùng cuối.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="/CV_Nguyen-Duy-Hieu_en.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md bg-neutral-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800"
              >
                Xem CV
              </a>
              <a
                href="https://github.com/SharkUndead"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-neutral-300 px-5 py-3 text-sm font-semibold text-neutral-950 transition hover:border-neutral-950"
              >
                GitHub
              </a>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <div className="relative h-64 w-64 overflow-hidden rounded-full border border-neutral-200 bg-neutral-100 shadow-lg md:h-80 md:w-80">
              <Image
                src="/images/avatar.jpg"
                alt="Ảnh chân dung Nguyễn Duy Hiếu"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </header>

      <section className="container mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-neutral-950">Kỹ năng</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {skills.map((group) => (
            <div key={group.title} className="rounded-lg border border-neutral-200 bg-neutral-50 p-5">
              <h3 className="font-semibold text-neutral-950">{group.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-neutral-200 bg-white px-3 py-1 text-sm text-neutral-700"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-neutral-200 bg-neutral-50">
        <div className="container mx-auto px-6 py-16">
          <h2 className="text-3xl font-bold text-neutral-950">Kinh nghiệm làm việc</h2>
          <p className="mt-3 max-w-3xl text-neutral-700">
            Các vị trí thực tập gần đây giúp tôi tích lũy kinh nghiệm về giao diện sản phẩm AI,
            tích hợp API, thiết kế dữ liệu và tự động hóa quy trình trong môi trường thực tế.
          </p>

          <div className="mt-8 space-y-5">
            {experiences.map((experience) => (
              <article
                key={`${experience.company}-${experience.time}`}
                className="rounded-lg border border-neutral-200 bg-white p-6"
              >
                <div className="flex flex-col justify-between gap-2 md:flex-row md:items-start">
                  <div>
                    <h3 className="text-xl font-semibold text-neutral-950">{experience.role}</h3>
                    <p className="mt-1 text-sky-700">{experience.company}</p>
                  </div>
                  <p className="rounded-md border border-neutral-200 px-3 py-1 text-sm text-neutral-600">
                    {experience.time}
                  </p>
                </div>
                <ul className="mt-5 grid gap-2 text-sm leading-relaxed text-neutral-700 md:grid-cols-2">
                  {experience.points.map((point) => (
                    <li key={point} className="border-l border-sky-300 pl-3">
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-neutral-200 bg-white">
        <div className="container mx-auto px-6 py-16">
          <h2 className="text-3xl font-bold text-neutral-950">Dự án nổi bật</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <Link key={project.title} href={project.href} className="group block">
                <article className="h-full overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-sm transition group-hover:border-sky-400 group-hover:shadow-md">
                  <div className="relative h-56 bg-neutral-100">
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                      <h3 className="text-xl font-bold text-neutral-950 group-hover:text-sky-700">
                        {project.title}
                      </h3>
                      <span className="w-fit rounded-md bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">
                        {project.metric}
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-neutral-700">
                      {project.description}
                    </p>
                    <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-sky-700">
                      {project.time}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-neutral-200 bg-neutral-50 px-3 py-1 text-xs font-semibold text-neutral-700"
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

      <section className="border-t border-neutral-200 bg-neutral-50">
        <div className="container mx-auto px-6 py-16">
          <h2 className="text-3xl font-bold text-neutral-950">Quá trình học tập</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {education.map((item) => (
              <article key={`${item.school}-${item.time}`} className="rounded-lg border border-neutral-200 bg-white p-6">
                <div className="flex flex-col justify-between gap-3 md:flex-row md:items-start">
                  <div>
                    <h3 className="text-xl font-semibold text-neutral-950">{item.school}</h3>
                    <p className="mt-1 text-neutral-700">{item.program}</p>
                  </div>
                  <p className="rounded-md border border-neutral-200 px-3 py-1 text-sm text-neutral-600">
                    {item.time}
                  </p>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-neutral-700">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-neutral-200 px-6 py-8 text-center text-sm text-neutral-500">
        © {new Date().getFullYear()} Nguyễn Duy Hiếu. Xây dựng bằng Next.js và Tailwind CSS.
      </footer>
    </main>
  );
}
