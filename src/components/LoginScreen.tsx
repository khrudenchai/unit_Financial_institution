import React, { useState } from 'react';
import { Sparkles, BookOpen, User, Award, Shield, CheckCircle } from 'lucide-react';
import { StudentProfile } from '../data/curriculumData';
import { playCorrectSound, speakText } from '../utils/sound';

interface LoginScreenProps {
  onLogin: (profile: StudentProfile) => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin }) => {
  const [name, setName] = useState('');
  const [className, setClassName] = useState('ม.1/1');
  const [number, setNumber] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !number.trim()) {
      setError('กรุณากรอกชื่อ-นามสกุล และเลขที่ให้ครบถ้วนครับ');
      return;
    }
    playCorrectSound();
    speakText('ยินดีต้อนรับเข้าสู่บทเรียนเรื่องสถาบันการเงินครับ');
    onLogin({
      name: name.trim(),
      className: className.trim(),
      number: number.trim(),
    });
  };

  return (
    <div className="min-h-[calc(100vh-65px)] flex items-center justify-center p-4 bg-gradient-to-b from-indigo-50/50 via-slate-50 to-violet-50/30">
      <div className="max-w-xl w-full bg-white rounded-3xl shadow-xl shadow-indigo-100/50 border border-slate-100 overflow-hidden p-6 sm:p-10 transition-all">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 to-violet-500 text-white shadow-lg shadow-indigo-200 mb-4">
            <BookOpen className="w-8 h-8" />
          </div>
          <div className="inline-block px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-full mb-2">
            วิชาสังคมศึกษาฯ รหัส ส21103 • ชั้น ม.1
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            หน่วยการเรียนรู้: เรื่อง สถาบันการเงิน
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            สื่อการเรียนการสอนแบบโต้ตอบ (Interactive Learning Media) พร้อมกิจกรรมจำลองสถานการณ์และแบบทดสอบตามตัวชี้วัด
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs font-medium text-rose-700 text-center animate-shake">
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
              ชื่อ - นามสกุล
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <User className="w-4 h-4" />
              </span>
              <input
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError('');
                }}
                placeholder="เช่น เด็กชายรักเรียน เพียรศึกษา"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                ระดับชั้น
              </label>
              <select
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                className="w-full px-3 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
              >
                <option value="ม.1/1">ม.1/1</option>
                <option value="ม.1/2">ม.1/2</option>
                <option value="ม.1/3">ม.1/3</option>
                <option value="ม.1/4">ม.1/4</option>
                <option value="ม.1/5">ม.1/5</option>
                <option value="ม.1/6">ม.1/6</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                เลขที่
              </label>
              <input
                type="number"
                min="1"
                max="99"
                value={number}
                onChange={(e) => {
                  setNumber(e.target.value);
                  setError('');
                }}
                placeholder="เช่น 15"
                className="w-full px-3 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-bold text-base shadow-lg shadow-indigo-200 hover:shadow-indigo-300 transition-all transform active:scale-95 cursor-pointer flex items-center justify-center gap-2"
          >
            <Sparkles className="w-5 h-5" />
            <span>เข้าสู่บทเรียน</span>
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-100 grid grid-cols-3 gap-2 text-center">
          <div className="p-2 bg-slate-50 rounded-xl">
            <div className="text-indigo-600 font-bold text-sm">5 หัวข้อ</div>
            <div className="text-[11px] text-slate-500">บทเรียนครอบคลุม</div>
          </div>
          <div className="p-2 bg-slate-50 rounded-xl">
            <div className="text-indigo-600 font-bold text-sm">Flash Cards</div>
            <div className="text-[11px] text-slate-500">ทบทวนเนื้อหา</div>
          </div>
          <div className="p-2 bg-slate-50 rounded-xl">
            <div className="text-indigo-600 font-bold text-sm">จำลองสถานการณ์</div>
            <div className="text-[11px] text-slate-500">กิจกรรมโต้ตอบ</div>
          </div>
        </div>
      </div>
    </div>
  );
};
