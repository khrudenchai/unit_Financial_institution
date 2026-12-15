import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Volume2, Sparkles, CheckCircle2, HelpCircle } from 'lucide-react';
import { FlashCardItem } from '../data/curriculumData';
import { speakText, playCorrectSound } from '../utils/sound';

interface FlashCardModalProps {
  topicTitle: string;
  flashcards: FlashCardItem[];
  onClose: () => void;
}

export const FlashCardModal: React.FC<FlashCardModalProps> = ({ topicTitle, flashcards, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [memorizedMap, setMemorizedMap] = useState<Record<string, boolean>>({});

  const card = flashcards[currentIndex];
  const isMemorized = memorizedMap[card.id] || false;

  const handleNext = () => {
    setIsFlipped(false);
    if (currentIndex < flashcards.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0);
    }
    playCorrectSound();
  };

  const handlePrev = () => {
    setIsFlipped(false);
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    } else {
      setCurrentIndex(flashcards.length - 1);
    }
    playCorrectSound();
  };

  const toggleMemorized = () => {
    setMemorizedMap(prev => ({ ...prev, [card.id]: !isMemorized }));
    playCorrectSound();
    speakText(isMemorized ? 'ยกเลิกสถานะจำแล้ว' : 'เยี่ยมมาก บันทึกว่าจำและเข้าใจแล้วครับ');
  };

  const readCard = () => {
    const text = isFlipped
      ? `${card.title}. คำอธิบาย: ${card.content.join('. ')}. สรุปสำคัญ: ${card.keyTerm}`
      : `${card.title}. แตะเพื่อพลิกดูเฉลยและคำอธิบาย`;
    speakText(text);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-md animate-fade-in">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-indigo-600 to-violet-600 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            <h3 className="text-base font-bold">Flash Card - ทบทวนเนื้อหา</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            title="ปิด"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Subtitle / Topic */}
        <div className="px-6 py-2.5 bg-indigo-50/50 border-b border-indigo-100 flex items-center justify-between text-xs font-semibold text-indigo-700">
          <span className="line-clamp-1">{topicTitle}</span>
          <span>การ์ดที่ {currentIndex + 1} จาก {flashcards.length}</span>
        </div>

        {/* 3D Smooth Flip Card Container */}
        <div className="p-6 sm:p-8 flex-1 flex flex-col items-center justify-center min-h-[320px]">
          <div
            className="w-full h-[280px] cursor-pointer relative"
            style={{ perspective: '1000px' }}
            onClick={() => setIsFlipped(!isFlipped)}
          >
            <div
              className={`w-full h-full relative transition-transform duration-500 rounded-2xl shadow-xl ${
                isFlipped ? 'rotate-y-180' : ''
              }`}
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Front Side (Closed / Question Prompt - hides explanation/answer) */}
              <div
                className="absolute inset-0 w-full h-full bg-white border-2 border-indigo-100 rounded-2xl p-6 flex flex-col justify-between shadow-indigo-100"
                style={{ backfaceVisibility: 'hidden' }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full flex items-center gap-1">
                    <HelpCircle className="w-3.5 h-3.5" /> หัวข้อ / คำถามทบทวน
                  </span>
                  <div className="flex items-center gap-1">
                    {isMemorized && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-50 text-emerald-700 text-[11px] font-bold rounded-full">
                        <CheckCircle2 className="w-3 h-3" /> จำแล้ว
                      </span>
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        readCard();
                      }}
                      className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl transition-colors"
                      title="ฟังเสียงอ่าน"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="my-auto text-center space-y-3 px-2">
                  <div className="text-xs text-indigo-600 font-semibold uppercase tracking-wider">{card.subtitle}</div>
                  <h4 className="text-xl sm:text-2xl font-black text-slate-900">{card.title}</h4>
                  <p className="text-xs text-slate-400 italic">
                    (เนื้อหาคำอธิบายและเฉลยถูกซ่อนไว้ • แตะการ์ดเพื่อพลิกดูเฉลย)
                  </p>
                </div>

                <div className="text-center text-xs text-indigo-500 font-bold bg-indigo-50/80 py-2 rounded-xl">
                  🔄 แตะเพื่อพลิกดูเฉลย / คำอธิบาย
                </div>
              </div>

              {/* Back Side (Revealed Answer & Explanation) */}
              <div
                className="absolute inset-0 w-full h-full bg-gradient-to-br from-violet-900 to-indigo-900 border-2 border-violet-700 rounded-2xl p-6 flex flex-col justify-between text-white shadow-xl rotate-y-180 overflow-y-auto"
                style={{ backfaceVisibility: 'hidden' }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold px-3 py-1 bg-violet-800 text-violet-200 rounded-full">
                    ✅ เฉลย / คำอธิบายเนื้อหา
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      readCard();
                    }}
                    className="p-2 bg-violet-800 hover:bg-violet-700 text-white rounded-xl transition-colors"
                    title="ฟังเสียงอ่าน"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="my-2 space-y-2 text-left">
                  <h4 className="text-base font-bold text-violet-100">{card.title}</h4>
                  <ul className="space-y-1 text-xs text-violet-200 list-disc list-inside">
                    {card.content.map((c, i) => (
                      <li key={i}>{c}</li>
                    ))}
                  </ul>
                  <div className="p-3 bg-violet-800/90 rounded-xl text-amber-300 text-xs font-black mt-2">
                    📌 สรุป: {card.keyTerm}
                  </div>
                </div>

                <div className="text-center text-[11px] text-violet-300 font-semibold pt-1">
                  🔄 (แตะการ์ดเพื่อพลิกกลับด้านหน้า)
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Controls & Got-It Button */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
          <button
            onClick={handlePrev}
            className="flex items-center gap-1 px-3 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 font-semibold text-xs transition-colors cursor-pointer shadow-xs"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>ก่อนหน้า</span>
          </button>

          <button
            onClick={toggleMemorized}
            className={`px-4 py-2 rounded-xl font-bold text-xs transition-all cursor-pointer flex items-center gap-1.5 shadow-sm ${
              isMemorized
                ? 'bg-emerald-600 text-white shadow-emerald-200'
                : 'bg-white border border-indigo-200 text-indigo-700 hover:bg-indigo-50'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isMemorized ? 'จำและเข้าใจแล้ว (✓)' : 'กดปุ่ม: จำได้/เข้าใจ'}</span>
          </button>

          <button
            onClick={handleNext}
            className="flex items-center gap-1 px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition-colors cursor-pointer shadow-sm shadow-indigo-200"
          >
            <span>ถัดไป</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
