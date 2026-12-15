import React, { useState } from 'react';
import { Banknote, ShieldAlert, Sliders, CheckCircle2, Award, Sparkles, AlertTriangle } from 'lucide-react';
import { playCorrectSound, playWrongSound, speakText } from '../utils/sound';

interface Topic4Props {
  onFinishActivity: () => void;
}

export const Topic4Interactive: React.FC<Topic4Props> = ({ onFinishActivity }) => {
  const [moneySupply, setMoneySupply] = useState(50);
  const [interestRate, setInterestRate] = useState(50);
  const [stabilityScore, setStabilityScore] = useState(70);
  const [crisisResolved, setCrisisResolved] = useState(false);

  const handleAdjustPolicy = (ms: number, ir: number) => {
    setMoneySupply(ms);
    setInterestRate(ir);
    // Ideal stability calculation
    const stability = Math.max(20, Math.min(100, 100 - Math.abs(ms - 50) - Math.abs(ir - 50)));
    setStabilityScore(stability);

    if (stability >= 75) {
      setCrisisResolved(true);
      playCorrectSound();
      speakText('ยอดเยี่ยมมากครับ ปรับนโยบายการเงินได้สมดุล เสถียรภาพเศรษฐกิจมั่นคง');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-gradient-to-r from-amber-900 to-indigo-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold text-amber-200 mb-3">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>กิจกรรมโต้ตอบ: Central Bank Control Room (Crisis Simulator)</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-black mb-2">
          ห้องควบคุมนโยบายการเงิน ธนาคารแห่งประเทศไทย (ธปท.)
        </h3>
        <p className="text-sm text-amber-200 leading-relaxed">
          สถานการณ์จำลอง: เกิดภาวะเงินเฟ้อสูงในประเทศ ให้นักเรียนปรับสไลเดอร์ควบคุมปริมาณเงินและอัตราดอกเบี้ยนโยบายเพื่อรักษาสถียรภาพเศรษฐกิจ
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-lg space-y-6">
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="text-xs text-amber-900 leading-relaxed">
            <span className="font-bold block mb-0.5">ประกาศสถานการณ์วิกฤตเศรษฐกิจ:</span>
            ราคาสินค้าอุปโภคบริโภคปรับตัวสูงขึ้นอย่างรวดเร็ว (เงินเฟ้อ) ธนาคารกลางต้องใช้นโยบายการเงินเข้มงวดเพื่อควบคุมปริมาณเงินและรักษาเสถียรภาพของชาติ
          </div>
        </div>

        <div className="space-y-5">
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-slate-800">
              <span>ปรับลด/เพิ่ม ปริมาณเงินในระบบ (Money Supply)</span>
              <span className="text-indigo-600">{moneySupply}%</span>
            </div>
            <input
              type="range"
              min="10"
              max="90"
              value={moneySupply}
              onChange={(e) => handleAdjustPolicy(Number(e.target.value), interestRate)}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-slate-800">
              <span>ปรับอัตราดอกเบี้ยนโยบาย (Interest Rate)</span>
              <span className="text-indigo-600">{interestRate}%</span>
            </div>
            <input
              type="range"
              min="10"
              max="90"
              value={interestRate}
              onChange={(e) => handleAdjustPolicy(moneySupply, Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
          </div>
        </div>

        {/* Stability Gauge */}
        <div className="p-5 bg-slate-50 border border-slate-200 rounded-2xl space-y-3 text-center">
          <span className="text-xs font-bold text-slate-600 uppercase">ดัชนีเสถียรภาพเศรษฐกิจ (Stability Gauge)</span>
          <div className="text-3xl font-black text-indigo-600">{stabilityScore}%</div>
          <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
            <div
              className={`h-3 rounded-full transition-all duration-300 ${
                stabilityScore >= 75 ? 'bg-emerald-500' : 'bg-amber-500'
              }`}
              style={{ width: `${stabilityScore}%` }}
            />
          </div>
          <p className="text-xs text-slate-600">
            {stabilityScore >= 75
              ? '✨ ยอดเยี่ยม! เศรษฐกิจมีเสถียรภาพมั่นคง เงินเฟ้อถูกควบคุมได้เรียบร้อย'
              : '⚠️ ยังไม่สมดุล ลองปรับสไลเดอร์ให้อยู่ในระดับกลางๆ (ใกล้ 50%) เพื่อเสถียรภาพที่ดีครับ'}
          </p>
        </div>

        {crisisResolved && (
          <div className="flex justify-end pt-2">
            <button
              onClick={() => {
                playCorrectSound();
                onFinishActivity();
              }}
              className="py-3 px-6 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-sm shadow-md transition-all cursor-pointer flex items-center gap-2"
            >
              <span>ผ่านกิจกรรมห้องควบคุมนโยบายการเงินแล้ว</span>
              <CheckCircle2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
