export type PadType = 'winged_regular' | 'night_heavy' | 'ultra_slim' | 'panty_liner';

export type MachineStatus = 'online' | 'warning' | 'error' | 'offline';

export type SlotStatus = 'normal' | 'low' | 'empty' | 'jammed';

export type PaymentMethod = 'coin' | 'qr_promptpay' | 'student_card' | 'free_welfare';

export type AlertSeverity = 'critical' | 'warning' | 'info';

export type AlertType = 
  | 'low_stock' 
  | 'empty_stock' 
  | 'coin_full' 
  | 'motor_jam' 
  | 'sensor_offline' 
  | 'door_open' 
  | 'power_loss';

export interface SanitarySlot {
  id: string; // e.g. "SLOT-1"
  slotNumber: number; // 1, 2, 3, 4
  name: string; // e.g. "แบบมีปีก กลางวัน (24 ซม.)"
  padType: PadType;
  brandName: string; // e.g. "Laurier Soft & Safe", "Sofy Comfort Nite"
  padLengthCm: number;
  price: number; // in THB
  currentStock: number;
  maxCapacity: number;
  sensorLevelPercent: number; // 0 - 100% from IR sensor
  status: SlotStatus;
  lastDispensedAt?: string;
  lowStockThreshold: number; // default e.g. 3 or 4
}

export interface MachineAlert {
  id: string;
  machineId: string;
  machineName: string;
  type: AlertType;
  severity: AlertSeverity;
  title: string;
  message: string;
  createdAt: string;
  resolved: boolean;
  resolvedAt?: string;
  resolvedBy?: string;
}

export interface VendingMachine {
  id: string; // e.g. "SM-01"
  code: string; // "VEND-BLD1-F1"
  name: string; // "ตู้ตึก 1 (วิทยบริการ) ชั้น 1"
  buildingId: string;
  buildingName: string;
  buildingCode: string;
  floor: number;
  locationDetail: string; // "ห้องน้ำหญิงฝั่งตะวันออก ข้างลิฟต์โดยสาร"
  status: MachineStatus;
  slots: SanitarySlot[];
  totalRevenue: number;
  totalDispenseCount: number;
  todayRevenue: number;
  todayDispenseCount: number;
  coinBoxLevelPercent: number;
  coinBoxAmount: number; // current coins collected in THB
  coinBoxMaxAmount: number; // e.g. 2000 THB
  temperatureC: number;
  humidityPercent: number;
  powerSource: 'ac_grid' | 'battery_backup';
  batteryPercent: number;
  signalStrengthDbm: number; // e.g. -68 dBm (4G/WiFi)
  lastHeartbeat: string;
  lastRefillAt: string;
  lastMaintenanceAt: string;
  mapCoords: {
    x: number; // percentage on campus map (0-100)
    y: number; // percentage on campus map (0-100)
    lat: number;
    lng: number;
  };
  notes?: string;
}

export interface Transaction {
  id: string; // e.g. "TX-20260826-001"
  machineId: string;
  machineName: string;
  buildingName: string;
  floor: number;
  slotNumber: number;
  slotName: string;
  padType: PadType;
  amount: number;
  paymentMethod: PaymentMethod;
  status: 'success' | 'failed' | 'refunded';
  timestamp: string;
  sensorVerification: 'optical_verified' | 'drop_switch_verified' | 'timeout_error';
  receiptNo: string;
}

export interface CampusBuilding {
  id: string;
  code: string;
  name: string;
  thaiName: string;
  category: 'academic' | 'facility' | 'dormitory' | 'activity';
  description: string;
  floors: number[];
  mapX: number;
  mapY: number;
  mapWidth: number;
  mapHeight: number;
  restroomsFemaleCount: number;
}

export interface MaintenanceLog {
  id: string;
  machineId: string;
  machineName: string;
  staffName: string;
  actionType: 'refill' | 'repair' | 'coin_collect' | 'routine_check' | 'sensor_calibrate';
  description: string;
  timestamp: string;
  itemsAdded?: { slotNumber: number; addedCount: number; newStock: number }[];
  coinsCollected?: number;
}

export interface IssueReport {
  id: string;
  machineId: string;
  machineName: string;
  reporterRole: 'student' | 'visitor' | 'staff';
  reporterContact?: string;
  category: 'coin_stuck' | 'no_drop' | 'wrong_change' | 'pad_out' | 'qr_error' | 'other';
  description: string;
  status: 'pending' | 'in_progress' | 'resolved';
  createdAt: string;
}
