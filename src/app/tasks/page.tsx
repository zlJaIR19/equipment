'use client';

import { useState } from 'react';
import Layout from '@/components/layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/Table';
import { Badge } from '@/components/ui/Badge';
import { mockTasks } from '@/data/mockData';
import { Plus, CheckSquare, Clock, AlertCircle, User } from 'lucide-react';

function getPriorityBadgeVariant(priority: string) {
  switch (priority) {
    case 'Critical': return 'danger';
    case 'High': return 'warning';
    case 'Medium': return 'info';
    case 'Low': return 'default';
    default: return 'default';
  }
}

function getStatusBadgeVariant(status: string) {
  switch (status) {
    case 'Completed': return 'success';
    case 'In Progress': return 'info';
    case 'Pending': return 'warning';
    default: return 'default';
  }
}

function formatDate(date: Date) {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

function getDaysUntilDue(dueDate: Date) {
  const today = new Date();
  const diffTime = dueDate.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

export default function Tasks() {
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');

  const filteredTasks = mockTasks.filter(task => {
    const matchesStatus = !statusFilter || task.status === statusFilter;
    const matchesPriority = !priorityFilter || task.priority === priorityFilter;
    return matchesStatus && matchesPriority;
  });

  const pendingTasks = mockTasks.filter(task => task.status === 'Pending');
  const inProgressTasks = mockTasks.filter(task => task.status === 'In Progress');
  const completedTasks = mockTasks.filter(task => task.status === 'Completed');
  const overdueTasks = mockTasks.filter(task => 
    task.dueDate && getDaysUntilDue(task.dueDate) < 0 && task.status !== 'Completed'
  );

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Tasks</h1>
            <p className="text-gray-600 mt-2">Project tasks and business requirements tracking</p>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
            <Plus className="h-4 w-4" />
            <span>Add Task</span>
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="border-yellow-200 bg-yellow-50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-yellow-600">Pending</p>
                  <p className="text-2xl font-bold text-yellow-900 mt-2">{pendingTasks.length}</p>
                </div>
                <div className="p-3 rounded-lg bg-yellow-100">
                  <Clock className="h-6 w-6 text-yellow-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-blue-200 bg-blue-50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-600">In Progress</p>
                  <p className="text-2xl font-bold text-blue-900 mt-2">{inProgressTasks.length}</p>
                </div>
                <div className="p-3 rounded-lg bg-blue-100">
                  <User className="h-6 w-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-green-200 bg-green-50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-green-600">Completed</p>
                  <p className="text-2xl font-bold text-green-900 mt-2">{completedTasks.length}</p>
                </div>
                <div className="p-3 rounded-lg bg-green-100">
                  <CheckSquare className="h-6 w-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-red-200 bg-red-50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-red-600">Overdue</p>
                  <p className="text-2xl font-bold text-red-900 mt-2">{overdueTasks.length}</p>
                </div>
                <div className="p-3 rounded-lg bg-red-100">
                  <AlertCircle className="h-6 w-6 text-red-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <select
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="">All Statuses</option>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>

              <select
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
              >
                <option value="">All Priorities</option>
                <option value="Critical">Critical</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Tasks Table */}
        <Card>
          <CardHeader>
            <CardTitle>Task List ({filteredTasks.length} items)</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Task</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Assigned To</TableHead>
                  <TableHead>Due Date</TableHead>
                  <TableHead>Created</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTasks.map((task) => {
                  const daysUntilDue = task.dueDate ? getDaysUntilDue(task.dueDate) : null;
                  const isOverdue = daysUntilDue !== null && daysUntilDue < 0 && task.status !== 'Completed';
                  
                  return (
                    <TableRow 
                      key={task.id}
                      className={isOverdue ? 'bg-red-50 border-l-4 border-red-400' : ''}
                    >
                      <TableCell>
                        <div>
                          <div className="font-medium text-gray-900">{task.title}</div>
                          <div className="text-sm text-gray-500 mt-1 max-w-md truncate">
                            {task.description}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getPriorityBadgeVariant(task.priority)}>
                          {task.priority}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={getStatusBadgeVariant(task.status)}>
                          {task.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <User className="h-4 w-4 text-gray-400" />
                          <span>{task.assignedTo || 'Unassigned'}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        {task.dueDate ? (
                          <div>
                            <div>{formatDate(task.dueDate)}</div>
                            {daysUntilDue !== null && (
                              <div className={`text-xs ${
                                isOverdue ? 'text-red-600' : 
                                daysUntilDue <= 7 ? 'text-yellow-600' : 
                                'text-gray-500'
                              }`}>
                                {isOverdue ? `${Math.abs(daysUntilDue)} days overdue` :
                                 daysUntilDue === 0 ? 'Due today' :
                                 `${daysUntilDue} days left`}
                              </div>
                            )}
                          </div>
                        ) : (
                          <span className="text-gray-400">No due date</span>
                        )}
                      </TableCell>
                      <TableCell>{formatDate(task.createdAt)}</TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <button className="text-blue-600 hover:text-blue-800 text-sm">Edit</button>
                          {task.status !== 'Completed' && (
                            <button className="text-green-600 hover:text-green-800 text-sm">Complete</button>
                          )}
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

        {/* Task Management Guidelines */}
        <Card className="bg-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-blue-800">Task Management Best Practices</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
              <div>
                <h4 className="font-semibold text-blue-800 mb-2">Priority Levels</h4>
                <ul className="space-y-1 text-blue-700">
                  <li><strong>Critical:</strong> Immediate action required</li>
                  <li><strong>High:</strong> Complete within 1-2 days</li>
                  <li><strong>Medium:</strong> Complete within 1 week</li>
                  <li><strong>Low:</strong> Complete when time permits</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-blue-800 mb-2">Status Workflow</h4>
                <ul className="space-y-1 text-blue-700">
                  <li><strong>Pending:</strong> Awaiting assignment or start</li>
                  <li><strong>In Progress:</strong> Currently being worked on</li>
                  <li><strong>Completed:</strong> Task finished successfully</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
