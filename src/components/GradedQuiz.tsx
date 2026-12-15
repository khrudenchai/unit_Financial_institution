import React, { useState } from 'react';
import { Award, CheckCircle, XCircle, Volume2, ArrowRight, RotateCcw } from 'lucide-react';
import { Question } from '../data/curriculumData';
import { playCorrectSound, playWrongSound, speakText } from '../utils/sound';

interface GradedQuizProps {
  topicTitle: string;
  questions: Question[];
  onCompleteQuiz: (score: number) => void;
  onBackToLesson: () => void;
}

export const GradedQuiz: React.FC<GradedQuizProps> = ({
  topicTitle,
  questions,
  onCompleteQuiz,
  onBackToLesson,
}) => {
  // Randomize / shuffle questions and their options every time quiz starts
  const [shuffledQuestions] = useState<Question[]>(() => {
    const cloned = [...questions].sort(() => Math.random() - 0.5);
    return cloned.map((q) => {
      const indexedOptions = q.options.map((opt, i) => ({ opt, isCorrect: i === q.correctIndex }));
      for (let i = indexedOptions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [indexedOptions[i], indexedOptions[j]] = [indexedOptions[j], indexedOptions[i]];
      }
      const newOptions = indexedOptions.map((item) => item.opt);
      const newCorrectIndex = indexedOptions.findIndex((item) => item.isCorrect);
      return {
        ...q,
        options: newOptions,
        correctIndex: newCorrectIndex,
      };
    });
  });

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const q = shuffledQuestions[currentIdx];

  const handleSelect = (idx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(idx);
    setShowExplanation(true);

    if (idx === q.correctIndex) {
      playCorrectSound();
      setScore((prev) => prev + 1);
      speakText('ถูกต้องครับ เก่งมาก');
    } else {
      playWrongSound();
      speakText('ยังไม่ถูกต้องครับ ลองดูคำอธิบายนะครับ');
    }
  };

  const handleNext = () => {
    setSelectedOption(null);
    setShowExplanation(false);
    if (currentIdx < shuffledQuestions.length - 1) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      setIsFinished(true);
      onCompleteQuiz(score);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4 sm:p-6 bg-white rounded-3xl shadow-xl border border-slate-100 my-6 animate-fade-in">
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
        <div>
          <div className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
            แบบทดสอบเก็บคะแนนประจำหัวข้อ (สุ่มตัวเลือกและข้อคำถาม)
          </div>
          <h3 className="text-lg font-extrabold text-slate-900">{topicTitle}</h3>
        </div>
        <div className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-full">
          ข้อที่ {currentIdx + 1} / {shuffledQuestions.length}
        </div>
      </div>

      {!isFinished ? (
        <div className="space-y-6">
          {/* Question Box */}
          <div className="p-5 bg-slate-50 border border-slate-200 rounded-2xl">
            <div className="flex items-start justify-between gap-3">
              <p className="text-base sm:text-lg font-bold text-slate-800 leading-relaxed">
                {q.question}
              </p>
              <button
                onClick={() => speakText(q.question)}
                className="p-2 bg-white rounded-xl shadow-xs text-indigo-600 hover:bg-indigo-50 transition-colors shrink-0"
                title="ฟังเสียงโจทย์"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Options */}
          <div className="grid grid-cols-1 gap-3">
            {q.options.map((opt, idx) => {
              let btnStyle = 'bg-white border-slate-200 text-slate-800 hover:border-indigo-300 hover:bg-indigo-50/30';
              if (selectedOption !== null) {
                if (idx === q.correctIndex) {
                  btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-900 shadow-sm shadow-emerald-100';
                } else if (idx === selectedOption) {
                  btnStyle = 'bg-rose-50 border-rose-500 text-rose-900 shadow-sm shadow-rose-100';
                } else {
                  btnStyle = 'bg-slate-50 border-slate-200 text-slate-400 opacity-60';
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(idx)}
                  disabled={selectedOption !== null}
                  className={`w-full p-4 rounded-2xl border-2 text-left font-semibold text-sm sm:text-base transition-all flex items-center justify-between cursor-pointer ${btnStyle}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center font-bold text-xs shrink-0">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{opt}</span>
                  </div>
                  {selectedOption !== null && idx === q.correctIndex && (
                    <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                  )}
                  {selectedOption !== null && idx === selectedOption && idx !== q.correctIndex && (
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation */}
          {showExplanation && (
            <div className="p-4 bg-indigo-50/80 border border-indigo-200 rounded-2xl animate-fade-in">
              <div className="text-xs font-bold text-indigo-700 mb-1">คำอธิบายเพิ่มเติม:</div>
              <p className="text-sm text-indigo-950">{q.explanation}</p>
            </div>
          )}

          {/* Next Button */}
          {selectedOption !== null && (
            <div className="flex justify-end pt-2">
              <button
                onClick={handleNext}
                className="py-3 px-6 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-bold text-sm shadow-md shadow-indigo-200 transition-all flex items-center gap-2 cursor-pointer"
              >
                <span>{currentIdx < shuffledQuestions.length - 1 ? 'ข้อถัดไป' : 'ดูผลคะแนนสรุป'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center py-8 space-y-6">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 mb-2">
            <Award className="w-10 h-10" />
          </div>
          <h3 className="text-2xl font-black text-slate-900">ทำแบบทดสอบเสร็จสิ้นเรียบร้อย!</h3>
          <p className="text-base text-slate-600">
            คะแนนที่คุณทำได้: <span className="font-black text-indigo-600 text-xl">{score} / {shuffledQuestions.length}</span>
          </p>
          <div className="flex justify-center gap-4 pt-4">
            <button
              onClick={onBackToLesson}
              className="py-3 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md shadow-indigo-200 transition-all cursor-pointer flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>กลับไปทบทวนบทเรียนอีกครั้ง</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
