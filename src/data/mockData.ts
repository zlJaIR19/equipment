import { Equipment, Category, Refrigerant, Supplier, Maintenance, Part, Task, KPIData } from '@/types';

export const mockCategories: Category[] = [
  {
    id: 'cat-001',
    name: 'Air Conditioning',
    description: 'Cooling and climate control systems',
    subcategories: [
      { id: 'sub-001', categoryId: 'cat-001', name: 'Split Systems', description: 'Wall-mounted and floor-standing units' },
      { id: 'sub-002', categoryId: 'cat-001', name: 'Central Air', description: 'Ducted central air conditioning' },
      { id: 'sub-003', categoryId: 'cat-001', name: 'VRF Systems', description: 'Variable Refrigerant Flow systems' },
    ]
  },
  {
    id: 'cat-002',
    name: 'Heating',
    description: 'Heating systems and equipment',
    subcategories: [
      { id: 'sub-004', categoryId: 'cat-002', name: 'Heat Pumps', description: 'Air source and ground source heat pumps' },
      { id: 'sub-005', categoryId: 'cat-002', name: 'Furnaces', description: 'Gas and electric furnaces' },
      { id: 'sub-006', categoryId: 'cat-002', name: 'Boilers', description: 'Hot water and steam boilers' },
    ]
  },
  {
    id: 'cat-003',
    name: 'Ventilation',
    description: 'Air movement and quality systems',
    subcategories: [
      { id: 'sub-007', categoryId: 'cat-003', name: 'Exhaust Fans', description: 'Bathroom and kitchen exhaust fans' },
      { id: 'sub-008', categoryId: 'cat-003', name: 'ERV/HRV', description: 'Energy and heat recovery ventilators' },
      { id: 'sub-009', categoryId: 'cat-003', name: 'Ductwork', description: 'Air distribution systems' },
    ]
  },
  {
    id: 'cat-004',
    name: 'Refrigeration',
    description: 'Commercial and residential refrigeration',
    subcategories: [
      { id: 'sub-010', categoryId: 'cat-004', name: 'Walk-in Coolers', description: 'Commercial walk-in refrigeration' },
      { id: 'sub-011', categoryId: 'cat-004', name: 'Display Cases', description: 'Retail refrigerated display cases' },
      { id: 'sub-012', categoryId: 'cat-004', name: 'Ice Machines', description: 'Commercial ice making equipment' },
    ]
  }
];

export const mockRefrigerants: Refrigerant[] = [
  { code: 'R-410A', chemicalName: 'Difluoromethane/Pentafluoroethane', safetyGroup: 'A1', gwp100: 2088, notes: 'Common residential refrigerant' },
  { code: 'R-32', chemicalName: 'Difluoromethane', safetyGroup: 'A2L', gwp100: 675, notes: 'Lower GWP alternative', isHighlighted: true },
  { code: 'R-454B', chemicalName: 'Difluoromethane/Trifluoroiodomethane', safetyGroup: 'A2L', gwp100: 466, notes: 'R-410A replacement', isHighlighted: true },
  { code: 'R-134a', chemicalName: 'Tetrafluoroethane', safetyGroup: 'A1', gwp100: 1430, notes: 'Automotive and commercial use' },
  { code: 'R-290', chemicalName: 'Propane', safetyGroup: 'A3', gwp100: 3, notes: 'Natural refrigerant, flammable' },
  { code: 'R-600a', chemicalName: 'Isobutane', safetyGroup: 'A3', gwp100: 3, notes: 'Domestic refrigeration' },
  { code: 'R-744', chemicalName: 'Carbon Dioxide', safetyGroup: 'A1', gwp100: 1, notes: 'Natural refrigerant, high pressure' },
  { code: 'R-717', chemicalName: 'Ammonia', safetyGroup: 'B2L', gwp100: 0, notes: 'Industrial refrigeration, toxic' },
];

export const mockSuppliers: Supplier[] = [
  {
    id: 'sup-001',
    name: 'HVAC Supply Co.',
    region: 'North America',
    contactInfo: {
      email: 'orders@hvacsupply.com',
      phone: '+1-555-0123',
      address: '123 Industrial Blvd, Chicago, IL 60601'
    },
    status: 'Active'
  },
  {
    id: 'sup-002',
    name: 'Climate Control Systems',
    region: 'Southeast',
    contactInfo: {
      email: 'sales@climatecontrol.com',
      phone: '+1-555-0456',
      address: '456 Tech Park Dr, Atlanta, GA 30309'
    },
    status: 'Active'
  },
  {
    id: 'sup-003',
    name: 'Refrigeration Specialists',
    region: 'West Coast',
    contactInfo: {
      email: 'info@refspec.com',
      phone: '+1-555-0789',
      address: '789 Commerce Way, Los Angeles, CA 90210'
    },
    status: 'Active'
  }
];

export const mockEquipment: Equipment[] = [
  {
    id: 'eq-001',
    name: 'Carrier 24ABC6',
    category: 'Air Conditioning',
    subcategory: 'Split Systems',
    refrigerant: 'R-410A',
    capacity: 36000,
    price: 2850,
    supplier: 'HVAC Supply Co.',
    model: '24ABC636A003',
    serialNumber: 'CAR2024001',
    installationDate: new Date('2024-01-15'),
    lastMaintenance: new Date('2024-06-15'),
    nextMaintenance: new Date('2024-12-15'),
    status: 'Active'
  },
  {
    id: 'eq-002',
    name: 'Trane XR16',
    category: 'Air Conditioning',
    subcategory: 'Central Air',
    refrigerant: 'R-32',
    capacity: 48000,
    price: 3200,
    supplier: 'Climate Control Systems',
    model: 'XR16048A100',
    serialNumber: 'TRA2024002',
    installationDate: new Date('2024-02-20'),
    lastMaintenance: new Date('2024-07-20'),
    nextMaintenance: new Date('2025-01-20'),
    status: 'Active'
  },
  {
    id: 'eq-003',
    name: 'Mitsubishi MXZ-4C36NAHZ',
    category: 'Air Conditioning',
    subcategory: 'VRF Systems',
    refrigerant: 'R-454B',
    capacity: 36000,
    price: 4500,
    supplier: 'Refrigeration Specialists',
    model: 'MXZ-4C36NAHZ',
    serialNumber: 'MIT2024003',
    installationDate: new Date('2024-03-10'),
    status: 'Active'
  },
  {
    id: 'eq-004',
    name: 'Lennox HP21',
    category: 'Heating',
    subcategory: 'Heat Pumps',
    refrigerant: 'R-410A',
    capacity: 24000,
    price: 3800,
    supplier: 'HVAC Supply Co.',
    model: 'HP21-024-230',
    serialNumber: 'LEN2024004',
    installationDate: new Date('2024-01-25'),
    lastMaintenance: new Date('2024-05-25'),
    nextMaintenance: new Date('2024-11-25'),
    status: 'Maintenance'
  },
  {
    id: 'eq-005',
    name: 'Goodman GMH95',
    category: 'Heating',
    subcategory: 'Furnaces',
    refrigerant: 'N/A',
    capacity: 80000,
    price: 1200,
    supplier: 'Climate Control Systems',
    model: 'GMH950804CN',
    serialNumber: 'GOD2024005',
    installationDate: new Date('2023-11-15'),
    lastMaintenance: new Date('2024-08-15'),
    nextMaintenance: new Date('2025-02-15'),
    status: 'Active'
  }
];

export const mockMaintenance: Maintenance[] = [
  {
    id: 'mnt-001',
    equipmentId: 'eq-001',
    equipmentName: 'Carrier 24ABC6',
    lifespan: 15,
    serviceInterval: 6,
    lastService: new Date('2024-06-15'),
    nextService: new Date('2024-12-15'),
    notes: 'Filter replacement and coil cleaning',
    isOverdue: false
  },
  {
    id: 'mnt-002',
    equipmentId: 'eq-004',
    equipmentName: 'Lennox HP21',
    lifespan: 12,
    serviceInterval: 6,
    lastService: new Date('2024-05-25'),
    nextService: new Date('2024-11-25'),
    notes: 'Heat pump maintenance due',
    isOverdue: true
  },
  {
    id: 'mnt-003',
    equipmentId: 'eq-005',
    equipmentName: 'Goodman GMH95',
    lifespan: 20,
    serviceInterval: 12,
    lastService: new Date('2024-08-15'),
    nextService: new Date('2025-02-15'),
    notes: 'Annual furnace inspection',
    isOverdue: false
  }
];

export const mockParts: Part[] = [
  {
    id: 'prt-001',
    name: 'Air Filter MERV 11',
    compatibleModels: ['24ABC636A003', 'XR16048A100'],
    price: 25,
    stock: 50,
    supplier: 'HVAC Supply Co.',
    category: 'Filters'
  },
  {
    id: 'prt-002',
    name: 'Condenser Fan Motor',
    compatibleModels: ['24ABC636A003'],
    price: 185,
    stock: 8,
    supplier: 'HVAC Supply Co.',
    category: 'Motors'
  },
  {
    id: 'prt-003',
    name: 'Refrigerant R-32 (25lb)',
    compatibleModels: ['XR16048A100', 'MXZ-4C36NAHZ'],
    price: 320,
    stock: 12,
    supplier: 'Refrigeration Specialists',
    category: 'Refrigerants'
  }
];

export const mockTasks: Task[] = [
  {
    id: 'tsk-001',
    title: 'Update refrigerant inventory',
    description: 'Conduct physical count of all refrigerant cylinders and update system records',
    priority: 'High',
    status: 'In Progress',
    assignedTo: 'John Smith',
    dueDate: new Date('2024-12-01'),
    createdAt: new Date('2024-11-15')
  },
  {
    id: 'tsk-002',
    title: 'Schedule winter maintenance',
    description: 'Plan and schedule preventive maintenance for all heating equipment before winter season',
    priority: 'Critical',
    status: 'Pending',
    assignedTo: 'Sarah Johnson',
    dueDate: new Date('2024-11-30'),
    createdAt: new Date('2024-11-10')
  },
  {
    id: 'tsk-003',
    title: 'Supplier contract renewal',
    description: 'Review and renew contracts with key HVAC suppliers for next fiscal year',
    priority: 'Medium',
    status: 'Completed',
    assignedTo: 'Mike Davis',
    dueDate: new Date('2024-11-15'),
    createdAt: new Date('2024-10-01')
  }
];

export const mockKPIData: KPIData = {
  totalEquipment: mockEquipment.length,
  activeSuppliers: mockSuppliers.filter(s => s.status === 'Active').length,
  refrigerantTypes: mockRefrigerants.length,
  maintenanceDue: mockMaintenance.filter(m => m.isOverdue).length
};
