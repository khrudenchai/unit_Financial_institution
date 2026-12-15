import React, { useState } from 'react';
import { RefreshCw, Factory, Users, Landmark, CheckCircle2, Award, Sparkles } from 'lucide-react';
import { playCorrectSound, playWrongSound, speakText } from '../utils/sound';

interface Topic5Props {
  onFinishActivity: () => void;
}

export const Topic5Interactive: React.FC<Topic5Props> = ({ onFinishActivity }) => {
  const [consumerSpending, setConsumerSpending] = useState(true);
  const [bankCredit, setBankCredit] = useState(true);
  const [completed, setCompleted] = useState(false);

  const handleToggleConsumer = () => {
    const next = !consumerSpending;
    setConsumerSpending(next);
    playCorrectSound();
    speakText(next ? 'ผู้บริโภคใช้จ่ายปกติ วงจรเศรษฐกิจหมุนเวียนคล่องตัว' : 'ผู้บริโภคหยุดใช้จ่าย เกิดภาวะฝืดเคืองในระบบ');
  };

  const handleToggleCredit = () => {
    const next = !bankCredit;
    setBankCredit(next);
    playCorrectSound();
    speakText(next ? 'สถาบันการเงินปล่อยสินเชื่อปกติ ผู้ผลิตขยายกิจการได้' : 'สถาบันการเงินหยุดปล่อยสินเชื่อ ผู้ผลิตขาดทุน');
  };

  const isHealthy = consumerSpending && bankCredit;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-gradient-to-r from-violet-900 to-indigo-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold text-violet-200 mb-3">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>กิจกรรมโต้ตอบ: Dynamic Economic Cycle & Domino Simulation</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-black mb-2">
          จำลองวงจรเศรษฐกิจระหว่าง ผู้ผลิต ผู้บริโภค และสถาบันการเงิน
        </h3>
        <p className="text-sm text-violet-200 leading-relaxed">
          ทดลองเปิด/ปิดพฤติกรรมการใช้จ่ายและการปล่อยสินเชื่อ เพื่อดูผลกระทบลูกโซ่ (Domino Effect) ที่เกิดขึ้นในระบบเศรษฐกิจ
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-lg space-y-6">
        {/* Economic Cycle Nodes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 bg-indigo-50 border-2 border-indigo-200 rounded-2xl text-center space-y-2">
            <Users className="w-8 h-8 text-indigo-600 mx-auto" />
            <h4 className="font-bold text-slate-900">ผู้บริโภค (ครัวเรือน)</h4>
            <div className="pt-2">
              <button
                onClick={handleToggleConsumer}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  consumerSpending ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
                }`}
              >
                {consumerSpending ? '🟢 ใช้จ่ายปกติ' : '🔴 หยุดใช้จ่าย'}
              </button>
            </div>
          </div>

          <div className="p-5 bg-violet-50 border-2 border-violet-200 rounded-2xl text-center space-y-2">
            <Landmark className="w-8 h-8 text-violet-600 mx-auto" />
            <h4 className="font-bold text-slate-900">สถาบันการเงิน</h4>
            <div className="pt-2">
              <button
                onClick={handleToggleCredit}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  bankCredit ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
                }`}
              >
                {bankCredit ? '🟢 ปล่อยสินเชื่อ' : '🔴 หยุดปล่อยสินเชื่อ'}
              </button>
            </div>
          </div>

          <div className="p-5 bg-amber-50 border-2 border-amber-200 rounded-2xl text-center space-y-2">
            <Factory className="w-8 h-8 text-amber-600 mx-auto" />
            <h4 className="font-bold text-slate-900">ผู้ผลิต (ภาคธุรกิจ)</h4>
            <div className="pt-2">
              <span className={`inline-block px-3 py-1.5 rounded-xl text-xs font-bold ${
                isHealthy ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
              }`}>
                {isHealthy ? '📈 ขยายกิจการเติบโต' : '📉 ขาดทุน / ลดการจ้างงาน'}
              </span>
            </div>
          </div>
        </div>

        {/* Status Box */}
        <div className={`p-5 rounded-2xl border ${
          isHealthy ? 'bg-emerald-50 border-emerald-200 text-emerald-950' : 'bg-rose-50 border-rose-200 text-rose-950'
        }`}>
          <h5 className="font-bold text-sm mb-1">ผลลัพธ์จำลองระบบเศรษฐกิจ:</h5>
          <p className="text-xs leading-relaxed">
            {isHealthy
              ? '✨ วงจรเศรษฐกิจหมุนเวียนอย่างราบรื่น ผู้บริโภคมีรายได้ใช้จ่าย สถาบันการเงินระดมเงินออมและปล่อยสินเชื่อให้ผู้ผลิตขยายกิจการ จ้างงานเพิ่มขึ้น'
              : '⚠️ เกิดผลกระทบลูกโซ่ (Domino Effect)! เมื่อภาคส่วนใดส่วนหนึ่งชะงักงัน จะส่งผลให้ธุรกิจขาดทุน ประชาชนขาดรายได้ และเศรษฐกิจซบเซา'}
          </p>
        </div>

        {!completed && (
          <div className="flex justify-end pt-2">
            <button
              onClick={() => {
                setCompleted(true);
                playCorrectSound();
                speakText('เยี่ยมมากครับ ทำกิจกรรมวงจรเศรษฐกิจสำเร็จแล้ว');
                onFinishActivity();
              }}
              className="py-3 px-6 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-sm shadow-md transition-all cursor-pointer flex items-center gap-2"
            >
              <span>ผ่านกิจกรรมวงจรเศรษฐกิจเรียบร้อย</span>
              <CheckCircle2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
