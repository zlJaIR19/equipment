'use client';

import { useState } from 'react';
import Layout from '@/components/layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/Table';
import { mockCategories } from '@/data/mockData';
import { Plus, FolderTree, Folder, ChevronRight, ChevronDown } from 'lucide-react';

export default function Categories() {
  const [expandedCategories, setExpandedCategories] = useState<string[]>([]);

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories(prev => 
      prev.includes(categoryId) 
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Categories</h1>
            <p className="text-gray-600 mt-2">Manage equipment categories and subcategories</p>
          </div>
          <div className="flex space-x-3">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
              <Plus className="h-4 w-4" />
              <span>Add Category</span>
            </button>
            <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
              <Plus className="h-4 w-4" />
              <span>Add Subcategory</span>
            </button>
          </div>
        </div>

        {/* Categories Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {mockCategories.map((category) => (
            <Card key={category.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <FolderTree className="h-8 w-8 text-blue-600" />
                  <span className="text-sm font-medium text-gray-500">
                    {category.subcategories.length} subcategories
                  </span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{category.name}</h3>
                <p className="text-sm text-gray-600">{category.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Hierarchical Category Table */}
        <Card>
          <CardHeader>
            <CardTitle>Category Hierarchy</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Category / Subcategory</TableHead>
                  <TableHead>ID</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Equipment Count</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockCategories.map((category) => (
                  <>
                    {/* Category Row */}
                    <TableRow key={category.id} className="bg-gray-50 font-medium">
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => toggleCategory(category.id)}
                            className="p-1 hover:bg-gray-200 rounded"
                          >
                            {expandedCategories.includes(category.id) ? (
                              <ChevronDown className="h-4 w-4" />
                            ) : (
                              <ChevronRight className="h-4 w-4" />
                            )}
                          </button>
                          <FolderTree className="h-4 w-4 text-blue-600" />
                          <span className="font-semibold">{category.name}</span>
                        </div>
                      </TableCell>
                      <TableCell className="font-mono text-sm">{category.id}</TableCell>
                      <TableCell>{category.description}</TableCell>
                      <TableCell>
                        <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                          {category.subcategories.length} subcategories
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <button className="text-blue-600 hover:text-blue-800 text-sm">Edit</button>
                          <button className="text-red-600 hover:text-red-800 text-sm">Delete</button>
                        </div>
                      </TableCell>
                    </TableRow>

                    {/* Subcategory Rows */}
                    {expandedCategories.includes(category.id) && category.subcategories.map((subcategory) => (
                      <TableRow key={subcategory.id} className="bg-white">
                        <TableCell>
                          <div className="flex items-center space-x-2 pl-8">
                            <Folder className="h-4 w-4 text-green-600" />
                            <span>{subcategory.name}</span>
                          </div>
                        </TableCell>
                        <TableCell className="font-mono text-sm">{subcategory.id}</TableCell>
                        <TableCell>{subcategory.description}</TableCell>
                        <TableCell>
                          <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">
                            Equipment items
                          </span>
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <button className="text-blue-600 hover:text-blue-800 text-sm">Edit</button>
                            <button className="text-red-600 hover:text-red-800 text-sm">Delete</button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Category Management Guidelines */}
        <Card className="bg-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-blue-800">Category Management Guidelines</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
              <div>
                <h4 className="font-semibold text-blue-800 mb-2">Category Structure</h4>
                <ul className="space-y-1 text-blue-700">
                  <li>• Categories represent major equipment types</li>
                  <li>• Subcategories provide specific classifications</li>
                  <li>• Use consistent naming conventions</li>
                  <li>• Keep hierarchy shallow (2 levels max)</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-blue-800 mb-2">ID Format</h4>
                <ul className="space-y-1 text-blue-700">
                  <li>• Categories: cat-XXX (e.g., cat-001)</li>
                  <li>• Subcategories: sub-XXX (e.g., sub-001)</li>
                  <li>• Use sequential numbering</li>
                  <li>• Maintain unique identifiers</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
