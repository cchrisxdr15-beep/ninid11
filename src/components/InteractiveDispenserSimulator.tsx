import React, { useState } from 'react';
import { useVending } from '../context/VendingContext';
import { PAD_TYPE_META } from '../data/mockData';
import { PaymentMethod, SanitarySlot, VendingMachine } from '../types';
import {
  Coins,
  QrCode,
  CreditCard,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ArrowDown,
  RotateCcw,
  Zap,
  Radio,
  Receipt,
  Layers,
  Volume2,
  ChevronDown,
} from 'lucide-react';

interface InteractiveDispenserSimulatorProps {
  initialMachineId?: string;
  initialSlotNumber?: number;
}

export const InteractiveDispenserSimulator: React.FC<InteractiveDispenserSimulatorProps> = ({
  initialMachineId,
  initialSlotNumber,
}) => {
  const { machines, dispensePad } = useVending();

  const [selectedMachineId, setSelectedMachineId] = useState<string>(
    initialMachineId || machines[0]?.id || 'SM-01'
  );
  const [selectedSlotNumber, setSelectedSlotNumber] = useState<number>(
    initialSlotNumber || 1
  );
  const [insertedCoins, setInsertedCoins] = useState<number>(0);
  const [paymentMode, setPaymentMode] = useState<PaymentMethod>('coin');
  const [dispenseState, setDispenseState] = useState<'idle' | 'processing' | 'dropped' | 'error'>('idle');
  const [dispenseMessage, setDispenseMessage] = useState<string>('');
  const [lastReceipt, setLastReceipt] = useState<any | null>(null);

  const currentMachine = machines.find((m) => m.id === selectedMachineId) || machines[0];
  const currentSlot = currentMachine?.slots.find((s) => s.slotNumber === selectedSlotNumber) || currentMachine?.slots[0];

  // Coin insertion
  const handleInsertCoin = (amount: number) => {
    setInsertedCoins((prev) => prev + amount);
    setDispenseMessage(`หยอดเหรียญ +${amount} บาท (ยอดรวม: ${insertedCoins + amount} บาท)`);
  };

  // Dispense action
  const handleTriggerDispense = (method: PaymentMethod) => {
    if (!currentSlot) return;

    if (currentSlot.currentStock <= 0) {
      setDispenseState('error');
      setDispenseMessage(`สินค้าช่อง ${currentSlot.slotNumber} (${currentSlot.name}) หมดแล้ว ไม่สามารถจ่ายได้`);
      return;
    }

    if (method === 'coin' && insertedCoins < currentSlot.price) {
      setDispenseState('error');
      setDispenseMessage(`จำนวนเงินไม่พอ กรุณาหยอดเพิ่มอีก ฿${currentSlot.price - insertedCoins} บาท`);
      return;
    }

    setDispenseState('processing');
    setDispenseMessage('กำลังขับเคลื่อนสไปรอลมอเตอร์ และรอเซนเซอร์ตรวจจับการหล่น...');

    setTimeout(() => {
      const result = dispensePad(currentMachine.id, currentSlot.slotNumber, method);
      if (result.success) {
        setDispenseState('dropped');
        setDispenseMessage(`จ่ายสินค้าสำเร็จ! เซนเซอร์ตรวจพบการหล่นของ "${currentSlot.name}"`);
        setLastReceipt(result.transaction);

        // Reset change if coin
        if (method === 'coin') {
          const change = insertedCoins - currentSlot.price;
          if (change > 0) {
            setDispenseMessage((prev) => `${prev} • ทอนเงิน ${change} บาท`);
          }
          setInsertedCoins(0);
        }
      } else {
        setDispenseState('error');
        setDispenseMessage(result.message);
      }
    }, 1500);
  };

  const handleResetSimulator = () => {
    setInsertedCoins(0);
    setDispenseState('idle');
    setDispenseMessage('');
    setLastReceipt(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
              <Zap className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              ระบบจำลองการทำงานฮาร์ดแวร์ตู้ (Interactive IoT Machine Simulator)
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            ทดลองหยอดเหรียญ สแกน QR และทดสอบการทำงานของสไปรอลมอเตอร์และ Optical Sensor ตรวจจับการหล่น
          </p>
        </div>

        {/* Machine Selector */}
        <div className="flex items-center gap-2">
          <label className="text-xs font-semibold text-slate-700">เลือกตู้ทดสอบ:</label>
          <select
            value={selectedMachineId}
            onChange={(e) => {
              setSelectedMachineId(e.target.value);
              handleResetSimulator();
            }}
            className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg font-medium text-slate-800 focus:ring-2 focus:ring-rose-500"
          >
            {machines.map((m) => (
              <option key={m.id} value={m.id}>
                {m.id}: {m.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Physical Machine Front Panel Simulation */}
        <div className="lg:col-span-7 bg-slate-900 rounded-3xl p-6 text-white shadow-xl border-4 border-slate-800 flex flex-col justify-between space-y-6">
          {/* Top Panel: Machine Header & LCD Display */}
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-rose-500 flex items-center justify-center text-xs">
                  🌸
                </div>
                <span className="text-sm font-bold text-slate-200">
                  SMART SANITARY VENDING • {currentMachine.id}
                </span>
              </div>
              <div className="flex items-center gap-2 text-[10px] text-slate-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>ESP32 IoT CONTROLLER: ONLINE</span>
              </div>
            </div>

            {/* LCD Display Screen (Simulated 16x2 / Dot Matrix) */}
            <div className="mt-4 bg-emerald-950/80 border-2 border-emerald-800/80 rounded-xl p-4 font-mono text-emerald-300 shadow-inner">
              <div className="flex items-center justify-between text-[11px] text-emerald-400 border-b border-emerald-800/60 pb-1 mb-2">
                <span>[LCD DISPLAY]</span>
                <span>TEMP: {currentMachine.temperatureC}°C | 4G LTE</span>
              </div>
              <p className="text-xs sm:text-sm font-semibold tracking-wide min-h-[40px] flex items-center">
                {dispenseState === 'processing' && '⚙️ MOTOR RUNNING... CHECKING OPTICAL SENSOR'}
                {dispenseState === 'dropped' && '🎉 DISPENSE SUCCESS! THANK YOU.'}
                {dispenseState === 'error' && `⚠️ ${dispenseMessage}`}
                {dispenseState === 'idle' && (
                  insertedCoins > 0
                    ? `CREDIT: ฿${insertedCoins} | SELECT SLOT 1-4`
                    : `WELCOME • CHOOSE SLOT 1-4 / INSERT COIN / SCAN QR`
                )}
              </p>
            </div>
          </div>

          {/* Middle Panel: 4 Product Display Windows */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {currentMachine.slots.map((slot) => {
              const meta = PAD_TYPE_META[slot.padType] || PAD_TYPE_META.winged_regular;
              const isSelected = slot.slotNumber === selectedSlotNumber;
              const isOutOfStock = slot.currentStock === 0;

              return (
                <button
                  key={slot.id}
                  onClick={() => setSelectedSlotNumber(slot.slotNumber)}
                  className={`p-3 rounded-2xl border-2 text-left transition-all relative flex flex-col justify-between min-h-[160px] ${
                    isSelected
                      ? 'bg-slate-800 border-rose-500 shadow-lg shadow-rose-950/40 ring-2 ring-rose-400/30'
                      : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                  } ${isOutOfStock ? 'opacity-50' : ''}`}
                >
                  {/* Slot Number LED */}
                  <div className="flex items-center justify-between">
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        isSelected ? 'bg-rose-500 text-white' : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {slot.slotNumber}
                    </span>
                    <span className="text-xs font-bold text-amber-400">฿{slot.price}</span>
                  </div>

                  {/* Product Icon & Visual Stack */}
                  <div className="my-auto text-center py-2">
                    <span className="text-3xl block mb-1">{meta.iconEmoji}</span>
                    <span className="text-[11px] font-bold text-slate-200 line-clamp-1 block">
                      {slot.name}
                    </span>
                    <span className="text-[9px] text-slate-400 block">{slot.brandName}</span>
                  </div>

                  {/* Stock Level LED Indicator */}
                  <div className="pt-2 border-t border-slate-800/80 text-[10px]">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-slate-400">IR เซนเซอร์:</span>
                      <span
                        className={`font-bold ${
                          isOutOfStock
                            ? 'text-rose-400'
                            : slot.status === 'low'
                            ? 'text-amber-400'
                            : 'text-emerald-400'
                        }`}
                      >
                        {isOutOfStock ? 'หมด' : `${slot.currentStock} ชิ้น`}
                      </span>
                    </div>

                    <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          isOutOfStock
                            ? 'bg-rose-500'
                            : slot.status === 'low'
                            ? 'bg-amber-500'
                            : 'bg-emerald-500'
                        }`}
                        style={{ width: `${slot.sensorLevelPercent}%` }}
                      ></div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Bottom Panel: Physical Dispense Flap & Optical Drop Switch */}
          <div className="bg-slate-950 p-4 rounded-2xl border-2 border-slate-800 flex flex-col items-center justify-center text-center space-y-2">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <ArrowDown className="w-4 h-4 text-rose-400" />
              <span>ช่องรับสินค้า (DISPENSE TRAY & OPTICAL SENSOR)</span>
            </div>

            {/* Dispense Door Tray */}
            <div
              className={`w-full max-w-sm h-16 rounded-xl border-2 border-dashed flex items-center justify-center transition-all ${
                dispenseState === 'dropped'
                  ? 'bg-emerald-950/60 border-emerald-500 shadow-lg shadow-emerald-950 text-emerald-300 animate-bounce'
                  : dispenseState === 'processing'
                  ? 'bg-purple-950/40 border-purple-500 text-purple-300'
                  : 'bg-slate-900/60 border-slate-700 text-slate-500'
              }`}
            >
              {dispenseState === 'dropped' ? (
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-300">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span>🌸 ได้รับสินค้าแล้ว: {currentSlot?.name}</span>
                </div>
              ) : dispenseState === 'processing' ? (
                <div className="flex items-center gap-2 text-xs text-purple-300">
                  <span className="w-3 h-3 border-2 border-purple-400 border-t-transparent rounded-full animate-spin"></span>
                  <span>กำลังเลื่อนสินค้าลงสู่ช่องรับ...</span>
                </div>
              ) : (
                <span className="text-xs text-slate-500">ผลักฝาเพื่อหยิบสินค้า</span>
              )}
            </div>

            {/* Optical Sensor Status Badge */}
            <div className="flex items-center gap-2 text-[10px] text-slate-400">
              <span
                className={`w-2 h-2 rounded-full ${
                  dispenseState === 'dropped' ? 'bg-emerald-400 animate-ping' : 'bg-slate-600'
                }`}
              ></span>
              <span>
                Drop Sensor: {dispenseState === 'dropped' ? 'BEAM INTERRUPTED (DROP VERIFIED OK)' : 'BEAM ACTIVE'}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Payment & Virtual Interaction Controller */}
        <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-slate-200 shadow-xs flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">แผงควบคุมการชำระเงิน</h3>
              <button
                onClick={handleResetSimulator}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 text-xs flex items-center gap-1"
                title="รีเซ็ตสถานะ"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>รีเซ็ต</span>
              </button>
            </div>

            {/* Selected Slot Summary */}
            <div className="bg-rose-50/70 rounded-2xl p-4 border border-rose-100 my-4">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[11px] font-bold text-rose-700 uppercase tracking-wider block">
                    ช่องที่เลือก: ช่องที่ {currentSlot?.slotNumber}
                  </span>
                  <h4 className="text-sm font-bold text-slate-900 mt-0.5">{currentSlot?.name}</h4>
                  <p className="text-xs text-slate-500">{currentSlot?.brandName} • {currentSlot?.padLengthCm} ซม.</p>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-extrabold text-rose-600">฿{currentSlot?.price}</span>
                  <span className="text-[10px] text-slate-500 block">คงเหลือ {currentSlot?.currentStock} ชิ้น</span>
                </div>
              </div>
            </div>

            {/* Payment Method Selector Tabs */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-slate-700 block">เลือกวิธีการชำระเงิน:</span>

              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setPaymentMode('coin')}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all flex flex-col items-center gap-1 ${
                    paymentMode === 'coin'
                      ? 'bg-amber-50 border-amber-300 text-amber-900 shadow-xs'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Coins className="w-4 h-4 text-amber-500" />
                  <span>หยอดเหรียญ</span>
                </button>

                <button
                  onClick={() => setPaymentMode('qr_promptpay')}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all flex flex-col items-center gap-1 ${
                    paymentMode === 'qr_promptpay'
                      ? 'bg-indigo-50 border-indigo-300 text-indigo-900 shadow-xs'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <QrCode className="w-4 h-4 text-indigo-500" />
                  <span>QR PromptPay</span>
                </button>

                <button
                  onClick={() => setPaymentMode('student_card')}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all flex flex-col items-center gap-1 ${
                    paymentMode === 'student_card'
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-900 shadow-xs'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <CreditCard className="w-4 h-4 text-emerald-500" />
                  <span>บัตร นศ. ฟรี</span>
                </button>
              </div>

              {/* Mode 1: Coins */}
              {paymentMode === 'coin' && (
                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-600">ยอดเงินที่หยอดสะสม:</span>
                    <span className="text-base font-bold text-slate-900">฿{insertedCoins} บาท</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleInsertCoin(5)}
                      className="flex-1 py-2 px-3 rounded-xl bg-white border border-slate-300 hover:border-amber-400 hover:bg-amber-50 text-xs font-bold text-slate-800 shadow-xs transition-colors"
                    >
                      🪙 หยอดเหรียญ 5 บาท
                    </button>
                    <button
                      onClick={() => handleInsertCoin(10)}
                      className="flex-1 py-2 px-3 rounded-xl bg-white border border-slate-300 hover:border-amber-400 hover:bg-amber-50 text-xs font-bold text-slate-800 shadow-xs transition-colors"
                    >
                      🪙 หยอดเหรียญ 10 บาท
                    </button>
                  </div>

                  <button
                    onClick={() => handleTriggerDispense('coin')}
                    disabled={dispenseState === 'processing' || !currentSlot || currentSlot.currentStock <= 0}
                    className="w-full py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-white text-xs font-bold transition-colors shadow-xs"
                  >
                    {dispenseState === 'processing'
                      ? 'กำลังประมวลผล...'
                      : `กดจ่ายสินค้า (ใช้ ฿${currentSlot?.price} บาท)`}
                  </button>
                </div>
              )}

              {/* Mode 2: QR PromptPay */}
              {paymentMode === 'qr_promptpay' && (
                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 text-center space-y-3">
                  <div className="w-36 h-36 bg-white rounded-xl border border-slate-300 mx-auto p-2 flex flex-col items-center justify-center shadow-xs">
                    <QrCode className="w-24 h-24 text-slate-800" />
                    <span className="text-[10px] font-bold text-slate-500">PROMPTPAY ฿{currentSlot?.price}</span>
                  </div>

                  <p className="text-[11px] text-slate-500">
                    สแกน QR ผ่านแอปธนาคารใดก็ได้ เพื่อชำระเงินอัตโนมัติ
                  </p>

                  <button
                    onClick={() => handleTriggerDispense('qr_promptpay')}
                    disabled={dispenseState === 'processing' || !currentSlot || currentSlot.currentStock <= 0}
                    className="w-full py-2.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-bold transition-colors shadow-xs"
                  >
                    {dispenseState === 'processing' ? 'กำลังตรวจสอบยอดโอน...' : 'จำลองโอนเงินผ่าน QR สำเร็จ'}
                  </button>
                </div>
              )}

              {/* Mode 3: Student Card / Welfare */}
              {paymentMode === 'student_card' && (
                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 text-center space-y-3">
                  <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-2xl mx-auto flex items-center justify-center">
                    <CreditCard className="w-6 h-6" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-900">โควตาสวัสดิการนักศึกษาฟรี (2 ชิ้น/เดือน)</h5>
                    <p className="text-[11px] text-slate-500 mt-1">
                      แตะบัตรนักศึกษาที่เซนเซอร์ RFID เพื่อรับผ้าอนามัยโดยไม่เสียค่าใช้จ่าย
                    </p>
                  </div>

                  <button
                    onClick={() => handleTriggerDispense('student_card')}
                    disabled={dispenseState === 'processing' || !currentSlot || currentSlot.currentStock <= 0}
                    className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-bold transition-colors shadow-xs"
                  >
                    {dispenseState === 'processing' ? 'กำลังอ่าน RFID...' : 'จำลองแตะบัตรนักศึกษา'}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Receipt & Sensor Audit Footer */}
          {lastReceipt && (
            <div className="bg-emerald-50/80 rounded-2xl p-3.5 border border-emerald-200 text-xs text-slate-700 space-y-1">
              <div className="flex items-center justify-between font-bold text-emerald-800">
                <span className="flex items-center gap-1">
                  <Receipt className="w-3.5 h-3.5" />
                  <span>ใบเสร็จดิจิทัล #{lastReceipt.receiptNo}</span>
                </span>
                <span>฿{lastReceipt.amount}</span>
              </div>
              <p className="text-[11px] text-slate-600">
                {lastReceipt.slotName} • ตู้ {lastReceipt.machineId}
              </p>
              <p className="text-[10px] text-emerald-700 font-medium">
                ✓ บันทึกธุรกรรมลงใน Dashboard เจ้าหน้าที่เรียบร้อยแล้ว
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
