import Image from "next/image";
import Link from "next/link";

export default function Portfolio() {
  return (
    <main className="bg-gray-900 text-gray-100 min-h-screen font-sans selection:bg-blue-500 selection:text-white">
      
      {/* Header Section */}
      <header className="container mx-auto px-6 py-20 flex flex-col md:flex-row items-center justify-between">
        <div className="md:w-1/2">
          <h2 className="text-xl text-blue-400 font-semibold tracking-wide uppercase">Xin chào, tôi là</h2>
          <h1 className="mt-2 text-5xl md:text-6xl font-bold leading-tight">Nguyễn Duy Hiếu</h1>
          <h3 className="mt-4 text-2xl text-gray-400 font-light">AI Engineer / Data Analyst</h3>
          <p className="mt-6 text-gray-300 leading-relaxed max-w-lg text-lg">
            Đam mê ứng dụng Machine Learning, Deep Learning và Phân tích Dữ liệu để giải quyết các bài toán thực tế. Mục tiêu của tôi là chuyển đổi dữ liệu thô thành các giải pháp thông minh và mang lại giá trị thực tiễn.
          </p>
          
          <div className="mt-8 flex gap-4">
            {/* 1. Nút Tải CV: Trỏ đến file cv.pdf trong thư mục public */}
            <a 
              href="/CV_Nguyen-Duy-Hieu_en.pdf" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-lg transition-all hover:scale-105 inline-block text-center"
            >
              Xem & Tải CV
            </a>
            
            {/* 2. Nút GitHub: Thay YOUR_GITHUB_USERNAME bằng tên tài khoản của bạn */}
            <a 
              href="https://github.com/SharkUndead" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-3 bg-gray-800 hover:bg-gray-700 border border-gray-600 text-white font-semibold rounded-lg shadow-lg transition-all hover:scale-105 inline-block text-center"
            >
              GitHub Profile
            </a>
          </div>
        </div>
        
        {/* Avatar Section */}
        <div className="md:w-1/3 mt-10 md:mt-0 flex justify-center relative">
          <div className="w-64 h-64 md:w-80 md:h-80 relative rounded-full border-4 border-blue-500 overflow-hidden shadow-2xl z-10 bg-gray-800 flex items-center justify-center">
            <Image
              src="/images/avatar.jpg" 
              alt="Ảnh chân dung Nguyễn Duy Hiếu"
              fill
              style={{ objectFit: 'cover' }}
              priority
            />
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 md:w-96 md:h-96 bg-blue-600/30 rounded-full blur-3xl -z-10"></div>
        </div>
      </header>

      {/* Skills Section (Kỹ năng) - THÊM MỚI */}
      <section className="container mx-auto px-6 py-16 border-t border-gray-800">
        <h2 className="text-3xl font-bold mb-10 inline-flex items-center gap-3">
          <span className="text-blue-500">#</span> Kỹ năng Chuyên môn
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1: Ngôn ngữ */}
          <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-blue-500/50 transition-colors">
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              💻 Ngôn ngữ lập trình
            </h3>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-gray-900 text-blue-300 text-sm rounded-md border border-gray-700">Python</span>
              <span className="px-3 py-1 bg-gray-900 text-blue-300 text-sm rounded-md border border-gray-700">SQL</span>
              <span className="px-3 py-1 bg-gray-900 text-blue-300 text-sm rounded-md border border-gray-700">JavaScript</span>
            </div>
          </div>

          {/* Card 2: AI / Machine Learning */}
          <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-blue-500/50 transition-colors">
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              🧠 Machine & Deep Learning
            </h3>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-gray-900 text-blue-300 text-sm rounded-md border border-gray-700">Scikit-learn</span>
              <span className="px-3 py-1 bg-gray-900 text-blue-300 text-sm rounded-md border border-gray-700">TensorFlow</span>
              <span className="px-3 py-1 bg-gray-900 text-blue-300 text-sm rounded-md border border-gray-700">PyTorch</span>
              <span className="px-3 py-1 bg-gray-900 text-blue-300 text-sm rounded-md border border-gray-700">LightGBM</span>
            </div>
          </div>

          {/* Card 3: Data Analysis */}
          <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-blue-500/50 transition-colors">
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              📊 Phân tích Dữ liệu
            </h3>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-gray-900 text-blue-300 text-sm rounded-md border border-gray-700">Pandas</span>
              <span className="px-3 py-1 bg-gray-900 text-blue-300 text-sm rounded-md border border-gray-700">Numpy</span>
              <span className="px-3 py-1 bg-gray-900 text-blue-300 text-sm rounded-md border border-gray-700">Matplotlib</span>
              <span className="px-3 py-1 bg-gray-900 text-blue-300 text-sm rounded-md border border-gray-700">Seaborn</span>
            </div>
          </div>

          {/* Card 4: Tools & Frameworks */}
          <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 hover:border-blue-500/50 transition-colors">
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              🛠️ Công cụ & Triển khai
            </h3>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-gray-900 text-blue-300 text-sm rounded-md border border-gray-700">Git / GitHub</span>
              <span className="px-3 py-1 bg-gray-900 text-blue-300 text-sm rounded-md border border-gray-700">Flask</span>
              <span className="px-3 py-1 bg-gray-900 text-blue-300 text-sm rounded-md border border-gray-700">Tkinter</span>
              <span className="px-3 py-1 bg-gray-900 text-blue-300 text-sm rounded-md border border-gray-700">Jupyter</span>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="container mx-auto px-6 py-16 border-t border-gray-800">
        <h2 className="text-3xl font-bold mb-10 inline-flex items-center gap-3">
          <span className="text-blue-500">#</span> Dự án Nổi bật
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {/* Project 1: Cà chua */}
          <Link href="/projects/ca_chua" className="block group">
            <div className="bg-gray-800 rounded-xl overflow-hidden shadow-xl hover:shadow-2xl border border-gray-700 group-hover:border-blue-500 transition-all duration-300 flex flex-col h-full">
              <div className="h-48 bg-gray-700 relative overflow-hidden flex-shrink-0">
                <Image 
                  src="/images/ca_chua/data_random.png" 
                  alt="Dự án nhận diện bệnh lá cà chua" 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-3">
                   <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">Phân loại Bệnh lý Lá Cà Chua</h3>
                   <span className="text-gray-500 group-hover:text-blue-400 transition-colors">↗</span>
                </div>
                <p className="text-gray-400 text-sm mb-4 leading-relaxed flex-grow">
                  Xây dựng mô hình Thị giác máy tính (Computer Vision) để nhận diện và phân loại sớm các loại bệnh phổ biến trên lá cây cà chua. Hỗ trợ tự động hóa việc giám sát cây trồng.
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  <span className="px-3 py-1 bg-gray-900 text-blue-400 text-xs font-semibold rounded-full">Python</span>
                  <span className="px-3 py-1 bg-gray-900 text-blue-400 text-xs font-semibold rounded-full">CNN</span>
                  <span className="px-3 py-1 bg-gray-900 text-blue-400 text-xs font-semibold rounded-full">PyTorch</span>
                </div>
              </div>
            </div>
          </Link>

          {/* Project 2: Tâm lý */}
          <Link href="/projects/tam_ly" className="block group">
            <div className="bg-gray-800 rounded-xl overflow-hidden shadow-xl hover:shadow-2xl border border-gray-700 group-hover:border-blue-500 transition-all duration-300 flex flex-col h-full">
              <div className="h-48 bg-gray-700 relative overflow-hidden flex-shrink-0">
                <Image 
                  src="/images/tam_ly/banner.png" 
                  alt="Giao diện web dự báo tâm lý" 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-3">
                   <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">Dự báo Tình trạng Căng thẳng & Lo âu</h3>
                   <span className="text-gray-500 group-hover:text-blue-400 transition-colors">↗</span>
                </div>
                <p className="text-gray-400 text-sm mb-4 leading-relaxed flex-grow">
                  Huấn luyện mô hình Machine Learning dựa trên dữ liệu khảo sát hành vi để dự báo mức độ căng thẳng, lo âu ở người trẻ. Triển khai thành ứng dụng Web trực quan.
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  <span className="px-3 py-1 bg-gray-900 text-blue-400 text-xs font-semibold rounded-full">Scikit-learn</span>
                  <span className="px-3 py-1 bg-gray-900 text-blue-400 text-xs font-semibold rounded-full">Pandas</span>
                  <span className="px-3 py-1 bg-gray-900 text-blue-400 text-xs font-semibold rounded-full">Flask</span>
                </div>
              </div>
            </div>
          </Link>

          {/* Project 3: Phân tích bán hàng */}
          <Link href="/projects/sales_analysis" className="block group">
            <div className="bg-gray-800 rounded-xl overflow-hidden shadow-xl hover:shadow-2xl border border-gray-700 group-hover:border-blue-500 transition-all duration-300 flex flex-col h-full">
              <div className="h-48 bg-gray-700 relative overflow-hidden flex-shrink-0">
                <Image 
                  src="/images/sale_analysis/banner.png" 
                  alt="Báo cáo doanh thu bán hàng" 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-3">
                   <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">Phân tích Dữ liệu Bán hàng</h3>
                   <span className="text-gray-500 group-hover:text-blue-400 transition-colors">↗</span>
                </div>
                <p className="text-gray-400 text-sm mb-4 leading-relaxed flex-grow">
                  Thực hiện làm sạch dữ liệu và Phân tích Khám phá (EDA) trên tập dữ liệu bán hàng quy mô lớn. Xây dựng biểu đồ trực quan hóa để tìm ra xu hướng và hỗ trợ quyết định.
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  <span className="px-3 py-1 bg-gray-900 text-blue-400 text-xs font-semibold rounded-full">SQL</span>
                  <span className="px-3 py-1 bg-gray-900 text-blue-400 text-xs font-semibold rounded-full">EDA</span>
                  <span className="px-3 py-1 bg-gray-900 text-blue-400 text-xs font-semibold rounded-full">Seaborn</span>
                </div>
              </div>
            </div>
          </Link>

        </div>
      </section>

      {/* Education Section (Học vấn) - THÊM MỚI */}
      <section className="container mx-auto px-6 py-16 border-t border-gray-800">
        <h2 className="text-3xl font-bold mb-10 inline-flex items-center gap-3">
          <span className="text-blue-500">#</span> Quá trình Học tập
        </h2>
        
        <div className="bg-gray-800/40 p-8 rounded-2xl border border-gray-700 relative overflow-hidden">
          {/* Đường line Timeline dọc */}
          <div className="absolute left-10 md:left-12 top-0 bottom-0 w-0.5 bg-blue-900/50"></div>
          
          {/* Khối Thông tin Học vấn */}
          <div className="relative pl-10 md:pl-12">
            {/* Dấu chấm Timeline */}
            <div className="absolute w-4 h-4 bg-blue-500 rounded-full left-[-7px] top-1.5 shadow-[0_0_10px_rgba(59,130,246,0.8)]"></div>
            
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
              <h3 className="text-2xl font-bold text-white">Đại học Thủy Lợi (TLU)</h3>
              <span className="text-blue-400 font-medium bg-blue-900/30 px-3 py-1 rounded-full text-sm w-fit mt-2 md:mt-0">2021 - 2025</span>
            </div>
            <p className="text-lg text-gray-300 font-medium mb-3">Cử nhân Ngành Công nghệ thông tin</p>
            <p className="text-gray-400 leading-relaxed max-w-4xl">
              Được đào tạo bài bản về khoa học máy tính, cấu trúc dữ liệu và thuật toán. 
              Tập trung nghiên cứu chuyên sâu vào lĩnh vực Học máy (Machine Learning) và Học sâu (Deep Learning). 
              Hoàn thành xuất sắc Đồ án tốt nghiệp với đề tài xây dựng hệ thống chẩn đoán tâm lý ứng dụng AI.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 mt-10 py-8 text-center text-gray-500 text-sm">
        <p>© {new Date().getFullYear()} - Coded with Next.js & Tailwind CSS. Xây dựng bởi Nguyễn Duy Hiếu.</p>
      </footer>

    </main>
  );
}