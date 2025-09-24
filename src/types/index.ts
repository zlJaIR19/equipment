export interface Equipment {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  refrigerant: string;
  capacity: number;
  price: number;
  supplier: string;
  model: string;
  serialNumber?: string;
  installationDate?: Date;
  lastMaintenance?: Date;
  nextMaintenance?: Date;
  status: 'Active' | 'Inactive' | 'Maintenance' | 'Retired';
}

export interface Category {
  id: string;
  name: string;
  description?: string;
  subcategories: Subcategory[];
}

export interface Subcategory {
  id: string;
  categoryId: string;
  name: string;
  description?: string;
}

export interface Refrigerant {
  code: string;
  chemicalName: string;
  safetyGroup: 'A1' | 'A2' | 'A2L' | 'A3' | 'B1' | 'B2' | 'B2L' | 'B3';
  gwp100: number;
  notes?: string;
  isHighlighted?: boolean;
}

export interface Supplier {
  id: string;
  name: string;
  region: string;
  contactInfo: {
    email: string;
    phone: string;
    address: string;
  };
  status: 'Active' | 'Inactive';
}

export interface Maintenance {
  id: string;
  equipmentId: string;
  equipmentName: string;
  lifespan: number; // in years
  serviceInterval: number; // in months
  lastService?: Date;
  nextService: Date;
  notes?: string;
  isOverdue: boolean;
}

export interface Part {
  id: string;
  name: string;
  compatibleModels: string[];
  price: number;
  stock: number;
  supplier: string;
  category: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  status: 'Pending' | 'In Progress' | 'Completed';
  assignedTo?: string;
  dueDate?: Date;
  createdAt: Date;
}

export interface KPIData {
  totalEquipment: number;
  activeSuppliers: number;
  refrigerantTypes: number;
  maintenanceDue: number;
}
