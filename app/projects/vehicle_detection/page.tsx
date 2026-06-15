import Image from "next/image";
import Link from "next/link";

const metrics = [
  { label: "Best mAP@0.5", value: "98.2%" },
  { label: "mAP@0.5:0.95", value: "74.8%" },
  { label: "Processing speed", value: "145 FPS" },
  { label: "Project time", value: "02/2026 - 06/2026" },
];

const pipeline = [
  "Evaluated YOLOv5n, YOLOv8n, and YOLOv10n to select the best-performing detector for real-world vehicle streams.",
  "Integrated ByteTrack for object tracking, stable vehicle IDs, and traffic flow monitoring.",
  "Built counting and density analytics to visualize congestion levels across road regions.",
  "Packaged the workflow as a Streamlit demo for video upload, ROI configuration, counting-line setup, and result export.",
];

const gallery = [
  {
    src: "/images/vehicle_detection/tracking-result.png",
    title: "Detection, Tracking, and ROI Overlay",
    description:
      "Real output frame from the project showing vehicle bounding boxes, ByteTrack IDs, confidence scores, ROI region, counting line, and traffic density status.",
  },
  {
    src: "/images/vehicle_detection/demo-upload.png",
    title: "Streamlit Demo Interface",
    description:
      "Application screen for uploading traffic video and configuring ROI/counting-line parameters before processing.",
  },
  {
    src: "/images/vehicle_detection/analysis-result.png",
    title: "Traffic Analysis Output",
    description:
      "Final dashboard section summarizing total vehicle count, estimated average flow, and processing status.",
  },
  {
    src: "/images/vehicle_detection/model-comparison.png",
    title: "Model Comparison",
    description:
      "Experimental comparison chart across YOLO variants, used to justify the selected detector configuration.",
  },
];

export default function VehicleDetectionProject() {
  return (
    <main className="min-h-screen bg-gray-950 pb-20 text-gray-100 font-sans selection:bg-cyan-500 selection:text-white">
      <div className="container mx-auto px-6 pt-8">
        <Link href="/" className="text-sm font-medium text-cyan-300 transition hover:text-cyan-200">
          ← Back to home
        </Link>
      </div>

      <header className="container mx-auto px-6 py-12">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">
              Computer Vision
            </p>
            <h1 className="mt-3 text-4xl font-bold leading-tight text-white md:text-5xl">
              Vehicle Detection and Traffic Density Estimation
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-gray-300">
              An end-to-end traffic analytics system for detecting, tracking, counting, and
              visualizing vehicle density on real-world video streams. The project was developed
              from February 2026 to June 2026 as a computer vision graduation project.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {["YOLOv5", "YOLOv8", "YOLOv10", "ByteTrack", "Computer Vision"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-gray-800 bg-gray-900 px-3 py-1 text-sm text-cyan-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="relative h-[320px] overflow-hidden rounded-lg border border-gray-800 bg-gray-900 shadow-2xl md:h-[420px]">
            <Image
              src="/images/vehicle_detection/banner.png"
              alt="Vehicle detection, tracking, and traffic density visualization"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </header>

      <section className="container mx-auto grid gap-5 px-6 py-8 md:grid-cols-4">
        {metrics.map((metric) => (
          <div key={metric.label} className="rounded-lg border border-gray-800 bg-gray-900 p-5">
            <p className="text-sm text-gray-400">{metric.label}</p>
            <p className="mt-2 text-2xl font-bold text-white">{metric.value}</p>
          </div>
        ))}
      </section>

      <section className="container mx-auto px-6 py-10">
        <div className="rounded-lg border border-gray-800 bg-gray-900 p-6 md:p-8">
          <h2 className="text-2xl font-bold text-white">System Pipeline</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {pipeline.map((item, index) => (
              <div key={item} className="rounded-lg border border-gray-800 bg-gray-950 p-5">
                <p className="text-sm font-semibold text-cyan-300">Step {index + 1}</p>
                <p className="mt-2 text-sm leading-relaxed text-gray-300">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-6 py-10">
        <h2 className="text-2xl font-bold text-white">Project Images From Documentation</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {gallery.map((item) => (
            <article key={item.src} className="overflow-hidden rounded-lg border border-gray-800 bg-gray-900">
              <div className="relative h-64 bg-gray-950 md:h-80">
                <Image src={item.src} alt={item.title} fill className="object-contain p-2" />
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
