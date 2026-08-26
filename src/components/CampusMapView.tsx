import React, { useState } from 'react';
import { useVending } from '../context/VendingContext';
import { PAD_TYPE_META } from '../data/mockData';
import { VendingMachine, CampusBuilding } from '../types';
import {
  MapPin,
  Navigation,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Coins,
  Layers,
  ArrowRight,
  Sparkles,
  Info,
  Clock,
  Compass,
  Footprints,
} from 'lucide-react';

interface CampusMapViewProps {
  onOpenSimulator: (machineId: string, slotNumber?: number) => void;
  onInspectMachine?: (machine: VendingMachine) => void;
}

export const CampusMapView: React.FC<CampusMapViewProps> = ({
  onOpenSimulator,
  onInspectMachine,
}) => {
  const { machines, buildings, userRole } = useVending();
  const [selectedMachineId, setSelectedMachineId] = useState<string>(machines[0]?.id || 'SM-01');
  const [activeBuildingTab, setActiveBuildingTab] = useState<string>('all');
  const [showRestroomLocationsOnly, setShowRestroomLocationsOnly] = useState<boolean>(true);

  const selectedMachine = machines.find((m) => m.id === selectedMachineId) || machines[0];

  // Map Filter
  const filteredMachines = machines.filter((m) => {
    if (activeBuildingTab === 'all') return true;
    return m.buildingId === activeBuildingTab;
  });

  return (
    <div className="space-y-6">
      {/* Map Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
              <Compass className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              แผนที่จุดติดตั้งตู้ในวิทยาลัย (Campus Sanitary Map)
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            แสดงตำแหน่งตู้จ่ายผ้าอนามัยตามห้องน้ำหญิงในอาคารต่างๆ พร้อมสถานะสต็อกและเซนเซอร์แบบ Real-time
          </p>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-3 text-xs bg-slate-50 p-2.5 rounded-xl border border-slate-200">
          <span className="font-semibold text-slate-700">สถานะตู้:</span>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-emerald-500 ring-2 ring-emerald-200"></span>
            <span className="text-slate-600">พร้อมใช้งานทุกช่อง</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-amber-500 ring-2 ring-amber-200"></span>
            <span className="text-slate-600">ของใกล้หมด / บางช่องหมด</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-rose-500 ring-2 ring-rose-200"></span>
            <span className="text-slate-600">ของหมดชั่วคราว / ขัดข้อง</span>
          </div>
        </div>
      </div>

      {/* Building Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        <button
          onClick={() => setActiveBuildingTab('all')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
            activeBuildingTab === 'all'
              ? 'bg-slate-900 text-white shadow-xs'
              : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          📍 ทุกอาคาร ({machines.length} จุด)
        </button>

        {buildings.map((bld) => {
          const bldMachines = machines.filter((m) => m.buildingId === bld.id);
          const hasMachine = bldMachines.length > 0;
          return (
            <button
              key={bld.id}
              onClick={() => setActiveBuildingTab(bld.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all flex items-center gap-1.5 ${
                activeBuildingTab === bld.id
                  ? 'bg-rose-500 text-white font-semibold shadow-xs'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              <span>{bld.code}</span>
              {hasMachine && (
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] ${activeBuildingTab === bld.id ? 'bg-white/20 text-white' : 'bg-rose-100 text-rose-700 font-bold'}`}>
                  {bldMachines.length}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Interactive Map Canvas + Selected Machine Detail Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Map Interactive Canvas */}
        <div className="lg:col-span-8 bg-slate-900 rounded-2xl p-4 sm:p-6 border border-slate-800 shadow-md relative overflow-hidden flex flex-col justify-between min-h-[460px]">
          {/* Map Controls & Title Overlay */}
          <div className="relative z-10 flex items-center justify-between mb-4">
            <div className="bg-slate-800/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-700 text-xs text-slate-200 flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-rose-400" />
              <span>ผังวิทยาเขต (College Campus Layout)</span>
            </div>

            <div className="text-[11px] text-slate-400 bg-slate-800/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-slate-700">
              คลิกที่หมุดตู้เพื่อดูข้อมูลสต็อก
            </div>
          </div>

          {/* SVG Map Layout */}
          <div className="relative w-full aspect-16/10 bg-slate-950/60 rounded-xl border border-slate-800 overflow-hidden my-auto p-4 flex items-center justify-center">
            {/* Campus Background Grid & Roads */}
            <svg
              viewBox="0 0 1000 600"
              className="w-full h-full object-contain select-none"
              preserveAspectRatio="xMidYMid meet"
            >
              {/* Ground & Grass zones */}
              <rect x="0" y="0" width="1000" height="600" fill="#0f172a" />
              
              {/* Green Park / Courtyard Areas */}
              <circle cx="480" cy="280" r="90" fill="#064e3b" opacity="0.4" />
              <rect x="340" y="180" width="120" height="180" rx="16" fill="#064e3b" opacity="0.3" />
              <rect x="720" y="80" width="220" height="120" rx="16" fill="#064e3b" opacity="0.25" />

              {/* Campus Roads & Walkways */}
              {/* Main Ring Road */}
              <path
                d="M 120 80 L 880 80 Q 920 80 920 120 L 920 480 Q 920 520 880 520 L 120 520 Q 80 520 80 480 L 80 120 Q 80 80 120 80 Z"
                fill="none"
                stroke="#334155"
                strokeWidth="24"
                strokeLinecap="round"
              />
              <path
                d="M 120 80 L 880 80 Q 920 80 920 120 L 920 480 Q 920 520 880 520 L 120 520 Q 80 520 80 480 L 80 120 Q 80 80 120 80 Z"
                fill="none"
                stroke="#64748b"
                strokeWidth="2"
                strokeDasharray="8 8"
              />

              {/* Crosswalks and Internal paths */}
              <line x1="480" y1="80" x2="480" y2="520" stroke="#334155" strokeWidth="16" />
              <line x1="80" y1="300" x2="920" y2="300" stroke="#334155" strokeWidth="16" />

              {/* Fountain & Campus Landmark */}
              <circle cx="480" cy="300" r="32" fill="#0284c7" opacity="0.5" stroke="#38bdf8" strokeWidth="2" />
              <circle cx="480" cy="300" r="14" fill="#38bdf8" opacity="0.8" />
              <text x="480" y="304" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">
                ลานพระรูป
              </text>

              {/* Buildings on Map */}
              {/* BLD-1 */}
              <g className="cursor-pointer">
                <rect x="140" y="130" width="160" height="120" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="2" />
                <text x="220" y="180" textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="bold">
                  อาคาร 1 (วิทยบริการ)
                </text>
                <text x="220" y="200" textAnchor="middle" fill="#94a3b8" fontSize="10">
                  ห้องสมุด • สำนักงาน
                </text>
              </g>

              {/* BLD-2 */}
              <g className="cursor-pointer">
                <rect x="540" y="120" width="200" height="130" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="2" />
                <text x="640" y="175" textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="bold">
                  อาคาร 2 (เรียนรวม)
                </text>
                <text x="640" y="195" textAnchor="middle" fill="#94a3b8" fontSize="10">
                  ห้องบรรยายรวม 5 ชั้น
                </text>
              </g>

              {/* BLD-3 */}
              <g className="cursor-pointer">
                <rect x="130" y="350" width="170" height="130" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="2" />
                <text x="215" y="405" textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="bold">
                  อาคาร 3 (วิทย์-ดิจิทัล)
                </text>
                <text x="215" y="425" textAnchor="middle" fill="#94a3b8" fontSize="10">
                  ศูนย์นวัตกรรมและแล็บ
                </text>
              </g>

              {/* BLD-4 */}
              <g className="cursor-pointer">
                <rect x="540" y="340" width="170" height="130" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="2" />
                <text x="625" y="395" textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="bold">
                  อาคาร 4 (บริหารธุรกิจ)
                </text>
                <text x="625" y="415" textAnchor="middle" fill="#94a3b8" fontSize="10">
                  คณะบริหารและศิลปศาสตร์
                </text>
              </g>

              {/* BLD-5 */}
              <g className="cursor-pointer">
                <rect x="760" y="180" width="140" height="170" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="2" />
                <text x="830" y="255" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="bold">
                  อาคาร 5 (โรงอาหาร/หอพัก)
                </text>
                <text x="830" y="275" textAnchor="middle" fill="#94a3b8" fontSize="9">
                  เปิดตลอด 24 ชม.
                </text>
              </g>

              {/* BLD-6 */}
              <g className="cursor-pointer">
                <rect x="760" y="390" width="140" height="100" rx="8" fill="#1e293b" stroke="#475569" strokeWidth="2" />
                <text x="830" y="435" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="bold">
                  อาคาร 6 (ศูนย์กีฬา)
                </text>
                <text x="830" y="455" textAnchor="middle" fill="#94a3b8" fontSize="9">
                  ยิมเนเซียมและสระว่ายน้ำ
                </text>
              </g>
            </svg>

            {/* Dynamic Interactive Machine Location Pins (SVG overlay points) */}
            {filteredMachines.map((m) => {
              const isSelected = m.id === selectedMachine?.id;
              const totalItems = m.slots.reduce((sum, s) => sum + s.currentStock, 0);
              const isOutOfStock = totalItems === 0;
              const hasEmpty = m.slots.some((s) => s.currentStock === 0);

              let pinColor = 'bg-emerald-500 ring-emerald-300';
              if (isOutOfStock || m.status === 'error') {
                pinColor = 'bg-rose-500 ring-rose-300';
              } else if (hasEmpty || m.status === 'warning') {
                pinColor = 'bg-amber-500 ring-amber-300';
              }

              return (
                <button
                  key={m.id}
                  onClick={() => setSelectedMachineId(m.id)}
                  style={{
                    position: 'absolute',
                    left: `${m.mapCoords.x}%`,
                    top: `${m.mapCoords.y}%`,
                    transform: 'translate(-50%, -100%)',
                  }}
                  className={`group z-20 transition-transform ${isSelected ? 'scale-125 z-30' : 'hover:scale-110'}`}
                  title={`${m.name} (คลิกเพื่อดูข้อมูล)`}
                >
                  {/* Pin Body */}
                  <div className="flex flex-col items-center">
                    {/* Tooltip on pin */}
                    <div
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold whitespace-nowrap shadow-md mb-1 transition-all ${
                        isSelected
                          ? 'bg-white text-slate-900 border border-slate-300 scale-100'
                          : 'bg-slate-900/90 text-slate-200 border border-slate-700 opacity-90'
                      }`}
                    >
                      <span>{m.id} (ชั้น {m.floor})</span>
                    </div>

                    <div className="relative flex items-center justify-center">
                      <span className={`animate-ping absolute inline-flex h-6 w-6 rounded-full ${pinColor.split(' ')[0]} opacity-75`}></span>
                      <div
                        className={`w-7 h-7 rounded-full ${pinColor} ring-4 text-white flex items-center justify-center shadow-lg font-bold text-xs`}
                      >
                        🌸
                      </div>
                    </div>
                    {/* Pin tail */}
                    <div className="w-1 h-2 bg-slate-400"></div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Map Footer Note */}
          <div className="relative z-10 flex items-center justify-between text-xs text-slate-400 mt-2">
            <div className="flex items-center gap-1.5">
              <Footprints className="w-4 h-4 text-rose-400" />
              <span>ทุกจุดติดตั้งอยู่ในระยะเดินไม่เกิน 1-3 นาทีจากห้องเรียน</span>
            </div>
            <span>วิทยาเขตหลัก • 6 อาคารเรียน</span>
          </div>
        </div>

        {/* Selected Machine Detailed Side Panel */}
        <div className="lg:col-span-4 bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-col justify-between space-y-4">
          <div>
            {/* Header */}
            <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-100">
              <div>
                <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-slate-900 text-white">
                  {selectedMachine.id}
                </span>
                <h3 className="text-base font-bold text-slate-900 mt-1">{selectedMachine.name}</h3>
                <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-rose-500" />
                  <span>{selectedMachine.buildingName} • ชั้น {selectedMachine.floor}</span>
                </p>
              </div>

              {/* Status */}
              <div>
                {selectedMachine.status === 'online' && (
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-800">
                    🟢 พร้อมใช้
                  </span>
                )}
                {selectedMachine.status === 'warning' && (
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-800">
                    🟡 ของบางช่องหมด
                  </span>
                )}
                {selectedMachine.status === 'error' && (
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-rose-100 text-rose-800">
                    🔴 ตู้ขัดข้อง
                  </span>
                )}
              </div>
            </div>

            {/* Location Landmark */}
            <div className="bg-rose-50/60 rounded-xl p-3 text-xs text-slate-700 border border-rose-100 my-3">
              <span className="font-semibold text-rose-900">📍 จุดสังเกตตำแหน่งห้องน้ำ:</span>
              <p className="text-slate-600 mt-0.5">{selectedMachine.locationDetail}</p>
            </div>

            {/* Slots Live Availability List */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-800 block">
                จำนวนคงเหลือแต่ละช่อง (ToF/IR Level Sensors):
              </span>

              {selectedMachine.slots.map((slot) => {
                const meta = PAD_TYPE_META[slot.padType] || PAD_TYPE_META.winged_regular;
                const isZero = slot.currentStock === 0;

                return (
                  <div
                    key={slot.id}
                    className={`p-2.5 rounded-xl border text-xs flex items-center justify-between gap-2 ${
                      isZero ? 'bg-slate-50 border-slate-200 opacity-70' : 'bg-white border-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-base">{meta.iconEmoji}</span>
                      <div className="truncate">
                        <span className="font-bold text-slate-800 block truncate">
                          ช่อง {slot.slotNumber}: {slot.name}
                        </span>
                        <span className="text-[11px] text-slate-500">
                          {slot.brandName} • ฿{slot.price}
                        </span>
                      </div>
                    </div>

                    <div className="text-right flex-shrink-0">
                      <span
                        className={`font-bold block ${
                          isZero
                            ? 'text-rose-600'
                            : slot.status === 'low'
                            ? 'text-amber-600'
                            : 'text-emerald-700'
                        }`}
                      >
                        {isZero ? 'หมด' : `${slot.currentStock} ชิ้น`}
                      </span>
                      <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden mt-1">
                        <div
                          className={`h-full ${isZero ? 'bg-slate-300' : 'bg-emerald-500'}`}
                          style={{ width: `${slot.sensorLevelPercent}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-3 border-t border-slate-100 space-y-2">
            <button
              onClick={() => onOpenSimulator(selectedMachine.id)}
              className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors flex items-center justify-center gap-2 shadow-xs"
            >
              <Coins className="w-4 h-4 text-amber-400" />
              <span>เปิดตู้กด & จำลองการจ่าย (Virtual Dispenser)</span>
            </button>

            {userRole === 'staff' && onInspectMachine && (
              <button
                onClick={() => onInspectMachine(selectedMachine)}
                className="w-full py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors"
              >
                ดูข้อมูลเซนเซอร์เชิงลึก (Staff Inspector)
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
