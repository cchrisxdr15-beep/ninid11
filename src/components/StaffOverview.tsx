import React, { useState } from 'react';
import { useVending } from '../context/VendingContext';
import { PAD_TYPE_META } from '../data/mockData';
import { VendingMachine, AlertType } from '../types';
import {
  Activity,
  DollarSign,
  Package,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Coins,
  RefreshCw,
  SlidersHorizontal,
  Wrench,
  Thermometer,
  Droplets,
  Wifi,
  Zap,
  Clock,
  ArrowUpRight,
  TrendingUp,
  PlusCircle,
  Eye,
  FileText,
  AlertOctagon,
  Sparkles,
} from 'lucide-react';

interface StaffOverviewProps {
  onInspectMachine: (machine: VendingMachine) => void;
  onOpenSimulator: (machineId: string) => void;
}

export const StaffOverview: React.FC<StaffOverviewProps> = ({
  onInspectMachine,
  onOpenSimulator,
}) => {
  const {
    machines,
    totalSystemStats,
    refillAllSlots,
    emptyCoinBox,
    triggerAnomaly,
    resetToDefaultData,
    setActiveTab,
  } = useVending();

  const [staffName, setStaffName] = useState<string>('นายสมชาย สุขเกษม (เจ้าหน้าที่ฝ่ายอาคาร)');
  const [selectedMachineForAnomaly, setSelectedMachineForAnomaly] = useState<string>(machines[0]?.id || 'SM-01');
  const [actionSuccessMsg, setActionSuccessMsg] = useState<string | null>(null);

  const handleQuickRefill = (machineId: string, machineName: string) => {
    refillAllSlots(machineId, staffName);
    setActionSuccessMsg(`เติมสินค้าเต็มทุกช่องในตู้ ${machineName} เรียบร้อยแล้ว`);
    setTimeout(() => setActionSuccessMsg(null), 4000);
  };

  const handleCollectCoins = (machineId: string, machineName: string) => {
    emptyCoinBox(machineId, staffName);
    setActionSuccessMsg(`นำเหรียญออกจากกล่องสะสม ${machineName} เรียบร้อยแล้ว`);
    setTimeout(() => setActionSuccessMsg(null), 4000);
  };

  const handleTriggerAnomaly = (type: AlertType) => {
    triggerAnomaly(selectedMachineForAnomaly, type);
    setActionSuccessMsg(`ส่งคำสั่งจำลอง IoT เซนเซอร์ประเภท: ${type} ไปยังตู้ ${selectedMachineForAnomaly}`);
    setTimeout(() => setActionSuccessMsg(null), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Action Toast Notification */}
      {actionSuccessMsg && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-center justify-between shadow-sm animate-in fade-in-50 duration-200">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
            <span className="font-medium">{actionSuccessMsg}</span>
          </div>
          <button
            onClick={() => setActionSuccessMsg(null)}
            className="text-emerald-700 hover:text-emerald-900 text-xs"
          >
            ✕
          </button>
        </div>
      )}

      {/* Staff Admin Banner & Control Toolbar */}
      <div className="bg-slate-900 rounded-2xl p-6 text-white shadow-md border border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-rose-500 text-white">
              STAFF COMMAND CENTER
            </span>
            <span className="text-xs text-slate-400">ระบบติดตามและบำรุงรักษาตู้จ่ายผ้าอนามัย</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            ภาพรวมตู้และข้อมูลเซนเซอร์แบบ Real-time
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            ลงชื่อเข้าใช้ในฐานะ: <strong className="text-slate-200">{staffName}</strong> (กองอาคารและสถานที่ วิทยาลัย)
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab('transactions')}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors flex items-center gap-1.5"
          >
            <FileText className="w-3.5 h-3.5 text-rose-400" />
            <span>ตรวจสอบประวัติธุรกรรม</span>
          </button>

          <button
            onClick={() => setActiveTab('maintenance')}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-rose-600 hover:bg-rose-500 text-white transition-colors flex items-center gap-1.5 shadow-sm"
          >
            <Wrench className="w-3.5 h-3.5" />
            <span>บันทึกซ่อมบำรุง ({totalSystemStats.activeAlertsCount})</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Revenue */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500">ยอดเงินที่เก็บได้รวม</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-slate-900">
              ฿{totalSystemStats.totalRevenue.toLocaleString()}
            </span>
          </div>
          <div className="mt-2 flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
            <span>วันนี้: <strong className="text-emerald-600">+฿{totalSystemStats.todayRevenue.toLocaleString()}</strong></span>
            <span className="text-[11px] text-slate-400">เหรียญ + QR</span>
          </div>
        </div>

        {/* Card 2: Total Dispense Count */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500">จำนวนครั้งที่มีการใช้งาน</span>
            <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-slate-900">
              {totalSystemStats.totalDispenses.toLocaleString()} <span className="text-sm font-medium text-slate-500">ครั้ง</span>
            </span>
          </div>
          <div className="mt-2 flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
            <span>วันนี้: <strong className="text-indigo-600">+{totalSystemStats.todayDispenses} ครั้ง</strong></span>
            <span className="text-[11px] text-slate-400">เซนเซอร์จ่ายสำเร็จ 100%</span>
          </div>
        </div>

        {/* Card 3: Total Stock in College */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500">ผ้าอนามัยคงเหลือรวม</span>
            <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center">
              <Package className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-slate-900">
              {totalSystemStats.totalStockCount} <span className="text-sm font-medium text-slate-500">/ {totalSystemStats.maxTotalCapacity} ชิ้น</span>
            </span>
          </div>
          <div className="mt-2 pt-2 border-t border-slate-100">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-slate-500">ความจุรวม:</span>
              <span className="font-bold text-slate-700">{totalSystemStats.stockPercentage}%</span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-rose-500 rounded-full transition-all"
                style={{ width: `${totalSystemStats.stockPercentage}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Card 4: Machine Health & Alerts */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500">สถานะตู้ & ซ่อมบำรุง</span>
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${totalSystemStats.activeAlertsCount > 0 ? 'bg-amber-50 text-amber-600' : 'bg-emerald-50 text-emerald-600'}`}>
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-slate-900">
              {totalSystemStats.onlineMachines} <span className="text-sm font-medium text-slate-500">/ {totalSystemStats.totalMachines} ปกติ</span>
            </span>
          </div>
          <div className="mt-2 flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
            <span>
              แจ้งเตือนที่ค้างอยู่: <strong className={totalSystemStats.activeAlertsCount > 0 ? 'text-rose-600 font-bold' : 'text-emerald-600'}>{totalSystemStats.activeAlertsCount} รายการ</strong>
            </span>
            <button
              onClick={() => setActiveTab('maintenance')}
              className="text-[11px] text-rose-600 hover:underline font-medium"
            >
              จัดการ
            </button>
          </div>
        </div>
      </div>

      {/* IoT Simulation Anomaly Testing Bar (Lab Demonstration tool) */}
      <div className="bg-gradient-to-r from-purple-900 to-slate-900 rounded-2xl p-4 text-white border border-purple-800 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-300 flex items-center justify-center border border-purple-400/30">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-purple-200">
                IoT Sensor Testbed & Anomaly Simulator
              </h4>
              <p className="text-[11px] text-purple-300/80">
                จำลองสัญญาณเซนเซอร์ผิดปกติเพื่อทดสอบระบบแจ้งเตือนการบำรุงรักษาแบบ Real-time
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedMachineForAnomaly}
              onChange={(e) => setSelectedMachineForAnomaly(e.target.value)}
              className="px-2.5 py-1.5 text-xs bg-slate-800 border border-purple-700 text-purple-100 rounded-lg focus:outline-none"
            >
              {machines.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.id}: {m.name}
                </option>
              ))}
            </select>

            <button
              onClick={() => handleTriggerAnomaly('empty_stock')}
              className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-rose-600/80 hover:bg-rose-600 text-white border border-rose-500/50 transition-colors"
              title="จำลองให้ช่อง 1 สินค้าหมด เพื่อดูการแจ้งเตือน"
            >
              ⚠️ จำลองของหมด
            </button>

            <button
              onClick={() => handleTriggerAnomaly('coin_full')}
              className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-amber-600/80 hover:bg-amber-600 text-white border border-amber-500/50 transition-colors"
              title="จำลองให้กล่องเหรียญเต็ม 95%"
            >
              🪙 จำลองเหรียญเต็ม
            </button>

            <button
              onClick={() => handleTriggerAnomaly('motor_jam')}
              className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-red-800/80 hover:bg-red-700 text-white border border-red-600/50 transition-colors"
              title="จำลองมอเตอร์จ่ายสินค้าติดขัด"
            >
              ⚙️ จำลองมอเตอร์ติด
            </button>

            <button
              onClick={resetToDefaultData}
              className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
              title="รีเซ็ตข้อมูลเริ่มต้น"
            >
              รีเซ็ตข้อมูล
            </button>
          </div>
        </div>
      </div>

      {/* Real-Time Machine Detailed Monitoring Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-rose-500" />
            <h3 className="text-base font-bold text-slate-900">
              สถานะเซนเซอร์และสต็อกคงเหลือรายตู้ (Real-time Telemetry)
            </h3>
          </div>
          <span className="text-xs text-slate-500">
            แสดง {machines.length} ตู้ติดตั้งตามห้องน้ำหญิง
          </span>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {machines.map((machine) => {
            const totalStock = machine.slots.reduce((sum, s) => sum + s.currentStock, 0);
            const maxCap = machine.slots.reduce((sum, s) => sum + s.maxCapacity, 0);
            const stockPct = Math.round((totalStock / maxCap) * 100);

            return (
              <div
                key={machine.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
              >
                {/* Header */}
                <div className="p-5 border-b border-slate-100 bg-slate-50/50">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-slate-900 text-white">
                          {machine.id}
                        </span>
                        <span className="text-xs text-slate-500 font-mono">[{machine.code}]</span>
                        <h4 className="text-base font-bold text-slate-900">{machine.name}</h4>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">
                        📍 {machine.buildingName} • ชั้น {machine.floor} • {machine.locationDetail}
                      </p>
                    </div>

                    {/* Machine Status Badge */}
                    <div>
                      {machine.status === 'online' && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                          <span>ออนไลน์ปกติ</span>
                        </span>
                      )}
                      {machine.status === 'warning' && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">
                          <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                          <span>ต้องบำรุงรักษา/เติมของ</span>
                        </span>
                      )}
                      {machine.status === 'error' && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-100 text-rose-800">
                          <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
                          <span>มอเตอร์/ระบบขัดข้อง</span>
                        </span>
                      )}
                      {machine.status === 'offline' && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-200 text-slate-700">
                          <span>ออฟไลน์</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Hardware Telemetry Bar */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3 pt-3 border-t border-slate-200/60 text-[11px] text-slate-600">
                    <div className="flex items-center gap-1.5">
                      <Thermometer className="w-3.5 h-3.5 text-rose-500" />
                      <span>อุณหภูมิ: <strong>{machine.temperatureC}°C</strong></span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Droplets className="w-3.5 h-3.5 text-cyan-500" />
                      <span>ความชื้น: <strong>{machine.humidityPercent}%</strong></span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Wifi className="w-3.5 h-3.5 text-indigo-500" />
                      <span>สัญญาณ 4G: <strong>{machine.signalStrengthDbm} dBm</strong></span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 text-amber-500" />
                      <span>ไฟเลี้ยง: <strong>{machine.powerSource === 'ac_grid' ? '220V AC' : 'Battery'}</strong></span>
                    </div>
                  </div>
                </div>

                {/* 4-Slot Real-time Level Telemetry */}
                <div className="p-5 space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                    <span>สต็อกผ้าอนามัยแต่ละช่อง (ToF/IR Level Sensors):</span>
                    <span className="text-xs text-slate-500 font-normal">
                      รวม {totalStock}/{maxCap} ชิ้น ({stockPct}%)
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {machine.slots.map((slot) => {
                      const meta = PAD_TYPE_META[slot.padType] || PAD_TYPE_META.winged_regular;
                      const isZero = slot.currentStock === 0;
                      const isLow = slot.status === 'low';

                      return (
                        <div
                          key={slot.id}
                          className={`p-3 rounded-xl border text-xs ${
                            isZero
                              ? 'bg-rose-50/70 border-rose-200'
                              : isLow
                              ? 'bg-amber-50/70 border-amber-200'
                              : 'bg-slate-50/60 border-slate-200'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-bold text-slate-800">
                              {meta.iconEmoji} ช่อง {slot.slotNumber}
                            </span>
                            <span className="font-bold text-slate-700 bg-white px-1.5 py-0.5 rounded border border-slate-200">
                              ฿{slot.price}
                            </span>
                          </div>

                          <p className="font-medium text-slate-900 truncate">{slot.name}</p>
                          <p className="text-[11px] text-slate-500 truncate">{slot.brandName}</p>

                          <div className="mt-2">
                            <div className="flex items-center justify-between text-[11px] mb-1">
                              <span className="text-slate-500">ระดับคงเหลือ:</span>
                              <span
                                className={`font-bold ${
                                  isZero
                                    ? 'text-rose-600'
                                    : isLow
                                    ? 'text-amber-600'
                                    : 'text-emerald-700'
                                }`}
                              >
                                {slot.currentStock} / {slot.maxCapacity} ชิ้น ({slot.sensorLevelPercent}%)
                              </span>
                            </div>

                            <div className="w-full h-2 bg-slate-200/80 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full transition-all duration-300 ${
                                  isZero
                                    ? 'bg-rose-500'
                                    : isLow
                                    ? 'bg-amber-500'
                                    : 'bg-emerald-500'
                                }`}
                                style={{ width: `${slot.sensorLevelPercent}%` }}
                              ></div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Financial & Coin Box Status */}
                  <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200/80 space-y-2 mt-4">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1.5 font-bold text-slate-800">
                        <Coins className="w-4 h-4 text-amber-500" />
                        <span>กล่องเก็บเหรียญ (Coin Box Telemetry):</span>
                      </div>
                      <span className="text-slate-700 font-semibold">
                        ฿{machine.coinBoxAmount.toLocaleString()} / ฿{machine.coinBoxMaxAmount.toLocaleString()} ({machine.coinBoxLevelPercent}%)
                      </span>
                    </div>

                    <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          machine.coinBoxLevelPercent >= 85
                            ? 'bg-amber-500'
                            : 'bg-indigo-500'
                        }`}
                        style={{ width: `${machine.coinBoxLevelPercent}%` }}
                      ></div>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                      <span>ยอดสะสมรวมของตู้นี้: <strong className="text-slate-900">฿{machine.totalRevenue.toLocaleString()}</strong> ({machine.totalDispenseCount} ครั้ง)</span>
                      <span>วันนี้: <strong className="text-emerald-600">+฿{machine.todayRevenue}</strong></span>
                    </div>
                  </div>
                </div>

                {/* Footer Controls */}
                <div className="p-4 bg-slate-50 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                  <div className="text-[11px] text-slate-500">
                    <span>เติมของล่าสุด: {new Date(machine.lastRefillAt).toLocaleDateString('th-TH')}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleQuickRefill(machine.id, machine.name)}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 transition-colors flex items-center gap-1"
                      title="เติมสินค้าเต็มทุกช่อง"
                    >
                      <PlusCircle className="w-3.5 h-3.5" />
                      <span>เติมสินค้าทุกช่อง</span>
                    </button>

                    {machine.coinBoxAmount > 0 && (
                      <button
                        onClick={() => handleCollectCoins(machine.id, machine.name)}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200 transition-colors flex items-center gap-1"
                        title="เก็บเหรียญออกจากกล่องสะสม"
                      >
                        <Coins className="w-3.5 h-3.5" />
                        <span>เก็บเหรียญ</span>
                      </button>
                    )}

                    <button
                      onClick={() => onInspectMachine(machine)}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-white hover:bg-slate-800 transition-colors flex items-center gap-1"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>ดูรายละเอียดเชิงลึก</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
