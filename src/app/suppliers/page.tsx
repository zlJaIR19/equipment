'use client';

import Layout from '@/components/layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { mockSuppliers } from '@/data/mockData';
import { Plus, Users, MapPin, Phone, Mail, Building } from 'lucide-react';

function getStatusBadgeVariant(status: string) {
  switch (status) {
    case 'Active': return 'success';
    case 'Inactive': return 'default';
    default: return 'default';
  }
}

export default function Suppliers() {
  const activeSuppliers = mockSuppliers.filter(supplier => supplier.status === 'Active');
  const inactiveSuppliers = mockSuppliers.filter(supplier => supplier.status === 'Inactive');

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Suppliers</h1>
            <p className="text-gray-600 mt-2">Manage HVAC equipment and parts suppliers</p>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
            <Plus className="h-4 w-4" />
            <span>Add Supplier</span>
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Suppliers</p>
                  <p className="text-2xl font-bold text-gray-900 mt-2">{mockSuppliers.length}</p>
                </div>
                <div className="p-3 rounded-lg bg-blue-50">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-green-200 bg-green-50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-green-600">Active Suppliers</p>
                  <p className="text-2xl font-bold text-green-900 mt-2">{activeSuppliers.length}</p>
                </div>
                <div className="p-3 rounded-lg bg-green-100">
                  <Building className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-gray-200 bg-gray-50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Inactive Suppliers</p>
                  <p className="text-2xl font-bold text-gray-900 mt-2">{inactiveSuppliers.length}</p>
                </div>
                <div className="p-3 rounded-lg bg-gray-100">
                  <Users className="h-6 w-6 text-gray-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Suppliers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockSuppliers.map((supplier) => (
            <Card key={supplier.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{supplier.name}</CardTitle>
                  <Badge variant={getStatusBadgeVariant(supplier.status)}>
                    {supplier.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <MapPin className="h-4 w-4" />
                  <span>{supplier.region}</span>
                </div>
                
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Mail className="h-4 w-4" />
                  <a 
                    href={`mailto:${supplier.contactInfo.email}`}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    {supplier.contactInfo.email}
                  </a>
                </div>
                
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <Phone className="h-4 w-4" />
                  <a 
                    href={`tel:${supplier.contactInfo.phone}`}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    {supplier.contactInfo.phone}
                  </a>
                </div>
                
                <div className="flex items-start space-x-2 text-sm text-gray-600">
                  <Building className="h-4 w-4 mt-0.5" />
                  <span className="leading-tight">{supplier.contactInfo.address}</span>
                </div>
                
                <div className="pt-3 border-t border-gray-200">
                  <div className="flex space-x-2">
                    <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded text-sm transition-colors">
                      Contact
                    </button>
                    <button className="flex-1 border border-gray-300 hover:bg-gray-50 text-gray-700 px-3 py-2 rounded text-sm transition-colors">
                      Edit
                    </button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Suppliers Table */}
        <Card>
          <CardHeader>
            <CardTitle>Supplier Directory</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Supplier Name</TableHead>
                  <TableHead>Region</TableHead>
                  <TableHead>Contact Email</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockSuppliers.map((supplier) => (
                  <TableRow key={supplier.id}>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Building className="h-4 w-4 text-gray-400" />
                        <div>
                          <div className="font-medium">{supplier.name}</div>
                          <div className="text-sm text-gray-500">{supplier.id}</div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4 text-gray-400" />
                        <span>{supplier.region}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <a 
                        href={`mailto:${supplier.contactInfo.email}`}
                        className="text-blue-600 hover:text-blue-800 flex items-center space-x-1"
                      >
                        <Mail className="h-4 w-4" />
                        <span>{supplier.contactInfo.email}</span>
                      </a>
                    </TableCell>
                    <TableCell>
                      <a 
                        href={`tel:${supplier.contactInfo.phone}`}
                        className="text-blue-600 hover:text-blue-800 flex items-center space-x-1"
                      >
                        <Phone className="h-4 w-4" />
                        <span>{supplier.contactInfo.phone}</span>
                      </a>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getStatusBadgeVariant(supplier.status)}>
                        {supplier.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <button className="text-blue-600 hover:text-blue-800 text-sm">Edit</button>
                        <button className="text-green-600 hover:text-green-800 text-sm">Contact</button>
                        <button className="text-red-600 hover:text-red-800 text-sm">Deactivate</button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Supplier Management Guidelines */}
        <Card className="bg-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-blue-800">Supplier Management Guidelines</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
              <div>
                <h4 className="font-semibold text-blue-800 mb-2">Supplier Evaluation</h4>
                <ul className="space-y-1 text-blue-700">
                  <li>• Product quality and reliability</li>
                  <li>• Competitive pricing and terms</li>
                  <li>• Delivery performance and logistics</li>
                  <li>• Technical support and service</li>
                  <li>• Financial stability and reputation</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-blue-800 mb-2">Regional Coverage</h4>
                <ul className="space-y-1 text-blue-700">
                  <li>• <strong>North America:</strong> Primary market coverage</li>
                  <li>• <strong>Southeast:</strong> Regional specialists</li>
                  <li>• <strong>West Coast:</strong> Technology partners</li>
                  <li>• Maintain diverse supplier base</li>
                  <li>• Regular performance reviews</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
