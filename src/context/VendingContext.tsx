import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  VendingMachine,
  CampusBuilding,
  Transaction,
  MachineAlert,
  MaintenanceLog,
  IssueReport,
  PaymentMethod,
  AlertType,
  SlotStatus,
} from '../types';
import {
  INITIAL_BUILDINGS,
  INITIAL_MACHINES,
  INITIAL_TRANSACTIONS,
  INITIAL_ALERTS,
  INITIAL_MAINTENANCE_LOGS,
} from '../data/mockData';

interface VendingContextType {
  machines: VendingMachine[];
  buildings: CampusBuilding[];
  transactions: Transaction[];
  alerts: MachineAlert[];
  maintenanceLogs: MaintenanceLog[];
  issueReports: IssueReport[];
  userRole: 'student' | 'staff';
  selectedMachineId: string | null;
  selectedBuildingId: string | null;
  activeTab: string;
  isSimulating: boolean;
  searchTerm: string;
  filterPadType: string;
  filterStatus: string;
  setUserRole: (role: 'student' | 'staff') => void;
  setActiveTab: (tab: string) => void;
  setSelectedMachineId: (id: string | null) => void;
  setSelectedBuildingId: (id: string | null) => void;
  setSearchTerm: (term: string) => void;
  setFilterPadType: (type: string) => void;
  setFilterStatus: (status: string) => void;
  dispensePad: (
    machineId: string,
    slotNumber: number,
    paymentMethod: PaymentMethod
  ) => { success: boolean; message: string; transaction?: Transaction };
  refillSlot: (machineId: string, slotNumber: number, refillCount?: number, staffName?: string) => void;
  refillAllSlots: (machineId: string, staffName: string) => void;
  emptyCoinBox: (machineId: string, staffName: string) => void;
  resolveAlert: (alertId: string, staffName: string) => void;
  reportIssue: (report: Omit<IssueReport, 'id' | 'createdAt' | 'status'>) => void;
  triggerAnomaly: (machineId: string, type: AlertType) => void;
  toggleSimulation: () => void;
  resetToDefaultData: () => void;
  totalSystemStats: {
    totalMachines: number;
    onlineMachines: number;
    warningMachines: number;
    totalStockCount: number;
    maxTotalCapacity: number;
    stockPercentage: number;
    totalRevenue: number;
    todayRevenue: number;
    totalDispenses: number;
    todayDispenses: number;
    activeAlertsCount: number;
  };
}

const STORAGE_KEYS = {
  MACHINES: 'smartsanitary_machines_v1',
  TRANSACTIONS: 'smartsanitary_tx_v1',
  ALERTS: 'smartsanitary_alerts_v1',
  LOGS: 'smartsanitary_logs_v1',
  REPORTS: 'smartsanitary_reports_v1',
};

const VendingContext = createContext<VendingContextType | undefined>(undefined);

export const VendingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [machines, setMachines] = useState<VendingMachine[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.MACHINES);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved machines', e);
      }
    }
    return INITIAL_MACHINES;
  });

  const [buildings] = useState<CampusBuilding[]>(INITIAL_BUILDINGS);

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse transactions', e);
      }
    }
    return INITIAL_TRANSACTIONS;
  });

  const [alerts, setAlerts] = useState<MachineAlert[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.ALERTS);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse alerts', e);
      }
    }
    return INITIAL_ALERTS;
  });

  const [maintenanceLogs, setMaintenanceLogs] = useState<MaintenanceLog[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.LOGS);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse logs', e);
      }
    }
    return INITIAL_MAINTENANCE_LOGS;
  });

  const [issueReports, setIssueReports] = useState<IssueReport[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.REPORTS);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse reports', e);
      }
    }
    return [
      {
        id: 'REP-01',
        machineId: 'SM-02',
        machineName: 'ตู้ตึก 2 (เรียนรวม) ชั้น 2',
        reporterRole: 'student',
        reporterContact: 'stu6612001@college.ac.th',
        category: 'pad_out',
        description: 'ช่องแบบบางเฉียบของหมดค่ะ อยากให้เจ้าหน้าที่มาเติมด่วนช่วงพักกลางวัน',
        status: 'in_progress',
        createdAt: '2026-08-26T08:00:00Z',
      },
    ];
  });

  const [userRole, setUserRole] = useState<'student' | 'staff'>('student');
  const [selectedMachineId, setSelectedMachineId] = useState<string | null>(null);
  const [selectedBuildingId, setSelectedBuildingId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [isSimulating, setIsSimulating] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [filterPadType, setFilterPadType] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  // Persistence to local storage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.MACHINES, JSON.stringify(machines));
  }, [machines]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ALERTS, JSON.stringify(alerts));
  }, [alerts]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(maintenanceLogs));
  }, [maintenanceLogs]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.REPORTS, JSON.stringify(issueReports));
  }, [issueReports]);

  // Periodic heartbeat update to simulate active IoT sensors
  useEffect(() => {
    if (!isSimulating) return;

    const interval = setInterval(() => {
      setMachines((prevMachines) =>
        prevMachines.map((m) => {
          // slight fluctuation in sensor telemetry (temperature/humidity)
          const tempDelta = (Math.random() - 0.5) * 0.2;
          const humDelta = (Math.random() - 0.5) * 0.4;
          return {
            ...m,
            temperatureC: Number(Math.max(22, Math.min(32, m.temperatureC + tempDelta)).toFixed(1)),
            humidityPercent: Number(Math.max(40, Math.min(75, m.humidityPercent + humDelta)).toFixed(0)),
            lastHeartbeat: new Date().toISOString(),
          };
        })
      );
    }, 8000);

    return () => clearInterval(interval);
  }, [isSimulating]);

  // Dispense product
  const dispensePad = (
    machineId: string,
    slotNumber: number,
    paymentMethod: PaymentMethod
  ) => {
    const targetMachine = machines.find((m) => m.id === machineId);
    if (!targetMachine) {
      return { success: false, message: 'ไม่พบตู้ที่ระบุ' };
    }

    const slotIndex = targetMachine.slots.findIndex((s) => s.slotNumber === slotNumber);
    if (slotIndex === -1) {
      return { success: false, message: 'ไม่พบช่องจ่ายสินค้า' };
    }

    const slot = targetMachine.slots[slotIndex];
    if (slot.currentStock <= 0) {
      return { success: false, message: 'สินค้าในช่องนี้หมดแล้ว กรุณาเลือกช่องอื่น' };
    }

    const newStock = slot.currentStock - 1;
    const newPercent = Math.round((newStock / slot.maxCapacity) * 100);
    let newSlotStatus: SlotStatus = 'normal';
    if (newStock === 0) {
      newSlotStatus = 'empty';
    } else if (newStock <= slot.lowStockThreshold) {
      newSlotStatus = 'low';
    }

    const updatedSlots = [...targetMachine.slots];
    updatedSlots[slotIndex] = {
      ...slot,
      currentStock: newStock,
      sensorLevelPercent: newPercent,
      status: newSlotStatus,
      lastDispensedAt: new Date().toISOString(),
    };

    // Calculate coin box if paid by coin
    const isCoin = paymentMethod === 'coin';
    const newCoinAmount = isCoin ? targetMachine.coinBoxAmount + slot.price : targetMachine.coinBoxAmount;
    const newCoinPercent = Math.round((newCoinAmount / targetMachine.coinBoxMaxAmount) * 100);

    // Determine machine overall status
    let machineOverallStatus = targetMachine.status;
    const hasEmptySlot = updatedSlots.some((s) => s.currentStock === 0);
    const hasLowSlot = updatedSlots.some((s) => s.status === 'low');

    if (hasEmptySlot || hasLowSlot || newCoinPercent >= 85) {
      machineOverallStatus = 'warning';
    }

    // Update machines list
    setMachines((prev) =>
      prev.map((m) =>
        m.id === machineId
          ? {
              ...m,
              slots: updatedSlots,
              totalRevenue: m.totalRevenue + slot.price,
              todayRevenue: m.todayRevenue + slot.price,
              totalDispenseCount: m.totalDispenseCount + 1,
              todayDispenseCount: m.todayDispenseCount + 1,
              coinBoxAmount: newCoinAmount,
              coinBoxLevelPercent: newCoinPercent,
              status: machineOverallStatus,
            }
          : m
      )
    );

    // Create Transaction record
    const nowIso = new Date().toISOString();
    const txId = `TX-${Date.now().toString().slice(-8)}`;
    const newTx: Transaction = {
      id: txId,
      machineId: targetMachine.id,
      machineName: targetMachine.name,
      buildingName: targetMachine.buildingName,
      floor: targetMachine.floor,
      slotNumber: slot.slotNumber,
      slotName: slot.name,
      padType: slot.padType,
      amount: slot.price,
      paymentMethod,
      status: 'success',
      timestamp: nowIso,
      sensorVerification: 'optical_verified',
      receiptNo: `RC-${Math.floor(10000 + Math.random() * 90000)}`,
    };

    setTransactions((prev) => [newTx, ...prev]);

    // Check if new alert is needed (empty or low stock)
    if (newStock === 0) {
      const emptyAlert: MachineAlert = {
        id: `ALT-${Date.now()}`,
        machineId: targetMachine.id,
        machineName: targetMachine.name,
        type: 'empty_stock',
        severity: 'critical',
        title: `สินค้าหมด (${slot.name})`,
        message: `เซนเซอร์ตรวจพบช่อง ${slot.slotNumber} หมดสต็อกแล้ว (0 ชิ้น) แนะนำให้เติมสินค้าทันที`,
        createdAt: nowIso,
        resolved: false,
      };
      setAlerts((prev) => [emptyAlert, ...prev]);
    } else if (newStock <= slot.lowStockThreshold) {
      // Check if active alert already exists
      const existingAlert = alerts.find(
        (a) => a.machineId === targetMachine.id && a.type === 'low_stock' && !a.resolved
      );
      if (!existingAlert) {
        const lowAlert: MachineAlert = {
          id: `ALT-${Date.now()}`,
          machineId: targetMachine.id,
          machineName: targetMachine.name,
          type: 'low_stock',
          severity: 'warning',
          title: `สินค้าใกล้หมด (ช่อง ${slot.slotNumber})`,
          message: `เซนเซอร์ตรวจพบช่อง ${slot.slotNumber} เหลือ ${newStock} ชิ้น (ต่ำกว่าระดับปลอดภัย)`,
          createdAt: nowIso,
          resolved: false,
        };
        setAlerts((prev) => [lowAlert, ...prev]);
      }
    }

    if (newCoinPercent >= 90) {
      const coinAlert: MachineAlert = {
        id: `ALT-COIN-${Date.now()}`,
        machineId: targetMachine.id,
        machineName: targetMachine.name,
        type: 'coin_full',
        severity: 'warning',
        title: `กล่องรับเหรียญใกล้เต็ม (${newCoinPercent}%)`,
        message: `มียอดเหรียญสะสม ${newCoinAmount.toLocaleString()} บาท จากความจุ ${targetMachine.coinBoxMaxAmount.toLocaleString()} บาท`,
        createdAt: nowIso,
        resolved: false,
      };
      setAlerts((prev) => [coinAlert, ...prev]);
    }

    return {
      success: true,
      message: `จ่ายผ้าอนามัย "${slot.name}" สำเร็จ (เซนเซอร์ตรวจสอบการตกผ่านเรียบร้อย)`,
      transaction: newTx,
    };
  };

  // Refill a single slot
  const refillSlot = (
    machineId: string,
    slotNumber: number,
    refillCount?: number,
    staffName: string = 'เจ้าหน้าที่ฝ่ายอาคาร'
  ) => {
    setMachines((prev) =>
      prev.map((m) => {
        if (m.id !== machineId) return m;

        const updatedSlots = m.slots.map((s) => {
          if (s.slotNumber !== slotNumber) return s;
          const targetStock = refillCount !== undefined ? Math.min(s.maxCapacity, s.currentStock + refillCount) : s.maxCapacity;
          return {
            ...s,
            currentStock: targetStock,
            sensorLevelPercent: Math.round((targetStock / s.maxCapacity) * 100),
            status: 'normal' as SlotStatus,
          };
        });

        // Determine machine status
        const anyEmpty = updatedSlots.some((s) => s.currentStock === 0);
        const anyLow = updatedSlots.some((s) => s.status === 'low');
        const coinHigh = m.coinBoxLevelPercent >= 85;

        return {
          ...m,
          slots: updatedSlots,
          lastRefillAt: new Date().toISOString(),
          status: anyEmpty || anyLow || coinHigh ? 'warning' : 'online',
        };
      })
    );

    // Auto resolve related alerts
    setAlerts((prev) =>
      prev.map((a) => {
        if (a.machineId === machineId && (a.type === 'empty_stock' || a.type === 'low_stock') && !a.resolved) {
          return {
            ...a,
            resolved: true,
            resolvedAt: new Date().toISOString(),
            resolvedBy: staffName,
          };
        }
        return a;
      })
    );

    // Log maintenance
    const targetMachine = machines.find((m) => m.id === machineId);
    const newLog: MaintenanceLog = {
      id: `MNT-${Date.now()}`,
      machineId,
      machineName: targetMachine?.name || machineId,
      staffName,
      actionType: 'refill',
      description: `เติมผ้าอนามัยช่องที่ ${slotNumber} เรียบร้อย เซนเซอร์ตรวจวัดระดับกลับสู่ระดับปกติ`,
      timestamp: new Date().toISOString(),
    };
    setMaintenanceLogs((prev) => [newLog, ...prev]);
  };

  // Refill all slots in a machine
  const refillAllSlots = (machineId: string, staffName: string = 'เจ้าหน้าที่ฝ่ายอาคาร') => {
    const targetMachine = machines.find((m) => m.id === machineId);
    if (!targetMachine) return;

    const itemsAdded: { slotNumber: number; addedCount: number; newStock: number }[] = [];

    setMachines((prev) =>
      prev.map((m) => {
        if (m.id !== machineId) return m;

        const updatedSlots = m.slots.map((s) => {
          const added = s.maxCapacity - s.currentStock;
          itemsAdded.push({
            slotNumber: s.slotNumber,
            addedCount: added,
            newStock: s.maxCapacity,
          });
          return {
            ...s,
            currentStock: s.maxCapacity,
            sensorLevelPercent: 100,
            status: 'normal' as SlotStatus,
          };
        });

        return {
          ...m,
          slots: updatedSlots,
          lastRefillAt: new Date().toISOString(),
          status: m.coinBoxLevelPercent >= 85 ? 'warning' : 'online',
        };
      })
    );

    // Resolve stock alerts for this machine
    setAlerts((prev) =>
      prev.map((a) => {
        if (a.machineId === machineId && (a.type === 'empty_stock' || a.type === 'low_stock') && !a.resolved) {
          return {
            ...a,
            resolved: true,
            resolvedAt: new Date().toISOString(),
            resolvedBy: staffName,
          };
        }
        return a;
      })
    );

    // Log
    const newLog: MaintenanceLog = {
      id: `MNT-${Date.now()}`,
      machineId,
      machineName: targetMachine.name,
      staffName,
      actionType: 'refill',
      description: `เติมผ้าอนามัยเต็มทุกช่อง (ช่อง 1-4) และเช็ดทำความสะอาดหน้าเลนส์เซนเซอร์`,
      timestamp: new Date().toISOString(),
      itemsAdded,
    };
    setMaintenanceLogs((prev) => [newLog, ...prev]);
  };

  // Empty coin box
  const emptyCoinBox = (machineId: string, staffName: string = 'เจ้าหน้าที่การเงินวิทยาลัย') => {
    const targetMachine = machines.find((m) => m.id === machineId);
    if (!targetMachine) return;

    const collected = targetMachine.coinBoxAmount;

    setMachines((prev) =>
      prev.map((m) => {
        if (m.id !== machineId) return m;
        return {
          ...m,
          coinBoxAmount: 0,
          coinBoxLevelPercent: 0,
          status: m.slots.some((s) => s.currentStock === 0) ? 'warning' : 'online',
        };
      })
    );

    // Resolve coin_full alert
    setAlerts((prev) =>
      prev.map((a) => {
        if (a.machineId === machineId && a.type === 'coin_full' && !a.resolved) {
          return {
            ...a,
            resolved: true,
            resolvedAt: new Date().toISOString(),
            resolvedBy: staffName,
          };
        }
        return a;
      })
    );

    // Log
    const newLog: MaintenanceLog = {
      id: `MNT-${Date.now()}`,
      machineId,
      machineName: targetMachine.name,
      staffName,
      actionType: 'coin_collect',
      description: `นำเหรียญออกจากกล่องสะสม ยอดรวม ${collected.toLocaleString()} บาท ส่งมอบการเงินวิทยาลัย`,
      timestamp: new Date().toISOString(),
      coinsCollected: collected,
    };
    setMaintenanceLogs((prev) => [newLog, ...prev]);
  };

  // Resolve Alert
  const resolveAlert = (alertId: string, staffName: string = 'เจ้าหน้าที่ซ่อมบำรุง') => {
    setAlerts((prev) =>
      prev.map((a) => {
        if (a.id === alertId) {
          return {
            ...a,
            resolved: true,
            resolvedAt: new Date().toISOString(),
            resolvedBy: staffName,
          };
        }
        return a;
      })
    );
  };

  // Report Issue by Student
  const reportIssue = (report: Omit<IssueReport, 'id' | 'createdAt' | 'status'>) => {
    const newReport: IssueReport = {
      ...report,
      id: `REP-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      status: 'pending',
    };
    setIssueReports((prev) => [newReport, ...prev]);

    // Also raise an alert in the dashboard
    const newAlert: MachineAlert = {
      id: `ALT-REP-${Date.now()}`,
      machineId: report.machineId,
      machineName: report.machineName,
      type: 'motor_jam',
      severity: 'warning',
      title: `แจ้งปัญหาจากนักศึกษา (${report.category})`,
      message: report.description,
      createdAt: new Date().toISOString(),
      resolved: false,
    };
    setAlerts((prev) => [newAlert, ...prev]);
  };

  // Trigger Anomaly (IoT Simulation Testing for Admin)
  const triggerAnomaly = (machineId: string, type: AlertType) => {
    const targetMachine = machines.find((m) => m.id === machineId);
    if (!targetMachine) return;

    const nowIso = new Date().toISOString();

    if (type === 'empty_stock') {
      setMachines((prev) =>
        prev.map((m) => {
          if (m.id !== machineId) return m;
          const slots = m.slots.map((s, idx) =>
            idx === 0
              ? { ...s, currentStock: 0, sensorLevelPercent: 0, status: 'empty' as SlotStatus }
              : s
          );
          return { ...m, slots, status: 'warning' };
        })
      );
      setAlerts((prev) => [
        {
          id: `ALT-${Date.now()}`,
          machineId,
          machineName: targetMachine.name,
          type: 'empty_stock',
          severity: 'critical',
          title: 'จำลองเซนเซอร์: สินค้าหมดช่องที่ 1',
          message: 'เซนเซอร์ระดับ IR ตรวจพบช่อง 1 สินค้าหมดลงแล้ว (0 ชิ้น)',
          createdAt: nowIso,
          resolved: false,
        },
        ...prev,
      ]);
    } else if (type === 'coin_full') {
      setMachines((prev) =>
        prev.map((m) => {
          if (m.id !== machineId) return m;
          return { ...m, coinBoxLevelPercent: 95, coinBoxAmount: 1900, status: 'warning' };
        })
      );
      setAlerts((prev) => [
        {
          id: `ALT-${Date.now()}`,
          machineId,
          machineName: targetMachine.name,
          type: 'coin_full',
          severity: 'warning',
          title: 'จำลองเซนเซอร์: กล่องเหรียญเต็ม 95%',
          message: 'สวิตช์น้ำหนัก/ระดับเหรียญส่งสัญญาณเตือนกล่องรับเหรียญใกล้เต็ม 1,900 บาท',
          createdAt: nowIso,
          resolved: false,
        },
        ...prev,
      ]);
    } else if (type === 'motor_jam') {
      setMachines((prev) =>
        prev.map((m) => {
          if (m.id !== machineId) return m;
          return { ...m, status: 'error' };
        })
      );
      setAlerts((prev) => [
        {
          id: `ALT-${Date.now()}`,
          machineId,
          machineName: targetMachine.name,
          type: 'motor_jam',
          severity: 'critical',
          title: 'เซนเซอร์ตรวจพบ: สไปรอลมอเตอร์ช่อง 2 ติดขัด (Motor Stall)',
          message: 'กระแสขับมอเตอร์สูงผิดปกติ ตู้ตัดการทำงานช่อง 2 อัตโนมัติเพื่อป้องกันมอเตอร์ไหม้',
          createdAt: nowIso,
          resolved: false,
        },
        ...prev,
      ]);
    } else if (type === 'sensor_offline') {
      setMachines((prev) =>
        prev.map((m) => {
          if (m.id !== machineId) return m;
          return { ...m, status: 'offline', signalStrengthDbm: -110 };
        })
      );
      setAlerts((prev) => [
        {
          id: `ALT-${Date.now()}`,
          machineId,
          machineName: targetMachine.name,
          type: 'sensor_offline',
          severity: 'critical',
          title: 'สัญญาณขาดหาย (IoT Offline Timeout)',
          message: 'ไม่ได้รับการตอบรับจากบอร์ดไมโครคอนโทรลเลอร์เกิน 5 นาที กรุณาตรวจสอบภาคจ่ายไฟและเราเตอร์ WiFi',
          createdAt: nowIso,
          resolved: false,
        },
        ...prev,
      ]);
    }
  };

  const toggleSimulation = () => {
    setIsSimulating((prev) => !prev);
  };

  const resetToDefaultData = () => {
    localStorage.removeItem(STORAGE_KEYS.MACHINES);
    localStorage.removeItem(STORAGE_KEYS.TRANSACTIONS);
    localStorage.removeItem(STORAGE_KEYS.ALERTS);
    localStorage.removeItem(STORAGE_KEYS.LOGS);
    localStorage.removeItem(STORAGE_KEYS.REPORTS);
    setMachines(INITIAL_MACHINES);
    setTransactions(INITIAL_TRANSACTIONS);
    setAlerts(INITIAL_ALERTS);
    setMaintenanceLogs(INITIAL_MAINTENANCE_LOGS);
  };

  // Compute overall stats
  const totalMachines = machines.length;
  const onlineMachines = machines.filter((m) => m.status === 'online').length;
  const warningMachines = machines.filter((m) => m.status === 'warning' || m.status === 'error').length;
  
  let totalStockCount = 0;
  let maxTotalCapacity = 0;
  let totalRevenue = 0;
  let todayRevenue = 0;
  let totalDispenses = 0;
  let todayDispenses = 0;

  machines.forEach((m) => {
    totalRevenue += m.totalRevenue;
    todayRevenue += m.todayRevenue;
    totalDispenses += m.totalDispenseCount;
    todayDispenses += m.todayDispenseCount;
    m.slots.forEach((s) => {
      totalStockCount += s.currentStock;
      maxTotalCapacity += s.maxCapacity;
    });
  });

  const stockPercentage = maxTotalCapacity > 0 ? Math.round((totalStockCount / maxTotalCapacity) * 100) : 0;
  const activeAlertsCount = alerts.filter((a) => !a.resolved).length;

  return (
    <VendingContext.Provider
      value={{
        machines,
        buildings,
        transactions,
        alerts,
        maintenanceLogs,
        issueReports,
        userRole,
        selectedMachineId,
        selectedBuildingId,
        activeTab,
        isSimulating,
        searchTerm,
        filterPadType,
        filterStatus,
        setUserRole,
        setActiveTab,
        setSelectedMachineId,
        setSelectedBuildingId,
        setSearchTerm,
        setFilterPadType,
        setFilterStatus,
        dispensePad,
        refillSlot,
        refillAllSlots,
        emptyCoinBox,
        resolveAlert,
        reportIssue,
        triggerAnomaly,
        toggleSimulation,
        resetToDefaultData,
        totalSystemStats: {
          totalMachines,
          onlineMachines,
          warningMachines,
          totalStockCount,
          maxTotalCapacity,
          stockPercentage,
          totalRevenue,
          todayRevenue,
          totalDispenses,
          todayDispenses,
          activeAlertsCount,
        },
      }}
    >
      {children}
    </VendingContext.Provider>
  );
};

export const useVending = () => {
  const context = useContext(VendingContext);
  if (!context) {
    throw new Error('useVending must be used within a VendingProvider');
  }
  return context;
};
