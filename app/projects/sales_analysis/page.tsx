"use client";
/* eslint-disable react/no-unescaped-entities */

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function SaleAnalysisProject() {
  const [zoomedImg, setZoomedImg] = useState<string | null>(null);

  return (
    <main className="bg-white text-neutral-950 min-h-screen font-sans selection:bg-blue-500 selection:text-neutral-950 pb-20">
      
      {/* NÃºt Back */}
      <div className="container mx-auto px-6 pt-8">
        <Link href="/" className="text-sky-700 hover:text-sky-700 flex items-center gap-2 transition-colors w-fit font-medium">
          â† Quay láº¡i Trang chá»§
        </Link>
      </div>

      {/* Header */}
      <header className="container mx-auto px-6 py-12 text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6 text-neutral-950">PhÃ¢n tÃ­ch & Tá»± Ä‘á»™ng hÃ³a BÃ¡o cÃ¡o Doanh sá»‘ E-commerce</h1>
        <p className="text-xl text-neutral-600 max-w-4xl mx-auto leading-relaxed">
          ÄÃ³ng vai trÃ² Data Analyst, tÃ´i Ä‘Ã£ xÃ¢y dá»±ng há»‡ thá»‘ng pipeline tá»± Ä‘á»™ng xá»­ lÃ½ hÆ¡n 186.000 dÃ²ng dá»¯ liá»‡u giao dá»‹ch thÃ´. Tá»« Ä‘Ã³, tiáº¿n hÃ nh PhÃ¢n tÃ­ch KhÃ¡m phÃ¡ (EDA) Ä‘á»ƒ Ä‘Æ°a ra cÃ¡c Ä‘á» xuáº¥t chiáº¿n lÆ°á»£c vá» tá»‘i Æ°u hÃ³a thá»i gian cháº¡y quáº£ng cÃ¡o vÃ  bÃ¡n chÃ©o (Cross-selling).
        </p>
        <div className="flex flex-wrap justify-center gap-3 mt-8">
            <span className="px-4 py-2 bg-neutral-50 text-sky-700 border border-neutral-200 rounded-full text-sm font-semibold">Python</span>
            <span className="px-4 py-2 bg-neutral-50 text-sky-700 border border-neutral-200 rounded-full text-sm font-semibold">Pandas</span>
            <span className="px-4 py-2 bg-neutral-50 text-sky-700 border border-neutral-200 rounded-full text-sm font-semibold">Matplotlib</span>
            <span className="px-4 py-2 bg-neutral-50 text-sky-700 border border-neutral-200 rounded-full text-sm font-semibold">Jupyter Notebook</span>
            <span className="px-4 py-2 bg-neutral-50 text-sky-700 border border-neutral-200 rounded-full text-sm font-semibold">Data Automation</span>
        </div>
      </header>

      {/* áº¢NH BANNER */}
      <div className="container mx-auto px-6 max-w-6xl mb-16">
        <div 
          className="bg-neutral-50 rounded-2xl w-full h-[300px] md:h-[450px] relative overflow-hidden border border-neutral-200 shadow-2xl cursor-zoom-in hover:opacity-90 transition-opacity"
          onClick={() => setZoomedImg("/images/sale_analysis/banner.png")}
        >
          <Image src="/images/sale_analysis/banner.png" alt="Dashboard BÃ¡o cÃ¡o Doanh sá»‘ BÃ¡n hÃ ng" fill className="object-cover" />
        </div>
        <p className="text-center text-sm text-neutral-500 mt-3 italic">Báº¥m vÃ o áº£nh Ä‘á»ƒ phÃ³ng to</p>
      </div>

      {/* Ná»™i dung chi tiáº¿t */}
      <article className="container mx-auto px-6 max-w-6xl space-y-20">

        {/* 1. Xá»­ lÃ½ & LÃ m sáº¡ch dá»¯ liá»‡u */}
        <section>
          <h2 className="text-3xl font-bold text-neutral-950 mb-6 flex items-center gap-3">
            <span className="text-sky-700">1.</span> Thu tháº­p, LÃ m sáº¡ch & Kiáº¿n táº¡o Äáº·c trÆ°ng (Data Preparation)
          </h2>
          <div className="flex flex-col gap-6">
            <div className="text-neutral-700 leading-relaxed space-y-4">
              <p>Dá»¯ liá»‡u gá»‘c lÃ  12 file CSV chá»©a cÃ¡c báº£n ghi giao dá»‹ch rá»i ráº¡c cá»§a 12 thÃ¡ng. Thay vÃ¬ copy-paste thá»§ cÃ´ng, má»™t script Python Ä‘Æ°á»£c viáº¿t ra Ä‘á»ƒ chuáº©n hÃ³a toÃ n bá»™ quÃ¡ trÃ¬nh:</p>
              <ul className="space-y-4 list-decimal pl-5">
                <li><strong className="text-neutral-950">Gá»™p dá»¯ liá»‡u (Merging):</strong> Sá»­ dá»¥ng thÆ° viá»‡n <code>os</code> duyá»‡t qua thÆ° má»¥c vÃ  <code>pd.concat</code> Ä‘á»ƒ ná»‘i tá»± Ä‘á»™ng 12 file thÃ nh má»™t DataFrame tá»•ng há»£p vá»›i <strong>186.850 dÃ²ng</strong>.</li>
                <li><strong className="text-neutral-950">LÃ m sáº¡ch rÃ¡c (Cleaning):</strong> XÃ³a cÃ¡c dÃ²ng chá»©a giÃ¡ trá»‹ rá»—ng (<code>dropna</code>) vÃ  dÃ¹ng bá»™ lá»c loáº¡i bá» cÃ¡c dÃ²ng tiÃªu Ä‘á» thá»«a (chuá»—i "Or") bá»‹ trá»™n láº«n vÃ o giá»¯a dá»¯ liá»‡u.</li>
                <li><strong className="text-neutral-950">Chuyá»ƒn Ä‘á»•i kiá»ƒu dá»¯ liá»‡u:</strong> Chuyá»ƒn cá»™t giÃ¡ bÃ¡n (Price Each) thÃ nh <code>float</code> vÃ  sá»‘ lÆ°á»£ng (Quantity Ordered) thÃ nh <code>integer</code> Ä‘á»ƒ phá»¥c vá»¥ tÃ­nh toÃ¡n doanh thu.</li>
                <li><strong className="text-neutral-950">TrÃ­ch xuáº¥t Ä‘áº·c trÆ°ng (Feature Engineering):</strong> ÄÃ¢y lÃ  bÆ°á»›c quan trá»ng nháº¥t Ä‘á»ƒ táº¡o ra chiá»u phÃ¢n tÃ­ch má»›i. Há»‡ thá»‘ng tá»± Ä‘á»™ng cáº¯t chuá»—i (string slicing) Ä‘á»ƒ táº¡o ra cá»™t <strong>Month</strong> (ThÃ¡ng), <strong>Hour</strong> (Giá»), vÃ  tÃ¡ch chuá»—i Ä‘á»‹a chá»‰ Ä‘á»ƒ táº¡o cá»™t <strong>City</strong> (ThÃ nh phá»‘).</li>
              </ul>
            </div>

            <div 
              className="bg-neutral-50 rounded-xl w-full h-[300px] md:h-[450px] relative overflow-hidden border border-neutral-200 bg-white cursor-zoom-in hover:border-sky-400 transition-all shadow-lg"
              onClick={() => setZoomedImg("/images/sale_analysis/data-cleaning.png")}
            >
              <Image src="/images/sale_analysis/data-cleaning.png" alt="Code minh há»a quÃ¡ trÃ¬nh lÃ m sáº¡ch dá»¯ liá»‡u" fill className="object-contain p-4" />
            </div>
          </div>
        </section>

        {/* 2. Business Insights */}
        <section>
          <h2 className="text-3xl font-bold text-neutral-950 mb-10 flex items-center gap-3">
            <span className="text-sky-700">2.</span> Giáº£i quyáº¿t BÃ i toÃ¡n Kinh doanh (Business Insights)
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            
            {/* BÃ i toÃ¡n 1: Doanh sá»‘ theo thÃ¡ng */}
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-neutral-950 border-l-4 border-sky-400 pl-4">ÄÃ¡nh giÃ¡ Hiá»‡u suáº¥t theo ThÃ¡ng</h3>
              <p className="text-neutral-700 leading-relaxed">
                Biá»ƒu Ä‘á»“ nhÃ³m doanh thu (groupby) tiáº¿t lá»™ <strong>ThÃ¡ng 12</strong> lÃ  thÃ¡ng bÃ¹ng ná»• doanh sá»‘ (Ä‘áº¡t hÆ¡n 4.6 triá»‡u USD), phÃ¹ há»£p vá»›i hÃ nh vi mua sáº¯m mÃ¹a lá»… há»™i cuá»‘i nÄƒm. CÃ¡c thÃ¡ng Ä‘áº§u nÄƒm cÃ³ dáº¥u hiá»‡u chá»¯ng láº¡i.
              </p>
              <div 
                className="bg-neutral-50 rounded-xl h-[300px] relative overflow-hidden border border-neutral-200 cursor-zoom-in hover:border-sky-400 transition-colors shadow-lg bg-white"
                onClick={() => setZoomedImg("/images/sale_analysis/sales-by-month.png")}
              >
                <Image src="/images/sale_analysis/sales-by-month.png" alt="Biá»ƒu Ä‘á»“ cá»™t: Doanh thu theo thÃ¡ng" fill className="object-contain p-4" />
              </div>
            </div>

            {/* BÃ i toÃ¡n 2: Doanh sá»‘ theo thÃ nh phá»‘ */}
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-neutral-950 border-l-4 border-sky-400 pl-4">Thá»‹ trÆ°á»ng Trá»ng Ä‘iá»ƒm</h3>
              <p className="text-neutral-700 leading-relaxed">
                Trong 9 thÃ nh phá»‘ lá»›n, <strong>San Francisco</strong> Ã¡p Ä‘áº£o hoÃ n toÃ n vá»›i má»©c doanh thu hÆ¡n 8.26 triá»‡u USD. ÄÃ¢y lÃ  cÆ¡ sá»Ÿ Ä‘á»ƒ doanh nghiá»‡p táº­p trung ngÃ¢n sÃ¡ch Marketing vÃ  má»Ÿ rá»™ng kho bÃ£i táº¡i khu vá»±c nÃ y.
              </p>
              <div 
                className="bg-neutral-50 rounded-xl h-[300px] relative overflow-hidden border border-neutral-200 cursor-zoom-in hover:border-sky-400 transition-colors shadow-lg bg-white"
                onClick={() => setZoomedImg("/images/sale_analysis/sales-by-city.png")}
              >
                <Image src="/images/sale_analysis/sales-by-city.png" alt="Biá»ƒu Ä‘á»“ cá»™t: Doanh thu theo thÃ nh phá»‘" fill className="object-contain p-4" />
              </div>
            </div>

            {/* BÃ i toÃ¡n 3: Tá»‘i Æ°u Quáº£ng cÃ¡o */}
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-neutral-950 border-l-4 border-sky-400 pl-4">Khung giá» "VÃ ng" cháº¡y Quáº£ng cÃ¡o</h3>
              <p className="text-neutral-700 leading-relaxed">
                Báº±ng cÃ¡ch phÃ¢n tÃ­ch sá»‘ lÆ°á»£ng Ä‘Æ¡n Ä‘áº·t hÃ ng theo giá», biá»ƒu Ä‘á»“ Ä‘Æ°á»ng xuáº¥t hiá»‡n 2 Ä‘á»‰nh rÃµ rá»‡t: <strong>11h-12h trÆ°a</strong> vÃ  <strong>19h (7h tá»‘i)</strong>. Lá»i khuyÃªn lÃ  nÃªn Ä‘áº©y máº¡nh chiáº¿n dá»‹ch quáº£ng cÃ¡o trÆ°á»›c cÃ¡c khung giá» nÃ y 30-60 phÃºt Ä‘á»ƒ Ä‘áº¡t tá»· lá»‡ chuyá»ƒn Ä‘á»•i cao nháº¥t.
              </p>
              <div 
                className="bg-neutral-50 rounded-xl h-[300px] relative overflow-hidden border border-neutral-200 cursor-zoom-in hover:border-sky-400 transition-colors shadow-lg bg-white"
                onClick={() => setZoomedImg("/images/sale_analysis/sales-by-hour.png")}
              >
                <Image src="/images/sale_analysis/sales-by-hour.png" alt="Biá»ƒu Ä‘á»“ Ä‘Æ°á»ng: Sá»‘ lÆ°á»£ng Ä‘Æ¡n hÃ ng theo giá»" fill className="object-contain p-4" />
              </div>
            </div>

            {/* BÃ i toÃ¡n 4: Cross-selling */}
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-neutral-950 border-l-4 border-sky-400 pl-4">Gá»£i Ã½ BÃ¡n chÃ©o (Market Basket Analysis)</h3>
              <p className="text-neutral-700 leading-relaxed">
                ThÃ´ng qua viá»‡c phÃ¡t hiá»‡n cÃ¡c máº·t hÃ ng cÃ³ cÃ¹ng <code>Order ID</code>, há»‡ thá»‘ng chá»‰ ra iPhone thÆ°á»ng Ä‘Æ°á»£c mua kÃ¨m cÃ¡p sáº¡c Lightning. Insight nÃ y giÃºp xÃ¢y dá»±ng cÃ¡c chiáº¿n lÆ°á»£c "Combo giáº£m giÃ¡" nháº±m tÄƒng giÃ¡ trá»‹ trung bÃ¬nh trÃªn má»—i Ä‘Æ¡n hÃ ng (AOV). 
              </p>
              <div 
                className="bg-neutral-50 rounded-xl h-[300px] relative overflow-hidden border border-neutral-200 cursor-zoom-in hover:border-sky-400 transition-colors shadow-lg bg-white"
                onClick={() => setZoomedImg("/images/sale_analysis/market-basket-top10.png")}
              >
                <Image src="/images/sale_analysis/market-basket-top10.png" alt="Danh sÃ¡ch cÃ¡c sáº£n pháº©m bÃ¡n kÃ¨m nhau" fill className="object-contain p-4" />
              </div>
            </div>

          </div>

          {/* BÃ i toÃ¡n 5: Äá»™ co giÃ£n giÃ¡ (Khu vá»±c áº£nh rá»™ng) */}
          <div className="mt-12 space-y-4">
            <h3 className="text-2xl font-semibold text-neutral-950 border-l-4 border-sky-400 pl-4">PhÃ¢n tÃ­ch TÆ°Æ¡ng quan GiÃ¡ bÃ¡n & Sá»‘ lÆ°á»£ng</h3>
            <p className="text-neutral-700 leading-relaxed max-w-4xl">
              TÃ´i sá»­ dá»¥ng ká»¹ thuáº­t biá»ƒu Ä‘á»“ chá»“ng (Overlay Chart) káº¿t há»£p biá»ƒu Ä‘á»“ cá»™t (thá»ƒ hiá»‡n sá»‘ lÆ°á»£ng bÃ¡n ra) vÃ  biá»ƒu Ä‘á»“ Ä‘Æ°á»ng (thá»ƒ hiá»‡n má»©c giÃ¡ trung bÃ¬nh cá»§a sáº£n pháº©m). Káº¿t quáº£ chá»©ng minh rÃµ quy luáº­t cung cáº§u: <strong>Sáº£n pháº©m giÃ¡ tháº¥p (Pin AA, cÃ¡p sáº¡c) cÃ³ lÆ°á»£ng tiÃªu thá»¥ cá»±c ká»³ lá»›n</strong>. Äá»“ng thá»i, biá»ƒu Ä‘á»“ cÅ©ng Ä‘o lÆ°á»ng sá»©c máº¡nh thÆ°Æ¡ng hiá»‡u khi cÃ¡c sáº£n pháº©m Ä‘áº¯t tiá»n cá»§a Apple (Macbook) Ä‘Ã´i khi bÃ¡n cháº¡y hÆ¡n Ä‘á»‘i thá»§ (LG) cÃ¹ng má»©c giÃ¡.
            </p>
            <div 
              className="bg-neutral-50 rounded-xl w-full h-[350px] md:h-[550px] relative overflow-hidden border border-neutral-200 cursor-zoom-in hover:border-sky-400 transition-colors shadow-2xl bg-white mt-6"
              onClick={() => setZoomedImg("/images/sale_analysis/price-correlation.png")}
            >
              <Image src="/images/sale_analysis/price-correlation.png" alt="Biá»ƒu Ä‘á»“ tÆ°Æ¡ng quan giá»¯a giÃ¡ bÃ¡n vÃ  sá»‘ lÆ°á»£ng" fill className="object-contain p-6" />
            </div>
          </div>
        </section>

        {/* 3. TÃ¡c Ä‘á»™ng cá»§a dá»± Ã¡n */}
        <section>
          <div className="bg-gradient-to-r from-sky-50 to-white rounded-2xl p-8 md:p-12 border border-sky-200 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
            
            <h2 className="text-3xl font-bold text-neutral-950 mb-6 relative z-10 flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-sky-700"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
              Impact: Tá»± Ä‘á»™ng hÃ³a BÃ¡o cÃ¡o Doanh nghiá»‡p
            </h2>
            <div className="text-neutral-700 leading-relaxed space-y-4 relative z-10 text-lg">
              <p>
                Äiá»ƒm nháº¥n lá»›n nháº¥t cá»§a dá»± Ã¡n khÃ´ng chá»‰ dá»«ng láº¡i á»Ÿ cÃ¡c biá»ƒu Ä‘á»“ Ä‘áº¹p máº¯t, mÃ  lÃ  sá»± thay Ä‘á»•i vá» máº·t quy trÃ¬nh (Workflow). Thay vÃ¬ pháº£i thá»±c hiá»‡n láº·p Ä‘i láº·p láº¡i cÃ´ng viá»‡c copy, lÃ m sáº¡ch vÃ  váº½ biá»ƒu Ä‘á»“ trÃªn Excel má»—i thÃ¡ng gÃ¢y máº¥t thá»i gian vÃ  dá»… sai sÃ³t.
              </p>
              <p>
                Báº±ng viá»‡c Ä‘Ã³ng gÃ³i toÃ n bá»™ quy trÃ¬nh trÃªn thÃ nh má»™t Ä‘oáº¡n script Python, giá» Ä‘Ã¢y khi cÃ³ dá»¯ liá»‡u thÃ´ cá»§a má»™t nÄƒm má»›i (vÃ­ dá»¥ nÄƒm 2020), Data Analyst chá»‰ cáº§n cháº¡y má»™t dÃ²ng lá»‡nh, toÃ n bá»™ bÃ¡o cÃ¡o tá»•ng há»£p, dá»¯ liá»‡u khÃ¡ch hÃ ng vÃ  cÃ¡c biá»ƒu Ä‘á»“ Ä‘á»‹nh hÆ°á»›ng sáº½ Ä‘Æ°á»£c xuáº¥t ra hoÃ n toÃ n tá»± Ä‘á»™ng <strong>chá»‰ trong vÃ i giÃ¢y</strong>, tiáº¿t kiá»‡m hÃ ng chá»¥c giá» lÃ m viá»‡c thá»§ cÃ´ng má»—i thÃ¡ng cho phÃ²ng kinh doanh.
              </p>
            </div>
            
            <div className="mt-8 relative z-10">
              <a href="https://github.com/SharkUndead/bao_cao_kinh_doanh" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 px-6 py-3 bg-sky-600 hover:bg-blue-500 text-neutral-950 font-semibold rounded-lg shadow-lg transition-all hover:scale-105">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                Xem Source Code trÃªn GitHub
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
            className="absolute top-6 right-8 text-neutral-950 hover:text-red-500 text-5xl font-bold z-50"
            onClick={() => setZoomedImg(null)}
          >
            &times;
          </button>
          <div className="relative w-full max-w-7xl h-[90vh]">
            <Image 
              src={zoomedImg} 
              alt="áº¢nh phÃ³ng to" 
              fill 
              className="object-contain" 
            />
          </div>
        </div>
      )}

    </main>
  );
}

