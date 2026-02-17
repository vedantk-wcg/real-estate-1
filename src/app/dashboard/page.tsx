
"use client";

import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { Input } from '@/components/ui/input';
import { Search, SlidersHorizontal, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Project } from '@/lib/types';
import { useAuth } from '@/hooks/use-auth';

// Simulated project data
const MOCK_PROJECTS: Project[] = [
  {
    id: 'p1',
    name: 'Skyline Business Center',
    clientName: 'Global Real Estate Group',
    consultantName: 'Vision Architects Ltd.',
    contractorName: 'Solid Foundations Construction',
    designConsultantName: 'Creative Structures Inc.',
    value: '$45,000,000',
    builtUpArea: '12,500 m²',
    buildingType: 'Commercial Office',
    projectType: 'New Construction',
    images: ['https://picsum.photos/seed/project1/800/600', 'https://picsum.photos/seed/project1_2/800/600'],
    status: 'active',
  },
  {
    id: 'p2',
    name: 'Harbor View Residences',
    clientName: 'Coastal Living Developers',
    consultantName: 'Aria Design Studio',
    contractorName: 'Prime Builders Corp',
    designConsultantName: 'Eco-Living Planners',
    value: '$28,000,000',
    builtUpArea: '8,200 m²',
    buildingType: 'Residential Apartment',
    projectType: 'Expansion',
    images: ['https://picsum.photos/seed/project2/800/600'],
    status: 'active',
  },
  {
    id: 'p3',
    name: 'Industrial Logistics Hub',
    clientName: 'Rapid Distribution Systems',
    consultantName: 'Precision Engineering Group',
    contractorName: 'Heavy Lifting Contractors',
    designConsultantName: 'Efficient Flow Systems',
    value: '$12,500,000',
    builtUpArea: '25,000 m²',
    buildingType: 'Warehouse',
    projectType: 'Renovation',
    images: ['https://picsum.photos/seed/project3/800/600'],
    status: 'active',
  },
];

export default function DashboardPage() {
  const { user } = useAuth();
  const [searchQuery, setSearchQuery] = React.useState('');

  const filteredProjects = MOCK_PROJECTS.filter(project => 
    project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    project.clientName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold font-headline">Projects Portal</h1>
            <p className="text-muted-foreground mt-1">Manage and access all your assigned project documentation</p>
          </div>
          
          {user?.role === 'SUPER_ADMIN' && (
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg shadow-accent/20 gap-2 h-11 px-6">
              <Plus size={20} />
              Create New Project
            </Button>
          )}
        </div>

        <div className="bg-card rounded-xl p-4 mb-8 shadow-sm border flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
            <Input 
              placeholder="Search by project name or client..." 
              className="pl-10 h-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button variant="outline" className="gap-2 h-10">
            <SlidersHorizontal size={18} />
            Filters
          </Button>
        </div>

        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-card rounded-2xl border-2 border-dashed">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted text-muted-foreground mb-4">
              <Search size={32} />
            </div>
            <h3 className="text-xl font-semibold">No projects found</h3>
            <p className="text-muted-foreground mt-2">Try adjusting your search or filters to find what you're looking for.</p>
          </div>
        )}
      </main>
    </div>
  );
}
