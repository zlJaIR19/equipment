'use client';

import Layout from '@/components/layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { mockMaintenance } from '@/data/mockData';
import { Plus, AlertCircle, Calendar, Clock } from 'lucide-react';

function formatDate(date: Date) {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

function getDaysUntilService(nextService: Date) {
  const today = new Date();
  const diffTime = nextService.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

export default function Maintenance() {
  const overdueItems = mockMaintenance.filter(item => item.isOverdue);
  const upcomingItems = mockMaintenance.filter(item => !item.isOverdue && getDaysUntilService(item.nextService) <= 30);
  const scheduledItems = mockMaintenance.filter(item => !item.isOverdue && getDaysUntilService(item.nextService) > 30);

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Maintenance</h1>
            <p className="text-gray-600 mt-2">Equipment maintenance scheduling and life expectancy tracking</p>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
            <Plus className="h-4 w-4" />
            <span>Schedule Maintenance</span>
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-red-200 bg-red-50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-red-600">Overdue</p>
                  <p className="text-2xl font-bold text-red-900 mt-2">{overdueItems.length}</p>
                </div>
                <div className="p-3 rounded-lg bg-red-100">
                  <AlertCircle className="h-6 w-6 text-red-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-yellow-200 bg-yellow-50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-yellow-600">Due Soon (30 days)</p>
                  <p className="text-2xl font-bold text-yellow-900 mt-2">{upcomingItems.length}</p>
                </div>
                <div className="p-3 rounded-lg bg-yellow-100">
                  <Clock className="h-6 w-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-green-200 bg-green-50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-green-600">Scheduled</p>
                  <p className="text-2xl font-bold text-green-900 mt-2">{scheduledItems.length}</p>
                </div>
                <div className="p-3 rounded-lg bg-green-100">
                  <Calendar className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Overdue Maintenance - Highlighted */}
        {overdueItems.length > 0 && (
          <Card className="border-red-200 bg-red-50">
            <CardHeader className="bg-red-100 border-b border-red-200">
              <div className="flex items-center space-x-2">
                <AlertCircle className="h-5 w-5 text-red-600" />
                <CardTitle className="text-red-800">Overdue Maintenance</CardTitle>
              </div>
              <p className="text-sm text-red-700 mt-2">
                These items require immediate attention
              </p>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Equipment</TableHead>
                    <TableHead>Last Service</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Days Overdue</TableHead>
                    <TableHead>Service Interval</TableHead>
                    <TableHead>Notes</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {overdueItems.map((item) => (
                    <TableRow key={item.id} className="bg-red-25">
                      <TableCell className="font-medium text-red-900">{item.equipmentName}</TableCell>
                      <TableCell className="text-red-800">
                        {item.lastService ? formatDate(item.lastService) : 'Never'}
                      </TableCell>
                      <TableCell className="text-red-800">{formatDate(item.nextService)}</TableCell>
                      <TableCell>
                        <Badge variant="danger">
                          {Math.abs(getDaysUntilService(item.nextService))} days
                        </Badge>
                      </TableCell>
                      <TableCell className="text-red-700">{item.serviceInterval} months</TableCell>
                      <TableCell className="text-red-700">{item.notes}</TableCell>
                      <TableCell>
                        <button className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm">
                          Schedule Now
                        </button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        )}

        {/* All Maintenance Items */}
        <Card>
          <CardHeader>
            <CardTitle>Maintenance Schedule ({mockMaintenance.length} items)</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Equipment</TableHead>
                  <TableHead>Lifespan (Years)</TableHead>
                  <TableHead>Service Interval</TableHead>
                  <TableHead>Last Service</TableHead>
                  <TableHead>Next Service</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Notes</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockMaintenance.map((item) => {
                  const daysUntil = getDaysUntilService(item.nextService);
                  const isOverdue = item.isOverdue;
                  const isDueSoon = !isOverdue && daysUntil <= 30;
                  
                  return (
                    <TableRow 
                      key={item.id}
                      className={
                        isOverdue ? 'bg-red-50 border-l-4 border-red-400' :
                        isDueSoon ? 'bg-yellow-50 border-l-4 border-yellow-400' :
                        'hover:bg-gray-50'
                      }
                    >
                      <TableCell className="font-medium">{item.equipmentName}</TableCell>
                      <TableCell>{item.lifespan} years</TableCell>
                      <TableCell>{item.serviceInterval} months</TableCell>
                      <TableCell>
                        {item.lastService ? formatDate(item.lastService) : 'Never'}
                      </TableCell>
                      <TableCell>{formatDate(item.nextService)}</TableCell>
                      <TableCell>
                        {isOverdue && (
                          <Badge variant="danger">
                            Overdue ({Math.abs(daysUntil)} days)
                          </Badge>
                        )}
                        {isDueSoon && !isOverdue && (
                          <Badge variant="warning">
                            Due in {daysUntil} days
                          </Badge>
                        )}
                        {!isOverdue && !isDueSoon && (
                          <Badge variant="success">
                            Scheduled
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell className="max-w-xs truncate">{item.notes}</TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <button className="text-blue-600 hover:text-blue-800 text-sm">Edit</button>
                          <button className="text-green-600 hover:text-green-800 text-sm">Complete</button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Life Expectancy Guidelines */}
        <Card className="bg-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-blue-800">Equipment Life Expectancy Guidelines</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
              <div>
                <h4 className="font-semibold text-blue-800 mb-2">Air Conditioning</h4>
                <ul className="space-y-1 text-blue-700">
                  <li>Central AC: 12-15 years</li>
                  <li>Window Units: 8-10 years</li>
                  <li>Heat Pumps: 10-15 years</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-blue-800 mb-2">Heating</h4>
                <ul className="space-y-1 text-blue-700">
                  <li>Gas Furnaces: 15-20 years</li>
                  <li>Electric Furnaces: 20-30 years</li>
                  <li>Boilers: 15-30 years</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-blue-800 mb-2">Service Intervals</h4>
                <ul className="space-y-1 text-blue-700">
                  <li>Filter Changes: 1-3 months</li>
                  <li>System Tune-up: 6-12 months</li>
                  <li>Duct Cleaning: 3-5 years</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
