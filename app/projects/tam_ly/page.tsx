"use client";
/* eslint-disable react/no-unescaped-entities */

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function TamLyProject() {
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
        <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6 text-white">Dự đoán mức độ trầm cảm và lo âu của học sinh</h1>
        <p className="text-xl text-gray-400 max-w-4xl mx-auto leading-relaxed">
          Nghiên cứu ứng dụng các thuật toán Machine Learning như Random Forest, LightGBM và Mạng Neural để phân tích yếu tố tâm lý, học tập và lối sống. Hệ thống giúp đánh giá nguy cơ trầm cảm và đưa ra lời khuyên cá nhân hóa.
        </p>
        <div className="flex flex-wrap justify-center gap-3 mt-8">
            <span className="px-4 py-2 bg-gray-800 text-blue-400 border border-gray-700 rounded-full text-sm font-semibold">Python</span>
            <span className="px-4 py-2 bg-gray-800 text-blue-400 border border-gray-700 rounded-full text-sm font-semibold">Scikit-learn</span>
            <span className="px-4 py-2 bg-gray-800 text-blue-400 border border-gray-700 rounded-full text-sm font-semibold">LightGBM</span>
            <span className="px-4 py-2 bg-gray-800 text-blue-400 border border-gray-700 rounded-full text-sm font-semibold">Stacking Ensemble</span>
            <span className="px-4 py-2 bg-gray-800 text-blue-400 border border-gray-700 rounded-full text-sm font-semibold">Flask & Tkinter</span>
        </div>
      </header>

      {/* ẢNH BANNER */}
      <div className="container mx-auto px-6 max-w-6xl mb-16">
        <div 
          className="bg-gray-800 rounded-2xl w-full h-[300px] md:h-[450px] relative overflow-hidden border border-gray-700 shadow-2xl cursor-pointer hover:opacity-90 transition-opacity"
          onClick={() => setZoomedImg("/images/tam_ly/banner.png")}
        >
          <Image src="/images/tam_ly/banner.png" alt="Tổng quan dự án dự báo tâm lý" fill className="object-cover" />
        </div>
        <p className="text-center text-sm text-gray-500 mt-3 italic">Bấm vào ảnh để phóng to</p>
      </div>

      {/* Nội dung chi tiết */}
      <article className="container mx-auto px-6 max-w-6xl space-y-20">

        {/* 1. Cơ sở lý thuyết sinh học */}
        <section>
          <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="text-blue-500">1.</span> Cơ sở Lý thuyết: Học thuyết Thần kinh Đa phế vị
          </h2>
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="md:w-1/2 text-gray-300 leading-relaxed space-y-4">
              <p>
                Để các đặc trưng (features) đưa vào mô hình học máy mang ý nghĩa thực tiễn, dự án được xây dựng dựa trên <strong>Học thuyết Thần kinh Đa phế vị (Polyvagal Theory)</strong> của Tiến sĩ Stephen Porges. Học thuyết này giải thích cách hệ thần kinh tự chủ phản ứng với căng thẳng qua 3 trạng thái tiến hóa:
              </p>
              <ul className="list-disc pl-6 space-y-3">
                <li>
                  <strong className="text-green-400">Trạng thái an toàn (Ventral Vagal):</strong> Trạng thái kết nối xã hội, học tập hiệu quả. Trong dữ liệu, nó tương ứng với các nhóm học sinh có thời gian ngủ đủ, áp lực học tập vừa phải và sức khỏe tốt.
                </li>
                <li>
                  <strong className="text-yellow-400">Trạng thái "Chiến đấu hoặc Bỏ chạy" (Sympathetic):</strong> Trạng thái phản ứng với nguy hiểm. Tương ứng với các biểu hiện lo âu, áp lực học tập/tài chính tăng cao, rối loạn giấc ngủ.
                </li>
                <li>
                  <strong className="text-red-400">Trạng thái "Đóng băng" (Dorsal Vagal):</strong> Khi hệ thần kinh quá tải, cơ thể rơi vào trạng thái "tắt nguồn" (shutdown). Đây là cơ sở sinh học để hệ thống AI nhận diện nhóm học sinh có ý nghĩ tiêu cực, trầm cảm nặng hoặc suy sụp (suicidal risk).
                </li>
              </ul>
              <p className="text-sm text-gray-400 italic mt-4 border-l-4 border-gray-600 pl-3">
                * Việc ứng dụng học thuyết này giúp quá trình Feature Engineering (Kiến tạo đặc trưng) bám sát các mốc chuyển giao sinh lý học, làm tăng độ tin cậy y khoa của mô hình học máy.
              </p>
            </div>
            <div className="md:w-1/2 w-full">
              <div 
                className="bg-gray-800 rounded-xl w-full h-[300px] md:h-[400px] relative overflow-hidden border border-gray-700 bg-white/5 cursor-zoom-in hover:border-blue-500 transition-all shadow-lg"
                onClick={() => setZoomedImg("/images/tam_ly/polyvagal-theory.png")}
              >
                <Image src="/images/tam_ly/polyvagal-theory.png" alt="Mô hình Học thuyết thần kinh đa phế vị" fill className="object-contain p-4" />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Bộ dữ liệu & Feature Engineering */}
        <section>
          <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="text-blue-500">2.</span> Khám phá Dữ liệu & Kiến tạo Đặc trưng
          </h2>
          <div className="flex flex-col gap-8">
            <div className="text-gray-300 leading-relaxed space-y-4">
              <p>Dự án sử dụng bộ <strong>Student Depression and Anxiety Dataset</strong> từ Kaggle (140.700 bản ghi), tập trung vào nhóm 15-22 tuổi. Thay vì chỉ sử dụng các trường dữ liệu gốc, sức mạnh thực sự của dự án nằm ở bước <strong>Feature Engineering</strong>:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Chỉ số nguy cơ suy sụp (suicidal_risk_index):</strong> Khuếch đại các yếu tố cực đoan như thiếu ngủ, áp lực cao, ý nghĩ tiêu cực.</li>
                <li><strong>Áp lực đa chiều (multidimensional_stress):</strong> Tổng hợp có trọng số từ áp lực học tập (0.5), tài chính (0.3) và gánh nặng thời gian (0.2).</li>
              </ul>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mt-4">
              <div className="flex flex-col gap-3">
                <div 
                  className="bg-gray-800 rounded-xl w-full h-[300px] md:h-[400px] relative overflow-hidden border border-gray-700 bg-white/5 cursor-zoom-in hover:border-blue-500 transition-all shadow-lg"
                  onClick={() => setZoomedImg("/images/tam_ly/correlation-before.png")}
                >
                  <Image src="/images/tam_ly/correlation-before.png" alt="Ma trận tương quan ban đầu" fill className="object-contain p-2" />
                </div>
                <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700/50">
                  <h4 className="text-blue-300 font-semibold mb-1 text-center">Ma trận tương quan (Dữ liệu gốc)</h4>
                  <p className="text-sm text-gray-400 text-center">Các đặc trưng gốc có độ tương quan khá rời rạc và lỏng lẻo với biến mục tiêu (Depression).</p>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <div 
                  className="bg-gray-800 rounded-xl w-full h-[300px] md:h-[400px] relative overflow-hidden border border-gray-700 bg-white/5 cursor-zoom-in hover:border-blue-500 transition-all shadow-lg"
                  onClick={() => setZoomedImg("/images/tam_ly/correlation-after.png")}
                >
                  <Image src="/images/tam_ly/correlation-after.png" alt="Ma trận tương sau khi thêm đặc trưng" fill className="object-contain p-2" />
                </div>
                <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700/50">
                  <h4 className="text-blue-300 font-semibold mb-1 text-center">Ma trận tương quan (Sau Feature Engineering)</h4>
                  <p className="text-sm text-gray-400 text-center">Xuất hiện các vùng màu tương quan sắc nét. Các đặc trưng mới tạo ra sự phân tách rõ rệt, giúp mô hình học máy dễ dàng nhận diện mẫu hơn.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Các mô hình sử dụng */}
        <section>
          <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="text-blue-500">3.</span> Lựa chọn & Xây dựng mô hình
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 flex flex-col">
              <div 
                className="bg-gray-700 h-48 rounded-lg mb-4 relative overflow-hidden flex-shrink-0 cursor-zoom-in hover:opacity-80"
                onClick={() => setZoomedImg("/images/tam_ly/lightgbm.png")}
              >
                <Image src="/images/tam_ly/lightgbm.png" alt="Kiến trúc LightGBM" fill className="object-contain p-2" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">LightGBM</h3>
              <p className="text-sm text-gray-400 flex-grow">Thuật toán Gradient Boosting tốc độ cao, sử dụng cơ chế Histogram-based và Leaf-wise Growth, nhạy bén với các bộ dữ liệu dạng bảng.</p>
            </div>
            
            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 flex flex-col">
              <div 
                className="bg-gray-700 h-48 rounded-lg mb-4 relative overflow-hidden flex-shrink-0 cursor-zoom-in hover:opacity-80"
                onClick={() => setZoomedImg("/images/tam_ly/random-forest.png")}
              >
                <Image src="/images/tam_ly/random-forest.png" alt="Kiến trúc Random Forest" fill className="object-contain p-2" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Random Forest</h3>
              <p className="text-sm text-gray-400 flex-grow">Mô hình quần thể dựa trên nhiều cây quyết định với cơ chế Bagging, giúp chống overfitting mạnh mẽ.</p>
            </div>

            <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 flex flex-col">
              <div 
                className="bg-gray-700 h-48 rounded-lg mb-4 relative overflow-hidden flex-shrink-0 cursor-zoom-in hover:opacity-80"
                onClick={() => setZoomedImg("/images/tam_ly/neural-network.png")}
              >
                <Image src="/images/tam_ly/neural-network.png" alt="Kiến trúc Mạng Neural" fill className="object-contain p-2" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">MLP (Neural Network)</h3>
              <p className="text-sm text-gray-400 flex-grow">Mạng nơ-ron nhân tạo nhiều lớp (Multi-Layer Perceptron), nhận diện các mẫu tương tác phi tuyến phức tạp ẩn sâu trong dữ liệu tâm lý.</p>
            </div>
          </div>
        </section>

        {/* 4. Tối ưu hóa */}
        <section>
          <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="text-blue-500">4.</span> Tối ưu hóa & Huấn luyện (Training Pipeline)
          </h2>
          <div className="bg-gray-800 rounded-xl p-8 border border-gray-700 text-gray-300 leading-relaxed">
            <ul className="space-y-4 list-decimal pl-5">
              <li><strong className="text-white">Cân bằng dữ liệu (SMOTE):</strong> Tích hợp SMOTE vào <code>ImbPipeline</code> để sinh thêm các mẫu nhân tạo cho lớp thiểu số, đảm bảo không gây rò rỉ dữ liệu.</li>
              <li><strong className="text-white">Tìm kiếm Siêu tham số thông minh:</strong> Sử dụng <code>BayesSearchCV</code> kết hợp với <code>StratifiedKFold</code> để dò tìm siêu tham số tối ưu nhằm đạt sự cân bằng hoàn hảo giữa Bias và Variance.</li>
              <li><strong className="text-white">Siêu mô hình Stacking Ensemble:</strong> Tích hợp sức mạnh dự đoán của cả 3 thuật toán cơ sở (LightGBM, Random Forest, MLP) thông qua Meta-learner là thuật toán <code>LogisticRegression</code>.</li>
            </ul>
          </div>
        </section>

        {/* 5. Kết quả Đánh giá */}
        <section>
          <h2 className="text-3xl font-bold text-white mb-10 flex items-center gap-3">
            <span className="text-blue-500">5.</span> Kết quả Đánh giá & Phân tích
          </h2>
          
          <div className="flex flex-col gap-16">
            
            {/* 5.1 Đường cong ROC */}
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-white border-l-4 border-blue-500 pl-4">Đường cong ROC & AUC</h3>
              <div 
                className="bg-gray-800 rounded-xl w-full h-[350px] md:h-[500px] relative overflow-hidden border border-gray-700 cursor-zoom-in hover:border-blue-500 transition-colors shadow-xl bg-white/5 mt-4"
                onClick={() => setZoomedImg("/images/tam_ly/roc-curve.png")}
              >
                <Image src="/images/tam_ly/roc-curve.png" alt="Đường cong ROC của các mô hình" fill className="object-contain p-4" />
              </div>
            </div>

            {/* 5.2 Ma trận nhầm lẫn */}
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-white border-l-4 border-blue-500 pl-4">Phân tích Ma trận nhầm lẫn (Confusion Matrix)</h3>
              <div className="text-gray-300 leading-relaxed space-y-3 max-w-4xl">
                <p>
                  Trọng tâm đánh giá của hệ thống y tế/tâm lý là ưu tiên khả năng không bỏ sót người bệnh (Recall cao). 
                </p>
              </div>
              <div 
                className="bg-gray-800 rounded-xl w-full h-[400px] md:h-[800px] relative overflow-hidden border border-gray-700 cursor-zoom-in hover:border-blue-500 transition-colors shadow-2xl bg-white/5 mt-6"
                onClick={() => setZoomedImg("/images/tam_ly/confusion-matrix.png")}
              >
                <Image src="/images/tam_ly/confusion-matrix.png" alt="Ma trận nhầm lẫn của 4 mô hình" fill className="object-contain p-6" />
              </div>
            </div>

          </div>
        </section>

        {/* 6. Bảng so sánh */}
        <section>
          <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="text-blue-500">6.</span> Bảng kết quả trên Tập Kiểm thử (Test Set)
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
                  <td className="px-6 py-4 font-bold text-blue-400">Stacking (Meta-Learner)</td>
                  <td className="px-6 py-4 font-bold text-blue-400">83.58%</td>
                  <td className="px-6 py-4 font-bold text-blue-400">0.8520</td>
                  <td className="px-6 py-4 font-bold text-blue-400">0.8708</td>
                  <td className="px-6 py-4 font-bold text-blue-400">0.8613</td>
                </tr>
                <tr className="hover:bg-gray-750 transition-colors">
                  <td className="px-6 py-4 font-semibold text-white">Random Forest</td>
                  <td className="px-6 py-4">83.25%</td>
                  <td className="px-6 py-4">0.8599</td>
                  <td className="px-6 py-4">0.8530</td>
                  <td className="px-6 py-4">0.8564</td>
                </tr>
                <tr className="hover:bg-gray-750 transition-colors">
                  <td className="px-6 py-4 font-semibold text-white">LightGBM</td>
                  <td className="px-6 py-4">83.02%</td>
                  <td className="px-6 py-4">0.8485</td>
                  <td className="px-6 py-4">0.8644</td>
                  <td className="px-6 py-4">0.8564</td>
                </tr>
                <tr className="hover:bg-gray-750 transition-colors">
                  <td className="px-6 py-4 font-semibold text-white">Neural Network (MLP)</td>
                  <td className="px-6 py-4">83.27%</td>
                  <td className="px-6 py-4">0.8660</td>
                  <td className="px-6 py-4">0.8450</td>
                  <td className="px-6 py-4">0.8554</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 7. Giao diện Web & Desktop */}
        <section>
          <h2 className="text-3xl font-bold text-white mb-10 flex items-center gap-3">
            <span className="text-blue-500">7.</span> Triển khai Ứng dụng Thực tế
          </h2>
          
          {/* 7.1 Desktop App */}
          <div className="mb-20">
            <h3 className="text-2xl font-semibold text-blue-400 mb-4 border-l-4 border-blue-500 pl-4">7.1. Desktop App: Công cụ hỗ trợ Chuyên gia & Nhà trường</h3>
            <p className="text-gray-300 leading-relaxed mb-6">
              Ứng dụng Desktop (Tkinter) cung cấp tính năng dự đoán đơn lẻ và xử lý hàng loạt qua file Excel/CSV. Thiết kế chia làm 2 phần ảnh do giao diện hiển thị dài và chứa nhiều trường thông tin.
            </p>
            
            <div className="grid md:grid-cols-2 gap-8">
              {/* Desktop Hình 1 */}
              <div className="flex flex-col gap-4">
                <div className="bg-gray-800 rounded-xl p-2 h-[450px] relative border border-gray-700 shadow-lg flex flex-col gap-2">
                  <div 
                    className="relative flex-1 rounded-lg overflow-hidden cursor-zoom-in hover:opacity-80 transition-all border border-transparent hover:border-blue-500" 
                    onClick={() => setZoomedImg("/images/tam_ly/desktop-single-1.png")}
                  >
                    <Image src="/images/tam_ly/desktop-single-1.png" fill className="object-cover object-top" alt="Desktop Dự đoán phần trên" />
                  </div>
                  <div 
                    className="relative flex-1 rounded-lg overflow-hidden cursor-zoom-in hover:opacity-80 transition-all border border-transparent hover:border-blue-500" 
                    onClick={() => setZoomedImg("/images/tam_ly/desktop-single-2.png")}
                  >
                    <Image src="/images/tam_ly/desktop-single-2.png" fill className="object-cover object-bottom" alt="Desktop Dự đoán phần dưới" />
                  </div>
                </div>
                <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700/50 flex-grow text-center">
                  <h4 className="text-blue-300 font-semibold mb-1">Dự đoán đơn lẻ (Chi tiết Form)</h4>
                  <p className="text-sm text-gray-400 leading-relaxed">Form nhập liệu gồm nhiều thông số được chia làm 2 màn hình. Nhập thông tin học sinh để hệ thống phân tích tức thì.</p>
                </div>
              </div>

              {/* Desktop Hình 2 */}
              <div className="flex flex-col gap-4">
                <div className="bg-gray-800 rounded-xl p-2 h-[450px] relative border border-gray-700 shadow-lg flex flex-col gap-2">
                  <div 
                    className="relative flex-1 rounded-lg overflow-hidden cursor-zoom-in hover:opacity-80 transition-all border border-transparent hover:border-blue-500" 
                    onClick={() => setZoomedImg("/images/tam_ly/desktop-batch-1.png")}
                  >
                    <Image src="/images/tam_ly/desktop-batch-1.png" fill className="object-cover object-top" alt="Desktop Xử lý hàng loạt phần trên" />
                  </div>
                  <div 
                    className="relative flex-1 rounded-lg overflow-hidden cursor-zoom-in hover:opacity-80 transition-all border border-transparent hover:border-blue-500" 
                    onClick={() => setZoomedImg("/images/tam_ly/desktop-batch-2.png")}
                  >
                    <Image src="/images/tam_ly/desktop-batch-2.png" fill className="object-cover object-bottom" alt="Desktop Xử lý hàng loạt phần dưới" />
                  </div>
                </div>
                <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700/50 flex-grow text-center">
                  <h4 className="text-blue-300 font-semibold mb-1">Xử lý hàng loạt & Báo cáo</h4>
                  <p className="text-sm text-gray-400 leading-relaxed">Nạp danh sách học sinh từ file, hệ thống tự động chạy mô hình dự đoán và trả về cảnh báo nguy cơ trầm cảm.</p>
                </div>
              </div>
            </div>
          </div>

          {/* 7.2 Web App */}
          <div>
            <h3 className="text-2xl font-semibold text-blue-400 mb-4 border-l-4 border-blue-500 pl-4">7.2. Web App: Tự đánh giá & Khám phá Cá nhân hóa</h3>
            <p className="text-gray-300 leading-relaxed mb-8">
              Xây dựng trên nền tảng <strong>Flask (Python)</strong>, giao diện Web ưu tiên trải nghiệm cuộn dài (Long-scrolling). Do đó, mỗi chức năng được hiển thị bao quát qua 2 bức ảnh (Phần trên & Phần dưới) để nhà tuyển dụng xem rõ chi tiết form nhập liệu và báo cáo.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8">
              
              {/* Web Hình 1: Form nhập liệu (Chứa 2 ảnh) */}
              <div className="flex flex-col gap-4">
                <div className="bg-gray-800 rounded-xl p-2 h-[450px] relative border border-gray-700 shadow-lg flex flex-col gap-2">
                  {/* Ảnh phần trên */}
                  <div 
                    className="relative flex-1 rounded-lg overflow-hidden cursor-zoom-in hover:opacity-80 transition-all border border-transparent hover:border-blue-500" 
                    onClick={() => setZoomedImg("/images/tam_ly/web-form-1.png")}
                  >
                    <Image src="/images/tam_ly/web-form-1.png" fill className="object-cover object-top" alt="Form phần trên" />
                  </div>
                  {/* Ảnh phần dưới */}
                  <div 
                    className="relative flex-1 rounded-lg overflow-hidden cursor-zoom-in hover:opacity-80 transition-all border border-transparent hover:border-blue-500" 
                    onClick={() => setZoomedImg("/images/tam_ly/web-form-2.png")}
                  >
                    <Image src="/images/tam_ly/web-form-2.png" fill className="object-cover object-bottom" alt="Form phần dưới" />
                  </div>
                </div>
                <div className="text-center px-2 flex-grow">
                  <h4 className="font-semibold text-white mb-2">Bước 1: Khảo sát chi tiết</h4>
                  <p className="text-sm text-gray-400 leading-relaxed">Người dùng điền các thông tin cá nhân và hoàn thành bộ câu hỏi tâm lý học.</p>
                </div>
              </div>

              {/* Web Hình 2: Tính toán chỉ số (Chứa 2 ảnh) */}
              <div className="flex flex-col gap-4">
                <div className="bg-gray-800 rounded-xl p-2 h-[450px] relative border border-gray-700 shadow-lg flex flex-col gap-2">
                  <div 
                    className="relative flex-1 rounded-lg overflow-hidden cursor-zoom-in hover:opacity-80 transition-all border border-transparent hover:border-blue-500" 
                    onClick={() => setZoomedImg("/images/tam_ly/web-result-1.png")}
                  >
                    <Image src="/images/tam_ly/web-result-1.png" fill className="object-cover object-top" alt="Kết quả phần trên" />
                  </div>
                  <div 
                    className="relative flex-1 rounded-lg overflow-hidden cursor-zoom-in hover:opacity-80 transition-all border border-transparent hover:border-blue-500" 
                    onClick={() => setZoomedImg("/images/tam_ly/web-result-2.png")}
                  >
                    <Image src="/images/tam_ly/web-result-2.png" fill className="object-cover object-bottom" alt="Kết quả phần dưới" />
                  </div>
                </div>
                <div className="text-center px-2 flex-grow">
                  <h4 className="font-semibold text-white mb-2">Bước 2: Tính toán các chỉ số cao cấp</h4>
                  <p className="text-sm text-gray-400 leading-relaxed">Người dùng sẽ trả lời các câu hỏi chuyên sâu để hệ thống tính toán các chỉ số tâm lý cao cấp. Bộ câu hỏi được lấy từ các thang đo được công nhận như PASS, NSSE, FSS</p>
                </div>
              </div>

              {/* Web Hình 3: Giải pháp đề xuất (Chứa 2 ảnh) */}
              <div className="flex flex-col gap-4">
                <div className="bg-gray-800 rounded-xl p-2 h-[450px] relative border border-gray-700 shadow-lg flex flex-col gap-2">
                  <div 
                    className="relative flex-1 rounded-lg overflow-hidden cursor-zoom-in hover:opacity-80 transition-all border border-transparent hover:border-blue-500" 
                    onClick={() => setZoomedImg("/images/tam_ly/web-solution-1.png")}
                  >
                    <Image src="/images/tam_ly/web-solution-1.png" fill className="object-cover object-top" alt="Giải pháp phần trên" />
                  </div>
                  <div 
                    className="relative flex-1 rounded-lg overflow-hidden cursor-zoom-in hover:opacity-80 transition-all border border-transparent hover:border-blue-500" 
                    onClick={() => setZoomedImg("/images/tam_ly/web-solution-2.png")}
                  >
                    <Image src="/images/tam_ly/web-solution-2.png" fill className="object-cover object-bottom" alt="Giải pháp phần dưới" />
                  </div>
                </div>
                <div className="text-center px-2 flex-grow">
                  <h4 className="font-semibold text-white mb-2">Bước 3: Lời khuyên & Giải pháp</h4>
                  <p className="text-sm text-gray-400 leading-relaxed">Trả về các cảnh báo, lời khuyên điều chỉnh các thói quen có hại và hỗ trợ kết nối đến các đơn vị y tế chuyên sâu.</p>
                </div>
              </div>

            </div>
          </div>
        </section>

      </article>

      {/* LIGHTBOX */}
      {zoomedImg && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 cursor-zoom-out transition-all duration-300"
          onClick={() => setZoomedImg(null)}
        >
          <button 
            className="absolute top-6 right-8 text-white hover:text-red-500 text-5xl font-bold z-50"
            onClick={() => setZoomedImg(null)}
          >
            &times;
          </button>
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
