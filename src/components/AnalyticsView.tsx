import React from 'react';
import { useVending } from '../context/VendingContext';
import { PAD_TYPE_META } from '../data/mockData';
import {
  BarChart3,
  DollarSign,
  TrendingUp,
  CreditCard,
  Building,
  Package,
  Layers,
  Sparkles,
} from 'lucide-react';

export const AnalyticsView: React.FC = () => {
  const { machines, transactions, totalSystemStats } = useVending();

  // Aggregate by pad type
  const padTypeCounts: Record<string, { count: number; revenue: number }> = {
    winged_regular: { count: 0, revenue: 0 },
    night_heavy: { count: 0, revenue: 0 },
    ultra_slim: { count: 0, revenue: 0 },
    panty_liner: { count: 0, revenue: 0 },
  };

  transactions.forEach((tx) => {
    if (padTypeCounts[tx.padType]) {
      padTypeCounts[tx.padType].count += 1;
      padTypeCounts[tx.padType].revenue += tx.amount;
    }
  });

  // Aggregate by payment method
  const paymentCounts = {
    coin: transactions.filter((t) => t.paymentMethod === 'coin').length,
    qr_promptpay: transactions.filter((t) => t.paymentMethod === 'qr_promptpay').length,
    student_card: transactions.filter((t) => t.paymentMethod === 'student_card').length,
  };

  const totalTxCount = transactions.length || 1;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <BarChart3 className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              สถิติและรายงานสรุปการใช้งาน (Campus Analytics)
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            วิเคราะห์แนวโน้มการใช้งาน รายได้แยกตามอาคาร และประเภทผ้าอนามัยยอดนิยมสำหรับวางแผนสั่งซื้อ
          </p>
        </div>

        <div className="text-right">
          <span className="text-xs text-slate-500 block">ยอดรวมทั้งระบบ</span>
          <span className="text-xl font-extrabold text-slate-900">
            ฿{totalSystemStats.totalRevenue.toLocaleString()} ({totalSystemStats.totalDispenses} ชิ้น)
          </span>
        </div>
      </div>

      {/* Grid 1: Popular Pad Types & Payment breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Popular Pad Types */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Package className="w-4 h-4 text-rose-500" />
              <span>รุ่นและชนิดผ้าอนามัยยอดนิยม</span>
            </h3>
            <span className="text-xs text-slate-500">สัดส่วนการจำหน่าย</span>
          </div>

          <div className="space-y-3">
            {Object.entries(padTypeCounts).map(([typeKey, data]) => {
              const meta = PAD_TYPE_META[typeKey];
              const pct = Math.round((data.count / totalTxCount) * 100);

              return (
                <div key={typeKey} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="text-base">{meta.iconEmoji}</span>
                      <span className="font-semibold text-slate-800">{meta.label}</span>
                    </div>
                    <div className="text-right">
                      <span className="font-bold text-slate-900">฿{data.revenue.toLocaleString()}</span>
                      <span className="text-slate-400 text-[11px] ml-1.5">({data.count} ชิ้น)</span>
                    </div>
                  </div>

                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-rose-500 rounded-full transition-all"
                      style={{ width: `${Math.max(10, pct)}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Payment Channels Distribution */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-indigo-500" />
              <span>สัดส่วนช่องทางการชำระเงิน</span>
            </h3>
            <span className="text-xs text-slate-500">พฤติกรรมการจ่ายเงิน</span>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="bg-amber-50 rounded-xl p-4 border border-amber-100 text-center">
              <span className="text-xs text-amber-800 font-semibold block">🪙 หยอดเหรียญ</span>
              <span className="text-2xl font-extrabold text-amber-900 my-1 block">
                {Math.round((paymentCounts.coin / totalTxCount) * 100)}%
              </span>
              <span className="text-[11px] text-amber-700">{paymentCounts.coin} ครั้ง</span>
            </div>

            <div className="bg-indigo-50 rounded-xl p-4 border border-indigo-100 text-center">
              <span className="text-xs text-indigo-800 font-semibold block">📱 QR PromptPay</span>
              <span className="text-2xl font-extrabold text-indigo-900 my-1 block">
                {Math.round((paymentCounts.qr_promptpay / totalTxCount) * 100)}%
              </span>
              <span className="text-[11px] text-indigo-700">{paymentCounts.qr_promptpay} ครั้ง</span>
            </div>

            <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-100 text-center">
              <span className="text-xs text-emerald-800 font-semibold block">🎓 บัตร นศ. ฟรี</span>
              <span className="text-2xl font-extrabold text-emerald-900 my-1 block">
                {Math.round((paymentCounts.student_card / totalTxCount) * 100)}%
              </span>
              <span className="text-[11px] text-emerald-700">{paymentCounts.student_card} ครั้ง</span>
            </div>
          </div>

          <div className="bg-slate-50 rounded-xl p-3 text-xs text-slate-600 border border-slate-200">
            💡 <strong>ข้อเสนอแนะ:</strong> นักศึกษามากกว่า 50% เลือกสแกน QR PromptPay และบัตรนักศึกษา ช่วยลดภาระการเก็บเหรียญของฝ่ายการเงินได้เป็นอย่างดี
          </div>
        </div>
      </div>

      {/* Building Performance Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-800 flex items-center justify-between">
          <span>สถิติรายได้และปริมาณการจ่ายแยกตามจุดติดตั้งในวิทยาลัย</span>
          <span className="text-slate-500 font-normal">เรียงตามยอดสะสม</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50/50 border-b border-slate-200 text-[11px] font-semibold text-slate-500">
              <tr>
                <th className="py-3 px-4">รหัสตู้</th>
                <th className="py-3 px-4">ชื่ออาคาร / ชั้น</th>
                <th className="py-3 px-4">ยอดสะสมรวม (บาท)</th>
                <th className="py-3 px-4">จำนวนครั้งที่จ่าย</th>
                <th className="py-3 px-4">รายได้วันนี้</th>
                <th className="py-3 px-4">เหรียญในกล่อง</th>
                <th className="py-3 px-4">สถานะตู้</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {machines
                .slice()
                .sort((a, b) => b.totalRevenue - a.totalRevenue)
                .map((m) => (
                  <tr key={m.id} className="hover:bg-slate-50">
                    <td className="py-3 px-4 font-bold text-slate-900 font-mono">{m.id}</td>
                    <td className="py-3 px-4">
                      <span className="font-semibold text-slate-800">{m.name}</span>
                      <span className="text-[11px] text-slate-400 block">{m.locationDetail}</span>
                    </td>
                    <td className="py-3 px-4 font-extrabold text-emerald-700 text-sm">
                      ฿{m.totalRevenue.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 font-semibold text-slate-800">
                      {m.totalDispenseCount.toLocaleString()} ครั้ง
                    </td>
                    <td className="py-3 px-4 text-emerald-600 font-medium">+฿{m.todayRevenue}</td>
                    <td className="py-3 px-4 text-amber-700 font-medium">฿{m.coinBoxAmount} ({m.coinBoxLevelPercent}%)</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                          m.status === 'online'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {m.status === 'online' ? 'ปกติ' : 'เฝ้าระวัง'}
                      </span>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
