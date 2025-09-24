'use client';

import Layout from '@/components/layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { mockRefrigerants } from '@/data/mockData';
import { Plus, AlertTriangle, Snowflake } from 'lucide-react';

function getSafetyGroupBadgeVariant(safetyGroup: string) {
  switch (safetyGroup) {
    case 'A1': return 'success';
    case 'A2': return 'warning';
    case 'A2L': return 'warning';
    case 'A3': return 'danger';
    case 'B1': return 'info';
    case 'B2': return 'warning';
    case 'B2L': return 'warning';
    case 'B3': return 'danger';
    default: return 'default';
  }
}

function getGWPBadgeVariant(gwp: number) {
  if (gwp <= 4) return 'success';
  if (gwp <= 150) return 'info';
  if (gwp <= 750) return 'warning';
  return 'danger';
}

export default function Refrigerants() {
  const a2lRefrigerants = mockRefrigerants.filter(r => r.safetyGroup === 'A2L');
  const otherRefrigerants = mockRefrigerants.filter(r => r.safetyGroup !== 'A2L');

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Refrigerants</h1>
            <p className="text-gray-600 mt-2">ASHRAE compliant refrigerant database with safety classifications</p>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
            <Plus className="h-4 w-4" />
            <span>Add Refrigerant</span>
          </button>
        </div>

        {/* A2L Refrigerants - Highlighted Section */}
        <Card className="border-orange-200 bg-orange-50">
          <CardHeader className="bg-orange-100 border-b border-orange-200">
            <div className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5 text-orange-600" />
              <CardTitle className="text-orange-800">A2L Refrigerants (Mildly Flammable)</CardTitle>
            </div>
            <p className="text-sm text-orange-700 mt-2">
              These refrigerants require special handling and safety considerations per ASHRAE standards
            </p>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Refrigerant Code</TableHead>
                  <TableHead>Chemical Name</TableHead>
                  <TableHead>Safety Group</TableHead>
                  <TableHead>GWP100</TableHead>
                  <TableHead>Notes</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {a2lRefrigerants.map((refrigerant) => (
                  <TableRow key={refrigerant.code} className="bg-orange-25">
                    <TableCell className="font-medium text-orange-900">
                      <div className="flex items-center space-x-2">
                        <Snowflake className="h-4 w-4 text-orange-600" />
                        <span>{refrigerant.code}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-orange-800">{refrigerant.chemicalName}</TableCell>
                    <TableCell>
                      <Badge variant="warning" className="bg-orange-200 text-orange-800">
                        {refrigerant.safetyGroup}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getGWPBadgeVariant(refrigerant.gwp100)}>
                        {refrigerant.gwp100}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-orange-700">{refrigerant.notes}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* All Refrigerants */}
        <Card>
          <CardHeader>
            <CardTitle>All Refrigerants ({mockRefrigerants.length} types)</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Refrigerant Code</TableHead>
                  <TableHead>Chemical Name</TableHead>
                  <TableHead>Safety Group</TableHead>
                  <TableHead>GWP100</TableHead>
                  <TableHead>Environmental Impact</TableHead>
                  <TableHead>Notes</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockRefrigerants.map((refrigerant) => (
                  <TableRow 
                    key={refrigerant.code}
                    className={refrigerant.safetyGroup === 'A2L' ? 'bg-orange-50 border-l-4 border-orange-400' : ''}
                  >
                    <TableCell className="font-medium">
                      <div className="flex items-center space-x-2">
                        <Snowflake className={`h-4 w-4 ${
                          refrigerant.safetyGroup === 'A2L' ? 'text-orange-600' : 'text-blue-600'
                        }`} />
                        <span>{refrigerant.code}</span>
                      </div>
                    </TableCell>
                    <TableCell>{refrigerant.chemicalName}</TableCell>
                    <TableCell>
                      <Badge variant={getSafetyGroupBadgeVariant(refrigerant.safetyGroup)}>
                        {refrigerant.safetyGroup}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getGWPBadgeVariant(refrigerant.gwp100)}>
                        {refrigerant.gwp100}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {refrigerant.gwp100 <= 4 && (
                          <span className="text-green-600 font-medium">Natural</span>
                        )}
                        {refrigerant.gwp100 > 4 && refrigerant.gwp100 <= 150 && (
                          <span className="text-blue-600 font-medium">Low GWP</span>
                        )}
                        {refrigerant.gwp100 > 150 && refrigerant.gwp100 <= 750 && (
                          <span className="text-yellow-600 font-medium">Medium GWP</span>
                        )}
                        {refrigerant.gwp100 > 750 && (
                          <span className="text-red-600 font-medium">High GWP</span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="max-w-xs truncate">{refrigerant.notes}</TableCell>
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

        {/* Safety Information */}
        <Card className="bg-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-blue-800">ASHRAE Safety Classifications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <h4 className="font-semibold text-blue-800 mb-2">Toxicity (Letter)</h4>
                <ul className="space-y-1 text-blue-700">
                  <li><strong>A:</strong> Lower toxicity</li>
                  <li><strong>B:</strong> Higher toxicity</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-blue-800 mb-2">Flammability (Number)</h4>
                <ul className="space-y-1 text-blue-700">
                  <li><strong>1:</strong> No flame propagation</li>
                  <li><strong>2:</strong> Lower flammability</li>
                  <li><strong>2L:</strong> Lower flammability & low burning velocity</li>
                  <li><strong>3:</strong> Higher flammability</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
