import React, { useState } from 'react';
import { useVending } from '../context/VendingContext';
import { MachineAlert, MaintenanceLog, IssueReport } from '../types';
import {
  Wrench,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  PlusCircle,
  Coins,
  FileCheck,
  Clock,
  User,
  Layers,
  MessageSquare,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';

export const AlertsMaintenanceView: React.FC = () => {
  const {
    alerts,
    maintenanceLogs,
    issueReports,
    machines,
    resolveAlert,
    refillAllSlots,
    emptyCoinBox,
  } = useVending();

  const [activeSubTab, setActiveSubTab] = useState<'alerts' | 'logs' | 'reports'>('alerts');
  const [staffName, setStaffName] = useState<string>('นายสมชาย สุขเกษม (ฝ่ายอาคารสถานที่)');
  const [filterResolved, setFilterResolved] = useState<'all' | 'unresolved' | 'resolved'>('unresolved');

  const filteredAlerts = alerts.filter((a) => {
    if (filterResolved === 'unresolved') return !a.resolved;
    if (filterResolved === 'resolved') return a.resolved;
    return true;
  });

  const handleResolveAlert = (alertId: string, machineId: string) => {
    resolveAlert(alertId, staffName);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
              <Wrench className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              การบำรุงรักษาและระบบแจ้งเตือนอัจฉริยะ (Smart Maintenance)
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            รับแจ้งเตือนอัตโนมัติจากเซนเซอร์เมื่อของใกล้หมดหรือระบบขัดข้อง พร้อมบันทึกประวัติการซ่อมบำรุง
          </p>
        </div>

        {/* Staff Identity Tag */}
        <div className="bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200 text-xs flex items-center gap-2">
          <User className="w-4 h-4 text-slate-500" />
          <span>เจ้าหน้าที่ผู้ปฏิบัติงาน: <strong className="text-slate-900">{staffName}</strong></span>
        </div>
      </div>

      {/* Navigation Sub-tabs */}
      <div className="flex items-center justify-between border-b border-slate-200">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveSubTab('alerts')}
            className={`pb-3 px-3 text-xs font-bold border-b-2 transition-colors flex items-center gap-1.5 ${
              activeSubTab === 'alerts'
                ? 'border-rose-500 text-rose-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <AlertTriangle className="w-4 h-4" />
            <span>รายการแจ้งเตือนจากเซนเซอร์</span>
            {alerts.filter((a) => !a.resolved).length > 0 && (
              <span className="w-5 h-5 rounded-full bg-rose-500 text-white text-[10px] flex items-center justify-center">
                {alerts.filter((a) => !a.resolved).length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveSubTab('logs')}
            className={`pb-3 px-3 text-xs font-bold border-b-2 transition-colors flex items-center gap-1.5 ${
              activeSubTab === 'logs'
                ? 'border-rose-500 text-rose-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <FileCheck className="w-4 h-4" />
            <span>ประวัติการเติมของ & ซ่อมบำรุง ({maintenanceLogs.length})</span>
          </button>

          <button
            onClick={() => setActiveSubTab('reports')}
            className={`pb-3 px-3 text-xs font-bold border-b-2 transition-colors flex items-center gap-1.5 ${
              activeSubTab === 'reports'
                ? 'border-rose-500 text-rose-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            <span>ข้อร้องเรียน & ขอสินค้าจากนักศึกษา ({issueReports.length})</span>
          </button>
        </div>

        {activeSubTab === 'alerts' && (
          <div className="flex items-center gap-2 pb-2">
            <select
              value={filterResolved}
              onChange={(e) => setFilterResolved(e.target.value as any)}
              className="px-2.5 py-1 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-700 font-medium"
            >
              <option value="unresolved">เฉพาะที่ยังไม่แก้ไข (Active)</option>
              <option value="resolved">เฉพาะที่แก้ไขแล้ว (Resolved)</option>
              <option value="all">แสดงทั้งหมด</option>
            </select>
          </div>
        )}
      </div>

      {/* Subtab 1: Alerts Queue */}
      {activeSubTab === 'alerts' && (
        <div className="space-y-3">
          {filteredAlerts.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
              <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-800">ไม่มีการแจ้งเตือนตกค้าง</h3>
              <p className="text-xs text-slate-500 mt-1">
                ตู้กดผ้าอนามัยทุกตู้ในวิทยาลัยทำงานได้อย่างราบรื่นและมีสต็อกเพียงพอ
              </p>
            </div>
          ) : (
            filteredAlerts.map((alert) => {
              const isResolved = alert.resolved;

              return (
                <div
                  key={alert.id}
                  className={`bg-white rounded-2xl p-5 border transition-all flex flex-wrap items-start justify-between gap-4 ${
                    isResolved
                      ? 'border-slate-200 opacity-70 bg-slate-50/50'
                      : alert.severity === 'critical'
                      ? 'border-rose-300 shadow-sm ring-1 ring-rose-200/50'
                      : 'border-amber-300 shadow-sm ring-1 ring-amber-200/50'
                  }`}
                >
                  <div className="space-y-1.5 max-w-2xl">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          alert.severity === 'critical'
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {alert.severity === 'critical' ? '🔴 ต้องดำเนินการด่วน' : '🟡 แจ้งเตือนเฝ้าระวัง'}
                      </span>
                      <span className="text-xs font-bold text-slate-900">{alert.title}</span>
                      <span className="text-[10px] text-slate-400 font-mono">[{alert.id}]</span>
                    </div>

                    <p className="text-xs text-slate-600 leading-relaxed">{alert.message}</p>

                    <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-500 pt-1">
                      <span>📍 จุดติดตั้ง: <strong className="text-slate-800">{alert.machineName}</strong></span>
                      <span>•</span>
                      <span>เวลาที่ตรวจพบ: {new Date(alert.createdAt).toLocaleString('th-TH')}</span>
                    </div>

                    {isResolved && (
                      <div className="text-[11px] text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200 inline-flex items-center gap-1 mt-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>แก้ไขแล้วโดย: <strong>{alert.resolvedBy || 'เจ้าหน้าที่'}</strong> ({new Date(alert.resolvedAt || '').toLocaleString('th-TH')})</span>
                      </div>
                    )}
                  </div>

                  {!isResolved && (
                    <div className="flex flex-col sm:flex-row items-center gap-2">
                      <button
                        onClick={() => {
                          refillAllSlots(alert.machineId, staffName);
                          handleResolveAlert(alert.id, alert.machineId);
                        }}
                        className="w-full sm:w-auto px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white transition-colors flex items-center justify-center gap-1.5 shadow-xs"
                      >
                        <PlusCircle className="w-3.5 h-3.5" />
                        <span>เติมของ & ปิดงาน</span>
                      </button>

                      <button
                        onClick={() => handleResolveAlert(alert.id, alert.machineId)}
                        className="w-full sm:w-auto px-3 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                      >
                        รับทราบ / ปิดแจ้งเตือน
                      </button>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Subtab 2: Maintenance Logs History */}
      {activeSubTab === 'logs' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-4 bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-700">
            ประวัติการปฏิบัติงานของเจ้าหน้าที่วิทยาลัย
          </div>

          <div className="divide-y divide-slate-100">
            {maintenanceLogs.map((log) => (
              <div key={log.id} className="p-4 hover:bg-slate-50/60 transition-colors flex items-start justify-between gap-4 text-xs">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-800 uppercase">
                      {log.actionType === 'refill' ? 'เติมสินค้า' : log.actionType === 'coin_collect' ? 'เก็บเหรียญ' : 'ตรวจเช็คประจำงวด'}
                    </span>
                    <span className="font-bold text-slate-900">{log.machineName}</span>
                  </div>

                  <p className="text-slate-600">{log.description}</p>

                  <div className="text-[11px] text-slate-500 flex items-center gap-2 pt-0.5">
                    <span>ผู้บันทึก: <strong>{log.staffName}</strong></span>
                    <span>•</span>
                    <span>{new Date(log.timestamp).toLocaleString('th-TH')}</span>
                  </div>
                </div>

                <div className="text-right flex-shrink-0">
                  <span className="text-[11px] font-mono text-slate-400">#{log.id}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Subtab 3: Student Issue Reports Queue */}
      {activeSubTab === 'reports' && (
        <div className="space-y-3">
          {issueReports.map((report) => (
            <div key={report.id} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-800 uppercase">
                    จากนักศึกษา
                  </span>
                  <span className="font-bold text-slate-900">{report.machineName}</span>
                </div>

                <p className="text-xs text-slate-700 font-medium">"{report.description}"</p>

                <div className="flex items-center gap-3 text-[11px] text-slate-500 pt-1">
                  <span>ผู้แจ้ง: {report.reporterContact || 'นักศึกษาในวิทยาลัย'}</span>
                  <span>•</span>
                  <span>{new Date(report.createdAt).toLocaleString('th-TH')}</span>
                </div>
              </div>

              <div>
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">
                  กำลังดำเนินการ
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
