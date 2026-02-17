
"use client";

import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { 
  Users, 
  Building2, 
  Plus, 
  Search, 
  MoreVertical, 
  Key, 
  Trash2, 
  Edit,
  ShieldCheck,
  LayoutDashboard
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/hooks/use-auth';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';

export default function AdminPage() {
  const { user: currentUser } = useAuth();
  const [activeTab, setActiveTab] = React.useState('users');

  if (currentUser?.role !== 'SUPER_ADMIN') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center p-8 bg-card rounded-2xl shadow-xl border max-w-md">
          <ShieldCheck className="mx-auto text-destructive mb-4" size={48} />
          <h2 className="text-2xl font-bold">Access Denied</h2>
          <p className="text-muted-foreground mt-2">You do not have permissions to access the Super Admin control panel.</p>
          <Button className="mt-6" onClick={() => window.location.href = '/dashboard'}>Return to Dashboard</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline">Admin Control Panel</h1>
            <p className="text-muted-foreground mt-1">Manage platform users, projects, and security settings</p>
          </div>
          
          <div className="flex gap-3">
            <Button variant="outline" className="gap-2">
              <LayoutDashboard size={18} /> Audit Logs
            </Button>
            <Button className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2">
              <Plus size={18} /> {activeTab === 'users' ? 'Provision User' : 'New Project'}
            </Button>
          </div>
        </div>

        <Tabs defaultValue="users" onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-muted p-1 rounded-xl">
            <TabsTrigger value="users" className="rounded-lg px-8 py-2.5 gap-2">
              <Users size={18} /> User Management
            </TabsTrigger>
            <TabsTrigger value="projects" className="rounded-lg px-8 py-2.5 gap-2">
              <Building2 size={18} /> Project Configuration
            </TabsTrigger>
          </TabsList>

          <TabsContent value="users">
            <div className="bg-card rounded-xl shadow-sm border overflow-hidden">
              <div className="p-4 border-b bg-muted/20 flex flex-col sm:flex-row justify-between gap-4">
                <div className="relative w-full sm:w-96">
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search users by name or email..." className="pl-9 bg-background h-9" />
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="px-2 font-medium">4 Total Users</Badge>
                </div>
              </div>
              
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead>User</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Assigned Projects</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    { id: 'u1', name: 'Super Admin', email: 'admin@projectlink.com', role: 'SUPER_ADMIN', projects: 'All', status: 'Active' },
                    { id: 'u2', name: 'Project Manager One', email: 'pm1@projectlink.com', role: 'PROJECT_ADMIN', projects: 'Skyline Business', status: 'Active' },
                    { id: 'u3', name: 'Engineer Bob', email: 'bob@contractor.com', role: 'PROJECT_USER', projects: 'Skyline, Harbor View', status: 'Active' },
                    { id: 'u4', name: 'Inspector Jane', email: 'jane@inspect.com', role: 'PROJECT_USER', projects: 'Logistics Hub', status: 'Pending Password' },
                  ].map((user) => (
                    <TableRow key={user.id}>
                      <TableCell>
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">{user.name}</span>
                          <span className="text-xs text-muted-foreground">{user.email}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="font-medium uppercase text-[10px]">
                          {user.role.replace('_', ' ')}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {user.projects}
                      </TableCell>
                      <TableCell>
                        <Badge className={cn(
                          "text-[10px] font-bold uppercase",
                          user.status === 'Active' ? "bg-green-100 text-green-700 hover:bg-green-100" : "bg-orange-100 text-orange-700 hover:bg-orange-100"
                        )}>
                          {user.status}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreVertical size={16} />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem className="gap-2">
                              <Edit size={14} /> Edit Profile
                            </DropdownMenuItem>
                            <DropdownMenuItem className="gap-2">
                              <Key size={14} /> Reset Password
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive focus:text-destructive gap-2">
                              <Trash2 size={14} /> Deactivate
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          <TabsContent value="projects">
            <div className="bg-card rounded-xl shadow-sm border p-12 text-center text-muted-foreground">
              <Building2 size={48} className="mx-auto mb-4 opacity-20" />
              <h3 className="text-lg font-semibold text-foreground">Project Master List</h3>
              <p className="max-w-md mx-auto mt-2">Detailed project configuration including archiving, metadata editing, and team assignments is coming soon.</p>
              <Button className="mt-6" variant="outline">Refresh Project Data</Button>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
