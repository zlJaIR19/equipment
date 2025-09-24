'use client';

import { useState } from 'react';
import Layout from '@/components/layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { mockParts } from '@/data/mockData';
import { Plus, Search, Package, AlertTriangle, CheckCircle } from 'lucide-react';

function getStockBadgeVariant(stock: number) {
  if (stock === 0) return 'danger';
  if (stock <= 5) return 'warning';
  if (stock <= 10) return 'info';
  return 'success';
}

function getStockStatus(stock: number) {
  if (stock === 0) return 'Out of Stock';
  if (stock <= 5) return 'Low Stock';
  if (stock <= 10) return 'Medium Stock';
  return 'In Stock';
}

export default function Parts() {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [supplierFilter, setSupplierFilter] = useState('');

  const filteredParts = mockParts.filter(part => {
    const matchesSearch = part.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !categoryFilter || part.category === categoryFilter;
    const matchesSupplier = !supplierFilter || part.supplier === supplierFilter;
    return matchesSearch && matchesCategory && matchesSupplier;
  });

  const categories = [...new Set(mockParts.map(part => part.category))];
  const suppliers = [...new Set(mockParts.map(part => part.supplier))];

  const outOfStockParts = mockParts.filter(part => part.stock === 0);
  const lowStockParts = mockParts.filter(part => part.stock > 0 && part.stock <= 5);
  const totalValue = mockParts.reduce((sum, part) => sum + (part.price * part.stock), 0);

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Parts Inventory</h1>
            <p className="text-gray-600 mt-2">Manage HVAC parts, stock levels, and compatibility</p>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
            <Plus className="h-4 w-4" />
            <span>Add Part</span>
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Parts</p>
                  <p className="text-2xl font-bold text-gray-900 mt-2">{mockParts.length}</p>
                </div>
                <div className="p-3 rounded-lg bg-blue-50">
                  <Package className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-red-200 bg-red-50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-red-600">Out of Stock</p>
                  <p className="text-2xl font-bold text-red-900 mt-2">{outOfStockParts.length}</p>
                </div>
                <div className="p-3 rounded-lg bg-red-100">
                  <AlertTriangle className="h-6 w-6 text-red-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-yellow-200 bg-yellow-50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-yellow-600">Low Stock</p>
                  <p className="text-2xl font-bold text-yellow-900 mt-2">{lowStockParts.length}</p>
                </div>
                <div className="p-3 rounded-lg bg-yellow-100">
                  <AlertTriangle className="h-6 w-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-green-200 bg-green-50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-green-600">Total Value</p>
                  <p className="text-2xl font-bold text-green-900 mt-2">${totalValue.toLocaleString()}</p>
                </div>
                <div className="p-3 rounded-lg bg-green-100">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search parts..."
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

        {/* Parts Table */}
        <Card>
          <CardHeader>
            <CardTitle>Parts Inventory ({filteredParts.length} items)</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Part ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Compatible Models</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Stock Status</TableHead>
                  <TableHead>Supplier</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredParts.map((part) => {
                  const isOutOfStock = part.stock === 0;
                  const isLowStock = part.stock > 0 && part.stock <= 5;
                  
                  return (
                    <TableRow 
                      key={part.id}
                      className={
                        isOutOfStock ? 'bg-red-50 border-l-4 border-red-400' :
                        isLowStock ? 'bg-yellow-50 border-l-4 border-yellow-400' :
                        ''
                      }
                    >
                      <TableCell className="font-medium">{part.id}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Package className="h-4 w-4 text-gray-400" />
                          <span>{part.name}</span>
                        </div>
                      </TableCell>
                      <TableCell>{part.category}</TableCell>
                      <TableCell>
                        <div className="max-w-xs">
                          {part.compatibleModels.length > 0 ? (
                            <div>
                              <span className="text-sm">{part.compatibleModels[0]}</span>
                              {part.compatibleModels.length > 1 && (
                                <span className="text-xs text-gray-500 ml-1">
                                  +{part.compatibleModels.length - 1} more
                                </span>
                              )}
                            </div>
                          ) : (
                            <span className="text-gray-400">Universal</span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>${part.price.toLocaleString()}</TableCell>
                      <TableCell className="font-medium">{part.stock}</TableCell>
                      <TableCell>
                        <Badge variant={getStockBadgeVariant(part.stock)}>
                          {getStockStatus(part.stock)}
                        </Badge>
                      </TableCell>
                      <TableCell>{part.supplier}</TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <button className="text-blue-600 hover:text-blue-800 text-sm">Edit</button>
                          <button className="text-green-600 hover:text-green-800 text-sm">Reorder</button>
                          <button className="text-red-600 hover:text-red-800 text-sm">Delete</button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Inventory Guidelines */}
        <Card className="bg-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-blue-800">Inventory Management Guidelines</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
              <div>
                <h4 className="font-semibold text-blue-800 mb-2">Stock Levels</h4>
                <ul className="space-y-1 text-blue-700">
                  <li><strong>Out of Stock:</strong> 0 units - Immediate reorder</li>
                  <li><strong>Low Stock:</strong> 1-5 units - Plan reorder</li>
                  <li><strong>Medium Stock:</strong> 6-10 units - Monitor usage</li>
                  <li><strong>In Stock:</strong> 11+ units - Adequate supply</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-blue-800 mb-2">Part Categories</h4>
                <ul className="space-y-1 text-blue-700">
                  <li><strong>Filters:</strong> Regular replacement items</li>
                  <li><strong>Motors:</strong> High-value repair components</li>
                  <li><strong>Refrigerants:</strong> Regulated substances</li>
                  <li><strong>Controls:</strong> Electronic components</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
