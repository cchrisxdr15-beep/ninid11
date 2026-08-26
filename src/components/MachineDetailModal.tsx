import React, { useState } from 'react';
import { useVending } from '../context/VendingContext';
import { PAD_TYPE_META } from '../data/mockData';
import { VendingMachine, SlotStatus } from '../types';
import {
  X,
  MapPin,
  Thermometer,
  Droplets,
  Wifi,
  Zap,
  Clock,
  PlusCircle,
  Coins,
  Wrench,
  CheckCircle2,
  AlertTriangle,
  Sliders,
  Sparkles,
} from 'lucide-react';

interface MachineDetailModalProps {
  machine: VendingMachine;
  onClose: () => void;
  onOpenSimulator: (machineId: string, slotNumber?: number) => void;
}

export const MachineDetailModal: React.FC<MachineDetailModalProps> = ({
  machine,
  onClose,
  onOpenSimulator,
}) => {
  const { refillSlot, refillAllSlots, emptyCoinBox, userRole } = useVending();
  const [staffName, setStaffName] = useState<string>('นายสมชาย สุขเกษม (ช่างประจำวิทยาลัย)');
  const [successToast, setSuccessToast] = useState<string | null>(null);

  const handleRefillSingle = (slotNumber: number) => {
    refillSlot(machine.id, slotNumber, undefined, staffName);
    setSuccessToast(`เติมสินค้าช่องที่ ${slotNumber} เต็มเรียบร้อยแล้ว`);
    setTimeout(() => setSuccessToast(null), 3000);
  };

  const handleRefillAll = () => {
    refillAllSlots(machine.id, staffName);
    setSuccessToast(`เติมสินค้าเต็มทั้ง 4 ช่องในตู้ ${machine.name} เรียบร้อยแล้ว`);
    setTimeout(() => setSuccessToast(null), 3000);
  };

  const handleEmptyCoins = () => {
    emptyCoinBox(machine.id, staffName);
    setSuccessToast(`นำเหรียญ ฿${machine.coinBoxAmount.toLocaleString()} ออกจากกล่องเรียบร้อย`);
    setTimeout(() => setSuccessToast(null), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in-50">
      <div className="bg-white rounded-3xl max-w-2xl w-full border border-slate-200 shadow-2xl overflow-hidden my-8">
        {/* Modal Header */}
        <div className="p-6 bg-slate-900 text-white flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-rose-500 text-white">
                {machine.id}
              </span>
              <span className="text-xs text-slate-400 font-mono">[{machine.code}]</span>
            </div>
            <h3 className="text-xl font-bold text-white mt-1">{machine.name}</h3>
            <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-rose-400" />
              <span>{machine.buildingName} • ชั้น {machine.floor}</span>
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Success Alert */}
        {successToast && (
          <div className="bg-emerald-50 border-b border-emerald-200 px-6 py-2.5 text-xs text-emerald-800 flex items-center gap-2 font-medium">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>{successToast}</span>
          </div>
        )}

        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Location Landmark & Sensor status */}
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-3">
            <div className="text-xs text-slate-700">
              <span className="font-bold text-slate-900">📍 ตำแหน่งและจุดสังเกต:</span>
              <p className="text-slate-600 mt-0.5">{machine.locationDetail}</p>
            </div>

            {/* Hardware Telemetry Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-slate-200 text-xs text-slate-600">
              <div className="flex items-center gap-1.5">
                <Thermometer className="w-4 h-4 text-rose-500" />
                <span>อุณหภูมิ: <strong>{machine.temperatureC}°C</strong></span>
              </div>
              <div className="flex items-center gap-1.5">
                <Droplets className="w-4 h-4 text-cyan-500" />
                <span>ความชื้น: <strong>{machine.humidityPercent}%</strong></span>
              </div>
              <div className="flex items-center gap-1.5">
                <Wifi className="w-4 h-4 text-indigo-500" />
                <span>สัญญาณ: <strong>{machine.signalStrengthDbm} dBm</strong></span>
              </div>
              <div className="flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-amber-500" />
                <span>ไฟเลี้ยง: <strong>{machine.powerSource === 'ac_grid' ? '220V AC' : 'Battery'}</strong></span>
              </div>
            </div>
          </div>

          {/* Slot Sensors Detail & Actions */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-slate-900">
                สถานะเซนเซอร์วัดระดับผ้าอนามัย (4 ช่อง)
              </h4>
              <span className="text-xs text-slate-500 font-mono">
                Optical Drop Sensor: ACTIVE
              </span>
            </div>

            <div className="space-y-3">
              {machine.slots.map((slot) => {
                const meta = PAD_TYPE_META[slot.padType] || PAD_TYPE_META.winged_regular;
                const isZero = slot.currentStock === 0;

                return (
                  <div
                    key={slot.id}
                    className="p-4 rounded-2xl border border-slate-200 bg-white shadow-xs flex flex-wrap items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-2xl">{meta.iconEmoji}</span>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 text-xs">
                            ช่องที่ {slot.slotNumber}: {slot.name}
                          </span>
                          <span className="text-[11px] font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-100">
                            ฿{slot.price}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500">
                          {slot.brandName} • ความยาว {slot.padLengthCm} ซม.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      {/* Gauge */}
                      <div className="text-right">
                        <span
                          className={`text-xs font-bold block ${
                            isZero ? 'text-rose-600' : 'text-emerald-700'
                          }`}
                        >
                          {slot.currentStock} / {slot.maxCapacity} ชิ้น ({slot.sensorLevelPercent}%)
                        </span>
                        <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden mt-1">
                          <div
                            className={`h-full ${isZero ? 'bg-rose-500' : 'bg-emerald-500'}`}
                            style={{ width: `${slot.sensorLevelPercent}%` }}
                          ></div>
                        </div>
                      </div>

                      {/* Action Button */}
                      {userRole === 'staff' ? (
                        <button
                          onClick={() => handleRefillSingle(slot.slotNumber)}
                          className="px-3 py-1.5 text-xs font-semibold rounded-xl bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-200 border border-slate-200 text-slate-700 transition-colors"
                        >
                          เติมเต็ม
                        </button>
                      ) : (
                        <button
                          onClick={() => {
                            onClose();
                            onOpenSimulator(machine.id, slot.slotNumber);
                          }}
                          className="px-3 py-1.5 text-xs font-semibold rounded-xl bg-slate-900 text-white hover:bg-slate-800 transition-colors"
                        >
                          ทดสอบกด
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Financial & Coin Box Details */}
          <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-slate-800">
              <div className="flex items-center gap-1.5">
                <Coins className="w-4 h-4 text-amber-500" />
                <span>กล่องเก็บเหรียญ (Coin Acceptor Box)</span>
              </div>
              <span>
                ฿{machine.coinBoxAmount.toLocaleString()} / ฿{machine.coinBoxMaxAmount.toLocaleString()} ({machine.coinBoxLevelPercent}%)
              </span>
            </div>

            <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
              <div
                className={`h-full ${machine.coinBoxLevelPercent >= 85 ? 'bg-amber-500' : 'bg-indigo-500'}`}
                style={{ width: `${machine.coinBoxLevelPercent}%` }}
              ></div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>ยอดสะสมรวมของตู้นี้: <strong className="text-slate-900">฿{machine.totalRevenue.toLocaleString()}</strong> ({machine.totalDispenseCount} ครั้ง)</span>
              {userRole === 'staff' && machine.coinBoxAmount > 0 && (
                <button
                  onClick={handleEmptyCoins}
                  className="text-xs font-semibold text-amber-800 hover:underline"
                >
                  นำเหรียญออก
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors"
          >
            ปิดหน้าต่าง
          </button>

          <div className="flex items-center gap-2">
            {userRole === 'staff' && (
              <button
                onClick={handleRefillAll}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white transition-colors flex items-center gap-1.5 shadow-xs"
              >
                <PlusCircle className="w-4 h-4" />
                <span>เติมสินค้าเต็มทุกช่อง</span>
              </button>
            )}

            <button
              onClick={() => {
                onClose();
                onOpenSimulator(machine.id);
              }}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white transition-colors flex items-center gap-1.5 shadow-xs"
            >
              <Coins className="w-4 h-4 text-amber-400" />
              <span>เปิดตู้กด (Simulator)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
