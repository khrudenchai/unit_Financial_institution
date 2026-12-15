import React, { useState } from 'react';
import { ArrowRightLeft, ShieldCheck, Zap, CheckCircle2, AlertCircle, Sparkles, Volume2 } from 'lucide-react';
import { playCorrectSound, playWrongSound, speakText } from '../utils/sound';

interface Topic1Props {
  onFinishActivity: () => void;
}

export const Topic1Interactive: React.FC<Topic1Props> = ({ onFinishActivity }) => {
  const [step, setStep] = useState(1);
  const [selectedSavers, setSelectedSavers] = useState(false);
  const [selectedBorrowers, setSelectedBorrowers] = useState(false);
  const [intermediaryConnected, setIntermediaryConnected] = useState(false);
  const [riskAbsorbed, setRiskAbsorbed] = useState(false);
  const [liquidityLevel, setLiquidityLevel] = useState(30);
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const [activityCompleted, setActivityCompleted] = useState(false);

  const handleConnectIntermediary = () => {
    playCorrectSound();
    setIntermediaryConnected(true);
    setFeedbackMsg('เยี่ยมมาก! สถาบันการเงินทำหน้าที่เป็นตัวกลางเชื่อมโยงระหว่างผู้ออมและผู้กู้ยืมสำเร็จ');
    speakText('เยี่ยมมากครับ สถาบันการเงินเป็นสะพานเชื่อมเงินทุนสำเร็จ');
  };

  const handleToggleRisk = () => {
    const next = !riskAbsorbed;
    setRiskAbsorbed(next);
    if (next) {
      playCorrectSound();
      setFeedbackMsg('เปิดโหมดรับความเสี่ยง (Risk Absorber): สถาบันการเงินช่วยรับภาระหนี้เสียแทนผู้ออม ทำให้ผู้ออมอุ่นใจ');
      speakText('เปิดโหมดรับความเสี่ยงแล้ว สถาบันการเงินรับความเสี่ยงแทนผู้ออมครับ');
    } else {
      setFeedbackMsg('ปิดโหมดรับความเสี่ยง');
    }
  };

  const handleBoostLiquidity = () => {
    const next = Math.min(100, liquidityLevel + 35);
    setLiquidityLevel(next);
    playCorrectSound();
    speakText(`เพิ่มสภาพคล่องสำเร็จ ระดับสภาพคล่องอยู่ที่ ${next} เปอร์เซ็นต์`);
  };

  const handleComplete = () => {
    setActivityCompleted(true);
    playCorrectSound();
    speakText('ยอดเยี่ยมมากครับ คุณทำกิจกรรมหัวข้อที่หนึ่งสำเร็จแล้ว');
    onFinishActivity();
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Activity Intro Box */}
      <div className="bg-gradient-to-r from-indigo-900 to-violet-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold text-indigo-200 mb-3">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>กิจกรรมโต้ตอบ: Interactive Flow & Risk Simulator Dashboard</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black mb-2">
            จำลองบทบาทสถาบันการเงิน: ตัวกลาง ผู้รับความเสี่ยง และผู้สร้างสภาพคล่อง
          </h3>
          <p className="text-sm text-indigo-200 leading-relaxed max-w-2xl">
            ให้นักเรียนทดลองเชื่อมโยงสายธารทางการเงิน เปิดโหมดรับความเสี่ยง และเพิ่มระดับสภาพคล่อง เพื่อเรียนรู้กลไกการทำงานของสถาบันการเงินในระบบเศรษฐกิจ
          </p>
        </div>
      </div>

      {/* Interactive Simulation Dashboard */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-lg space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          {/* Savers Node */}
          <div className="p-5 bg-indigo-50 border-2 border-indigo-200 rounded-2xl text-center space-y-2">
            <div className="w-12 h-12 bg-indigo-600 text-white rounded-2xl mx-auto flex items-center justify-center font-bold">
              👥
            </div>
            <h4 className="font-bold text-slate-900">ผู้ออม / ครัวเรือน</h4>
            <p className="text-xs text-slate-600">มีเงินออมส่วนเกิน ต้องการฝากเงินเพื่อรับผลตอบแทนดอกเบี้ย</p>
          </div>

          {/* Center Financial Institution Node */}
          <div className={`p-5 border-2 rounded-2xl text-center space-y-3 transition-all ${
            intermediaryConnected ? 'bg-emerald-50 border-emerald-500 shadow-md' : 'bg-slate-50 border-slate-300 border-dashed'
          }`}>
            <div className={`w-14 h-14 rounded-2xl mx-auto flex items-center justify-center font-bold text-white shadow-md ${
              intermediaryConnected ? 'bg-emerald-600' : 'bg-indigo-600'
            }`}>
              <ArrowRightLeft className="w-7 h-7" />
            </div>
            <h4 className="font-bold text-slate-900">สถาบันการเงิน</h4>
            <p className="text-xs text-slate-600">
              {intermediaryConnected ? 'เชื่อมโยงสายธารเงินทุนสำเร็จแล้ว!' : 'ยังไม่ได้เชื่อมโยงระบบ'}
            </p>
            {!intermediaryConnected && (
              <button
                onClick={handleConnectIntermediary}
                className="w-full py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all cursor-pointer"
              >
                เชื่อมสายธารการเงิน
              </button>
            )}
          </div>

          {/* Borrowers Node */}
          <div className="p-5 bg-violet-50 border-2 border-violet-200 rounded-2xl text-center space-y-2">
            <div className="w-12 h-12 bg-violet-600 text-white rounded-2xl mx-auto flex items-center justify-center font-bold">
              🏭
            </div>
            <h4 className="font-bold text-slate-900">ผู้กู้ยืม / ผู้ผลิต</h4>
            <p className="text-xs text-slate-600">ต้องการเงินทุนไปซื้อเครื่องจักรและขยายธุรกิจผลิตสินค้า</p>
          </div>
        </div>

        {/* Risk Absorber & Liquidity Controls */}
        {intermediaryConnected && (
          <div className="p-5 bg-slate-50 border border-slate-200 rounded-2xl space-y-4 animate-fade-in">
            <h5 className="font-bold text-slate-800 text-sm flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-indigo-600" />
              <span>ระบบบริหารจัดการความเสี่ยงและสภาพคล่อง</span>
            </h5>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-white border border-slate-200 rounded-xl flex items-center justify-between">
                <div>
                  <span className="font-bold text-xs text-slate-800 block">โหมดรับความเสี่ยง (Risk Absorber)</span>
                  <span className="text-[11px] text-slate-500">รับภาระหนี้เสียแทนผู้ออม</span>
                </div>
                <button
                  onClick={handleToggleRisk}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    riskAbsorbed ? 'bg-emerald-600 text-white shadow-xs' : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {riskAbsorbed ? 'เปิดใช้งานอยู่' : 'ปิดใช้งาน'}
                </button>
              </div>

              <div className="p-4 bg-white border border-slate-200 rounded-xl space-y-2">
                <div className="flex justify-between text-xs font-bold text-slate-800">
                  <span>แถบวัดสภาพคล่อง (Liquidity Meter)</span>
                  <span className="text-indigo-600">{liquidityLevel}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-indigo-500 to-violet-600 h-2.5 rounded-full transition-all duration-500"
                    style={{ width: `${liquidityLevel}%` }}
                  />
                </div>
                <button
                  onClick={handleBoostLiquidity}
                  className="w-full py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-xs rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1"
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>ออกตราสาร/ค้ำประกันเพิ่มสภาพคล่อง</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {feedbackMsg && (
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-xs font-semibold text-emerald-900 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{feedbackMsg}</span>
          </div>
        )}

        {intermediaryConnected && !activityCompleted && (
          <div className="flex justify-end pt-2">
            <button
              onClick={handleComplete}
              className="py-3 px-6 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-sm shadow-md transition-all cursor-pointer flex items-center gap-2"
            >
              <span>ผ่านกิจกรรมหัวข้อที่ 1 เรียบร้อย</span>
              <CheckCircle2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
