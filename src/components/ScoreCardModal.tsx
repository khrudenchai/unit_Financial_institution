import React from 'react';
import { Award, CheckCircle2, Home, Camera, Share2, Sparkles } from 'lucide-react';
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
    speakText(`ยินดีด้วยครับ คุณได้คะแนน ${score} เต็ม ${totalQuestions} คะแนน`);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-md animate-fade-in">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 p-6 sm:p-8 text-center relative">
        {/* Decorative Badge Icon */}
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-tr from-amber-500 to-yellow-400 text-white shadow-xl shadow-amber-200 mb-4 transform hover:scale-105 transition-transform">
          <Award className="w-10 h-10 animate-bounce" />
        </div>

        <div className="inline-block px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-full mb-2">
          ผ่านการทดสอบเก็บคะแนนเรียบร้อย
        </div>

        <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-1">
          การ์ดสรุปคะแนน (Score Summary Card)
        </h2>
        <p className="text-xs text-slate-500 mb-6">{topicTitle}</p>

        {/* Score Card Box */}
        <div className="bg-gradient-to-b from-indigo-50/70 to-slate-50 border border-indigo-100 rounded-2xl p-5 mb-6 text-left shadow-inner">
          <div className="space-y-2 text-sm text-slate-700">
            <div className="flex justify-between border-b border-indigo-100/60 pb-2">
              <span className="text-slate-500">ชื่อ-นามสกุล:</span>
              <span className="font-bold text-slate-900">{student.name}</span>
            </div>
            <div className="flex justify-between border-b border-indigo-100/60 pb-2">
              <span className="text-slate-500">ชั้น / เลขที่:</span>
              <span className="font-bold text-slate-900">
                {student.className} เลขที่ {student.number}
              </span>
            </div>
            <div className="flex justify-between border-b border-indigo-100/60 pb-2">
              <span className="text-slate-500">วิชา:</span>
              <span className="font-semibold text-slate-800">สังคมศึกษาฯ ส21103 (ม.1)</span>
            </div>
            <div className="flex justify-between pt-1">
              <span className="text-slate-500">คะแนนที่ทำได้:</span>
              <span className="font-black text-indigo-600 text-lg">
                {score} / {totalQuestions} ({percentage}%)
              </span>
            </div>
          </div>
        </div>

        {/* D-Classroom Instruction Box */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 mb-6 text-left flex items-start gap-3">
          <div className="p-2 bg-amber-500 text-white rounded-lg shrink-0 mt-0.5">
            <Camera className="w-4 h-4" />
          </div>
          <div className="text-xs text-amber-900 leading-relaxed">
            <span className="font-bold block mb-0.5">คำแนะนำสำหรับนักเรียน:</span>
            ให้นักเรียนถ่ายภาพหน้าจอ <span className="font-bold underline">การ์ดสรุปคะแนนนี้</span> นำไปส่งครูในระบบ <span className="font-bold">D-Classroom</span> เพื่อบันทึกผลการเรียนครับ
          </div>
        </div>

        <button
          onClick={onReturnHome}
          className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-bold text-sm shadow-lg shadow-indigo-200 transition-all cursor-pointer flex items-center justify-center gap-2"
        >
          <Home className="w-4 h-4" />
          <span>ย้อนกลับไปยังหน้าเลือกบทเรียนหลัก</span>
        </button>
      </div>
    </div>
  );
};
