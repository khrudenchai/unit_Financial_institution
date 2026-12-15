import React, { useState } from 'react';
import { Landmark, Sprout, Home, Store, CheckCircle2, Award, Sparkles, UserCheck } from 'lucide-react';
import { playCorrectSound, playWrongSound, speakText } from '../utils/sound';

interface Topic3Props {
  onFinishActivity: () => void;
}

interface PersonaCase {
  id: string;
  customer: string;
  need: string;
  correctBank: string;
  options: { name: string; key: string }[];
}

const CASES: PersonaCase[] = [
  {
    id: 'c1',
    customer: 'ลุงสมชาย (ชาวนา)',
    need: 'ต้องการกู้เงินดอกเบี้ยต่ำเพื่อซื้อปุ๋ยและเมล็ดพันธุ์ข้าวสำหรับฤดูเพาะปลูก',
    correctBank: 'baac',
    options: [
      { name: 'ธ.ก.ส. (ธ.เพื่อการเกษตรฯ)', key: 'baac' },
      { name: 'ธนาคารพาณิชย์ทั่วไป', key: 'commercial' },
      { name: 'บริษัทหลักทรัพย์', key: 'sec' }
    ]
  },
  {
    id: 'c2',
    customer: 'พี่สมศรี (พนักงานเงินเดือนน้อย)',
    need: 'อยากกู้เงินซื้อบ้านราคาประหยัดและผ่อนชำระระยะยาว',
    correctBank: 'ghb',
    options: [
      { name: 'ธอส. (ธนาคารอาคารสงเคราะห์)', key: 'ghb' },
      { name: 'โรงรับจำนำ', key: 'pawnshop' },
      { name: 'บริษัทประกันชีวิต', key: 'life' }
    ]
  },
  {
    id: 'c3',
    customer: 'คุณแม่ค้าตลาดสด (ยามฉุกเฉิน)',
    need: 'ต้องการเงินสดด่วน 2,000 บาทโดยนำสร้อยทองคำแท้มาฝากไว้ชั่วคราว',
    correctBank: 'pawnshop',
    options: [
      { name: 'โรงรับจำนำ (สถานนานุเคราะห์)', key: 'pawnshop' },
      { name: 'ตลาดหลักทรัพย์', key: 'set' },
      { name: 'ธนาคารแห่งประเทศไทย', key: 'bot' }
    ]
  }
];

export const Topic3Interactive: React.FC<Topic3Props> = ({ onFinishActivity }) => {
  const [caseIdx, setCaseIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [completed, setCompleted] = useState(false);

  const currentCase = CASES[caseIdx];

  const handleSelectAnswer = (selectedKey: string) => {
    if (selectedKey === currentCase.correctBank) {
      playCorrectSound();
      setScore(prev => prev + 1);
      setFeedback('ถูกต้องครับ! เลือกสถาบันการเงินตอบโจทย์ความต้องการของลูกค้าได้แม่นยำ');
      speakText('ถูกต้องครับ เลือกบริการได้เหมาะสมมาก');
    } else {
      playWrongSound();
      setFeedback('ยังไม่ถูกต้องครับ ลองพิจารณาบทบาทหน้าที่ของสถาบันการเงินนั้นอีกครั้ง');
      speakText('ยังไม่ถูกต้องครับ ลองใหม่อีกครั้ง');
    }

    setTimeout(() => {
      setFeedback(null);
      if (caseIdx < CASES.length - 1) {
        setCaseIdx(prev => prev + 1);
      } else {
        setCompleted(true);
        playCorrectSound();
        speakText('เยี่ยมมากครับ ทำกิจกรรมคลินิกบริการทางการเงินครบแล้ว');
        onFinishActivity();
      }
    }, 2000);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-gradient-to-r from-emerald-900 to-teal-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold text-emerald-200 mb-3">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>กิจกรรมโต้ตอบ: Financial Solutions Clinic & Virtual Map</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-black mb-2">
          จับคู่เคสผู้รับบริการกับสถาบันการเงินที่เหมาะสม
        </h3>
        <p className="text-sm text-emerald-200 leading-relaxed">
          สวมบทบาทที่ปรึกษาทางการเงิน เลือกสถาบันการเงินให้ตรงกับความต้องการของประชาชนในแต่ละสถานการณ์
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-lg space-y-6">
        {!completed ? (
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <span className="text-xs font-bold text-emerald-700 uppercase">
                สถานการณ์ที่ {caseIdx + 1} จาก {CASES.length}
              </span>
              <span className="text-xs font-bold text-slate-500">คะแนน: {score}</span>
            </div>

            <div className="p-5 bg-emerald-50 border-2 border-emerald-200 rounded-2xl space-y-3">
              <div className="flex items-center gap-2">
                <UserCheck className="w-5 h-5 text-emerald-700" />
                <h4 className="font-bold text-slate-900">{currentCase.customer}</h4>
              </div>
              <p className="text-sm text-slate-700 font-medium">
                🎯 ความต้องการ: {currentCase.need}
              </p>
            </div>

            <div className="space-y-3">
              <h5 className="font-bold text-slate-800 text-sm">เลือกสถาบันการเงินที่เหมาะสมที่สุด:</h5>
              <div className="grid grid-cols-1 gap-3">
                {currentCase.options.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSelectAnswer(opt.key)}
                    className="p-4 rounded-xl bg-white border-2 border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/40 text-left font-bold text-slate-800 text-sm transition-all cursor-pointer shadow-xs flex items-center justify-between"
                  >
                    <span>{opt.name}</span>
                    <span className="text-xs text-emerald-600 font-semibold px-2.5 py-1 bg-emerald-50 rounded-lg">
                      เลือกบริการนี้
                    </span>
                  </button>
                ))}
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
            <h4 className="text-xl font-bold text-slate-900">ผ่านกิจกรรมคลินิกบริการทางการเงินแล้ว!</h4>
            <p className="text-sm text-slate-600">คุณช่วยเหลือลูกค้าได้ถูกต้องครบถ้วนทุกสถานการณ์</p>
          </div>
        )}
      </div>
    </div>
  );
};
