import React, { useState } from 'react';
import { useVending } from '../context/VendingContext';
import { VendingMachine } from '../types';
import { X, HelpCircle, CheckCircle2, MessageSquare, Send } from 'lucide-react';

interface ReportIssueModalProps {
  machine: VendingMachine;
  onClose: () => void;
}

export const ReportIssueModal: React.FC<ReportIssueModalProps> = ({ machine, onClose }) => {
  const { reportIssue } = useVending();

  const [category, setCategory] = useState<'pad_out' | 'coin_stuck' | 'no_drop' | 'wrong_change' | 'qr_error' | 'other'>('pad_out');
  const [description, setDescription] = useState<string>('');
  const [contact, setContact] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;

    reportIssue({
      machineId: machine.id,
      machineName: machine.name,
      reporterRole: 'student',
      reporterContact: contact || 'นักศึกษา (ไม่ระบุตัวตน)',
      category,
      description,
    });

    setIsSubmitted(true);
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in-50">
      <div className="bg-white rounded-3xl max-w-lg w-full border border-slate-200 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-6 bg-slate-900 text-white flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center border border-rose-400/30">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">แจ้งปัญหาตู้ / ขอเติมสินค้า</h3>
              <p className="text-xs text-slate-400">จุดติดตั้ง: {machine.name} ({machine.buildingName})</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSubmitted ? (
          <div className="p-10 text-center space-y-3">
            <CheckCircle2 className="w-14 h-14 text-emerald-500 mx-auto" />
            <h4 className="text-base font-bold text-slate-900">ส่งเรื่องแจ้งเรียบร้อยแล้ว</h4>
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              ข้อมูลถูกส่งตรงไปยังเจ้าหน้าที่ฝ่ายอาคารและแดชบอร์ดซ่อมบำรุงแล้ว ขอบคุณที่ช่วยแจ้งค่ะ
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">ประเภทเรื่องที่แจ้ง:</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:ring-2 focus:ring-rose-500 font-medium"
              >
                <option value="pad_out">🌸 สินค้าหมด / อยากให้มาเติมด่วน</option>
                <option value="coin_stuck">🪙 เหรียญติด / เครื่องไม่ยอมรับเหรียญ</option>
                <option value="no_drop">📦 หยอดเงิน/สแกนแล้ว สินค้าไม่หล่นลงช่อง</option>
                <option value="qr_error">📱 สแกน QR แล้วระบบขึ้นผิดพลาด</option>
                <option value="wrong_change">💵 ทอนเงินไม่ครบ</option>
                <option value="other">💬 ข้อเสนอแนะอื่นๆ / แนะนำยี่ห้อผ้าอนามัย</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">รายละเอียดเพิ่มเติม:</label>
              <textarea
                required
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="เช่น ช่อง 2 แบบกลางคืนหมดแล้วค่ะ, อยากให้เพิ่มแบบแผ่นบาง 0.1 ซม."
                className="w-full p-3 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:ring-2 focus:ring-rose-500 placeholder-slate-400"
              ></textarea>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">
                อีเมล / รหัสนักศึกษา หรือเบอร์ติดต่อกลับ (ไม่บังคับ):
              </label>
              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="เช่น 6612001@college.ac.th หรือ 081-xxx-xxxx"
                className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl text-slate-800 focus:ring-2 focus:ring-rose-500 placeholder-slate-400"
              />
            </div>

            <div className="pt-2 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
              >
                ยกเลิก
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-500 text-white transition-colors flex items-center gap-1.5 shadow-xs"
              >
                <Send className="w-3.5 h-3.5" />
                <span>ส่งข้อมูลแจ้งเจ้าหน้าที่</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
