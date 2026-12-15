import React from 'react';
import { Award, CheckCircle2, Home, Camera, Sparkles, Trophy } from 'lucide-react';
import { StudentProfile } from '../data/curriculumData';
import { playCorrectSound, speakText } from '../utils/sound';

interface ScoreCardModalProps {
  student: StudentProfile;
  topicTitle: string;
  score: number;
  totalQuestions: number;
  onReturnHome: () => void;
}

export const ScoreCardModal: React.FC<ScoreCardModalProps> = ({
  student,
  topicTitle,
  score,
  totalQuestions,
  onReturnHome,
}) => {
  const percentage = Math.round((score / totalQuestions) * 100);

  React.useEffect(() => {
    playCorrectSound();
    speakText(`ยินดีด้วยครับ คุณได้คะแนน ${score} เต็ม ${totalQuestions} คะแนน ผ่านการทดสอบแล้ว`);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="max-w-lg w-full bg-gradient-to-b from-white via-indigo-50/40 to-white rounded-3xl shadow-2xl overflow-hidden border-4 border-indigo-500/30 p-6 sm:p-10 text-center relative">
        {/* Glowing Badge */}
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-gradient-to-tr from-amber-500 via-yellow-400 to-amber-600 text-white shadow-2xl shadow-amber-400/50 mb-4 transform hover:scale-105 transition-transform">
          <Trophy className="w-12 h-12 animate-bounce text-white drop-shadow-md" />
        </div>

        <div className="inline-block px-4 py-1.5 bg-emerald-600 text-white text-xs sm:text-sm font-extrabold rounded-full mb-3 shadow-sm">
          🎉 ผ่านการทดสอบเก็บคะแนนเรียบร้อยแล้ว
        </div>

        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-2 tracking-tight">
          การ์ดสรุปคะแนนอย่างเป็นทางการ
        </h2>
        <div className="inline-block px-4 py-2 bg-indigo-50 border border-indigo-200 rounded-xl text-base sm:text-lg font-black text-indigo-900 mb-6 shadow-xs">
          {topicTitle}
        </div>

        {/* Large Prominent Score Card Box */}
        <div className="bg-gradient-to-br from-indigo-900 via-violet-900 to-indigo-950 border-2 border-indigo-400/50 rounded-3xl p-6 mb-6 text-left shadow-xl text-white">
          <div className="space-y-3.5 text-sm sm:text-base">
            <div className="flex justify-between items-center border-b border-white/15 pb-2.5">
              <span className="text-indigo-200 font-medium">ชื่อ-นามสกุล:</span>
              <span className="font-extrabold text-white text-base sm:text-lg">{student.name}</span>
            </div>
            <div className="flex justify-between items-center border-b border-white/15 pb-2.5">
              <span className="text-indigo-200 font-medium">ระดับชั้น / เลขที่:</span>
              <span className="font-extrabold text-white text-base">
                {student.className} เลขที่ {student.number}
              </span>
            </div>
            <div className="flex justify-between items-center border-b border-white/15 pb-2.5">
              <span className="text-indigo-200 font-medium">วิชา:</span>
              <span className="font-bold text-amber-300">สังคมศึกษาฯ ส21103 (ม.1)</span>
            </div>
            <div className="flex justify-between items-center pt-1 bg-white/10 p-3.5 rounded-2xl">
              <span className="text-indigo-100 font-bold text-sm sm:text-base">คะแนนที่ทำได้:</span>
              <span className="font-black text-amber-400 text-2xl sm:text-3xl tracking-wide">
                {score} / {totalQuestions} <span className="text-xs sm:text-sm text-indigo-200 font-normal">({percentage}%)</span>
              </span>
            </div>
          </div>
        </div>

        {/* D-Classroom Instruction Box - Big & Bold */}
        <div className="bg-amber-100 border-2 border-amber-400 rounded-2xl p-4 mb-6 text-left flex items-start gap-3.5 shadow-md">
          <div className="p-3 bg-amber-500 text-white rounded-xl shrink-0 mt-0.5 shadow-sm">
            <Camera className="w-6 h-6" />
          </div>
          <div className="text-xs sm:text-sm text-amber-950 leading-relaxed font-medium">
            <span className="font-black text-base text-amber-900 block mb-1">📸 คำแนะนำสำคัญสำหรับนักเรียน:</span>
            ให้นักเรียนถ่ายภาพหน้าจอ <span className="font-extrabold underline bg-amber-200 px-1 py-0.5 rounded text-amber-950">การ์ดสรุปคะแนนนี้</span> นำไปส่งครูในระบบ <span className="font-black text-indigo-900">D-Classroom</span> เพื่อบันทึกผลการเรียนครับ
          </div>
        </div>

        <button
          onClick={onReturnHome}
          className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-700 hover:from-indigo-700 hover:to-violet-800 text-white font-black text-base shadow-xl shadow-indigo-300 transition-all cursor-pointer flex items-center justify-center gap-2 transform active:scale-95"
        >
          <Home className="w-5 h-5" />
          <span>ย้อนกลับไปยังหน้าเลือกบทเรียนหลัก</span>
        </button>
      </div>
    </div>
  );
};
