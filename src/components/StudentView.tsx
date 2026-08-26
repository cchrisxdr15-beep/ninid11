import React, { useState } from 'react';
import { useVending } from '../context/VendingContext';
import { PAD_TYPE_META } from '../data/mockData';
import { PadType, VendingMachine } from '../types';
import {
  MapPin,
  Search,
  CheckCircle,
  AlertCircle,
  XCircle,
  Sparkles,
  Navigation,
  CreditCard,
  Coins,
  QrCode,
  Heart,
  ChevronRight,
  Info,
  Clock,
  Layers,
  HelpCircle,
  ArrowRight,
} from 'lucide-react';

interface StudentViewProps {
  onOpenSimulator: (machineId: string, slotNumber?: number) => void;
  onOpenReportModal: (machine: VendingMachine) => void;
  onOpenMap: (machineId: string) => void;
}

export const StudentView: React.FC<StudentViewProps> = ({
  onOpenSimulator,
  onOpenReportModal,
  onOpenMap,
}) => {
  const {
    machines,
    buildings,
    searchTerm,
    setSearchTerm,
    filterPadType,
    setFilterPadType,
    setSelectedMachineId,
  } = useVending();

  const [selectedBuildingFilter, setSelectedBuildingFilter] = useState<string>('all');
  const [onlyAvailableFilter, setOnlyAvailableFilter] = useState<boolean>(false);

  // Filtering
  const filteredMachines = machines.filter((m) => {
    // Search query
    const matchesSearch =
      m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.buildingName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.locationDetail.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.slots.some((s) => s.name.toLowerCase().includes(searchTerm.toLowerCase()) || s.brandName.toLowerCase().includes(searchTerm.toLowerCase()));

    // Building filter
    const matchesBuilding = selectedBuildingFilter === 'all' || m.buildingId === selectedBuildingFilter;

    // Pad type filter
    const matchesPadType =
      filterPadType === 'all' ||
      m.slots.some((s) => s.padType === filterPadType && s.currentStock > 0);

    // Only available filter
    const matchesAvailability = !onlyAvailableFilter || m.slots.some((s) => s.currentStock > 0);

    return matchesSearch && matchesBuilding && matchesPadType && matchesAvailability;
  });

  return (
    <div className="space-y-6">
      {/* Student Welcome & Quick Info Hero */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 p-6 sm:p-8 text-white shadow-lg shadow-rose-200">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-semibold mb-3 border border-white/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>โครงการตู้กดผ้าอนามัยฉุกเฉินและสวัสดิการวิทยาลัย</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-2">
            เช็คสต็อกผ้าอนามัยในห้องน้ำหญิงแบบ Real-time
          </h1>
          <p className="text-rose-100 text-sm sm:text-base leading-relaxed mb-6">
            ตรวจดูจำนวนผ้าอนามัยคงเหลือในแต่ละช่องก่อนเดินไปห้องน้ำ รองรับเหรียญ 5/10 บาท และสแกน QR PromptPay ตลอด 24 ชม.
          </p>

          {/* Quick Stat Highlights */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-white/15 backdrop-blur-md rounded-xl p-3 border border-white/15">
              <span className="text-xs text-rose-100 block">ตู้พร้อมใช้งาน</span>
              <span className="text-xl font-bold text-white">
                {machines.filter((m) => m.slots.some((s) => s.currentStock > 0)).length} / {machines.length} จุด
              </span>
            </div>

            <div className="bg-white/15 backdrop-blur-md rounded-xl p-3 border border-white/15">
              <span className="text-xs text-rose-100 block">ราคาเริ่มต้น</span>
              <span className="text-xl font-bold text-white">5 - 15 บาท</span>
            </div>

            <div className="bg-white/15 backdrop-blur-md rounded-xl p-3 border border-white/15">
              <span className="text-xs text-rose-100 block">ช่องทางชำระเงิน</span>
              <span className="text-xs font-semibold text-white mt-1 block">เหรียญ / QR / บัตรนศ.</span>
            </div>

            <div className="bg-white/15 backdrop-blur-md rounded-xl p-3 border border-white/15">
              <span className="text-xs text-rose-100 block">ระบบเซนเซอร์</span>
              <span className="text-xs font-semibold text-emerald-200 mt-1 block">● ตัดสต็อกอัตโนมัติ</span>
            </div>
          </div>
        </div>

        {/* Decorative background shape */}
        <div className="absolute -right-10 -bottom-10 w-72 h-72 rounded-full bg-white/10 blur-2xl pointer-events-none"></div>
      </div>

      {/* Filter and Search Controls */}
      <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs space-y-4">
        {/* Top Search and Building select */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="relative md:col-span-2">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
            <input
              type="text"
              placeholder="ค้นหาตามชื่อตึก, ชั้น, หรือตำแหน่งห้องน้ำ..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 focus:bg-white transition-all text-slate-800"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-2.5 text-xs text-slate-400 hover:text-slate-600"
              >
                ล้าง
              </button>
            )}
          </div>

          <div>
            <select
              value={selectedBuildingFilter}
              onChange={(e) => setSelectedBuildingFilter(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 focus:bg-white text-slate-800"
            >
              <option value="all">🏢 ทุกอาคารในวิทยาลัย ({machines.length} ตู้)</option>
              {buildings.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.code}: {b.thaiName.split(':')[1] || b.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Pad Type Quick Filter Chips */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-700">เลือกประเภทผ้าอนามัยที่ต้องการ:</span>
            <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-600 hover:text-slate-900">
              <input
                type="checkbox"
                checked={onlyAvailableFilter}
                onChange={(e) => setOnlyAvailableFilter(e.target.checked)}
                className="rounded text-rose-600 focus:ring-rose-500 w-3.5 h-3.5"
              />
              <span>เฉพาะจุดที่มีของพร้อมจ่ายเท่านั้น</span>
            </label>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilterPadType('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                filterPadType === 'all'
                  ? 'bg-rose-500 text-white shadow-xs font-semibold'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              ✨ แสดงทุกแบบ
            </button>

            {Object.entries(PAD_TYPE_META).map(([typeKey, meta]) => {
              const isActive = filterPadType === typeKey;
              return (
                <button
                  key={typeKey}
                  onClick={() => setFilterPadType(typeKey as PadType)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-slate-900 text-white shadow-xs font-semibold'
                      : `${meta.bgLight} border ${meta.borderColor} hover:opacity-90`
                  }`}
                >
                  <span>{meta.iconEmoji}</span>
                  <span>{meta.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Results Count Banner */}
      <div className="flex items-center justify-between text-xs text-slate-500 px-1">
        <span>
          พบ <strong className="text-slate-900">{filteredMachines.length}</strong> จุดติดตั้งที่ตรงกับเงื่อนไข
        </span>
        <span className="text-slate-400">
          * ข้อมูลสต็อกเชื่อมต่อกับระบบเซนเซอร์วัดระดับ IR & สวิตช์จ่ายจริงของตู้
        </span>
      </div>

      {/* Machines Card Grid */}
      {filteredMachines.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 shadow-xs">
          <div className="w-16 h-16 rounded-full bg-rose-50 text-rose-500 mx-auto flex items-center justify-center text-2xl mb-4">
            🔍
          </div>
          <h3 className="text-base font-semibold text-slate-800 mb-1">ไม่พบตู้ที่ตรงกับการค้นหา</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto mb-4">
            ลองปรับเปลี่ยนคำค้นหา หรือเลือกตัวกรองเป็น "แสดงทุกแบบ" เพื่อดูตำแหน่งตู้ทั้งหมดในวิทยาลัย
          </p>
          <button
            onClick={() => {
              setSearchTerm('');
              setFilterPadType('all');
              setSelectedBuildingFilter('all');
              setOnlyAvailableFilter(false);
            }}
            className="px-4 py-2 rounded-lg bg-rose-500 text-white text-xs font-medium hover:bg-rose-600 transition-colors"
          >
            ล้างตัวกรองทั้งหมด
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredMachines.map((machine) => {
            const totalItems = machine.slots.reduce((sum, s) => sum + s.currentStock, 0);
            const totalMax = machine.slots.reduce((sum, s) => sum + s.maxCapacity, 0);
            const isOutOfStock = totalItems === 0;
            const hasEmptySlot = machine.slots.some((s) => s.currentStock === 0);

            return (
              <div
                key={machine.id}
                className="bg-white rounded-2xl border border-slate-200 hover:border-slate-300 shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
              >
                {/* Card Header */}
                <div className="p-5 border-b border-slate-100">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-slate-100 text-slate-700">
                          {machine.id}
                        </span>
                        <h3 className="text-base font-bold text-slate-900">{machine.name}</h3>
                      </div>
                      <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-rose-500 flex-shrink-0" />
                        <span>{machine.buildingName} • ชั้น {machine.floor}</span>
                      </p>
                    </div>

                    {/* Status Pill */}
                    <div>
                      {isOutOfStock ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-100 text-rose-700">
                          <XCircle className="w-3.5 h-3.5" />
                          <span>ของหมดชั่วคราว</span>
                        </span>
                      ) : hasEmptySlot ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>มีของบางช่อง</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
                          <CheckCircle className="w-3.5 h-3.5" />
                          <span>พร้อมจ่ายทุกช่อง</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Location Specific Detail */}
                  <div className="bg-slate-50 rounded-lg p-2.5 text-xs text-slate-600 flex items-start gap-2">
                    <Info className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" />
                    <span><strong>จุดสังเกต:</strong> {machine.locationDetail}</span>
                  </div>
                </div>

                {/* Card Body - 4 Slots Real-time Status */}
                <div className="p-5 space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                    <span>สถานะสินค้าแต่ละช่อง (Real-time IR Sensors)</span>
                    <span className="text-slate-500 font-normal">
                      รวม {totalItems}/{totalMax} ชิ้น
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {machine.slots.map((slot) => {
                      const meta = PAD_TYPE_META[slot.padType] || PAD_TYPE_META.winged_regular;
                      const isSlotEmpty = slot.currentStock === 0;
                      const isSlotLow = slot.status === 'low';

                      return (
                        <div
                          key={slot.id}
                          className={`p-3 rounded-xl border transition-all ${
                            isSlotEmpty
                              ? 'bg-slate-50 border-slate-200 opacity-70'
                              : isSlotLow
                              ? 'bg-amber-50/50 border-amber-200'
                              : 'bg-white border-slate-200 hover:border-rose-200'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-1 mb-1.5">
                            <div className="flex items-center gap-1.5">
                              <span className="text-base">{meta.iconEmoji}</span>
                              <span className="text-xs font-bold text-slate-800">ช่อง {slot.slotNumber}</span>
                            </div>
                            <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-100">
                              ฿{slot.price}
                            </span>
                          </div>

                          <p className="text-xs font-semibold text-slate-900 line-clamp-1">{slot.name}</p>
                          <p className="text-[11px] text-slate-500">{slot.brandName} • {slot.padLengthCm} ซม.</p>

                          {/* Progress Meter */}
                          <div className="mt-2 pt-2 border-t border-slate-100">
                            <div className="flex items-center justify-between text-[11px] mb-1">
                              <span className="text-slate-500">สต็อกคงเหลือ:</span>
                              <span
                                className={`font-bold ${
                                  isSlotEmpty
                                    ? 'text-rose-600'
                                    : isSlotLow
                                    ? 'text-amber-600'
                                    : 'text-emerald-700'
                                }`}
                              >
                                {isSlotEmpty ? 'หมด (0 ชิ้น)' : `${slot.currentStock} ชิ้น`}
                              </span>
                            </div>

                            {/* Mini Level Bar */}
                            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full transition-all duration-500 ${
                                  isSlotEmpty
                                    ? 'bg-slate-300 w-0'
                                    : isSlotLow
                                    ? 'bg-amber-500'
                                    : 'bg-emerald-500'
                                }`}
                                style={{ width: `${slot.sensorLevelPercent}%` }}
                              ></div>
                            </div>
                          </div>

                          {/* Quick Purchase / Dispense Button */}
                          {!isSlotEmpty && (
                            <button
                              onClick={() => onOpenSimulator(machine.id, slot.slotNumber)}
                              className="w-full mt-2 py-1 px-2 text-[11px] font-medium rounded-lg bg-rose-50 text-rose-700 hover:bg-rose-100 transition-colors flex items-center justify-center gap-1"
                            >
                              <span>ทดสอบกดรับ / จำลองซื้อ</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="p-4 bg-slate-50 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-[11px] text-slate-500">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>เซนเซอร์อัปเดตล่าสุด: {new Date(machine.lastHeartbeat).toLocaleTimeString('th-TH')}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onOpenMap(machine.id)}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 transition-colors flex items-center gap-1.5"
                    >
                      <Navigation className="w-3.5 h-3.5 text-rose-500" />
                      <span>ดูบนแผนที่</span>
                    </button>

                    <button
                      onClick={() => onOpenSimulator(machine.id)}
                      className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 transition-colors flex items-center gap-1.5 shadow-xs"
                    >
                      <Coins className="w-3.5 h-3.5 text-amber-400" />
                      <span>เปิดตู้กด (Simulator)</span>
                    </button>

                    <button
                      onClick={() => onOpenReportModal(machine)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-white transition-colors"
                      title="แจ้งปัญหาตู้ขัดข้องหรือขอสินค้าเพิ่ม"
                    >
                      <HelpCircle className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Emergency Tips & Guide Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center flex-shrink-0">
            <Coins className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-900">รองรับเหรียญ 5 และ 10 บาท</h4>
            <p className="text-[11px] text-slate-500 mt-1">
              หยอดเหรียญได้ทันที ตู้มีระบบตรวจสอบเหรียญปลอมและทอนเหรียญอัตโนมัติ
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center flex-shrink-0">
            <QrCode className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-900">สแกนจ่าย QR PromptPay</h4>
            <p className="text-[11px] text-slate-500 mt-1">
              สแกนผ่านแอปธนาคารทุกแห่ง หรือแตะบัตรนักศึกษา (โควตาสวัสดิการฟรี 2 ชิ้น/เดือน)
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-xs flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
            <Heart className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-900">ตรวจจับด้วย Optical Sensor</h4>
            <p className="text-[11px] text-slate-500 mt-1">
              หากของไม่ตก เซนเซอร์จะคืนเงินทันที ไม่กินเหรียญ ปลอดภัย 100%
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
