'use client';

import { useState } from 'react';
import Layout from '@/components/layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { mockEquipment, mockCategories, mockRefrigerants, mockSuppliers } from '@/data/mockData';
import { Plus, Search, Filter } from 'lucide-react';

function getStatusBadgeVariant(status: string) {
  switch (status) {
    case 'Active': return 'success';
    case 'Maintenance': return 'warning';
    case 'Inactive': return 'default';
    case 'Retired': return 'danger';
    default: return 'default';
  }
}

export default function Equipment() {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [refrigerantFilter, setRefrigerantFilter] = useState('');
  const [supplierFilter, setSupplierFilter] = useState('');

  const filteredEquipment = mockEquipment.filter(equipment => {
    const matchesSearch = equipment.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         equipment.model.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !categoryFilter || equipment.category === categoryFilter;
    const matchesRefrigerant = !refrigerantFilter || equipment.refrigerant === refrigerantFilter;
    const matchesSupplier = !supplierFilter || equipment.supplier === supplierFilter;
    
    return matchesSearch && matchesCategory && matchesRefrigerant && matchesSupplier;
  });

  const categories = [...new Set(mockEquipment.map(eq => eq.category))];
  const refrigerants = [...new Set(mockEquipment.map(eq => eq.refrigerant))];
  const suppliers = [...new Set(mockEquipment.map(eq => eq.supplier))];

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Equipment</h1>
            <p className="text-gray-600 mt-2">Manage your HVAC equipment inventory</p>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
            <Plus className="h-4 w-4" />
            <span>Add Equipment</span>
          </button>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search equipment..."
                  className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              {/* Category Filter */}
              <select
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                <option value="">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>

              {/* Refrigerant Filter */}
              <select
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={refrigerantFilter}
                onChange={(e) => setRefrigerantFilter(e.target.value)}
              >
                <option value="">All Refrigerants</option>
                {refrigerants.map(refrigerant => (
                  <option key={refrigerant} value={refrigerant}>{refrigerant}</option>
                ))}
              </select>

              {/* Supplier Filter */}
              <select
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={supplierFilter}
                onChange={(e) => setSupplierFilter(e.target.value)}
              >
                <option value="">All Suppliers</option>
                {suppliers.map(supplier => (
                  <option key={supplier} value={supplier}>{supplier}</option>
                ))}
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Equipment Table */}
        <Card>
          <CardHeader>
            <CardTitle>Equipment List ({filteredEquipment.length} items)</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Equipment ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Subcategory</TableHead>
                  <TableHead>Refrigerant</TableHead>
                  <TableHead>Capacity (BTU)</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Supplier</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEquipment.map((equipment) => (
                  <TableRow key={equipment.id}>
                    <TableCell className="font-medium">{equipment.id}</TableCell>
                    <TableCell>
                      <div>
                        <div className="font-medium">{equipment.name}</div>
                        <div className="text-sm text-gray-500">{equipment.model}</div>
                      </div>
                    </TableCell>
                    <TableCell>{equipment.category}</TableCell>
                    <TableCell>{equipment.subcategory}</TableCell>
                    <TableCell>
                      <Badge variant={equipment.refrigerant.includes('A2L') ? 'warning' : 'default'}>
                        {equipment.refrigerant}
                      </Badge>
                    </TableCell>
                    <TableCell>{equipment.capacity.toLocaleString()}</TableCell>
                    <TableCell>${equipment.price.toLocaleString()}</TableCell>
                    <TableCell>{equipment.supplier}</TableCell>
                    <TableCell>
                      <Badge variant={getStatusBadgeVariant(equipment.status)}>
                        {equipment.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <button className="text-blue-600 hover:text-blue-800 text-sm">Edit</button>
                        <button className="text-red-600 hover:text-red-800 text-sm">Delete</button>
                      </div>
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
