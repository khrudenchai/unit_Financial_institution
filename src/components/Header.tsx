import React, { useState } from 'react';
import { Volume2, VolumeX, User, Home, BookOpen } from 'lucide-react';
import { StudentProfile } from '../data/curriculumData';
import { setSoundEnabled, getSoundEnabled, speakText } from '../utils/sound';

interface HeaderProps {
  student: StudentProfile | null;
  onGoHome: () => void;
  currentTopicTitle?: string;
}

export const Header: React.FC<HeaderProps> = ({ student, onGoHome, currentTopicTitle }) => {
  const [soundOn, setSoundOn] = useState(getSoundEnabled());

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
    if (next) {
      speakText('เปิดเสียงระบบแล้วครับ');
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-xs">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white font-bold shadow-md shadow-indigo-200">
            สศ
          </div>
          <div>
            <div className="text-xs font-semibold tracking-wide text-indigo-600 uppercase">
              วิชาสังคมศึกษาฯ ส21103 • ม.1
            </div>
            <h1 className="text-base font-bold text-slate-800 line-clamp-1">
              {currentTopicTitle || 'หน่วยการเรียนรู้: เรื่อง สถาบันการเงิน'}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {student && (
            <div className="hidden sm:flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-full text-xs font-medium text-slate-700">
              <User className="w-3.5 h-3.5 text-indigo-600" />
              <span>{student.name}</span>
              <span className="text-slate-400">|</span>
              <span>ชั้น {student.className}</span>
              <span className="text-slate-400">|</span>
              <span>เลขที่ {student.number}</span>
            </div>
          )}

          {currentTopicTitle && (
            <button
              onClick={onGoHome}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
              title="กลับหน้าหลัก"
            >
              <Home className="w-4 h-4" />
              <span className="hidden md:inline">หน้าหลัก</span>
            </button>
          )}

          <button
            onClick={toggleSound}
            className={`p-2 rounded-xl border transition-all cursor-pointer ${
              soundOn
                ? 'bg-indigo-50 border-indigo-200 text-indigo-600 shadow-xs'
                : 'bg-slate-100 border-slate-200 text-slate-400'
            }`}
            title={soundOn ? 'ปิดเสียง' : 'เปิดเสียง'}
          >
            {soundOn ? <Volume2 className="w-4 h-4 animate-pulse" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
};
