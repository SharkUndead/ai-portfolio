"use client"; // Báº¯t buá»™c pháº£i cÃ³ dÃ²ng nÃ y Ä‘á»ƒ dÃ¹ng useState cho hiá»‡u á»©ng click

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function CaChuaProject() {
  // Biáº¿n state nÃ y sáº½ lÆ°u Ä‘Æ°á»ng dáº«n cá»§a bá»©c áº£nh Ä‘ang Ä‘Æ°á»£c ngÆ°á»i dÃ¹ng click vÃ o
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
        <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6 text-neutral-950">PhÃ¢n loáº¡i bá»‡nh lÃ¡ cÃ  chua vá»›i Deep CNN</h1>
        <p className="text-xl text-neutral-600 max-w-4xl mx-auto leading-relaxed">
          NghiÃªn cá»©u á»©ng dá»¥ng cÃ¡c kiáº¿n trÃºc Máº¡ng nÆ¡-ron tÃ­ch cháº­p (CNN) tiÃªn tiáº¿n káº¿t há»£p ká»¹ thuáº­t Há»c chuyá»ƒn giao (Transfer Learning) Ä‘á»ƒ tá»± Ä‘á»™ng phÃ¢n loáº¡i 10 loáº¡i bá»‡nh phá»• biáº¿n vÃ  tráº¡ng thÃ¡i khá»e máº¡nh trÃªn lÃ¡ cÃ¢y cÃ  chua. TÃ­ch há»£p XAI (Grad-CAM) Ä‘á»ƒ minh báº¡ch hÃ³a quyáº¿t Ä‘á»‹nh cá»§a mÃ´ hÃ¬nh.
        </p>
        <div className="flex flex-wrap justify-center gap-3 mt-8">
            <span className="px-4 py-2 bg-neutral-50 text-sky-700 border border-neutral-200 rounded-full text-sm font-semibold">Python</span>
            <span className="px-4 py-2 bg-neutral-50 text-sky-700 border border-neutral-200 rounded-full text-sm font-semibold">TensorFlow/Keras</span>
            <span className="px-4 py-2 bg-neutral-50 text-sky-700 border border-neutral-200 rounded-full text-sm font-semibold">EfficientNetB0</span>
            <span className="px-4 py-2 bg-neutral-50 text-sky-700 border border-neutral-200 rounded-full text-sm font-semibold">Grad-CAM (XAI)</span>
        </div>
      </header>

      {/* áº¢NH BANNER TRÃŠN Äáº¦U */}
      <div className="container mx-auto px-6 max-w-6xl mb-16">
        <div 
          className="bg-neutral-50 rounded-2xl w-full h-[300px] md:h-[450px] relative overflow-hidden border border-neutral-200 shadow-2xl cursor-pointer hover:opacity-90 transition-opacity"
          onClick={() => setZoomedImg("/images/ca_chua/data_random.png")}
        >
          <Image src="/images/ca_chua/data_random.png" alt="Tá»•ng há»£p ngáº«u nhiÃªn cÃ¡c máº«u áº£nh lÃ¡ cÃ  chua" fill className="object-cover" />
        </div>
        <p className="text-center text-sm text-neutral-500 mt-3 italic">Báº¥m vÃ o áº£nh Ä‘á»ƒ phÃ³ng to</p>
      </div>

      {/* Ná»™i dung chi tiáº¿t */}
      <article className="container mx-auto px-6 max-w-6xl space-y-20">

        {/* 1. Bá»™ dá»¯ liá»‡u */}
        <section>
          <h2 className="text-3xl font-bold text-neutral-950 mb-6 flex items-center gap-3">
            <span className="text-sky-700">1.</span> MÃ´ táº£ bá»™ dá»¯ liá»‡u
          </h2>
          <div className="flex flex-col gap-6">
            <div className="text-neutral-700 leading-relaxed space-y-4">
              <p>Dá»± Ã¡n sá»­ dá»¥ng bá»™ <strong>Tomato Leaf Disease Dataset</strong> Ä‘Æ°á»£c tá»•ng há»£p tá»« Kaggle (bao gá»“m PlantVillage vÃ  cÃ¡c nguá»“n má»Ÿ rá»™ng), vá»›i tá»•ng cá»™ng <strong>32.531 hÃ¬nh áº£nh</strong>.</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>PhÃ¢n lá»›p (11 Classes):</strong> Bao gá»“m 10 loáº¡i bá»‡nh do náº¥m, vi khuáº©n, virus, nhá»‡n Ä‘á» (VD: ChÃ¡y sá»›m, SÆ°Æ¡ng mai, Äá»‘m vi khuáº©n...) vÃ  1 lá»›p Khá»e máº¡nh (Healthy).</li>
                <li><strong>ThÃ¡ch thá»©c máº¥t cÃ¢n báº±ng:</strong> Lá»›p nhiá»u nháº¥t lÃ  Late Blight (3.905 áº£nh), lá»›p Ã­t nháº¥t lÃ  Powdery Mildew (1.256 áº£nh) - chÃªnh lá»‡ch khoáº£ng 3.1 láº§n. Váº¥n Ä‘á» nÃ y Ä‘Æ°á»£c xá»­ lÃ½ báº±ng ká»¹ thuáº­t gÃ¡n trá»ng sá»‘ lá»›p (Class Weights).</li>
                <li><strong>Tiá»n xá»­ lÃ½ & PhÃ¢n chia:</strong> áº¢nh Ä‘Æ°á»£c resize vá» chuáº©n 224x224 pixels. Dá»¯ liá»‡u Ä‘Æ°á»£c chia ngáº«u nhiÃªn theo tá»· lá»‡ 70% Train, 15% Validation, 15% Test.</li>
              </ul>
            </div>

            {/* ÄÃ£ lÃ m bÃ© láº¡i (h-[350px]) vÃ  thÃªm sá»± kiá»‡n click */}
            <div 
              className="bg-neutral-50 rounded-xl w-full h-[350px] relative overflow-hidden border border-neutral-200 bg-white cursor-zoom-in hover:border-sky-400 transition-all"
              onClick={() => setZoomedImg("/images/ca_chua/dataset-sample.jpg")}
            >
              <Image src="/images/ca_chua/dataset-sample.jpg" alt="PhÃ¢n bá»• 11 lá»›p dá»¯ liá»‡u lÃ¡ cÃ  chua" fill className="object-contain p-2" />
            </div>
          </div>
        </section>

        {/* 2. CÃ¡c mÃ´ hÃ¬nh sá»­ dá»¥ng */}
        <section>
          <h2 className="text-3xl font-bold text-neutral-950 mb-6 flex items-center gap-3">
            <span className="text-sky-700">2.</span> CÃ¡c mÃ´ hÃ¬nh nghiÃªn cá»©u Ä‘á»‘i chá»©ng
          </h2>
          <p className="text-neutral-700 mb-8 leading-relaxed">
            Äá»ƒ tÃ¬m ra giáº£i phÃ¡p tá»‘i Æ°u nháº¥t cho bÃ i toÃ¡n, tÃ´i Ä‘Ã£ tiáº¿n hÃ nh huáº¥n luyá»‡n vÃ  so sÃ¡nh hiá»‡u nÄƒng cá»§a 3 kiáº¿n trÃºc máº¡ng CNN ná»n táº£ng:
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-neutral-50 p-6 rounded-xl border border-neutral-200 flex flex-col">
              <div 
                className="bg-neutral-100 h-48 rounded-lg mb-4 relative overflow-hidden flex-shrink-0 cursor-zoom-in hover:opacity-80"
                onClick={() => setZoomedImg("/images/ca_chua/model-1.png")}
              >
                <Image src="/images/ca_chua/model-1.png" alt="Kiáº¿n trÃºc EfficientNetB0" fill className="object-contain p-2" />
              </div>
              <h3 className="text-xl font-bold text-sky-700 mb-2">EfficientNetB0 (MÃ´ hÃ¬nh chÃ­nh)</h3>
              <p className="text-sm text-neutral-600 flex-grow">Sá»­ dá»¥ng nguyÃªn lÃ½ Compound Scaling cÃ¢n báº±ng hoÃ n háº£o giá»¯a chiá»u sÃ¢u, chiá»u rá»™ng vÃ  Ä‘á»™ phÃ¢n giáº£i.</p>
            </div>
            
            <div className="bg-neutral-50 p-6 rounded-xl border border-neutral-200 flex flex-col">
              <div 
                className="bg-neutral-100 h-48 rounded-lg mb-4 relative overflow-hidden flex-shrink-0 cursor-zoom-in hover:opacity-80"
                onClick={() => setZoomedImg("/images/ca_chua/model-2.png")}
              >
                <Image src="/images/ca_chua/model-2.png" alt="Kiáº¿n trÃºc ResNet50" fill className="object-contain p-2" />
              </div>
              <h3 className="text-xl font-bold text-neutral-950 mb-2">ResNet50</h3>
              <p className="text-sm text-neutral-600 flex-grow">Máº¡ng sÃ¢u 50 lá»›p, sá»­ dá»¥ng cÆ¡ cháº¿ káº¿t ná»‘i táº¯t (Skip Connections) vÃ  cáº¥u trÃºc Bottleneck Ä‘á»ƒ giáº£i quyáº¿t váº¥n Ä‘á» suy thoÃ¡i gradient.</p>
            </div>

            <div className="bg-neutral-50 p-6 rounded-xl border border-neutral-200 flex flex-col">
              <div 
                className="bg-neutral-100 h-48 rounded-lg mb-4 relative overflow-hidden flex-shrink-0 cursor-zoom-in hover:opacity-80"
                onClick={() => setZoomedImg("/images/ca_chua/model-3.png")}
              >
                <Image src="/images/ca_chua/model-3.png" alt="Kiáº¿n trÃºc MobileNetV2" fill className="object-contain p-2" />
              </div>
              <h3 className="text-xl font-bold text-neutral-950 mb-2">MobileNetV2</h3>
              <p className="text-sm text-neutral-600 flex-grow">Kiáº¿n trÃºc gá»n nháº¹ tá»‘i Æ°u hÃ³a báº±ng Depthwise Separable Convolution. Tá»‘c Ä‘á»™ suy luáº­n cá»±c nhanh.</p>
            </div>
          </div>
        </section>

        {/* 3. Thuáº­t toÃ¡n */}
        <section>
          <h2 className="text-3xl font-bold text-neutral-950 mb-6 flex items-center gap-3">
            <span className="text-sky-700">3.</span> PhÆ°Æ¡ng phÃ¡p Huáº¥n luyá»‡n (Fine-tuning Strategy)
          </h2>
          <div className="bg-neutral-50 rounded-xl p-8 border border-neutral-200 text-neutral-700 leading-relaxed">
            <ul className="space-y-4 list-decimal pl-5">
              <li><strong className="text-neutral-950">Giai Ä‘oáº¡n 1 (TrÃ­ch xuáº¥t Ä‘áº·c trÆ°ng):</strong> ÄÃ³ng bÄƒng toÃ n bá»™ lá»›p cá»§a backbone. Chá»‰ huáº¥n luyá»‡n lá»›p phÃ¢n loáº¡i má»›i.</li>
              <li><strong className="text-neutral-950">Giai Ä‘oáº¡n 2 (Tinh chá»‰nh sÃ¢u):</strong> Má»Ÿ bÄƒng 30 lá»›p cuá»‘i cÃ¹ng cá»§a backbone. Huáº¥n luyá»‡n tiáº¿p vá»›i Learning Rate cá»±c nhá» (1e-5).</li>
              <li><strong className="text-neutral-950">Kiá»ƒm soÃ¡t quÃ¡ trÃ¬nh há»c:</strong> Sá»­ dá»¥ng hÃ m máº¥t mÃ¡t <code>Sparse Categorical Crossentropy</code> káº¿t há»£p trá»ng sá»‘ lá»›p (Class Weights). Ãp dá»¥ng <code>ReduceLROnPlateau</code> vÃ  <code>Early Stopping</code>.</li>
            </ul>
          </div>
        </section>

        {/* 4. Káº¿t quáº£ & Biá»ƒu Ä‘á»“ */}
        <section>
          <h2 className="text-3xl font-bold text-neutral-950 mb-6 flex items-center gap-3">
            <span className="text-sky-700">4.</span> Káº¿t quáº£ ÄÃ¡nh giÃ¡ & PhÃ¢n tÃ­ch
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-neutral-950">Biá»ƒu Ä‘á»“ Huáº¥n luyá»‡n (Loss/Accuracy)</h3>
              <div 
                className="bg-neutral-50 rounded-xl h-[300px] relative overflow-hidden border border-neutral-200 cursor-zoom-in hover:border-sky-400 transition-colors"
                onClick={() => setZoomedImg("/images/ca_chua/loss-chart.png")}
              >
                <Image src="/images/ca_chua/loss-chart.png" alt="Biá»ƒu Ä‘á»“ Loss vÃ  Accuracy EfficientNetB0" fill className="object-contain p-2" />
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-neutral-950">Ma tráº­n nháº§m láº«n (Confusion Matrix)</h3>
              <div 
                className="bg-neutral-50 rounded-xl h-[300px] relative overflow-hidden border border-neutral-200 cursor-zoom-in hover:border-sky-400 transition-colors"
                onClick={() => setZoomedImg("/images/ca_chua/confusion-matrix.png")}
              >
                <Image src="/images/ca_chua/confusion-matrix.png" alt="Ma tráº­n nháº§m láº«n EfficientNetB0" fill className="object-contain p-2" />
              </div>
            </div>
          </div>
        </section>

        {/* 5. Báº£ng so sÃ¡nh */}
        <section>
          <h2 className="text-3xl font-bold text-neutral-950 mb-6 flex items-center gap-3">
            <span className="text-sky-700">5.</span> Báº£ng so sÃ¡nh hiá»‡u nÄƒng trÃªn Táº­p Kiá»ƒm thá»­
          </h2>
          <div className="overflow-x-auto bg-neutral-50 rounded-xl border border-neutral-200 shadow-lg">
            <table className="w-full text-left text-neutral-700">
              <thead className="bg-white text-neutral-950 uppercase text-sm border-b border-neutral-200">
                <tr>
                  <th className="px-6 py-4">MÃ´ hÃ¬nh</th>
                  <th className="px-6 py-4">Accuracy</th>
                  <th className="px-6 py-4">Precision</th>
                  <th className="px-6 py-4">Recall</th>
                  <th className="px-6 py-4">F1-Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                <tr className="hover:bg-neutral-100 transition-colors bg-sky-50">
                  <td className="px-6 py-4 font-bold text-sky-700">EfficientNetB0 (Äá» xuáº¥t)</td>
                  <td className="px-6 py-4 font-bold text-sky-700">0.9043</td>
                  <td className="px-6 py-4 font-bold text-sky-700">0.905</td>
                  <td className="px-6 py-4 font-bold text-sky-700">0.9043</td>
                  <td className="px-6 py-4 font-bold text-sky-700">0.9041</td>
                </tr>
                <tr className="hover:bg-neutral-100 transition-colors">
                  <td className="px-6 py-4 font-semibold text-neutral-950">ResNet50</td>
                  <td className="px-6 py-4">0.8694</td>
                  <td className="px-6 py-4">0.877</td>
                  <td className="px-6 py-4">0.8694</td>
                  <td className="px-6 py-4">0.8694</td>
                </tr>
                <tr className="hover:bg-neutral-100 transition-colors">
                  <td className="px-6 py-4 font-semibold text-neutral-950">MobileNetV2</td>
                  <td className="px-6 py-4">0.8373</td>
                  <td className="px-6 py-4">0.8377</td>
                  <td className="px-6 py-4">0.8373</td>
                  <td className="px-6 py-4">0.8364</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 6. Giao diá»‡n Web Demo & XAI */}
        <section>
          <h2 className="text-3xl font-bold text-neutral-950 mb-6 flex items-center gap-3">
            <span className="text-sky-700">6.</span> Triá»ƒn khai Web Demo & Grad-CAM
          </h2>
          <div className="grid md:grid-cols-2 gap-8 items-center mb-8">
            <div 
              className="bg-neutral-50 rounded-xl p-2 border border-neutral-200 shadow-2xl cursor-zoom-in hover:border-sky-400 transition-colors"
              onClick={() => setZoomedImg("/images/ca_chua/web-demo.png")}
            >
              <div className="bg-white rounded-lg aspect-video relative overflow-hidden">
                <Image src="/images/ca_chua/web-demo.png" alt="Giao diá»‡n Web Demo cháº©n Ä‘oÃ¡n bá»‡nh" fill className="object-cover" />
              </div>
              <p className="text-center text-sm text-neutral-500 mt-3 italic">Giao diá»‡n káº¿t quáº£ dá»± Ä‘oÃ¡n</p>
            </div>
            <div 
              className="bg-neutral-50 rounded-xl p-2 border border-neutral-200 shadow-2xl cursor-zoom-in hover:border-sky-400 transition-colors"
              onClick={() => setZoomedImg("/images/ca_chua/grad-cam.png")}
            >
              <div className="bg-white rounded-lg aspect-video relative overflow-hidden">
                <Image src="/images/ca_chua/grad-cam.png" alt="Báº£n Ä‘á»“ nhiá»‡t Grad-CAM" fill className="object-cover" />
              </div>
              <p className="text-center text-sm text-neutral-500 mt-3 italic">á»¨ng dá»¥ng Grad-CAM Ä‘á»ƒ trá»±c quan hÃ³a vÃ¹ng áº£nh quan trá»ng</p>
            </div>
          </div>
        </section>

      </article>

      {/* ========================================= */}
      {/* COMPONENT HIá»‚N THá»Š áº¢NH PHÃ“NG TO (LIGHTBOX) */}
      {/* ========================================= */}
      {zoomedImg && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 cursor-zoom-out transition-all duration-300"
          onClick={() => setZoomedImg(null)}
        >
          {/* NÃºt Ä‘Ã³ng */}
          <button 
            className="absolute top-6 right-8 text-neutral-950 hover:text-red-500 text-5xl font-bold z-50"
            onClick={() => setZoomedImg(null)}
          >
            &times;
          </button>
          
          {/* Khung chá»©a áº£nh phÃ³ng to */}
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
