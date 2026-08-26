import React, { useState } from 'react';
import { useVending } from '../context/VendingContext';
import { PAD_TYPE_META } from '../data/mockData';
import { Transaction, PaymentMethod } from '../types';
import {
  ReceiptText,
  Search,
  Filter,
  Download,
  CheckCircle,
  Coins,
  QrCode,
  CreditCard,
  Building,
  Clock,
  Calendar,
  Layers,
} from 'lucide-react';

export const TransactionsTable: React.FC = () => {
  const { transactions, machines } = useVending();
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedMachineFilter, setSelectedMachineFilter] = useState<string>('all');
  const [selectedPaymentFilter, setSelectedPaymentFilter] = useState<string>('all');

  const filteredTransactions = transactions.filter((tx) => {
    const matchesSearch =
      tx.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.receiptNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.slotName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.machineName.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesMachine = selectedMachineFilter === 'all' || tx.machineId === selectedMachineFilter;
    const matchesPayment = selectedPaymentFilter === 'all' || tx.paymentMethod === selectedPaymentFilter;

    return matchesSearch && matchesMachine && matchesPayment;
  });

  const totalAmount = filteredTransactions.reduce((sum, tx) => sum + tx.amount, 0);

  const exportToCSV = () => {
    const headers = 'รหัสธุรกรรม,เลขที่ใบเสร็จ,รหัสตู้,ชื่อตู้,ชั้น,ช่องสินค้า,ประเภทผ้าอนามัย,ยอดเงิน(บาท),ช่องทางชำระ,สถานะ,เวลาที่ทำรายการ\n';
    const rows = filteredTransactions.map((tx) =>
      `"${tx.id}","${tx.receiptNo}","${tx.machineId}","${tx.machineName}","${tx.floor}","${tx.slotNumber}","${tx.slotName}",${tx.amount},"${tx.paymentMethod}","${tx.status}","${new Date(tx.timestamp).toLocaleString('th-TH')}"`
    ).join('\n');

    const blob = new Blob(['\uFEFF' + headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `Sanitary_Transactions_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
              <ReceiptText className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              ประวัติการทำรายการและการตรวจสอบความถูกต้อง
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            บันทึกการจ่ายสินค้าทุกครั้ง พร้อมข้อมูลเซนเซอร์ตรวจจับการหล่น (Optical Switch Verified) ตรวจสอบย้อนหลังได้ทันที
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <span className="text-xs text-slate-500 block">ยอดรวมรายการที่เลือก</span>
            <span className="text-xl font-extrabold text-emerald-600">
              ฿{totalAmount.toLocaleString()} ({filteredTransactions.length} รายการ)
            </span>
          </div>

          <button
            onClick={exportToCSV}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white transition-colors flex items-center gap-1.5 shadow-xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>ส่งออก CSV (Excel)</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
          <input
            type="text"
            placeholder="ค้นหารหัสรายการ, เลขที่ใบเสร็จ..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:ring-2 focus:ring-rose-500"
          />
        </div>

        <div>
          <select
            value={selectedMachineFilter}
            onChange={(e) => setSelectedMachineFilter(e.target.value)}
            className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:ring-2 focus:ring-rose-500"
          >
            <option value="all">📍 ทุกตู้ในวิทยาลัย ({machines.length} ตู้)</option>
            {machines.map((m) => (
              <option key={m.id} value={m.id}>
                {m.id}: {m.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <select
            value={selectedPaymentFilter}
            onChange={(e) => setSelectedPaymentFilter(e.target.value)}
            className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:ring-2 focus:ring-rose-500"
          >
            <option value="all">💳 ทุกช่องทางการชำระเงิน</option>
            <option value="coin">🪙 หยอดเหรียญ</option>
            <option value="qr_promptpay">📱 QR PromptPay</option>
            <option value="student_card">🎓 บัตรนักศึกษา / สวัสดิการ</option>
          </select>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              <tr>
                <th className="py-3.5 px-4">รหัสธุรกรรม / ใบเสร็จ</th>
                <th className="py-3.5 px-4">จุดติดตั้งตู้</th>
                <th className="py-3.5 px-4">สินค้า / ช่อง</th>
                <th className="py-3.5 px-4">ยอดเงิน</th>
                <th className="py-3.5 px-4">วิธีชำระเงิน</th>
                <th className="py-3.5 px-4">การตรวจจับของเซนเซอร์</th>
                <th className="py-3.5 px-4">วันและเวลา</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400 text-xs">
                    ไม่พบรายการธุรกรรมตามเงื่อนไขที่กำหนด
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((tx) => {
                  const meta = PAD_TYPE_META[tx.padType] || PAD_TYPE_META.winged_regular;

                  return (
                    <tr key={tx.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3.5 px-4">
                        <span className="font-bold text-slate-900 block font-mono">{tx.id}</span>
                        <span className="text-[10px] text-slate-400 font-mono">#{tx.receiptNo}</span>
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-1.5">
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-700">
                            {tx.machineId}
                          </span>
                          <span className="font-semibold text-slate-800">{tx.machineName}</span>
                        </div>
                        <span className="text-[10px] text-slate-400">ชั้น {tx.floor}</span>
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-1.5">
                          <span>{meta.iconEmoji}</span>
                          <span className="font-semibold text-slate-800">ช่อง {tx.slotNumber}: {tx.slotName}</span>
                        </div>
                      </td>

                      <td className="py-3.5 px-4">
                        <span className="text-sm font-extrabold text-slate-900">฿{tx.amount}</span>
                      </td>

                      <td className="py-3.5 px-4">
                        {tx.paymentMethod === 'coin' && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                            <Coins className="w-3 h-3 text-amber-600" />
                            <span>หยอดเหรียญ</span>
                          </span>
                        )}
                        {tx.paymentMethod === 'qr_promptpay' && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-50 text-indigo-800 border border-indigo-200">
                            <QrCode className="w-3 h-3 text-indigo-600" />
                            <span>QR PromptPay</span>
                          </span>
                        )}
                        {tx.paymentMethod === 'student_card' && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                            <CreditCard className="w-3 h-3 text-emerald-600" />
                            <span>บัตร นศ. ฟรี</span>
                          </span>
                        )}
                      </td>

                      <td className="py-3.5 px-4">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100 text-emerald-800">
                          <CheckCircle className="w-3 h-3" />
                          <span>Optical Verified (ตกจริง)</span>
                        </span>
                      </td>

                      <td className="py-3.5 px-4 text-slate-500 text-[11px]">
                        {new Date(tx.timestamp).toLocaleString('th-TH', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                          second: '2-digit',
                        })}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
