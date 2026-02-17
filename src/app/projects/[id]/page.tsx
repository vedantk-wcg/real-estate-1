
"use client";

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { 
  ChevronLeft, 
  MapPin, 
  Calendar, 
  Ruler, 
  Layers, 
  FileCheck,
  Building2,
  Info
} from 'lucide-react';
import { FileExplorer } from '@/components/projects/FileExplorer';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';

const MOCK_FILES_DRAWINGS = [
  {
    id: 'f1',
    name: 'Basement',
    type: 'folder' as const,
    children: [
      {
        id: 'f1-1',
        name: 'Architectural',
        type: 'folder' as const,
        children: [
          { id: 'f1-1-1', name: 'Plan_A_Basement.pdf', type: 'file' as const, size: '2.4 MB', uploadedBy: 'S. Admin', uploadedAt: 'Dec 12, 2025' },
          { id: 'f1-1-2', name: 'B1_Lighting_Layout.dwg', type: 'file' as const, size: '14.1 MB', uploadedBy: 'S. Admin', uploadedAt: 'Jan 02, 2026' },
        ]
      },
      {
        id: 'f1-2',
        name: 'Structural',
        type: 'folder' as const,
        children: []
      }
    ]
  },
  {
    id: 'f2',
    name: 'Ground Floor',
    type: 'folder' as const,
    children: [
      { id: 'f2-1', name: 'GF_Furniture_Layout.pdf', type: 'file' as const, size: '3.1 MB', uploadedBy: 'P. Admin', uploadedAt: 'Jan 04, 2026' }
    ]
  },
  {
    id: 'f3',
    name: 'First Floor',
    type: 'folder' as const,
    children: []
  }
];

const MOCK_FILES_CHECKLISTS = [
  {
    id: 'c1',
    name: 'Standard Templates',
    type: 'folder' as const,
    children: [
      { id: 'c1-1', name: 'Concrete_Pouring_Checklist.xlsx', type: 'file' as const, size: '154 KB', uploadedBy: 'S. Admin', uploadedAt: 'Dec 10, 2025' },
      { id: 'c1-2', name: 'Safety_Inspection_Form.pdf', type: 'file' as const, size: '840 KB', uploadedBy: 'S. Admin', uploadedAt: 'Dec 10, 2025' },
    ]
  },
  {
    id: 'c2',
    name: 'Filled Checklists',
    type: 'folder' as const,
    children: [
      { id: 'c2-1', name: 'Week42_Safety_Report_B1.pdf', type: 'file' as const, size: '2.1 MB', uploadedBy: 'J. Doe', uploadedAt: 'Jan 01, 2026' }
    ]
  }
];

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [activeTab, setActiveTab] = React.useState('drawings');

  const projectId = params.id as string;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6 flex flex-col gap-4">
          <Button variant="ghost" className="w-fit p-0 hover:bg-transparent text-muted-foreground hover:text-primary gap-2" onClick={() => router.back()}>
            <ChevronLeft size={16} /> Back to Dashboard
          </Button>
          
          <div className="flex flex-col md:flex-row gap-6 items-start">
            <div className="relative w-full md:w-64 h-40 rounded-2xl overflow-hidden shadow-lg border">
              <Image 
                src="https://picsum.photos/seed/project1/800/600" 
                alt="Project Cover" 
                fill 
                className="object-cover"
              />
              <Badge className="absolute bottom-3 left-3 bg-accent text-accent-foreground">ACTIVE</Badge>
            </div>
            
            <div className="flex-1 space-y-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold font-headline">Skyline Business Center</h1>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-2 text-muted-foreground">
                  <span className="flex items-center gap-1.5"><Building2 size={16} className="text-primary" /> Global Real Estate Group</span>
                  <span className="flex items-center gap-1.5"><Layers size={16} className="text-primary" /> Commercial Office</span>
                  <span className="flex items-center gap-1.5"><Ruler size={16} className="text-primary" /> 12,500 m²</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="bg-primary/5 text-primary border-primary/20 px-3 py-1">New Construction</Badge>
                <Badge variant="secondary" className="bg-primary/5 text-primary border-primary/20 px-3 py-1">$45M Budget</Badge>
              </div>
            </div>
          </div>
        </div>

        <Tabs defaultValue="drawings" className="w-full" onValueChange={setActiveTab}>
          <div className="border-b mb-6 bg-card rounded-t-xl px-4 py-2">
            <TabsList className="bg-muted/50 p-1">
              <TabsTrigger value="drawings" className="data-[state=active]:bg-background data-[state=active]:text-primary data-[state=active]:shadow-sm px-8 py-2 gap-2">
                <Layers size={18} /> Drawings
              </TabsTrigger>
              <TabsTrigger value="checklists" className="data-[state=active]:bg-background data-[state=active]:text-primary data-[state=active]:shadow-sm px-8 py-2 gap-2">
                <FileCheck size={18} /> Checklists
              </TabsTrigger>
              <TabsTrigger value="info" className="data-[state=active]:bg-background data-[state=active]:text-primary data-[state=active]:shadow-sm px-8 py-2 gap-2">
                <Info size={18} /> Project Info
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="drawings" className="focus-visible:ring-0">
            <FileExplorer data={MOCK_FILES_DRAWINGS} type="DRAWINGS" />
          </TabsContent>

          <TabsContent value="checklists" className="focus-visible:ring-0">
            <FileExplorer data={MOCK_FILES_CHECKLISTS} type="CHECKLISTS" />
          </TabsContent>

          <TabsContent value="info" className="focus-visible:ring-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-bold border-b pb-2 flex items-center gap-2">
                    <Building2 className="text-primary" size={18} /> Client & Ownership
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Client Name:</span>
                      <span className="font-medium">Global Real Estate Group</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Project Status:</span>
                      <Badge variant="outline" className="text-green-600 bg-green-50 border-green-200">Execution Phase</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-bold border-b pb-2 flex items-center gap-2">
                    <MapPin className="text-primary" size={18} /> Consultant Team
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Primary Consultant:</span>
                      <span className="font-medium">Vision Architects Ltd.</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Design Consultant:</span>
                      <span className="font-medium">Creative Structures Inc.</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6 space-y-4">
                  <h3 className="font-bold border-b pb-2 flex items-center gap-2">
                    <Calendar className="text-primary" size={18} /> Timeline & Budget
                  </h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Started:</span>
                      <span className="font-medium">March 15, 2025</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Est. Completion:</span>
                      <span className="font-medium">September 30, 2026</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Total Value:</span>
                      <span className="font-medium text-accent font-bold">$45,000,000</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
