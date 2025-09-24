'use client';

import Layout from '@/components/layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { mockKPIData, mockEquipment } from '@/data/mockData';
import { Settings, Users, Snowflake, Wrench, TrendingUp, TrendingDown } from 'lucide-react';

const kpiCards = [
  {
    title: 'Total Equipment',
    value: mockKPIData.totalEquipment,
    icon: Settings,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    trend: '+12%',
    trendUp: true
  },
  {
    title: 'Active Suppliers',
    value: mockKPIData.activeSuppliers,
    icon: Users,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
    trend: '+3%',
    trendUp: true
  },
  {
    title: 'Refrigerant Types',
    value: mockKPIData.refrigerantTypes,
    icon: Snowflake,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
    trend: '0%',
    trendUp: false
  },
  {
    title: 'Maintenance Due',
    value: mockKPIData.maintenanceDue,
    icon: Wrench,
    color: 'text-red-600',
    bgColor: 'bg-red-50',
    trend: '-8%',
    trendUp: false
  }
];

function getStatusBadgeVariant(status: string) {
  switch (status) {
    case 'Active': return 'success';
    case 'Maintenance': return 'warning';
    case 'Inactive': return 'default';
    case 'Retired': return 'danger';
    default: return 'default';
  }
}

export default function Dashboard() {
  const recentEquipment = mockEquipment.slice(0, 5);

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome to your HVAC Inventory Management System</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {kpiCards.map((kpi, index) => {
            const Icon = kpi.icon;
            return (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">{kpi.title}</p>
                      <p className="text-2xl font-bold text-gray-900 mt-2">{kpi.value}</p>
                      <div className="flex items-center mt-2">
                        {kpi.trendUp ? (
                          <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                        ) : (
                          <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
                        )}
                        <span className={`text-sm ${
                          kpi.trendUp ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {kpi.trend}
                        </span>
                        <span className="text-sm text-gray-500 ml-1">vs last month</span>
                      </div>
                    </div>
                    <div className={`p-3 rounded-lg ${kpi.bgColor}`}>
                      <Icon className={`h-6 w-6 ${kpi.color}`} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Recent Equipment */}
        <Card>
          <CardHeader>
            <CardTitle>Recently Added Equipment</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Equipment ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Refrigerant</TableHead>
                  <TableHead>Capacity (BTU)</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentEquipment.map((equipment) => (
                  <TableRow key={equipment.id}>
                    <TableCell className="font-medium">{equipment.id}</TableCell>
                    <TableCell>{equipment.name}</TableCell>
                    <TableCell>{equipment.category}</TableCell>
                    <TableCell>
                      <Badge variant={equipment.refrigerant.includes('A2L') ? 'warning' : 'default'}>
                        {equipment.refrigerant}
                      </Badge>
                    </TableCell>
                    <TableCell>{equipment.capacity.toLocaleString()}</TableCell>
                    <TableCell>${equipment.price.toLocaleString()}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusBadgeVariant(equipment.status)}>
                        {equipment.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
