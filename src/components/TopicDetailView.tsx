import React, { useState } from 'react';
import { BookOpen, Sparkles, Volume2, CheckCircle2, Award, ArrowRight, ArrowLeft, Layers, ShieldCheck, Target, TrendingUp, Scale, Landmark } from 'lucide-react';
import { TopicInfo, StudentProfile } from '../data/curriculumData';
import { speakText, playCorrectSound, playWrongSound } from '../utils/sound';
import { Topic1Interactive } from './Topic1Interactive';
import { Topic2Interactive } from './Topic2Interactive';
import { Topic3Interactive } from './Topic3Interactive';
import { Topic4Interactive } from './Topic4Interactive';
import { Topic5Interactive } from './Topic5Interactive';
import { GradedQuiz } from './GradedQuiz';
import { FlashCardModal } from './FlashCardModal';
import { ScoreCardModal } from './ScoreCardModal';

interface TopicDetailViewProps {
  topic: TopicInfo;
  student: StudentProfile;
  canTakeQuiz: boolean;
  onFinishQuiz: (topicId: number, score: number) => void;
  onBackHome: () => void;
}

export const TopicDetailView: React.FC<TopicDetailViewProps> = ({
  topic,
  student,
  canTakeQuiz,
  onFinishQuiz,
  onBackHome,
}) => {
  const [activeTab, setActiveTab] = useState<'content' | 'activity' | 'quiz'>('content');
  const [contentStep, setContentStep] = useState(0);
  const [showFlashCards, setShowFlashCards] = useState(false);
  const [showScoreModal, setShowScoreModal] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [activityPassed, setActivityPassed] = useState(false);

  // Formative mini-quiz state for step content
  const [miniQuizAnswer, setMiniQuizAnswer] = useState<number | null>(null);
  const [miniQuizCorrect, setMiniQuizCorrect] = useState<boolean | null>(null);

  // Content chunks based on topic
  const getContentChunks = () => {
    switch (topic.id) {
      case 1:
        return [
          {
            title: "1.1 ความหมายของสถาบันการเงิน",
            text: "ในระบบเศรษฐกิจ บุคคล ครัวเรือน และธุรกิจ มีเงินเหลือเก็บออมและมีความต้องการกู้ยืม สถาบันการเงินจึงทำหน้าที่เป็นตัวกลางในการดำเนินธุรกรรมทางการเงิน เป็นผู้รับฝากเงินจากผู้ออม และปล่อยสินเชื่อแก่ผู้กู้ยืม",
            question: "ข้อใดคือหน้าที่หลักของสถาบันการเงิน?",
            options: ["ผลิตธนบัตรออกใช้", "เป็นตัวกลางรับฝากและให้สินเชื่อ", "จัดเก็บภาษีอากร"],
            correct: 1
          },
          {
            title: "1.2 บทบาทการเป็นผู้รับความเสี่ยงแทน",
            text: "การปล่อยสินเชื่อมีความเสี่ยงจากการผิดนัดชำระหนี้ สถาบันการเงินทำหน้าที่รับความเสี่ยงนี้แทนผู้ฝากเงิน เพื่อให้ผู้ฝากอุ่นใจว่าจะได้รับเงินคืนตามกำหนด พร้อมรับดอกเบี้ยตอบแทน",
            question: "สถาบันการเงินรับความเสี่ยงเรื่องใดแทนผู้ฝากเงิน?",
            options: ["ความเสี่ยงจากโรคระบาด", "ความเสี่ยงจากการผิดนัดชำระหนี้ของผู้กู้", "ความเสี่ยงจากสภาพอากาศ"],
            correct: 1
          },
          {
            title: "1.3 บทบาทการสร้างสภาพคล่องทางการเงิน",
            text: "สถาบันการเงินช่วยสร้างสภาพคล่องโดยการค้ำประกันเช็ค ตั๋วเงิน และตราสารต่างๆ ทำให้การทำธุรกรรมทางธุรกิจสะดวกรวดเร็วและน่าเชื่อถือยิ่งขึ้น",
            question: "การค้ำประกันเช็คและตั๋วเงินช่วยส่งเสริมด้านใด?",
            options: ["สภาพคล่องและความสะดวกในการทำธุรกรรม", "การเพิ่มจำนวนประชากร", "การควบคุมอุณหภูมิโลก"],
            correct: 0
          }
        ];
      case 2:
        return [
          {
            title: "2.1 แบ่งตามลักษณะกิจการและหน้าที่",
            text: "สถาบันการเงินแบ่งเป็น 2 ลักษณะใหญ่ คือ ประเภทธนาคาร (เช่น ธนาคารพาณิชย์ ธนาคารออมสิน) และประเภทที่มิใช่ธนาคาร หรือ Non-Bank (เช่น บริษัทประกันชีวิต สหกรณ์ออมทรัพย์ โรงรับจำนำ)",
            question: "สหกรณ์ออมทรัพย์จัดเป็นสถาบันการเงินประเภทใด?",
            options: ["ธนาคารกลาง", "ประเภทมิใช่ธนาคาร (Non-Bank)", "บริษัทต่างชาติ"],
            correct: 1
          },
          {
            title: "2.2 แบ่งตามอายุของหลักทรัพย์ (ตลาดเงินและตลาดทุน)",
            text: "ตลาดเงินเป็นการกู้ยืมระยะสั้นอายุไม่เกิน 1 ปี (เช่น ตั๋วสัญญาใช้เงิน) ส่วนตลาดทุนเป็นการกู้ยืมระยะยาวเกิน 1 ปีขึ้นไป (เช่น พันธบัตรรัฐบาล หุ้นกู้)",
            question: "หลักทรัพย์ในตลาดเงินมีอายุไม่เกินกี่ปี?",
            options: ["1 ปี", "5 ปี", "10 ปี"],
            correct: 0
          }
        ];
      case 3:
        return [
          {
            title: "3.1 ธนาคารพาณิชย์และธนาคารเฉพาะกิจ",
            text: "ธนาคารพาณิชย์ให้บริการรับฝากเงิน 3 ประเภท (ออมทรัพย์ ประจำ กระแสรายวัน) และให้สินเชื่อ ขณะที่ธนาคารออมสิน ธอส. ธ.ก.ส. มีวัตถุประสงค์เฉพาะกิจเพื่อช่วยเหลือประชาชนแต่ละกลุ่ม",
            question: "ธอส. (ธนาคารอาคารสงเคราะห์) มีภารกิจเด่นด้านใด?",
            options: ["สินเชื่อเพื่อที่อยู่อาศัย", "การส่งออกสินค้าเกษตร", "การพิมพ์ธนบัตร"],
            correct: 0
          },
          {
            title: "3.2 สถาบัน Non-Bank และโรงรับจำนำ",
            text: "บริษัทประกันชีวิต บริษัทหลักทรัพย์ และโรงรับจำนำ (สถานนานุเคราะห์) ช่วยให้ผู้มีรายได้น้อยมีแหล่งเงินกู้ฉุกเฉินโดยใช้สังหาริมทรัพย์ค้ำประกัน",
            question: "โรงรับจำนำหรือสถานนานุเคราะห์มักเรียกว่าอะไร?",
            options: ["ธนาคารของคนยาก", "ตลาดหุ้นหลัก", "ธนาคารกลาง"],
            correct: 0
          }
        ];
      case 4:
        return [
          {
            title: "4.1 บทบาทสำคัญของธนาคารกลาง (ธปท.)",
            text: "ธนาคารแห่งประเทศไทย (ธปท.) เป็นธนาคารกลางของประเทศ มีหน้าที่สำคัญ 8 ประการ เช่น เป็นนายธนาคารของรัฐบาล ควบคุมปริมาณเงิน ออกธนบัตร และเป็นแหล่งเงินกู้สุดท้าย",
            question: "หน่วยงานใดทำหน้าที่พิมพ์ธนบัตรและควบคุมปริมาณเงินของประเทศไทย?",
            options: ["ธนาคารแห่งประเทศไทย", "ธนาคารพาณิชย์ทุกแห่ง", "กระทรวงมหาดไทย"],
            correct: 0
          },
          {
            title: "4.2 ความเป็นอิสระของธนาคารกลาง",
            text: "ธนาคารกลางต้องมีความเป็นอิสระปราศจากการแทรกแซงทางการเมือง เพื่อสามารถดำเนินนโยบายการเงินระยะยาวเพื่อรักษาเสถียรภาพเศรษฐกิจได้อย่างมั่นคง",
            question: "ทำไมธนาคารกลางจึงต้องมีความเป็นอิสระจากนักการเมือง?",
            options: ["เพื่อให้รักษาเสถียรภาพเศรษฐกิจระยะยาวได้โดยไม่มีการแทรกแซง", "เพื่อให้พนักงานได้รับโบนัสสูง", "เพื่อยกเลิกการเก็บภาษี"],
            correct: 0
          }
        ];
      case 5:
        return [
          {
            title: "5.1 วงจรเศรษฐกิจ: ผู้ผลิต ผู้บริโภค และสถาบันการเงิน",
            text: "ผู้ผลิต ผู้บริโภค และสถาบันการเงินเชื่อมโยงกันเป็นวงจรเศรษฐกิจผ่านการหารายได้ รายจ่าย การออม และการลงทุน",
            question: "รายได้หลักของครัวเรือน (ผู้บริโภค) มาจากทางใด?",
            options: ["ค่าจ้าง เงินเดือน และผลตอบแทนจากการทำงาน", "การพิมพ์ธนบัตรเอง", "การกู้เงินต่างประเทศ"],
            correct: 0
          },
          {
            title: "5.2 ผลกระทบลูกโซ่ในระบบเศรษฐกิจ",
            text: "หากสถาบันการเงินไม่ปล่อยสินเชื่อหรือผู้บริโภคหยุดใช้จ่าย จะเกิดผลกระทบลูกโซ่ทำให้ผู้ผลิตขาดทุน ลดการจ้างงาน และเศรษฐกิจซบเซา",
            question: "หากผู้บริโภคหยุดใช้จ่าย จะส่งผลอย่างไรต่อผู้ผลิต?",
            options: ["ผู้ผลิตขายสินค้าไม่ได้และขาดทุน", "ผู้ผลิตจะมีกำไรเพิ่มขึ้น", "ไม่มีผลกระทบใดๆ"],
            correct: 0
          }
        ];
      default:
        return [];
    }
  };

  const chunks = getContentChunks();
  const currentChunk = chunks[contentStep];

  const handleAnswerMiniQuiz = (idx: number) => {
    setMiniQuizAnswer(idx);
    if (idx === currentChunk.correct) {
      setMiniQuizCorrect(true);
      playCorrectSound();
      speakText('ถูกต้องครับ เก่งมาก');
    } else {
      setMiniQuizCorrect(false);
      playWrongSound();
      speakText('ยังไม่ถูกต้องครับ ลองดูใหม่อีกครั้ง');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6 animate-fade-in">
      {/* Top Navigation & Title Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-full">
              หัวข้อที่ {topic.id} จาก 5
            </span>
            <span className="text-xs text-slate-500 font-medium">วิชาสังคมศึกษาฯ ส21103 (ม.1)</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">{topic.title}</h2>
        </div>

        <div className="flex items-center gap-2">
          {/* Flash Card Button */}
          <button
            onClick={() => setShowFlashCards(true)}
            className="px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-xs rounded-xl transition-colors cursor-pointer flex items-center gap-1.5 shadow-xs"
          >
            <Layers className="w-4 h-4" />
            <span>Flash Card</span>
          </button>

          <button
            onClick={onBackHome}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-colors cursor-pointer"
          >
            กลับหน้าหลัก
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex bg-slate-100 p-1.5 rounded-2xl">
        <button
          onClick={() => setActiveTab('content')}
          className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer flex items-center justify-center gap-2 ${
            activeTab === 'content' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>1. อ่านเนื้อหาบทเรียน</span>
        </button>

        <button
          onClick={() => setActiveTab('activity')}
          className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer flex items-center justify-center gap-2 ${
            activeTab === 'activity' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>2. กิจกรรมเชิงโต้ตอบ</span>
        </button>

        <button
          onClick={() => {
            if (!canTakeQuiz) {
              speakText('กรุณาศึกษาเนื้อหาและทำกิจกรรมให้ครบก่อนทำแบบทดสอบเก็บคะแนนครับ');
              alert('กรุณาศึกษาเนื้อหาและทำกิจกรรมในหัวข้อนี้ให้ครบถ้วนก่อนทำแบบทดสอบเก็บคะแนน');
              return;
            }
            setActiveTab('quiz');
          }}
          className={`flex-1 py-3 px-4 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer flex items-center justify-center gap-2 ${
            activeTab === 'quiz' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>3. แบบทดสอบเก็บคะแนน</span>
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'content' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-lg space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <span className="text-xs font-bold text-indigo-600 uppercase">
              ตอนที่ {contentStep + 1} จาก {chunks.length}
            </span>
            <button
              onClick={() => speakText(`${currentChunk.title}. ${currentChunk.text}`)}
              className="p-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl transition-colors flex items-center gap-1.5 text-xs font-bold cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              <span>ฟังเสียงบรรยาย</span>
            </button>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-black text-slate-900">{currentChunk.title}</h3>
            <p className="text-base text-slate-700 leading-relaxed bg-slate-50 p-5 rounded-2xl border border-slate-100">
              {currentChunk.text}
            </p>
          </div>

          {/* Formative Mini Quiz for this step */}
          <div className="p-5 bg-indigo-50/60 border border-indigo-100 rounded-2xl space-y-3">
            <div className="text-xs font-bold text-indigo-800 uppercase tracking-wider">
              💬 คำถามชวนคิดทดสอบความเข้าใจระหว่างเรียน
            </div>
            <p className="text-sm font-bold text-slate-800">{currentChunk.question}</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {currentChunk.options.map((opt, idx) => {
                let btnColor = 'bg-white border-slate-200 text-slate-800 hover:border-indigo-400';
                if (miniQuizAnswer !== null) {
                  if (idx === currentChunk.correct) btnColor = 'bg-emerald-100 border-emerald-500 text-emerald-900 font-bold';
                  else if (idx === miniQuizAnswer) btnColor = 'bg-rose-100 border-rose-500 text-rose-900';
                }
                return (
                  <button
                    key={idx}
                    onClick={() => handleAnswerMiniQuiz(idx)}
                    disabled={miniQuizAnswer !== null && miniQuizCorrect === true}
                    className={`p-3 rounded-xl border-2 text-xs text-left transition-all cursor-pointer ${btnColor}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {miniQuizCorrect === true && (
              <div className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> เยี่ยมมาก! คุณตอบถูกต้องแล้ว
              </div>
            )}
          </div>

          {/* Pagination */}
          <div className="flex justify-between pt-4 border-t border-slate-100">
            <button
              onClick={() => {
                if (contentStep > 0) {
                  setContentStep(prev => prev - 1);
                  setMiniQuizAnswer(null);
                  setMiniQuizCorrect(null);
                }
              }}
              disabled={contentStep === 0}
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs disabled:opacity-50 cursor-pointer flex items-center gap-1"
            >
              <ArrowLeft className="w-4 h-4" /> ก่อนหน้า
            </button>

            {contentStep < chunks.length - 1 ? (
              <button
                onClick={() => {
                  setContentStep(prev => prev + 1);
                  setMiniQuizAnswer(null);
                  setMiniQuizCorrect(null);
                  playCorrectSound();
                }}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md cursor-pointer flex items-center gap-1"
              >
                ถัดไป <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() => {
                  setActiveTab('activity');
                  playCorrectSound();
                }}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-xs shadow-md cursor-pointer flex items-center gap-1"
              >
                ไปทำกิจกรรมโต้ตอบ <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {activeTab === 'activity' && (
        <div>
          {topic.id === 1 && <Topic1Interactive onFinishActivity={() => setActivityPassed(true)} />}
          {topic.id === 2 && <Topic2Interactive onFinishActivity={() => setActivityPassed(true)} />}
          {topic.id === 3 && <Topic3Interactive onFinishActivity={() => setActivityPassed(true)} />}
          {topic.id === 4 && <Topic4Interactive onFinishActivity={() => setActivityPassed(true)} />}
          {topic.id === 5 && <Topic5Interactive onFinishActivity={() => setActivityPassed(true)} />}

          {activityPassed && (
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => {
                  if (!canTakeQuiz) {
                    alert('คุณสามารถทำแบบทดสอบเก็บคะแนนได้แล้ว!');
                  }
                  setActiveTab('quiz');
                }}
                className="py-3 px-6 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 text-white font-bold text-sm shadow-md cursor-pointer flex items-center gap-2"
              >
                <span>ไปยังแบบทดสอบเก็บคะแนน (5 ข้อ)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {activeTab === 'quiz' && (
        <GradedQuiz
          topicTitle={topic.title}
          questions={topic.quiz}
          onCompleteQuiz={(score) => {
            setQuizScore(score);
            onFinishQuiz(topic.id, score);
            setShowScoreModal(true);
          }}
          onBackToLesson={() => setActiveTab('content')}
        />
      )}

      {/* Flash Card Modal */}
      {showFlashCards && (
        <FlashCardModal
          topicTitle={topic.title}
          flashcards={topic.flashcards}
          onClose={() => setShowFlashCards(false)}
        />
      )}

      {/* Score Summary Card Modal */}
      {showScoreModal && (
        <ScoreCardModal
          student={student}
          topicTitle={topic.title}
          score={quizScore}
          totalQuestions={topic.quiz.length}
          onReturnHome={onBackHome}
        />
      )}
    </div>
  );
};
