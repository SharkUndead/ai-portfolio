import Image from "next/image";
import Link from "next/link";

const metrics = [
  { label: "mAP@0.5 tốt nhất", value: "98.2%" },
  { label: "mAP@0.5:0.95", value: "74.8%" },
  { label: "Tốc độ xử lý", value: "145 FPS" },
  { label: "Thời gian dự án", value: "02/2026 - 06/2026" },
];

const pipeline = [
  {
    title: "Chuẩn bị dữ liệu",
    description:
      "Tổng hợp dữ liệu hình ảnh/video giao thông góc nhìn cao, chuẩn hóa kích thước đầu vào và áp dụng tăng cường dữ liệu để mô hình hoạt động ổn định hơn trong nhiều điều kiện quan sát.",
  },
  {
    title: "Huấn luyện và đánh giá",
    description:
      "Huấn luyện đối chứng YOLOv5n, YOLOv8n và YOLOv10n, sau đó so sánh theo mAP, Precision, Recall, F1-score và FPS để chọn mô hình phù hợp nhất.",
  },
  {
    title: "Theo dõi và đếm xe",
    description:
      "Tích hợp ByteTrack để duy trì ID phương tiện qua nhiều khung hình, kết hợp vùng ROI và vạch đếm ảo để thống kê lưu lượng xe đi qua.",
  },
  {
    title: "Demo và xuất kết quả",
    description:
      "Xây dựng giao diện Streamlit cho phép tải video, cấu hình vùng quan tâm, xử lý video và hiển thị kết quả gồm số xe, lưu lượng trung bình và trạng thái giao thông.",
  },
];

const resultImages = [
  {
    src: "/images/vehicle_detection/tracking-result.png",
    title: "Khung hình phát hiện và theo dõi",
    description:
      "Các khung màu xanh là bounding box của phương tiện được YOLO phát hiện. Mỗi xe có ID theo dõi từ ByteTrack và confidence score để thể hiện độ tin cậy của dự đoán. Vùng đa giác màu xanh là ROI dùng để giới hạn khu vực phân tích; đường màu vàng là vạch đếm xe.",
  },
  {
    src: "/images/vehicle_detection/demo-upload.png",
    title: "Giao diện cấu hình trước khi xử lý",
    description:
      "Người dùng tải video giao thông lên hệ thống, xem trước video gốc và điều chỉnh các thanh trượt để đặt ROI, vạch đếm và vùng phân tích. Cách làm này giúp hệ thống có thể áp dụng cho nhiều góc camera khác nhau.",
  },
  {
    src: "/images/vehicle_detection/analysis-result.png",
    title: "Bảng kết quả sau khi xử lý",
    description:
      "Sau khi chạy mô hình, hệ thống trả về tổng lưu lượng xe đã đếm, lưu lượng trung bình ước tính theo phút và trạng thái xử lý. Đây là phần tổng hợp để người dùng nhanh chóng nắm được tình hình giao thông trong video.",
  },
];

const performanceItems = [
  {
    src: "/images/vehicle_detection/overall-comparison.png",
    title: "So sánh YOLOv5n, YOLOv8n và YOLOv10n",
    explanation:
      "Biểu đồ này dùng để chọn kiến trúc chính cho hệ thống. YOLOv8n đạt mAP@0.5 cao nhất là 98.2%, mAP@0.5:0.95 đạt 74.8% và tốc độ khoảng 145 FPS, nên được chọn vì cân bằng tốt giữa độ chính xác và tốc độ xử lý.",
  },
  {
    src: "/images/vehicle_detection/yolov8-training.png",
    title: "Diễn biến huấn luyện YOLOv8n",
    explanation:
      "Các đường loss giảm dần và các chỉ số đánh giá tăng rồi ổn định cho thấy quá trình huấn luyện hội tụ tốt. Biểu đồ này giúp kiểm tra mô hình không chỉ đạt chỉ số cao ở cuối quá trình mà còn học ổn định qua các epoch.",
  },
];

const tuningScenarios = [
  {
    model: "YOLOv5n",
    bestConfig: "HighRes",
    scenarios: "Baseline 640, HighRes 768, StableLR 640",
    result: "HighRes tăng mAP@0.5:0.95 từ 71.90% lên 72.65%.",
    comment:
      "Tăng độ phân giải giúp mô hình định vị hộp giới hạn tốt hơn, đặc biệt với phương tiện nhỏ trong ảnh. StableLR vẫn phát hiện được xe nhưng mAP@0.5:0.95 giảm mạnh còn 63.93%, cho thấy learning rate thủ công chưa phù hợp.",
  },
  {
    model: "YOLOv8n",
    bestConfig: "HighRes",
    scenarios: "Baseline 640, HighRes 768, StableLR 640 + AdamW",
    result: "HighRes đạt mAP@0.5:0.95 là 72.64%, cao nhất trong nhóm tinh chỉnh YOLOv8n.",
    comment:
      "Việc tăng ảnh đầu vào từ 640 lên 768 cải thiện nhẹ độ chính xác không gian nhưng gần như không làm tăng độ trễ. StableLR cho FPS cao hơn nhưng độ chính xác giảm nhẹ, nên không phải lựa chọn tối ưu nếu ưu tiên chất lượng định vị.",
  },
  {
    model: "YOLOv10n",
    bestConfig: "Baseline",
    scenarios: "Baseline 640, HighRes 768, CosineLR 768 + AdamW",
    result: "Baseline đạt mAP@0.5:0.95 là 71.97% và tốc độ khoảng 93 FPS.",
    comment:
      "Với YOLOv10n, tăng độ phân giải không cải thiện độ chính xác, còn CosineLR làm giảm cả mAP và FPS. Điều này cho thấy cấu hình mặc định cân bằng hơn trong phạm vi dữ liệu của đồ án.",
  },
];

const finalComparisonRows = [
  {
    architecture: "YOLOv8n",
    config: "Trước tinh chỉnh",
    note: "Kết quả huấn luyện ban đầu",
    map50: "98.2",
    map5095: "74.8",
  },
  {
    architecture: "YOLOv5n",
    config: "Sau tinh chỉnh - HighRes",
    note: "Tăng ảnh đầu vào lên 768x768",
    map50: "96.9",
    map5095: "72.65",
  },
  {
    architecture: "YOLOv8n",
    config: "Sau tinh chỉnh - HighRes",
    note: "Tăng ảnh đầu vào lên 768x768",
    map50: "97.28",
    map5095: "72.64",
  },
  {
    architecture: "YOLOv10n",
    config: "Sau tinh chỉnh - Baseline",
    note: "Cấu hình mặc định tốt nhất trong nhóm YOLOv10n",
    map50: "97.08",
    map5095: "71.97",
  },
  {
    architecture: "YOLOv5n",
    config: "Trước tinh chỉnh",
    note: "Kết quả huấn luyện ban đầu",
    map50: "97.4",
    map5095: "72.1",
  },
  {
    architecture: "YOLOv10n",
    config: "Trước tinh chỉnh",
    note: "Kết quả huấn luyện ban đầu",
    map50: "96.9",
    map5095: "71.2",
  },
];

export default function VehicleDetectionProject() {
  return (
    <main className="min-h-screen bg-white pb-20 text-neutral-950 font-sans selection:bg-sky-200">
      <div className="container mx-auto px-6 pt-8">
        <Link href="/" className="text-sm font-medium text-sky-700 transition hover:text-sky-900">
          ← Quay lại trang chủ
        </Link>
      </div>

      <header className="container mx-auto px-6 py-12">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-700">
              Thị giác máy tính
            </p>
            <h1 className="mt-3 text-4xl font-bold leading-tight text-neutral-950 md:text-5xl">
              Phát hiện phương tiện và ước lượng mật độ giao thông
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-neutral-700">
              Dự án xây dựng hệ thống phân tích giao thông từ video thực tế. Hệ thống phát hiện
              phương tiện bằng YOLO, theo dõi chuyển động bằng ByteTrack, đếm xe qua vạch ảo và
              ước lượng mật độ lưu thông trong vùng quan tâm. Mục tiêu không chỉ là nhận diện xe,
              mà còn chuyển kết quả nhận diện thành thông tin dễ hiểu phục vụ đánh giá tình trạng
              giao thông.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {["YOLOv5", "YOLOv8", "YOLOv10", "ByteTrack", "OpenCV", "Streamlit"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-neutral-200 bg-neutral-50 px-3 py-1 text-sm text-neutral-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="relative h-[320px] overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100 shadow-lg md:h-[420px]">
            <Image
              src="/images/vehicle_detection/banner.png"
              alt="Phát hiện, theo dõi và trực quan hóa mật độ giao thông"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </header>

      <section className="container mx-auto grid gap-5 px-6 py-8 md:grid-cols-4">
        {metrics.map((metric) => (
          <div key={metric.label} className="rounded-lg border border-neutral-200 bg-neutral-50 p-5">
            <p className="text-sm text-neutral-600">{metric.label}</p>
            <p className="mt-2 text-2xl font-bold text-neutral-950">{metric.value}</p>
          </div>
        ))}
      </section>

      <section className="container mx-auto px-6 py-10">
        <div className="rounded-lg border border-neutral-200 bg-white p-6 shadow-sm md:p-8">
          <h2 className="text-2xl font-bold text-neutral-950">Quy trình thực hiện</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {pipeline.map((item, index) => (
              <div key={item.title} className="rounded-lg border border-neutral-200 bg-neutral-50 p-5">
                <p className="text-sm font-semibold text-sky-700">Bước {index + 1}</p>
                <h3 className="mt-2 font-semibold text-neutral-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-700">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container mx-auto px-6 py-10">
        <h2 className="text-2xl font-bold text-neutral-950">Cách hệ thống hoạt động qua ảnh kết quả</h2>
        <p className="mt-3 max-w-3xl text-neutral-700">
          Các ảnh dưới đây không chỉ là minh họa giao diện. Chúng thể hiện ba bước chính của hệ
          thống: cấu hình vùng phân tích, chạy mô hình phát hiện/theo dõi, sau đó tổng hợp thành
          chỉ số giao thông dễ đọc.
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {resultImages.map((item) => (
            <article key={item.src} className="overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-sm">
              <div className="relative h-64 bg-neutral-50">
                <Image src={item.src} alt={item.title} fill className="object-contain p-2" />
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-neutral-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-700">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-6 py-10">
        <h2 className="text-2xl font-bold text-neutral-950">Đánh giá hiệu suất mô hình</h2>
        <p className="mt-3 max-w-3xl text-neutral-700">
          Tôi chỉ giữ lại các biểu đồ có vai trò rõ ràng: một biểu đồ để so sánh các kiến trúc
          YOLO và một biểu đồ để kiểm tra quá trình huấn luyện. Các biểu đồ tinh chỉnh lặp lại đã
          được bỏ để phần này dễ đọc hơn.
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {performanceItems.map((item) => (
            <article key={item.src} className="overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-sm">
              <div className="relative h-72 bg-neutral-50 md:h-96">
                <Image src={item.src} alt={item.title} fill className="object-contain p-3" />
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-neutral-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-700">{item.explanation}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-6 py-10">
        <h2 className="text-2xl font-bold text-neutral-950">Tinh chỉnh tham số và đánh giá ảnh hưởng</h2>
        <p className="mt-3 max-w-3xl text-neutral-700">
          Sau bước so sánh đối chứng giữa các kiến trúc YOLO, dự án tiếp tục khảo sát ảnh hưởng
          của các tham số huấn luyện. Các kịch bản chính gồm thay đổi độ phân giải đầu vào, batch
          size, optimizer và learning-rate scheduler. Mục tiêu của phần này là kiểm tra xem việc
          tinh chỉnh tham số có cải thiện chất lượng phát hiện hay không, đặc biệt ở chỉ số
          mAP@0.5:0.95 vì chỉ số này phản ánh yêu cầu định vị hộp giới hạn nghiêm ngặt hơn.
        </p>

        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {tuningScenarios.map((item) => (
            <article key={item.model} className="rounded-lg border border-neutral-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-semibold text-sky-700">{item.model}</p>
              <h3 className="mt-2 text-lg font-bold text-neutral-950">
                Cấu hình tốt nhất: {item.bestConfig}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                <span className="font-semibold text-neutral-950">Kịch bản:</span> {item.scenarios}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                <span className="font-semibold text-neutral-950">Kết quả:</span> {item.result}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-neutral-700">{item.comment}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-lg border border-neutral-200 bg-neutral-50 p-6">
          <h3 className="text-lg font-bold text-neutral-950">Nhận xét tổng hợp</h3>
          <div className="mt-4 grid gap-4 text-sm leading-relaxed text-neutral-700 md:grid-cols-3">
            <p>
              Độ phân giải đầu vào có ảnh hưởng rõ nhất ở YOLOv5n và YOLOv8n. Khi tăng từ
              640x640 lên 768x768, mô hình có thêm thông tin không gian để định vị các phương
              tiện nhỏ, nên mAP@0.5:0.95 được cải thiện nhẹ.
            </p>
            <p>
              Với YOLOv10n, cấu hình Baseline lại hiệu quả hơn HighRes. Điều này cho thấy tăng
              độ phân giải không phải lúc nào cũng tốt; hiệu quả còn phụ thuộc vào kiến trúc mô
              hình và đặc điểm dữ liệu.
            </p>
            <p>
              Các kịch bản thay đổi optimizer hoặc learning rate như StableLR/CosineLR không tạo
              ra cải thiện ổn định. Trong phạm vi đồ án, lựa chọn kiến trúc YOLOv8n có tác động
              lớn hơn so với việc tinh chỉnh siêu tham số nhỏ lẻ.
            </p>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-sm">
          <div className="border-b border-neutral-200 p-5">
            <h3 className="text-lg font-bold text-neutral-950">
              Bảng 3.10 - So sánh các mô hình tốt nhất trước và sau khảo sát tham số
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-neutral-700">
              Trong bản báo cáo Word, cụm “đối chứng 3.4” là kết quả huấn luyện ban đầu ở mục so
              sánh YOLOv5n, YOLOv8n và YOLOv10n trước khi tinh chỉnh tham số. Để dễ đọc hơn, bảng
              dưới đây đổi thành “Trước tinh chỉnh” và “Sau tinh chỉnh”, đồng thời ghi rõ thay đổi
              chính của từng cấu hình.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-neutral-50 text-neutral-950">
                <tr>
                  <th className="px-5 py-3 font-semibold">Kiến trúc mô hình</th>
                  <th className="px-5 py-3 font-semibold">Trạng thái</th>
                  <th className="px-5 py-3 font-semibold">Ý nghĩa</th>
                  <th className="px-5 py-3 font-semibold">mAP@0.5 (%)</th>
                  <th className="px-5 py-3 font-semibold">mAP@0.5:0.95 (%)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 text-neutral-700">
                {finalComparisonRows.map((row) => (
                  <tr
                    key={`${row.architecture}-${row.config}`}
                    className={row.architecture === "YOLOv8n" && row.config === "Trước tinh chỉnh" ? "bg-sky-50" : ""}
                  >
                    <td className="px-5 py-3 font-medium text-neutral-950">{row.architecture}</td>
                    <td className="px-5 py-3">{row.config}</td>
                    <td className="px-5 py-3">{row.note}</td>
                    <td className="px-5 py-3">{row.map50}</td>
                    <td className="px-5 py-3">{row.map5095}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}
