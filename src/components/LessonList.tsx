import React from 'react';
import { BookOpen, Sparkles, CheckCircle, ArrowRight, Layers } from 'lucide-react';
import { TOPICS, TopicInfo } from '../data/curriculumData';
import { playCorrectSound, speakText } from '../utils/sound';

interface LessonListProps {
  completedTopics: number[];
  onSelectTopic: (topicId: number) => void;
  onOpenFlashCards: (topic: TopicInfo) => void;
}

export const LessonList: React.FC<LessonListProps> = ({
  completedTopics,
  onSelectTopic,
  onOpenFlashCards,
}) => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8 animate-fade-in">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-indigo-900 via-violet-900 to-indigo-950 text-white rounded-3xl p-6 sm:p-10 shadow-xl relative overflow-hidden">
        <div className="relative z-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold text-indigo-200">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>สื่อการเรียนการสอนอิเล็กทรอนิกส์ (E-Learning)</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
            หน่วยการเรียนรู้: เรื่อง สถาบันการเงิน
          </h2>
          <p className="text-sm sm:text-base text-indigo-200 max-w-2xl leading-relaxed">
            วิชาสังคมศึกษาฯ รหัสวิชา ส21103 ระดับชั้นมัธยมศึกษาปีที่ 1 เลือกหัวข้อบทเรียนเพื่อเริ่มเรียนรู้ ทำกิจกรรมโต้ตอบ และทำแบบทดสอบเก็บคะแนน
          </p>
        </div>
        <div className="absolute right-0 bottom-0 opacity-10 translate-x-10 translate-y-10 pointer-events-none">
          <BookOpen className="w-64 h-64 text-white" />
        </div>
      </div>

      {/* Topics Grid */}
      <div className="space-y-4">
        <h3 className="text-lg font-extrabold text-slate-900 px-1">
          หัวข้อบทเรียนทั้ง 5 เรื่อง
        </h3>

        <div className="grid grid-cols-1 gap-4">
          {TOPICS.map((topic, index) => {
            const isCompleted = completedTopics.includes(topic.id);

            return (
              <div
                key={topic.id}
                className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 group"
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-base shrink-0 shadow-sm ${
                    isCompleted ? 'bg-emerald-600 text-white shadow-emerald-200' : 'bg-indigo-600 text-white shadow-indigo-200'
                  }`}>
                    {index + 1}
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                        {topic.title}
                      </h4>
                      {isCompleted && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-full">
                          <CheckCircle className="w-3.5 h-3.5" />
                          <span>ผ่านแล้ว</span>
                        </span>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600">{topic.subtitle}</p>
                    <div className="text-[11px] text-slate-400 line-clamp-1 pt-0.5">
                      🎯 จุดประสงค์: {topic.objectiveK}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100">
                  {/* Flash Card Button */}
                  <button
                    onClick={() => {
                      playCorrectSound();
                      onOpenFlashCards(topic);
                    }}
                    className="flex-1 md:flex-none px-4 py-2.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-xs rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <Layers className="w-4 h-4" />
                    <span>Flash Card - ทบทวนเนื้อหา</span>
                  </button>

                  {/* Enter Lesson Button */}
                  <button
                    onClick={() => {
                      playCorrectSound();
                      speakText(`เริ่มบทเรียน ${topic.title}`);
                      onSelectTopic(topic.id);
                    }}
                    className="flex-1 md:flex-none px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md shadow-indigo-200 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>เข้าสู่บทเรียน</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
