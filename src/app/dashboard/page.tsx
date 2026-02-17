
"use client";

import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { Input } from '@/components/ui/input';
import { Search, SlidersHorizontal, Plus, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Project } from '@/lib/types';
import { useAuth } from '@/hooks/use-auth';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const projectSchema = z.object({
  name: z.string().min(2, "Project name is required"),
  clientName: z.string().min(2, "Client name is required"),
  consultantName: z.string().min(2, "Consultant name is required"),
  contractorName: z.string().min(2, "Contractor name is required"),
  designConsultantName: z.string().min(2, "Design Consultant name is required"),
  buildingType: z.string().min(2, "Building type is required"),
  projectType: z.string().min(2, "Project type is required"),
  value: z.string().min(1, "Project value is required"),
  builtUpArea: z.string().min(1, "Built-up area is required"),
});

type ProjectFormValues = z.infer<typeof projectSchema>;

// Initial data using verified placeholder images
const INITIAL_PROJECTS: Project[] = [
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
    images: [PlaceHolderImages[0].imageUrl, PlaceHolderImages[1].imageUrl],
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
    images: [PlaceHolderImages[2].imageUrl],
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
    images: [PlaceHolderImages[3].imageUrl],
    status: 'active',
  },
];

export default function DashboardPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = React.useState('');
  const [projects, setProjects] = React.useState<Project[]>(INITIAL_PROJECTS);
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const form = useForm<ProjectFormValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      name: '',
      clientName: '',
      consultantName: '',
      contractorName: '',
      designConsultantName: '',
      buildingType: '',
      projectType: '',
      value: '',
      builtUpArea: '',
    },
  });

  const onSubmit = async (data: ProjectFormValues) => {
    setIsSubmitting(true);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Pick a random placeholder image for the new project
    const randomImage = PlaceHolderImages[Math.floor(Math.random() * 4)].imageUrl;

    const newProject: Project = {
      id: `p${projects.length + 1}`,
      ...data,
      images: [randomImage],
      status: 'active',
    };

    setProjects([newProject, ...projects]);
    setIsSubmitting(false);
    setIsDialogOpen(false);
    form.reset();
    
    toast({
      title: "Project Created",
      description: `${data.name} has been successfully added to the portal.`,
    });
  };

  const filteredProjects = projects.filter(project => 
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
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg shadow-accent/20 gap-2 h-11 px-6">
                  <Plus size={20} />
                  Create New Project
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Create New Project</DialogTitle>
                  <DialogDescription>
                    Fill in the details below to provision a new project link.
                  </DialogDescription>
                </DialogHeader>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Project Name</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g. Skyline Towers" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="clientName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Client Name</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g. Global Group" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="consultantName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Main Consultant</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g. Vision Arch" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="contractorName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Main Contractor</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g. Build Corp" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="designConsultantName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Design Consultant</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g. Design Studio" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="buildingType"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Building Type</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g. Commercial" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="projectType"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Project Category</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g. New Construction" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="value"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Project Value</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g. $50M" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="builtUpArea"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Built-Up Area</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g. 15,000 m²" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <DialogFooter className="pt-4">
                      <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                      <Button type="submit" className="bg-accent hover:bg-accent/90" disabled={isSubmitting}>
                        {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Create Project
                      </Button>
                    </DialogFooter>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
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
