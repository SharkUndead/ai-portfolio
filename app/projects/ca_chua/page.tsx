"use client"; // Bắt buộc phải có dòng này để dùng useState cho hiệu ứng click

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function CaChuaProject() {
  // Biến state này sẽ lưu đường dẫn của bức ảnh đang được người dùng click vào
  const [zoomedImg, setZoomedImg] = useState<string | null>(null);

  return (
    <main className="bg-gray-900 text-gray-100 min-h-screen font-sans selection:bg-blue-500 selection:text-white pb-20">
      
      {/* Nút Back */}
      <div className="container mx-auto px-6 pt-8">
        <Link href="/" className="text-blue-400 hover:text-blue-300 flex items-center gap-2 transition-colors w-fit font-medium">
          ← Quay lại Trang chủ
        </Link>
      </div>

      {/* Header */}
      <header className="container mx-auto px-6 py-12 text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6 text-white">Phân loại bệnh lá cà chua với Deep CNN</h1>
        <p className="text-xl text-gray-400 max-w-4xl mx-auto leading-relaxed">
          Nghiên cứu ứng dụng các kiến trúc Mạng nơ-ron tích chập (CNN) tiên tiến kết hợp kỹ thuật Học chuyển giao (Transfer Learning) để tự động phân loại 10 loại bệnh phổ biến và trạng thái khỏe mạnh trên lá cây cà chua. Tích hợp XAI (Grad-CAM) để minh bạch hóa quyết định của mô hình.
        </p>
        <div className="flex flex-wrap justify-center gap-3 mt-8">
            <span className="px-4 py-2 bg-gray-800 text-blue-400 border border-gray-700 rounded-full text-sm font-semibold">Python</span>
            <span className="px-4 py-2 bg-gray-800 text-blue-400 border border-gray-700 rounded-full text-sm font-semibold">TensorFlow/Keras</span>
            <span className="px-4 py-2 bg-gray-800 text-blue-400 border border-gray-700 rounded-full text-sm font-semibold">EfficientNetB0</span>
            <span className="px-4 py-2 bg-gray-800 text-blue-400 border border-gray-700 rounded-full text-sm font-semibold">Grad-CAM (XAI)</span>
        </div>
      </header>

      {/* ẢNH BANNER TRÊN ĐẦU */}
      <div className="container mx-auto px-6 max-w-6xl mb-16">
        <div 
          className="bg-gray-800 rounded-2xl w-full h-[300px] md:h-[450px] relative overflow-hidden border border-gray-700 shadow-2xl cursor-pointer hover:opacity-90 transition-opacity"
          onClick={() => setZoomedImg("/images/ca_chua/data_random.png")}
        >
          <Image src="/images/ca_chua/data_random.png" alt="Tổng hợp ngẫu nhiên các mẫu ảnh lá cà chua" fill className="object-cover" />
        </div>
        <p className="text-center text-sm text-gray-500 mt-3 italic">Bấm vào ảnh để phóng to</p>
      </div>

      {/* Nội dung chi tiết */}
      <article className="container mx-auto px-6 max-w-6xl space-y-20">

        {/* 1. Bộ dữ liệu */}
        <section>
          <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="text-blue-500">1.</span> Mô tả bộ dữ liệu
          </h2>
          <div className="flex flex-col gap-6">
            <div className="text-gray-300 leading-relaxed space-y-4">
              <p>Dự án sử dụng bộ <strong>Tomato Leaf Disease Dataset</strong> được tổng hợp từ Kaggle (bao gồm PlantVillage và các nguồn mở rộng), với tổng cộng <strong>32.531 hình ảnh</strong>.</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Phân lớp (11 Classes):</strong> Bao gồm 10 loại bệnh do nấm, vi khuẩn, virus, nhện đỏ (VD: Cháy sớm, Sương mai, Đốm vi khuẩn...) và 1 lớp Khỏe mạnh (Healthy).</li>
                <li><strong>Thách thức mất cân bằng:</strong> Lớp nhiều nhất là Late Blight (3.905 ảnh), lớp ít nhất là Powdery Mildew (1.256 ảnh) - chênh lệch khoảng 3.1 lần. Vấn đề này được xử lý bằng kỹ thuật gán trọng số lớp (Class Weights).</li>
                <li><strong>Tiền xử lý & Phân chia:</strong> Ảnh được resize về chuẩn 224x224 pixels. Dữ liệu được chia ngẫu nhiên theo tỷ lệ 70% Train, 15% Validation, 15% Test.</li>
              </ul>
            </div>

            {/* Đã làm bé lại (h-[350px]) và thêm sự kiện click */}
            <div 
              className="bg-gray-800 rounded-xl w-full h-[350px] relative overflow-hidden border border-gray-700 bg-white/5 cursor-zoom-in hover:border-blue-500 transition-all"
              onClick={() => setZoomedImg("/images/ca_chua/dataset-sample.jpg")}
            >
              <Image src="/images/ca_chua/dataset-sample.jpg" alt="Phân bổ 11 lớp dữ liệu lá cà chua" fill className="object-contain p-2" />
            </div>
          </div>
        </section>

        {/* 2. Các mô hình sử dụng */}
        <section>
          <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="text-blue-500">2.</span> Các mô hình nghiên cứu đối chứng
          </h2>
          <p className="text-gray-300 mb-8 leading-relaxed">
            Để tìm ra giải pháp tối ưu nhất cho bài toán, tôi đã tiến hành huấn luyện và so sánh hiệu năng của 3 kiến trúc mạng CNN nền tảng:
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 flex flex-col">
              <div 
                className="bg-gray-700 h-48 rounded-lg mb-4 relative overflow-hidden flex-shrink-0 cursor-zoom-in hover:opacity-80"
                onClick={() => setZoomedImg("/images/ca_chua/model-1.png")}
              >
                <Image src="/images/ca_chua/model-1.png" alt="Kiến trúc EfficientNetB0" fill className="object-contain p-2" />
              </div>
              <h3 className="text-xl font-bold text-blue-400 mb-2">EfficientNetB0 (Mô hình chính)</h3>
              <p className="text-sm text-gray-400 flex-grow">Sử dụng nguyên lý Compound Scaling cân bằng hoàn hảo giữa chiều sâu, chiều rộng và độ phân giải.</p>
            </div>
            
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 flex flex-col">
              <div 
                className="bg-gray-700 h-48 rounded-lg mb-4 relative overflow-hidden flex-shrink-0 cursor-zoom-in hover:opacity-80"
                onClick={() => setZoomedImg("/images/ca_chua/model-2.png")}
              >
                <Image src="/images/ca_chua/model-2.png" alt="Kiến trúc ResNet50" fill className="object-contain p-2" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">ResNet50</h3>
              <p className="text-sm text-gray-400 flex-grow">Mạng sâu 50 lớp, sử dụng cơ chế kết nối tắt (Skip Connections) và cấu trúc Bottleneck để giải quyết vấn đề suy thoái gradient.</p>
            </div>

            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 flex flex-col">
              <div 
                className="bg-gray-700 h-48 rounded-lg mb-4 relative overflow-hidden flex-shrink-0 cursor-zoom-in hover:opacity-80"
                onClick={() => setZoomedImg("/images/ca_chua/model-3.png")}
              >
                <Image src="/images/ca_chua/model-3.png" alt="Kiến trúc MobileNetV2" fill className="object-contain p-2" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">MobileNetV2</h3>
              <p className="text-sm text-gray-400 flex-grow">Kiến trúc gọn nhẹ tối ưu hóa bằng Depthwise Separable Convolution. Tốc độ suy luận cực nhanh.</p>
            </div>
          </div>
        </section>

        {/* 3. Thuật toán */}
        <section>
          <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="text-blue-500">3.</span> Phương pháp Huấn luyện (Fine-tuning Strategy)
          </h2>
          <div className="bg-gray-800 rounded-xl p-8 border border-gray-700 text-gray-300 leading-relaxed">
            <ul className="space-y-4 list-decimal pl-5">
              <li><strong className="text-white">Giai đoạn 1 (Trích xuất đặc trưng):</strong> Đóng băng toàn bộ lớp của backbone. Chỉ huấn luyện lớp phân loại mới.</li>
              <li><strong className="text-white">Giai đoạn 2 (Tinh chỉnh sâu):</strong> Mở băng 30 lớp cuối cùng của backbone. Huấn luyện tiếp với Learning Rate cực nhỏ (1e-5).</li>
              <li><strong className="text-white">Kiểm soát quá trình học:</strong> Sử dụng hàm mất mát <code>Sparse Categorical Crossentropy</code> kết hợp trọng số lớp (Class Weights). Áp dụng <code>ReduceLROnPlateau</code> và <code>Early Stopping</code>.</li>
            </ul>
          </div>
        </section>

        {/* 4. Kết quả & Biểu đồ */}
        <section>
          <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="text-blue-500">4.</span> Kết quả Đánh giá & Phân tích
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-white">Biểu đồ Huấn luyện (Loss/Accuracy)</h3>
              <div 
                className="bg-gray-800 rounded-xl h-[300px] relative overflow-hidden border border-gray-700 cursor-zoom-in hover:border-blue-500 transition-colors"
                onClick={() => setZoomedImg("/images/ca_chua/loss-chart.png")}
              >
                <Image src="/images/ca_chua/loss-chart.png" alt="Biểu đồ Loss và Accuracy EfficientNetB0" fill className="object-contain p-2" />
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-white">Ma trận nhầm lẫn (Confusion Matrix)</h3>
              <div 
                className="bg-gray-800 rounded-xl h-[300px] relative overflow-hidden border border-gray-700 cursor-zoom-in hover:border-blue-500 transition-colors"
                onClick={() => setZoomedImg("/images/ca_chua/confusion-matrix.png")}
              >
                <Image src="/images/ca_chua/confusion-matrix.png" alt="Ma trận nhầm lẫn EfficientNetB0" fill className="object-contain p-2" />
              </div>
            </div>
          </div>
        </section>

        {/* 5. Bảng so sánh */}
        <section>
          <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="text-blue-500">5.</span> Bảng so sánh hiệu năng trên Tập Kiểm thử
          </h2>
          <div className="overflow-x-auto bg-gray-800 rounded-xl border border-gray-700 shadow-lg">
            <table className="w-full text-left text-gray-300">
              <thead className="bg-gray-900 text-white uppercase text-sm border-b border-gray-700">
                <tr>
                  <th className="px-6 py-4">Mô hình</th>
                  <th className="px-6 py-4">Accuracy</th>
                  <th className="px-6 py-4">Precision</th>
                  <th className="px-6 py-4">Recall</th>
                  <th className="px-6 py-4">F1-Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                <tr className="hover:bg-gray-750 transition-colors bg-blue-900/10">
                  <td className="px-6 py-4 font-bold text-blue-400">EfficientNetB0 (Đề xuất)</td>
                  <td className="px-6 py-4 font-bold text-blue-400">0.9043</td>
                  <td className="px-6 py-4 font-bold text-blue-400">0.905</td>
                  <td className="px-6 py-4 font-bold text-blue-400">0.9043</td>
                  <td className="px-6 py-4 font-bold text-blue-400">0.9041</td>
                </tr>
                <tr className="hover:bg-gray-750 transition-colors">
                  <td className="px-6 py-4 font-semibold text-white">ResNet50</td>
                  <td className="px-6 py-4">0.8694</td>
                  <td className="px-6 py-4">0.877</td>
                  <td className="px-6 py-4">0.8694</td>
                  <td className="px-6 py-4">0.8694</td>
                </tr>
                <tr className="hover:bg-gray-750 transition-colors">
                  <td className="px-6 py-4 font-semibold text-white">MobileNetV2</td>
                  <td className="px-6 py-4">0.8373</td>
                  <td className="px-6 py-4">0.8377</td>
                  <td className="px-6 py-4">0.8373</td>
                  <td className="px-6 py-4">0.8364</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 6. Giao diện Web Demo & XAI */}
        <section>
          <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="text-blue-500">6.</span> Triển khai Web Demo & Grad-CAM
          </h2>
          <div className="grid md:grid-cols-2 gap-8 items-center mb-8">
            <div 
              className="bg-gray-800 rounded-xl p-2 border border-gray-700 shadow-2xl cursor-zoom-in hover:border-blue-500 transition-colors"
              onClick={() => setZoomedImg("/images/ca_chua/web-demo.png")}
            >
              <div className="bg-gray-900 rounded-lg aspect-video relative overflow-hidden">
                <Image src="/images/ca_chua/web-demo.png" alt="Giao diện Web Demo chẩn đoán bệnh" fill className="object-cover" />
              </div>
              <p className="text-center text-sm text-gray-500 mt-3 italic">Giao diện kết quả dự đoán</p>
            </div>
            <div 
              className="bg-gray-800 rounded-xl p-2 border border-gray-700 shadow-2xl cursor-zoom-in hover:border-blue-500 transition-colors"
              onClick={() => setZoomedImg("/images/ca_chua/grad-cam.png")}
            >
              <div className="bg-gray-900 rounded-lg aspect-video relative overflow-hidden">
                <Image src="/images/ca_chua/grad-cam.png" alt="Bản đồ nhiệt Grad-CAM" fill className="object-cover" />
              </div>
              <p className="text-center text-sm text-gray-500 mt-3 italic">Ứng dụng Grad-CAM để trực quan hóa vùng ảnh quan trọng</p>
            </div>
          </div>
        </section>

      </article>

      {/* ========================================= */}
      {/* COMPONENT HIỂN THỊ ẢNH PHÓNG TO (LIGHTBOX) */}
      {/* ========================================= */}
      {zoomedImg && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 cursor-zoom-out transition-all duration-300"
          onClick={() => setZoomedImg(null)}
        >
          {/* Nút đóng */}
          <button 
            className="absolute top-6 right-8 text-white hover:text-red-500 text-5xl font-bold z-50"
            onClick={() => setZoomedImg(null)}
          >
            &times;
          </button>
          
          {/* Khung chứa ảnh phóng to */}
          <div className="relative w-full max-w-7xl h-[90vh]">
            <Image 
              src={zoomedImg} 
              alt="Ảnh phóng to" 
              fill 
              className="object-contain" 
            />
          </div>
        </div>
      )}

    </main>
  );
}