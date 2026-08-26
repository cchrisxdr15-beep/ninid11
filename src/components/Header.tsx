import React, { useState } from 'react';
import { useVending } from '../context/VendingContext';
import {
  Bell,
  ShieldCheck,
  GraduationCap,
  MapPin,
  Activity,
  ReceiptText,
  Wrench,
  BarChart3,
  Sliders,
  RefreshCw,
  Search,
  CheckCircle2,
  AlertTriangle,
  Radio,
} from 'lucide-react';

export const Header: React.FC = () => {
  const {
    userRole,
    setUserRole,
    activeTab,
    setActiveTab,
    alerts,
    totalSystemStats,
    isSimulating,
    toggleSimulation,
    searchTerm,
    setSearchTerm,
  } = useVending();

  const [showAlertDropdown, setShowAlertDropdown] = useState(false);
  const activeAlerts = alerts.filter((a) => !a.resolved);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      {/* Top Notification Bar */}
      <div className="bg-slate-900 text-slate-200 text-xs px-4 py-1.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 relative">
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${isSimulating ? 'bg-emerald-400' : 'bg-amber-400'} opacity-75`}></span>
            <span className={`relative inline-flex rounded-full h-2 w-2 ${isSimulating ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
          </span>
          <span className="font-medium text-slate-300">
            ระบบเซนเซอร์ IoT ประจำตู้: <span className="text-emerald-400 font-semibold">{totalSystemStats.onlineMachines}/{totalSystemStats.totalMachines} ตู้เชื่อมต่อออนไลน์</span>
          </span>
          <span className="hidden md:inline text-slate-500">|</span>
          <span className="hidden md:inline text-slate-400">
            สต็อกรวมในวิทยาลัย: <span className="text-white font-medium">{totalSystemStats.totalStockCount}/{totalSystemStats.maxTotalCapacity} ชิ้น</span> ({totalSystemStats.stockPercentage}%)
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleSimulation}
            className="flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors border border-slate-700"
            title="เปิด/ปิดการจำลองข้อมูลเซนเซอร์ IoT แบบ Real-time"
          >
            <Radio className={`w-3 h-3 ${isSimulating ? 'text-emerald-400 animate-pulse' : 'text-slate-400'}`} />
            <span>IoT Live Telemetry: {isSimulating ? 'ON' : 'PAUSED'}</span>
          </button>

          <span className="text-slate-500 text-[11px]">
            อัปเดตล่าสุด: {new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </span>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo & Branding */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-rose-500 to-pink-500 flex items-center justify-center text-white shadow-md shadow-rose-100 flex-shrink-0">
              <span className="text-xl">🌸</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-slate-900 tracking-tight">SmartSanitary</span>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-rose-100 text-rose-700 tracking-wider">
                  IoT CAMPUS
                </span>
              </div>
              <p className="text-xs text-slate-500 hidden sm:block">
                ระบบติดตามตู้กดผ้าอนามัยอัจฉริยะในวิทยาลัย
              </p>
            </div>
          </div>

          {/* Quick Search */}
          <div className="hidden lg:flex items-center relative flex-1 max-w-xs">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
            <input
              type="text"
              placeholder="ค้นหาตู้, ตึก, ชนิดผ้าอนามัย..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-100/80 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 focus:bg-white transition-all text-slate-800 placeholder-slate-400"
            />
          </div>

          {/* Role Switcher & Controls */}
          <div className="flex items-center gap-3">
            {/* User Role Switcher Pill */}
            <div className="bg-slate-100 p-1 rounded-xl flex items-center border border-slate-200/80 shadow-xs">
              <button
                onClick={() => {
                  setUserRole('student');
                  if (activeTab === 'maintenance' || activeTab === 'transactions' || activeTab === 'analytics') {
                    setActiveTab('overview');
                  }
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  userRole === 'student'
                    ? 'bg-white text-rose-600 shadow-xs font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>นักศึกษา / ผู้ใช้ทั่วไป</span>
              </button>

              <button
                onClick={() => setUserRole('staff')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  userRole === 'staff'
                    ? 'bg-slate-900 text-white shadow-xs font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>เจ้าหน้าที่วิทยาลัย (Admin)</span>
              </button>
            </div>

            {/* Notification Bell Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowAlertDropdown(!showAlertDropdown)}
                className="relative p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                title="การแจ้งเตือนและการบำรุงรักษา"
              >
                <Bell className="w-5 h-5" />
                {activeAlerts.length > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
                    {activeAlerts.length}
                  </span>
                )}
              </button>

              {showAlertDropdown && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-xl shadow-xl border border-slate-200 z-50 overflow-hidden animate-in fade-in-50 duration-150">
                  <div className="p-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4 text-amber-500" />
                      <span className="text-xs font-semibold text-slate-800">
                        การแจ้งเตือนระบบ ({activeAlerts.length})
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        setShowAlertDropdown(false);
                        setActiveTab('maintenance');
                      }}
                      className="text-[11px] text-rose-600 hover:underline font-medium"
                    >
                      ดูทั้งหมด
                    </button>
                  </div>

                  <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                    {activeAlerts.length === 0 ? (
                      <div className="p-6 text-center text-slate-400 text-xs flex flex-col items-center gap-2">
                        <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                        <span>ไม่มีการแจ้งเตือน ทุกตู้ทำงานปกติและมีสต็อกพร้อมใช้</span>
                      </div>
                    ) : (
                      activeAlerts.map((alt) => (
                        <div
                          key={alt.id}
                          className="p-3 hover:bg-slate-50 transition-colors text-left"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span
                              className={`text-[10px] px-1.5 py-0.5 rounded font-semibold uppercase ${
                                alt.severity === 'critical'
                                  ? 'bg-rose-100 text-rose-700'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {alt.severity === 'critical' ? 'เร่งด่วน' : 'แจ้งเตือน'}
                            </span>
                            <span className="text-[10px] text-slate-400">
                              {new Date(alt.createdAt).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                          <p className="text-xs font-semibold text-slate-800 mt-1">{alt.title}</p>
                          <p className="text-[11px] text-slate-500 mt-0.5">{alt.message}</p>
                          <p className="text-[10px] text-slate-400 mt-1 font-medium">📍 {alt.machineName}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Tab Navigation Menu */}
        <nav className="flex items-center gap-1 overflow-x-auto py-2 border-t border-slate-100 no-scrollbar">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
              activeTab === 'overview'
                ? 'bg-rose-50 text-rose-700 font-semibold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Activity className="w-4 h-4" />
            <span>{userRole === 'student' ? 'หน้าหลักและค้นหาตู้' : 'ภาพรวมตู้ทั้งหมด (Dashboard)'}</span>
          </button>

          <button
            onClick={() => setActiveTab('map')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
              activeTab === 'map'
                ? 'bg-rose-50 text-rose-700 font-semibold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>แผนที่จุดติดตั้งตู้ในวิทยาลัย</span>
          </button>

          <button
            onClick={() => setActiveTab('simulator')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
              activeTab === 'simulator'
                ? 'bg-purple-50 text-purple-700 font-semibold'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            <Sliders className="w-4 h-4" />
            <span>จำลองการทำงานตู้ & เซนเซอร์ (IoT Simulator)</span>
          </button>

          {userRole === 'staff' && (
            <>
              <button
                onClick={() => setActiveTab('transactions')}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  activeTab === 'transactions'
                    ? 'bg-rose-50 text-rose-700 font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <ReceiptText className="w-4 h-4" />
                <span>ประวัติการทำรายการ (Transactions)</span>
              </button>

              <button
                onClick={() => setActiveTab('maintenance')}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  activeTab === 'maintenance'
                    ? 'bg-rose-50 text-rose-700 font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <Wrench className="w-4 h-4" />
                <span>การบำรุงรักษา & เติมสินค้า</span>
                {activeAlerts.length > 0 && (
                  <span className="w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] flex items-center justify-center font-bold">
                    {activeAlerts.length}
                  </span>
                )}
              </button>

              <button
                onClick={() => setActiveTab('analytics')}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  activeTab === 'analytics'
                    ? 'bg-rose-50 text-rose-700 font-semibold'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <BarChart3 className="w-4 h-4" />
                <span>สถิติและรายงานรายได้</span>
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};
