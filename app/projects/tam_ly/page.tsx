"use client";
/* eslint-disable react/no-unescaped-entities */

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function TamLyProject() {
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
        <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6 text-neutral-950">Dá»± Ä‘oÃ¡n má»©c Ä‘á»™ tráº§m cáº£m vÃ  lo Ã¢u cá»§a há»c sinh</h1>
        <p className="text-xl text-neutral-600 max-w-4xl mx-auto leading-relaxed">
          NghiÃªn cá»©u á»©ng dá»¥ng cÃ¡c thuáº­t toÃ¡n Machine Learning nhÆ° Random Forest, LightGBM vÃ  Máº¡ng Neural Ä‘á»ƒ phÃ¢n tÃ­ch yáº¿u tá»‘ tÃ¢m lÃ½, há»c táº­p vÃ  lá»‘i sá»‘ng. Há»‡ thá»‘ng giÃºp Ä‘Ã¡nh giÃ¡ nguy cÆ¡ tráº§m cáº£m vÃ  Ä‘Æ°a ra lá»i khuyÃªn cÃ¡ nhÃ¢n hÃ³a.
        </p>
        <div className="flex flex-wrap justify-center gap-3 mt-8">
            <span className="px-4 py-2 bg-neutral-50 text-sky-700 border border-neutral-200 rounded-full text-sm font-semibold">Python</span>
            <span className="px-4 py-2 bg-neutral-50 text-sky-700 border border-neutral-200 rounded-full text-sm font-semibold">Scikit-learn</span>
            <span className="px-4 py-2 bg-neutral-50 text-sky-700 border border-neutral-200 rounded-full text-sm font-semibold">LightGBM</span>
            <span className="px-4 py-2 bg-neutral-50 text-sky-700 border border-neutral-200 rounded-full text-sm font-semibold">Stacking Ensemble</span>
            <span className="px-4 py-2 bg-neutral-50 text-sky-700 border border-neutral-200 rounded-full text-sm font-semibold">Flask & Tkinter</span>
        </div>
      </header>

      {/* áº¢NH BANNER */}
      <div className="container mx-auto px-6 max-w-6xl mb-16">
        <div 
          className="bg-neutral-50 rounded-2xl w-full h-[300px] md:h-[450px] relative overflow-hidden border border-neutral-200 shadow-2xl cursor-pointer hover:opacity-90 transition-opacity"
          onClick={() => setZoomedImg("/images/tam_ly/banner.png")}
        >
          <Image src="/images/tam_ly/banner.png" alt="Tá»•ng quan dá»± Ã¡n dá»± bÃ¡o tÃ¢m lÃ½" fill className="object-cover" />
        </div>
        <p className="text-center text-sm text-neutral-500 mt-3 italic">Báº¥m vÃ o áº£nh Ä‘á»ƒ phÃ³ng to</p>
      </div>

      {/* Ná»™i dung chi tiáº¿t */}
      <article className="container mx-auto px-6 max-w-6xl space-y-20">

        {/* 1. CÆ¡ sá»Ÿ lÃ½ thuyáº¿t sinh há»c */}
        <section>
          <h2 className="text-3xl font-bold text-neutral-950 mb-6 flex items-center gap-3">
            <span className="text-sky-700">1.</span> CÆ¡ sá»Ÿ LÃ½ thuyáº¿t: Há»c thuyáº¿t Tháº§n kinh Äa pháº¿ vá»‹
          </h2>
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="md:w-1/2 text-neutral-700 leading-relaxed space-y-4">
              <p>
                Äá»ƒ cÃ¡c Ä‘áº·c trÆ°ng (features) Ä‘Æ°a vÃ o mÃ´ hÃ¬nh há»c mÃ¡y mang Ã½ nghÄ©a thá»±c tiá»…n, dá»± Ã¡n Ä‘Æ°á»£c xÃ¢y dá»±ng dá»±a trÃªn <strong>Há»c thuyáº¿t Tháº§n kinh Äa pháº¿ vá»‹ (Polyvagal Theory)</strong> cá»§a Tiáº¿n sÄ© Stephen Porges. Há»c thuyáº¿t nÃ y giáº£i thÃ­ch cÃ¡ch há»‡ tháº§n kinh tá»± chá»§ pháº£n á»©ng vá»›i cÄƒng tháº³ng qua 3 tráº¡ng thÃ¡i tiáº¿n hÃ³a:
              </p>
              <ul className="list-disc pl-6 space-y-3">
                <li>
                  <strong className="text-green-700">Tráº¡ng thÃ¡i an toÃ n (Ventral Vagal):</strong> Tráº¡ng thÃ¡i káº¿t ná»‘i xÃ£ há»™i, há»c táº­p hiá»‡u quáº£. Trong dá»¯ liá»‡u, nÃ³ tÆ°Æ¡ng á»©ng vá»›i cÃ¡c nhÃ³m há»c sinh cÃ³ thá»i gian ngá»§ Ä‘á»§, Ã¡p lá»±c há»c táº­p vá»«a pháº£i vÃ  sá»©c khá»e tá»‘t.
                </li>
                <li>
                  <strong className="text-yellow-700">Tráº¡ng thÃ¡i "Chiáº¿n Ä‘áº¥u hoáº·c Bá» cháº¡y" (Sympathetic):</strong> Tráº¡ng thÃ¡i pháº£n á»©ng vá»›i nguy hiá»ƒm. TÆ°Æ¡ng á»©ng vá»›i cÃ¡c biá»ƒu hiá»‡n lo Ã¢u, Ã¡p lá»±c há»c táº­p/tÃ i chÃ­nh tÄƒng cao, rá»‘i loáº¡n giáº¥c ngá»§.
                </li>
                <li>
                  <strong className="text-red-700">Tráº¡ng thÃ¡i "ÄÃ³ng bÄƒng" (Dorsal Vagal):</strong> Khi há»‡ tháº§n kinh quÃ¡ táº£i, cÆ¡ thá»ƒ rÆ¡i vÃ o tráº¡ng thÃ¡i "táº¯t nguá»“n" (shutdown). ÄÃ¢y lÃ  cÆ¡ sá»Ÿ sinh há»c Ä‘á»ƒ há»‡ thá»‘ng AI nháº­n diá»‡n nhÃ³m há»c sinh cÃ³ Ã½ nghÄ© tiÃªu cá»±c, tráº§m cáº£m náº·ng hoáº·c suy sá»¥p (suicidal risk).
                </li>
              </ul>
              <p className="text-sm text-neutral-600 italic mt-4 border-l-4 border-gray-600 pl-3">
                * Viá»‡c á»©ng dá»¥ng há»c thuyáº¿t nÃ y giÃºp quÃ¡ trÃ¬nh Feature Engineering (Kiáº¿n táº¡o Ä‘áº·c trÆ°ng) bÃ¡m sÃ¡t cÃ¡c má»‘c chuyá»ƒn giao sinh lÃ½ há»c, lÃ m tÄƒng Ä‘á»™ tin cáº­y y khoa cá»§a mÃ´ hÃ¬nh há»c mÃ¡y.
              </p>
            </div>
            <div className="md:w-1/2 w-full">
              <div 
                className="bg-neutral-50 rounded-xl w-full h-[300px] md:h-[400px] relative overflow-hidden border border-neutral-200 bg-white cursor-zoom-in hover:border-sky-400 transition-all shadow-lg"
                onClick={() => setZoomedImg("/images/tam_ly/polyvagal-theory.png")}
              >
                <Image src="/images/tam_ly/polyvagal-theory.png" alt="MÃ´ hÃ¬nh Há»c thuyáº¿t tháº§n kinh Ä‘a pháº¿ vá»‹" fill className="object-contain p-4" />
              </div>
            </div>
          </div>
        </section>

        {/* 2. Bá»™ dá»¯ liá»‡u & Feature Engineering */}
        <section>
          <h2 className="text-3xl font-bold text-neutral-950 mb-6 flex items-center gap-3">
            <span className="text-sky-700">2.</span> KhÃ¡m phÃ¡ Dá»¯ liá»‡u & Kiáº¿n táº¡o Äáº·c trÆ°ng
          </h2>
          <div className="flex flex-col gap-8">
            <div className="text-neutral-700 leading-relaxed space-y-4">
              <p>Dá»± Ã¡n sá»­ dá»¥ng bá»™ <strong>Student Depression and Anxiety Dataset</strong> tá»« Kaggle (140.700 báº£n ghi), táº­p trung vÃ o nhÃ³m 15-22 tuá»•i. Thay vÃ¬ chá»‰ sá»­ dá»¥ng cÃ¡c trÆ°á»ng dá»¯ liá»‡u gá»‘c, sá»©c máº¡nh thá»±c sá»± cá»§a dá»± Ã¡n náº±m á»Ÿ bÆ°á»›c <strong>Feature Engineering</strong>:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Chá»‰ sá»‘ nguy cÆ¡ suy sá»¥p (suicidal_risk_index):</strong> Khuáº¿ch Ä‘áº¡i cÃ¡c yáº¿u tá»‘ cá»±c Ä‘oan nhÆ° thiáº¿u ngá»§, Ã¡p lá»±c cao, Ã½ nghÄ© tiÃªu cá»±c.</li>
                <li><strong>Ãp lá»±c Ä‘a chiá»u (multidimensional_stress):</strong> Tá»•ng há»£p cÃ³ trá»ng sá»‘ tá»« Ã¡p lá»±c há»c táº­p (0.5), tÃ i chÃ­nh (0.3) vÃ  gÃ¡nh náº·ng thá»i gian (0.2).</li>
              </ul>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mt-4">
              <div className="flex flex-col gap-3">
                <div 
                  className="bg-neutral-50 rounded-xl w-full h-[300px] md:h-[400px] relative overflow-hidden border border-neutral-200 bg-white cursor-zoom-in hover:border-sky-400 transition-all shadow-lg"
                  onClick={() => setZoomedImg("/images/tam_ly/correlation-before.png")}
                >
                  <Image src="/images/tam_ly/correlation-before.png" alt="Ma tráº­n tÆ°Æ¡ng quan ban Ä‘áº§u" fill className="object-contain p-2" />
                </div>
                <div className="bg-neutral-50 p-4 rounded-lg border border-neutral-200">
                  <h4 className="text-sky-700 font-semibold mb-1 text-center">Ma tráº­n tÆ°Æ¡ng quan (Dá»¯ liá»‡u gá»‘c)</h4>
                  <p className="text-sm text-neutral-600 text-center">CÃ¡c Ä‘áº·c trÆ°ng gá»‘c cÃ³ Ä‘á»™ tÆ°Æ¡ng quan khÃ¡ rá»i ráº¡c vÃ  lá»ng láº»o vá»›i biáº¿n má»¥c tiÃªu (Depression).</p>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <div 
                  className="bg-neutral-50 rounded-xl w-full h-[300px] md:h-[400px] relative overflow-hidden border border-neutral-200 bg-white cursor-zoom-in hover:border-sky-400 transition-all shadow-lg"
                  onClick={() => setZoomedImg("/images/tam_ly/correlation-after.png")}
                >
                  <Image src="/images/tam_ly/correlation-after.png" alt="Ma tráº­n tÆ°Æ¡ng sau khi thÃªm Ä‘áº·c trÆ°ng" fill className="object-contain p-2" />
                </div>
                <div className="bg-neutral-50 p-4 rounded-lg border border-neutral-200">
                  <h4 className="text-sky-700 font-semibold mb-1 text-center">Ma tráº­n tÆ°Æ¡ng quan (Sau Feature Engineering)</h4>
                  <p className="text-sm text-neutral-600 text-center">Xuáº¥t hiá»‡n cÃ¡c vÃ¹ng mÃ u tÆ°Æ¡ng quan sáº¯c nÃ©t. CÃ¡c Ä‘áº·c trÆ°ng má»›i táº¡o ra sá»± phÃ¢n tÃ¡ch rÃµ rá»‡t, giÃºp mÃ´ hÃ¬nh há»c mÃ¡y dá»… dÃ ng nháº­n diá»‡n máº«u hÆ¡n.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. CÃ¡c mÃ´ hÃ¬nh sá»­ dá»¥ng */}
        <section>
          <h2 className="text-3xl font-bold text-neutral-950 mb-6 flex items-center gap-3">
            <span className="text-sky-700">3.</span> Lá»±a chá»n & XÃ¢y dá»±ng mÃ´ hÃ¬nh
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-neutral-50 p-6 rounded-xl border border-neutral-200 flex flex-col">
              <div 
                className="bg-neutral-100 h-48 rounded-lg mb-4 relative overflow-hidden flex-shrink-0 cursor-zoom-in hover:opacity-80"
                onClick={() => setZoomedImg("/images/tam_ly/lightgbm.png")}
              >
                <Image src="/images/tam_ly/lightgbm.png" alt="Kiáº¿n trÃºc LightGBM" fill className="object-contain p-2" />
              </div>
              <h3 className="text-xl font-bold text-neutral-950 mb-2">LightGBM</h3>
              <p className="text-sm text-neutral-600 flex-grow">Thuáº­t toÃ¡n Gradient Boosting tá»‘c Ä‘á»™ cao, sá»­ dá»¥ng cÆ¡ cháº¿ Histogram-based vÃ  Leaf-wise Growth, nháº¡y bÃ©n vá»›i cÃ¡c bá»™ dá»¯ liá»‡u dáº¡ng báº£ng.</p>
            </div>
            
            <div className="bg-neutral-50 p-6 rounded-xl border border-neutral-200 flex flex-col">
              <div 
                className="bg-neutral-100 h-48 rounded-lg mb-4 relative overflow-hidden flex-shrink-0 cursor-zoom-in hover:opacity-80"
                onClick={() => setZoomedImg("/images/tam_ly/random-forest.png")}
              >
                <Image src="/images/tam_ly/random-forest.png" alt="Kiáº¿n trÃºc Random Forest" fill className="object-contain p-2" />
              </div>
              <h3 className="text-xl font-bold text-neutral-950 mb-2">Random Forest</h3>
              <p className="text-sm text-neutral-600 flex-grow">MÃ´ hÃ¬nh quáº§n thá»ƒ dá»±a trÃªn nhiá»u cÃ¢y quyáº¿t Ä‘á»‹nh vá»›i cÆ¡ cháº¿ Bagging, giÃºp chá»‘ng overfitting máº¡nh máº½.</p>
            </div>

            <div className="bg-neutral-50 p-6 rounded-xl border border-neutral-200 flex flex-col">
              <div 
                className="bg-neutral-100 h-48 rounded-lg mb-4 relative overflow-hidden flex-shrink-0 cursor-zoom-in hover:opacity-80"
                onClick={() => setZoomedImg("/images/tam_ly/neural-network.png")}
              >
                <Image src="/images/tam_ly/neural-network.png" alt="Kiáº¿n trÃºc Máº¡ng Neural" fill className="object-contain p-2" />
              </div>
              <h3 className="text-xl font-bold text-neutral-950 mb-2">MLP (Neural Network)</h3>
              <p className="text-sm text-neutral-600 flex-grow">Máº¡ng nÆ¡-ron nhÃ¢n táº¡o nhiá»u lá»›p (Multi-Layer Perceptron), nháº­n diá»‡n cÃ¡c máº«u tÆ°Æ¡ng tÃ¡c phi tuyáº¿n phá»©c táº¡p áº©n sÃ¢u trong dá»¯ liá»‡u tÃ¢m lÃ½.</p>
            </div>
          </div>
        </section>

        {/* 4. Tá»‘i Æ°u hÃ³a */}
        <section>
          <h2 className="text-3xl font-bold text-neutral-950 mb-6 flex items-center gap-3">
            <span className="text-sky-700">4.</span> Tá»‘i Æ°u hÃ³a & Huáº¥n luyá»‡n (Training Pipeline)
          </h2>
          <div className="bg-neutral-50 rounded-xl p-8 border border-neutral-200 text-neutral-700 leading-relaxed">
            <ul className="space-y-4 list-decimal pl-5">
              <li><strong className="text-neutral-950">CÃ¢n báº±ng dá»¯ liá»‡u (SMOTE):</strong> TÃ­ch há»£p SMOTE vÃ o <code>ImbPipeline</code> Ä‘á»ƒ sinh thÃªm cÃ¡c máº«u nhÃ¢n táº¡o cho lá»›p thiá»ƒu sá»‘, Ä‘áº£m báº£o khÃ´ng gÃ¢y rÃ² rá»‰ dá»¯ liá»‡u.</li>
              <li><strong className="text-neutral-950">TÃ¬m kiáº¿m SiÃªu tham sá»‘ thÃ´ng minh:</strong> Sá»­ dá»¥ng <code>BayesSearchCV</code> káº¿t há»£p vá»›i <code>StratifiedKFold</code> Ä‘á»ƒ dÃ² tÃ¬m siÃªu tham sá»‘ tá»‘i Æ°u nháº±m Ä‘áº¡t sá»± cÃ¢n báº±ng hoÃ n háº£o giá»¯a Bias vÃ  Variance.</li>
              <li><strong className="text-neutral-950">SiÃªu mÃ´ hÃ¬nh Stacking Ensemble:</strong> TÃ­ch há»£p sá»©c máº¡nh dá»± Ä‘oÃ¡n cá»§a cáº£ 3 thuáº­t toÃ¡n cÆ¡ sá»Ÿ (LightGBM, Random Forest, MLP) thÃ´ng qua Meta-learner lÃ  thuáº­t toÃ¡n <code>LogisticRegression</code>.</li>
            </ul>
          </div>
        </section>

        {/* 5. Káº¿t quáº£ ÄÃ¡nh giÃ¡ */}
        <section>
          <h2 className="text-3xl font-bold text-neutral-950 mb-10 flex items-center gap-3">
            <span className="text-sky-700">5.</span> Káº¿t quáº£ ÄÃ¡nh giÃ¡ & PhÃ¢n tÃ­ch
          </h2>
          
          <div className="flex flex-col gap-16">
            
            {/* 5.1 ÄÆ°á»ng cong ROC */}
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-neutral-950 border-l-4 border-sky-400 pl-4">ÄÆ°á»ng cong ROC & AUC</h3>
              <div 
                className="bg-neutral-50 rounded-xl w-full h-[350px] md:h-[500px] relative overflow-hidden border border-neutral-200 cursor-zoom-in hover:border-sky-400 transition-colors shadow-xl bg-white mt-4"
                onClick={() => setZoomedImg("/images/tam_ly/roc-curve.png")}
              >
                <Image src="/images/tam_ly/roc-curve.png" alt="ÄÆ°á»ng cong ROC cá»§a cÃ¡c mÃ´ hÃ¬nh" fill className="object-contain p-4" />
              </div>
            </div>

            {/* 5.2 Ma tráº­n nháº§m láº«n */}
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-neutral-950 border-l-4 border-sky-400 pl-4">PhÃ¢n tÃ­ch Ma tráº­n nháº§m láº«n (Confusion Matrix)</h3>
              <div className="text-neutral-700 leading-relaxed space-y-3 max-w-4xl">
                <p>
                  Trá»ng tÃ¢m Ä‘Ã¡nh giÃ¡ cá»§a há»‡ thá»‘ng y táº¿/tÃ¢m lÃ½ lÃ  Æ°u tiÃªn kháº£ nÄƒng khÃ´ng bá» sÃ³t ngÆ°á»i bá»‡nh (Recall cao). 
                </p>
              </div>
              <div 
                className="bg-neutral-50 rounded-xl w-full h-[400px] md:h-[800px] relative overflow-hidden border border-neutral-200 cursor-zoom-in hover:border-sky-400 transition-colors shadow-2xl bg-white mt-6"
                onClick={() => setZoomedImg("/images/tam_ly/confusion-matrix.png")}
              >
                <Image src="/images/tam_ly/confusion-matrix.png" alt="Ma tráº­n nháº§m láº«n cá»§a 4 mÃ´ hÃ¬nh" fill className="object-contain p-6" />
              </div>
            </div>

          </div>
        </section>

        {/* 6. Báº£ng so sÃ¡nh */}
        <section>
          <h2 className="text-3xl font-bold text-neutral-950 mb-6 flex items-center gap-3">
            <span className="text-sky-700">6.</span> Báº£ng káº¿t quáº£ trÃªn Táº­p Kiá»ƒm thá»­ (Test Set)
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
                  <td className="px-6 py-4 font-bold text-sky-700">Stacking (Meta-Learner)</td>
                  <td className="px-6 py-4 font-bold text-sky-700">83.58%</td>
                  <td className="px-6 py-4 font-bold text-sky-700">0.8520</td>
                  <td className="px-6 py-4 font-bold text-sky-700">0.8708</td>
                  <td className="px-6 py-4 font-bold text-sky-700">0.8613</td>
                </tr>
                <tr className="hover:bg-neutral-100 transition-colors">
                  <td className="px-6 py-4 font-semibold text-neutral-950">Random Forest</td>
                  <td className="px-6 py-4">83.25%</td>
                  <td className="px-6 py-4">0.8599</td>
                  <td className="px-6 py-4">0.8530</td>
                  <td className="px-6 py-4">0.8564</td>
                </tr>
                <tr className="hover:bg-neutral-100 transition-colors">
                  <td className="px-6 py-4 font-semibold text-neutral-950">LightGBM</td>
                  <td className="px-6 py-4">83.02%</td>
                  <td className="px-6 py-4">0.8485</td>
                  <td className="px-6 py-4">0.8644</td>
                  <td className="px-6 py-4">0.8564</td>
                </tr>
                <tr className="hover:bg-neutral-100 transition-colors">
                  <td className="px-6 py-4 font-semibold text-neutral-950">Neural Network (MLP)</td>
                  <td className="px-6 py-4">83.27%</td>
                  <td className="px-6 py-4">0.8660</td>
                  <td className="px-6 py-4">0.8450</td>
                  <td className="px-6 py-4">0.8554</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 7. Giao diá»‡n Web & Desktop */}
        <section>
          <h2 className="text-3xl font-bold text-neutral-950 mb-10 flex items-center gap-3">
            <span className="text-sky-700">7.</span> Triá»ƒn khai á»¨ng dá»¥ng Thá»±c táº¿
          </h2>
          
          {/* 7.1 Desktop App */}
          <div className="mb-20">
            <h3 className="text-2xl font-semibold text-sky-700 mb-4 border-l-4 border-sky-400 pl-4">7.1. Desktop App: CÃ´ng cá»¥ há»— trá»£ ChuyÃªn gia & NhÃ  trÆ°á»ng</h3>
            <p className="text-neutral-700 leading-relaxed mb-6">
              á»¨ng dá»¥ng Desktop (Tkinter) cung cáº¥p tÃ­nh nÄƒng dá»± Ä‘oÃ¡n Ä‘Æ¡n láº» vÃ  xá»­ lÃ½ hÃ ng loáº¡t qua file Excel/CSV. Thiáº¿t káº¿ chia lÃ m 2 pháº§n áº£nh do giao diá»‡n hiá»ƒn thá»‹ dÃ i vÃ  chá»©a nhiá»u trÆ°á»ng thÃ´ng tin.
            </p>
            
            <div className="grid md:grid-cols-2 gap-8">
              {/* Desktop HÃ¬nh 1 */}
              <div className="flex flex-col gap-4">
                <div className="bg-neutral-50 rounded-xl p-2 h-[450px] relative border border-neutral-200 shadow-lg flex flex-col gap-2">
                  <div 
                    className="relative flex-1 rounded-lg overflow-hidden cursor-zoom-in hover:opacity-80 transition-all border border-transparent hover:border-sky-400" 
                    onClick={() => setZoomedImg("/images/tam_ly/desktop-single-1.png")}
                  >
                    <Image src="/images/tam_ly/desktop-single-1.png" fill className="object-cover object-top" alt="Desktop Dá»± Ä‘oÃ¡n pháº§n trÃªn" />
                  </div>
                  <div 
                    className="relative flex-1 rounded-lg overflow-hidden cursor-zoom-in hover:opacity-80 transition-all border border-transparent hover:border-sky-400" 
                    onClick={() => setZoomedImg("/images/tam_ly/desktop-single-2.png")}
                  >
                    <Image src="/images/tam_ly/desktop-single-2.png" fill className="object-cover object-bottom" alt="Desktop Dá»± Ä‘oÃ¡n pháº§n dÆ°á»›i" />
                  </div>
                </div>
                <div className="bg-neutral-50 p-4 rounded-lg border border-neutral-200 flex-grow text-center">
                  <h4 className="text-sky-700 font-semibold mb-1">Dá»± Ä‘oÃ¡n Ä‘Æ¡n láº» (Chi tiáº¿t Form)</h4>
                  <p className="text-sm text-neutral-600 leading-relaxed">Form nháº­p liá»‡u gá»“m nhiá»u thÃ´ng sá»‘ Ä‘Æ°á»£c chia lÃ m 2 mÃ n hÃ¬nh. Nháº­p thÃ´ng tin há»c sinh Ä‘á»ƒ há»‡ thá»‘ng phÃ¢n tÃ­ch tá»©c thÃ¬.</p>
                </div>
              </div>

              {/* Desktop HÃ¬nh 2 */}
              <div className="flex flex-col gap-4">
                <div className="bg-neutral-50 rounded-xl p-2 h-[450px] relative border border-neutral-200 shadow-lg flex flex-col gap-2">
                  <div 
                    className="relative flex-1 rounded-lg overflow-hidden cursor-zoom-in hover:opacity-80 transition-all border border-transparent hover:border-sky-400" 
                    onClick={() => setZoomedImg("/images/tam_ly/desktop-batch-1.png")}
                  >
                    <Image src="/images/tam_ly/desktop-batch-1.png" fill className="object-cover object-top" alt="Desktop Xá»­ lÃ½ hÃ ng loáº¡t pháº§n trÃªn" />
                  </div>
                  <div 
                    className="relative flex-1 rounded-lg overflow-hidden cursor-zoom-in hover:opacity-80 transition-all border border-transparent hover:border-sky-400" 
                    onClick={() => setZoomedImg("/images/tam_ly/desktop-batch-2.png")}
                  >
                    <Image src="/images/tam_ly/desktop-batch-2.png" fill className="object-cover object-bottom" alt="Desktop Xá»­ lÃ½ hÃ ng loáº¡t pháº§n dÆ°á»›i" />
                  </div>
                </div>
                <div className="bg-neutral-50 p-4 rounded-lg border border-neutral-200 flex-grow text-center">
                  <h4 className="text-sky-700 font-semibold mb-1">Xá»­ lÃ½ hÃ ng loáº¡t & BÃ¡o cÃ¡o</h4>
                  <p className="text-sm text-neutral-600 leading-relaxed">Náº¡p danh sÃ¡ch há»c sinh tá»« file, há»‡ thá»‘ng tá»± Ä‘á»™ng cháº¡y mÃ´ hÃ¬nh dá»± Ä‘oÃ¡n vÃ  tráº£ vá» cáº£nh bÃ¡o nguy cÆ¡ tráº§m cáº£m.</p>
                </div>
              </div>
            </div>
          </div>

          {/* 7.2 Web App */}
          <div>
            <h3 className="text-2xl font-semibold text-sky-700 mb-4 border-l-4 border-sky-400 pl-4">7.2. Web App: Tá»± Ä‘Ã¡nh giÃ¡ & KhÃ¡m phÃ¡ CÃ¡ nhÃ¢n hÃ³a</h3>
            <p className="text-neutral-700 leading-relaxed mb-8">
              XÃ¢y dá»±ng trÃªn ná»n táº£ng <strong>Flask (Python)</strong>, giao diá»‡n Web Æ°u tiÃªn tráº£i nghiá»‡m cuá»™n dÃ i (Long-scrolling). Do Ä‘Ã³, má»—i chá»©c nÄƒng Ä‘Æ°á»£c hiá»ƒn thá»‹ bao quÃ¡t qua 2 bá»©c áº£nh (Pháº§n trÃªn & Pháº§n dÆ°á»›i) Ä‘á»ƒ nhÃ  tuyá»ƒn dá»¥ng xem rÃµ chi tiáº¿t form nháº­p liá»‡u vÃ  bÃ¡o cÃ¡o.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8">
              
              {/* Web HÃ¬nh 1: Form nháº­p liá»‡u (Chá»©a 2 áº£nh) */}
              <div className="flex flex-col gap-4">
                <div className="bg-neutral-50 rounded-xl p-2 h-[450px] relative border border-neutral-200 shadow-lg flex flex-col gap-2">
                  {/* áº¢nh pháº§n trÃªn */}
                  <div 
                    className="relative flex-1 rounded-lg overflow-hidden cursor-zoom-in hover:opacity-80 transition-all border border-transparent hover:border-sky-400" 
                    onClick={() => setZoomedImg("/images/tam_ly/web-form-1.png")}
                  >
                    <Image src="/images/tam_ly/web-form-1.png" fill className="object-cover object-top" alt="Form pháº§n trÃªn" />
                  </div>
                  {/* áº¢nh pháº§n dÆ°á»›i */}
                  <div 
                    className="relative flex-1 rounded-lg overflow-hidden cursor-zoom-in hover:opacity-80 transition-all border border-transparent hover:border-sky-400" 
                    onClick={() => setZoomedImg("/images/tam_ly/web-form-2.png")}
                  >
                    <Image src="/images/tam_ly/web-form-2.png" fill className="object-cover object-bottom" alt="Form pháº§n dÆ°á»›i" />
                  </div>
                </div>
                <div className="text-center px-2 flex-grow">
                  <h4 className="font-semibold text-neutral-950 mb-2">BÆ°á»›c 1: Kháº£o sÃ¡t chi tiáº¿t</h4>
                  <p className="text-sm text-neutral-600 leading-relaxed">NgÆ°á»i dÃ¹ng Ä‘iá»n cÃ¡c thÃ´ng tin cÃ¡ nhÃ¢n vÃ  hoÃ n thÃ nh bá»™ cÃ¢u há»i tÃ¢m lÃ½ há»c.</p>
                </div>
              </div>

              {/* Web HÃ¬nh 2: TÃ­nh toÃ¡n chá»‰ sá»‘ (Chá»©a 2 áº£nh) */}
              <div className="flex flex-col gap-4">
                <div className="bg-neutral-50 rounded-xl p-2 h-[450px] relative border border-neutral-200 shadow-lg flex flex-col gap-2">
                  <div 
                    className="relative flex-1 rounded-lg overflow-hidden cursor-zoom-in hover:opacity-80 transition-all border border-transparent hover:border-sky-400" 
                    onClick={() => setZoomedImg("/images/tam_ly/web-result-1.png")}
                  >
                    <Image src="/images/tam_ly/web-result-1.png" fill className="object-cover object-top" alt="Káº¿t quáº£ pháº§n trÃªn" />
                  </div>
                  <div 
                    className="relative flex-1 rounded-lg overflow-hidden cursor-zoom-in hover:opacity-80 transition-all border border-transparent hover:border-sky-400" 
                    onClick={() => setZoomedImg("/images/tam_ly/web-result-2.png")}
                  >
                    <Image src="/images/tam_ly/web-result-2.png" fill className="object-cover object-bottom" alt="Káº¿t quáº£ pháº§n dÆ°á»›i" />
                  </div>
                </div>
                <div className="text-center px-2 flex-grow">
                  <h4 className="font-semibold text-neutral-950 mb-2">BÆ°á»›c 2: TÃ­nh toÃ¡n cÃ¡c chá»‰ sá»‘ cao cáº¥p</h4>
                  <p className="text-sm text-neutral-600 leading-relaxed">NgÆ°á»i dÃ¹ng sáº½ tráº£ lá»i cÃ¡c cÃ¢u há»i chuyÃªn sÃ¢u Ä‘á»ƒ há»‡ thá»‘ng tÃ­nh toÃ¡n cÃ¡c chá»‰ sá»‘ tÃ¢m lÃ½ cao cáº¥p. Bá»™ cÃ¢u há»i Ä‘Æ°á»£c láº¥y tá»« cÃ¡c thang Ä‘o Ä‘Æ°á»£c cÃ´ng nháº­n nhÆ° PASS, NSSE, FSS</p>
                </div>
              </div>

              {/* Web HÃ¬nh 3: Giáº£i phÃ¡p Ä‘á» xuáº¥t (Chá»©a 2 áº£nh) */}
              <div className="flex flex-col gap-4">
                <div className="bg-neutral-50 rounded-xl p-2 h-[450px] relative border border-neutral-200 shadow-lg flex flex-col gap-2">
                  <div 
                    className="relative flex-1 rounded-lg overflow-hidden cursor-zoom-in hover:opacity-80 transition-all border border-transparent hover:border-sky-400" 
                    onClick={() => setZoomedImg("/images/tam_ly/web-solution-1.png")}
                  >
                    <Image src="/images/tam_ly/web-solution-1.png" fill className="object-cover object-top" alt="Giáº£i phÃ¡p pháº§n trÃªn" />
                  </div>
                  <div 
                    className="relative flex-1 rounded-lg overflow-hidden cursor-zoom-in hover:opacity-80 transition-all border border-transparent hover:border-sky-400" 
                    onClick={() => setZoomedImg("/images/tam_ly/web-solution-2.png")}
                  >
                    <Image src="/images/tam_ly/web-solution-2.png" fill className="object-cover object-bottom" alt="Giáº£i phÃ¡p pháº§n dÆ°á»›i" />
                  </div>
                </div>
                <div className="text-center px-2 flex-grow">
                  <h4 className="font-semibold text-neutral-950 mb-2">BÆ°á»›c 3: Lá»i khuyÃªn & Giáº£i phÃ¡p</h4>
                  <p className="text-sm text-neutral-600 leading-relaxed">Tráº£ vá» cÃ¡c cáº£nh bÃ¡o, lá»i khuyÃªn Ä‘iá»u chá»‰nh cÃ¡c thÃ³i quen cÃ³ háº¡i vÃ  há»— trá»£ káº¿t ná»‘i Ä‘áº¿n cÃ¡c Ä‘Æ¡n vá»‹ y táº¿ chuyÃªn sÃ¢u.</p>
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

