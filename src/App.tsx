import React, { useState } from 'react';
import { VendingProvider, useVending } from './context/VendingContext';
import { Header } from './components/Header';
import { StudentView } from './components/StudentView';
import { StaffOverview } from './components/StaffOverview';
import { CampusMapView } from './components/CampusMapView';
import { InteractiveDispenserSimulator } from './components/InteractiveDispenserSimulator';
import { TransactionsTable } from './components/TransactionsTable';
import { AlertsMaintenanceView } from './components/AlertsMaintenanceView';
import { AnalyticsView } from './components/AnalyticsView';
import { MachineDetailModal } from './components/MachineDetailModal';
import { ReportIssueModal } from './components/ReportIssueModal';
import { VendingMachine } from './types';
import { Heart, Sparkles, Shield, Cpu, Wifi } from 'lucide-react';

const DashboardContent: React.FC = () => {
  const { userRole, activeTab, setActiveTab } = useVending();

  const [inspectedMachine, setInspectedMachine] = useState<VendingMachine | null>(null);
  const [reportingMachine, setReportingMachine] = useState<VendingMachine | null>(null);
  const [simulatorTarget, setSimulatorTarget] = useState<{ machineId?: string; slotNumber?: number }>({});

  const handleOpenSimulator = (machineId: string, slotNumber?: number) => {
    setSimulatorTarget({ machineId, slotNumber });
    setActiveTab('simulator');
  };

  const handleOpenMap = (machineId: string) => {
    setActiveTab('map');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between selection:bg-rose-500 selection:text-white font-sans">
      <div>
        <Header />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <>
              {userRole === 'student' ? (
                <StudentView
                  onOpenSimulator={handleOpenSimulator}
                  onOpenReportModal={(machine) => setReportingMachine(machine)}
                  onOpenMap={handleOpenMap}
                />
              ) : (
                <StaffOverview
                  onInspectMachine={(machine) => setInspectedMachine(machine)}
                  onOpenSimulator={handleOpenSimulator}
                />
              )}
            </>
          )}

          {/* Map Tab */}
          {activeTab === 'map' && (
            <CampusMapView
              onOpenSimulator={handleOpenSimulator}
              onInspectMachine={(machine) => setInspectedMachine(machine)}
            />
          )}

          {/* Simulator Tab */}
          {activeTab === 'simulator' && (
            <InteractiveDispenserSimulator
              initialMachineId={simulatorTarget.machineId}
              initialSlotNumber={simulatorTarget.slotNumber}
            />
          )}

          {/* Transactions Tab (Staff) */}
          {activeTab === 'transactions' && <TransactionsTable />}

          {/* Maintenance Tab (Staff) */}
          {activeTab === 'maintenance' && <AlertsMaintenanceView />}

          {/* Analytics Tab (Staff) */}
          {activeTab === 'analytics' && <AnalyticsView />}
        </main>
      </div>

      {/* Modals */}
      {inspectedMachine && (
        <MachineDetailModal
          machine={inspectedMachine}
          onClose={() => setInspectedMachine(null)}
          onOpenSimulator={handleOpenSimulator}
        />
      )}

      {reportingMachine && (
        <ReportIssueModal
          machine={reportingMachine}
          onClose={() => setReportingMachine(null)}
        />
      )}

      {/* Global Footer */}
      <footer className="bg-white border-t border-slate-200 mt-12 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span className="font-semibold text-slate-800">
              SmartSanitary IoT Vending Network
            </span>
            <span>• วิทยาลัยเทคนิคและอาชีวศึกษา</span>
          </div>

          <div className="flex items-center gap-4 text-slate-400">
            <span className="flex items-center gap-1">
              <Cpu className="w-3.5 h-3.5 text-slate-500" />
              <span>Microcontroller ESP32 + ToF IR Sensors</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Wifi className="w-3.5 h-3.5 text-slate-500" />
              <span>MQTT / WebSocket Real-time Telemetry</span>
            </span>
          </div>

          <div>
            <span>ระบบสวัสดิการสุขอนามัยนักศึกษา 24 ชั่วโมง</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <VendingProvider>
      <DashboardContent />
    </VendingProvider>
  );
}
