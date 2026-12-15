import React, { useState } from 'react';
import { Layers, Target, TrendingUp, Scale, CheckCircle2, Award, Sparkles, HelpCircle } from 'lucide-react';
import { playCorrectSound, playWrongSound, speakText } from '../utils/sound';

interface Topic2Props {
  onFinishActivity: () => void;
}

interface ItemCard {
  id: string;
  name: string;
  category: 'bank' | 'nonbank';
  criterion: 'general' | 'special';
  market: 'moneymarket' | 'capitalmarket';
  legal: 'deposit' | 'contract' | 'instrument' | 'credit';
  hint: string;
}

const INSTITUTIONS: ItemCard[] = [
  { id: 'i1', name: 'ธนาคารพาณิชย์', category: 'bank', criterion: 'general', market: 'moneymarket', legal: 'deposit', hint: 'รับฝากเงินออมทรัพย์และปล่อยสินเชื่อทั่วไปในตลาดเงิน' },
  { id: 'i2', name: 'บริษัทประกันชีวิต', category: 'nonbank', criterion: 'general', market: 'capitalmarket', legal: 'contract', hint: 'สร้างสัญญาผูกพันกรมธรรม์และลงทุนระยะยาว' },
  { id: 'i3', name: 'ธอส. (ธ.อาคารสงเคราะห์)', category: 'bank', criterion: 'special', market: 'capitalmarket', legal: 'deposit', hint: 'ธนาคารเฉพาะกิจ เน้นสินเชื่อที่อยู่อาศัย' },
  { id: 'i4', name: 'โรงรับจำนำ (สถานนานุเคราะห์)', category: 'nonbank', criterion: 'special', market: 'moneymarket', legal: 'credit', hint: 'สถาบันขนาดเล็ก เน้นรับจำนำสังหาริมทรัพย์' },
  { id: 'i5', name: 'บริษัทหลักทรัพย์จัดการกองทุน', category: 'nonbank', criterion: 'general', market: 'capitalmarket', legal: 'instrument', hint: 'ออกหน่วยลงทุนเพื่อระดมทุนในตลาดทุน' }
];

export const Topic2Interactive: React.FC<Topic2Props> = ({ onFinishActivity }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);

  const currentCard = INSTITUTIONS[currentIndex];

  const handleClassify = (catKey: string, catValue: string) => {
    let isCorrect = false;
    if (catKey === 'category') isCorrect = catValue === currentCard.category;
    if (catKey === 'criterion') isCorrect = catValue === currentCard.criterion;
    if (catKey === 'market') isCorrect = catValue === currentCard.market;
    if (catKey === 'legal') isCorrect = catValue === currentCard.legal;

    if (isCorrect) {
      playCorrectSound();
      setScore(prev => prev + 1);
      setFeedback('ถูกต้องครับ! จัดหมวดหมู่สถาบันการเงินได้แม่นยำมาก');
      speakText('ถูกต้องครับ เก่งมาก');
    } else {
      playWrongSound();
      setFeedback(`ยังไม่ถูกต้องครับ คำใบ้: ${currentCard.hint}`);
      speakText('ยังไม่ถูกต้องครับ ลองดูคำใบ้นะครับ');
    }

    setTimeout(() => {
      setFeedback(null);
      if (currentIndex < INSTITUTIONS.length - 1) {
        setCurrentIndex(prev => prev + 1);
      } else {
        setCompleted(true);
        playCorrectSound();
        speakText('เยี่ยมมากครับ ทำกิจกรรมจัดหมวดหมู่ประเภทสถาบันการเงินครบแล้ว');
        onFinishActivity();
      }
    }, 2000);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-gradient-to-r from-violet-900 to-indigo-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold text-violet-200 mb-3">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>กิจกรรมโต้ตอบ: Multi-Criteria Sorting Matrix</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-black mb-2">
          จำแนกประเภทสถาบันการเงินตามเกณฑ์ 4 มิติ
        </h3>
        <p className="text-sm text-violet-200 leading-relaxed">
          ทดสอบความเข้าใจในการจัดหมวดหมู่สถาบันการเงินตามลักษณะกิจการ หน้าที่ และตลาดการเงิน
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-lg space-y-6">
        {!completed ? (
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <span className="text-xs font-bold text-indigo-600 uppercase">
                การ์ดสถาบันการเงินที่ {currentIndex + 1} จาก {INSTITUTIONS.length}
              </span>
              <span className="text-xs font-bold text-slate-500">คะแนนสะสม: {score}</span>
            </div>

            <div className="p-6 bg-gradient-to-br from-indigo-50 to-violet-50 border-2 border-indigo-200 rounded-2xl text-center space-y-3">
              <div className="inline-block px-3 py-1 bg-indigo-600 text-white text-xs font-bold rounded-full">
                สถาบันการเงิน
              </div>
              <h4 className="text-2xl font-black text-slate-900">{currentCard.name}</h4>
              <p className="text-xs text-slate-600 italic">💡 คำใบ้: {currentCard.hint}</p>
            </div>

            <div className="space-y-4">
              <h5 className="font-bold text-slate-800 text-sm">เลือกเกณฑ์ลักษณะกิจการ (ตามข้อใดถูกต้อง?):</h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={() => handleClassify('category', 'bank')}
                  className="p-4 rounded-xl bg-white border-2 border-slate-200 hover:border-indigo-500 font-bold text-slate-800 text-sm transition-all cursor-pointer shadow-xs text-left flex items-center justify-between"
                >
                  <span>1. ประเภทธนาคาร</span>
                  <span className="text-xs text-indigo-600 font-semibold">Bank</span>
                </button>
                <button
                  onClick={() => handleClassify('category', 'nonbank')}
                  className="p-4 rounded-xl bg-white border-2 border-slate-200 hover:border-violet-500 font-bold text-slate-800 text-sm transition-all cursor-pointer shadow-xs text-left flex items-center justify-between"
                >
                  <span>2. ประเภทมิใช่ธนาคาร</span>
                  <span className="text-xs text-violet-600 font-semibold">Non-Bank</span>
                </button>
              </div>
            </div>

            {feedback && (
              <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-xl text-xs font-semibold text-indigo-950 animate-shake">
                {feedback}
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-8 space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mb-2">
              <Award className="w-8 h-8" />
            </div>
            <h4 className="text-xl font-bold text-slate-900">ผ่านกิจกรรมประเภทสถาบันการเงินแล้ว!</h4>
            <p className="text-sm text-slate-600">คุณตอบถูก {score} จาก {INSTITUTIONS.length} การ์ด</p>
          </div>
        )}
      </div>
    </div>
  );
};
