"use client";
/* eslint-disable react/no-unescaped-entities */

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function SaleAnalysisProject() {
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
        <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6 text-white">Phân tích & Tự động hóa Báo cáo Doanh số E-commerce</h1>
        <p className="text-xl text-gray-400 max-w-4xl mx-auto leading-relaxed">
          Đóng vai trò Data Analyst, tôi đã xây dựng hệ thống pipeline tự động xử lý hơn 186.000 dòng dữ liệu giao dịch thô. Từ đó, tiến hành Phân tích Khám phá (EDA) để đưa ra các đề xuất chiến lược về tối ưu hóa thời gian chạy quảng cáo và bán chéo (Cross-selling).
        </p>
        <div className="flex flex-wrap justify-center gap-3 mt-8">
            <span className="px-4 py-2 bg-gray-800 text-blue-400 border border-gray-700 rounded-full text-sm font-semibold">Python</span>
            <span className="px-4 py-2 bg-gray-800 text-blue-400 border border-gray-700 rounded-full text-sm font-semibold">Pandas</span>
            <span className="px-4 py-2 bg-gray-800 text-blue-400 border border-gray-700 rounded-full text-sm font-semibold">Matplotlib</span>
            <span className="px-4 py-2 bg-gray-800 text-blue-400 border border-gray-700 rounded-full text-sm font-semibold">Jupyter Notebook</span>
            <span className="px-4 py-2 bg-gray-800 text-blue-400 border border-gray-700 rounded-full text-sm font-semibold">Data Automation</span>
        </div>
      </header>

      {/* ẢNH BANNER */}
      <div className="container mx-auto px-6 max-w-6xl mb-16">
        <div 
          className="bg-gray-800 rounded-2xl w-full h-[300px] md:h-[450px] relative overflow-hidden border border-gray-700 shadow-2xl cursor-zoom-in hover:opacity-90 transition-opacity"
          onClick={() => setZoomedImg("/images/sale_analysis/banner.png")}
        >
          <Image src="/images/sale_analysis/banner.png" alt="Dashboard Báo cáo Doanh số Bán hàng" fill className="object-cover" />
        </div>
        <p className="text-center text-sm text-gray-500 mt-3 italic">Bấm vào ảnh để phóng to</p>
      </div>

      {/* Nội dung chi tiết */}
      <article className="container mx-auto px-6 max-w-6xl space-y-20">

        {/* 1. Xử lý & Làm sạch dữ liệu */}
        <section>
          <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="text-blue-500">1.</span> Thu thập, Làm sạch & Kiến tạo Đặc trưng (Data Preparation)
          </h2>
          <div className="flex flex-col gap-6">
            <div className="text-gray-300 leading-relaxed space-y-4">
              <p>Dữ liệu gốc là 12 file CSV chứa các bản ghi giao dịch rời rạc của 12 tháng. Thay vì copy-paste thủ công, một script Python được viết ra để chuẩn hóa toàn bộ quá trình:</p>
              <ul className="space-y-4 list-decimal pl-5">
                <li><strong className="text-white">Gộp dữ liệu (Merging):</strong> Sử dụng thư viện <code>os</code> duyệt qua thư mục và <code>pd.concat</code> để nối tự động 12 file thành một DataFrame tổng hợp với <strong>186.850 dòng</strong>.</li>
                <li><strong className="text-white">Làm sạch rác (Cleaning):</strong> Xóa các dòng chứa giá trị rỗng (<code>dropna</code>) và dùng bộ lọc loại bỏ các dòng tiêu đề thừa (chuỗi "Or") bị trộn lẫn vào giữa dữ liệu.</li>
                <li><strong className="text-white">Chuyển đổi kiểu dữ liệu:</strong> Chuyển cột giá bán (Price Each) thành <code>float</code> và số lượng (Quantity Ordered) thành <code>integer</code> để phục vụ tính toán doanh thu.</li>
                <li><strong className="text-white">Trích xuất đặc trưng (Feature Engineering):</strong> Đây là bước quan trọng nhất để tạo ra chiều phân tích mới. Hệ thống tự động cắt chuỗi (string slicing) để tạo ra cột <strong>Month</strong> (Tháng), <strong>Hour</strong> (Giờ), và tách chuỗi địa chỉ để tạo cột <strong>City</strong> (Thành phố).</li>
              </ul>
            </div>

            <div 
              className="bg-gray-800 rounded-xl w-full h-[300px] md:h-[450px] relative overflow-hidden border border-gray-700 bg-white/5 cursor-zoom-in hover:border-blue-500 transition-all shadow-lg"
              onClick={() => setZoomedImg("/images/sale_analysis/data-cleaning.png")}
            >
              <Image src="/images/sale_analysis/data-cleaning.png" alt="Code minh họa quá trình làm sạch dữ liệu" fill className="object-contain p-4" />
            </div>
          </div>
        </section>

        {/* 2. Business Insights */}
        <section>
          <h2 className="text-3xl font-bold text-white mb-10 flex items-center gap-3">
            <span className="text-blue-500">2.</span> Giải quyết Bài toán Kinh doanh (Business Insights)
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            
            {/* Bài toán 1: Doanh số theo tháng */}
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-white border-l-4 border-blue-500 pl-4">Đánh giá Hiệu suất theo Tháng</h3>
              <p className="text-gray-300 leading-relaxed">
                Biểu đồ nhóm doanh thu (groupby) tiết lộ <strong>Tháng 12</strong> là tháng bùng nổ doanh số (đạt hơn 4.6 triệu USD), phù hợp với hành vi mua sắm mùa lễ hội cuối năm. Các tháng đầu năm có dấu hiệu chững lại.
              </p>
              <div 
                className="bg-gray-800 rounded-xl h-[300px] relative overflow-hidden border border-gray-700 cursor-zoom-in hover:border-blue-500 transition-colors shadow-lg bg-white/5"
                onClick={() => setZoomedImg("/images/sale_analysis/sales-by-month.png")}
              >
                <Image src="/images/sale_analysis/sales-by-month.png" alt="Biểu đồ cột: Doanh thu theo tháng" fill className="object-contain p-4" />
              </div>
            </div>

            {/* Bài toán 2: Doanh số theo thành phố */}
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-white border-l-4 border-blue-500 pl-4">Thị trường Trọng điểm</h3>
              <p className="text-gray-300 leading-relaxed">
                Trong 9 thành phố lớn, <strong>San Francisco</strong> áp đảo hoàn toàn với mức doanh thu hơn 8.26 triệu USD. Đây là cơ sở để doanh nghiệp tập trung ngân sách Marketing và mở rộng kho bãi tại khu vực này.
              </p>
              <div 
                className="bg-gray-800 rounded-xl h-[300px] relative overflow-hidden border border-gray-700 cursor-zoom-in hover:border-blue-500 transition-colors shadow-lg bg-white/5"
                onClick={() => setZoomedImg("/images/sale_analysis/sales-by-city.png")}
              >
                <Image src="/images/sale_analysis/sales-by-city.png" alt="Biểu đồ cột: Doanh thu theo thành phố" fill className="object-contain p-4" />
              </div>
            </div>

            {/* Bài toán 3: Tối ưu Quảng cáo */}
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-white border-l-4 border-blue-500 pl-4">Khung giờ "Vàng" chạy Quảng cáo</h3>
              <p className="text-gray-300 leading-relaxed">
                Bằng cách phân tích số lượng đơn đặt hàng theo giờ, biểu đồ đường xuất hiện 2 đỉnh rõ rệt: <strong>11h-12h trưa</strong> và <strong>19h (7h tối)</strong>. Lời khuyên là nên đẩy mạnh chiến dịch quảng cáo trước các khung giờ này 30-60 phút để đạt tỷ lệ chuyển đổi cao nhất.
              </p>
              <div 
                className="bg-gray-800 rounded-xl h-[300px] relative overflow-hidden border border-gray-700 cursor-zoom-in hover:border-blue-500 transition-colors shadow-lg bg-white/5"
                onClick={() => setZoomedImg("/images/sale_analysis/sales-by-hour.png")}
              >
                <Image src="/images/sale_analysis/sales-by-hour.png" alt="Biểu đồ đường: Số lượng đơn hàng theo giờ" fill className="object-contain p-4" />
              </div>
            </div>

            {/* Bài toán 4: Cross-selling */}
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-white border-l-4 border-blue-500 pl-4">Gợi ý Bán chéo (Market Basket Analysis)</h3>
              <p className="text-gray-300 leading-relaxed">
                Thông qua việc phát hiện các mặt hàng có cùng <code>Order ID</code>, hệ thống chỉ ra iPhone thường được mua kèm cáp sạc Lightning. Insight này giúp xây dựng các chiến lược "Combo giảm giá" nhằm tăng giá trị trung bình trên mỗi đơn hàng (AOV). 
              </p>
              <div 
                className="bg-gray-800 rounded-xl h-[300px] relative overflow-hidden border border-gray-700 cursor-zoom-in hover:border-blue-500 transition-colors shadow-lg bg-white/5"
                onClick={() => setZoomedImg("/images/sale_analysis/market-basket-top10.png")}
              >
                <Image src="/images/sale_analysis/market-basket-top10.png" alt="Danh sách các sản phẩm bán kèm nhau" fill className="object-contain p-4" />
              </div>
            </div>

          </div>

          {/* Bài toán 5: Độ co giãn giá (Khu vực ảnh rộng) */}
          <div className="mt-12 space-y-4">
            <h3 className="text-2xl font-semibold text-white border-l-4 border-blue-500 pl-4">Phân tích Tương quan Giá bán & Số lượng</h3>
            <p className="text-gray-300 leading-relaxed max-w-4xl">
              Tôi sử dụng kỹ thuật biểu đồ chồng (Overlay Chart) kết hợp biểu đồ cột (thể hiện số lượng bán ra) và biểu đồ đường (thể hiện mức giá trung bình của sản phẩm). Kết quả chứng minh rõ quy luật cung cầu: <strong>Sản phẩm giá thấp (Pin AA, cáp sạc) có lượng tiêu thụ cực kỳ lớn</strong>. Đồng thời, biểu đồ cũng đo lường sức mạnh thương hiệu khi các sản phẩm đắt tiền của Apple (Macbook) đôi khi bán chạy hơn đối thủ (LG) cùng mức giá.
            </p>
            <div 
              className="bg-gray-800 rounded-xl w-full h-[350px] md:h-[550px] relative overflow-hidden border border-gray-700 cursor-zoom-in hover:border-blue-500 transition-colors shadow-2xl bg-white/5 mt-6"
              onClick={() => setZoomedImg("/images/sale_analysis/price-correlation.png")}
            >
              <Image src="/images/sale_analysis/price-correlation.png" alt="Biểu đồ tương quan giữa giá bán và số lượng" fill className="object-contain p-6" />
            </div>
          </div>
        </section>

        {/* 3. Tác động của dự án */}
        <section>
          <div className="bg-gradient-to-r from-blue-900/50 to-gray-800 rounded-2xl p-8 md:p-12 border border-blue-800/50 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
            
            <h2 className="text-3xl font-bold text-white mb-6 relative z-10 flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-400"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
              Impact: Tự động hóa Báo cáo Doanh nghiệp
            </h2>
            <div className="text-gray-300 leading-relaxed space-y-4 relative z-10 text-lg">
              <p>
                Điểm nhấn lớn nhất của dự án không chỉ dừng lại ở các biểu đồ đẹp mắt, mà là sự thay đổi về mặt quy trình (Workflow). Thay vì phải thực hiện lặp đi lặp lại công việc copy, làm sạch và vẽ biểu đồ trên Excel mỗi tháng gây mất thời gian và dễ sai sót.
              </p>
              <p>
                Bằng việc đóng gói toàn bộ quy trình trên thành một đoạn script Python, giờ đây khi có dữ liệu thô của một năm mới (ví dụ năm 2020), Data Analyst chỉ cần chạy một dòng lệnh, toàn bộ báo cáo tổng hợp, dữ liệu khách hàng và các biểu đồ định hướng sẽ được xuất ra hoàn toàn tự động <strong>chỉ trong vài giây</strong>, tiết kiệm hàng chục giờ làm việc thủ công mỗi tháng cho phòng kinh doanh.
              </p>
            </div>
            
            <div className="mt-8 relative z-10">
              <a href="https://github.com/SharkUndead/bao_cao_kinh_doanh" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg shadow-lg transition-all hover:scale-105">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                Xem Source Code trên GitHub
              </a>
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
