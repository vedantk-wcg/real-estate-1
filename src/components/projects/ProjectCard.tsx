
"use client";

import React from 'react';
import Link from 'next/link';
import { Project } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Badge } from '@/components/ui/badge';
import { Building2, User, Hammer, Ruler, Wallet, MapPin } from 'lucide-react';
import Image from 'next/image';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.id}`}>
      <Card className="overflow-hidden project-card-hover border bg-card cursor-pointer group h-full">
        <div className="relative h-56 w-full">
          {project.images.length > 1 ? (
            <Carousel className="w-full h-full">
              <CarouselContent>
                {project.images.map((img, idx) => (
                  <CarouselItem key={idx}>
                    <div className="relative h-56 w-full">
                      <Image 
                        src={img} 
                        alt={`${project.name} image ${idx + 1}`} 
                        fill 
                        className="object-cover transition-transform group-hover:scale-105"
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-2 bg-black/30 border-none text-white hover:bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CarouselNext className="right-2 bg-black/30 border-none text-white hover:bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity" />
            </Carousel>
          ) : (
            <Image 
              src={project.images[0]} 
              alt={project.name} 
              fill 
              className="object-cover transition-transform group-hover:scale-105"
            />
          )}
          <Badge className="absolute top-3 right-3 shadow-md bg-accent text-accent-foreground border-none">
            {project.projectType}
          </Badge>
        </div>
        
        <CardContent className="p-5 space-y-4">
          <div>
            <h3 className="text-xl font-bold font-headline group-hover:text-primary transition-colors line-clamp-1">{project.name}</h3>
            <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
              <Building2 size={14} className="shrink-0" />
              {project.clientName}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-y-3 gap-x-4 text-[13px]">
            <div className="flex items-center gap-2 text-muted-foreground">
              <User size={16} className="text-primary/70 shrink-0" />
              <span className="truncate" title={project.consultantName}>
                {project.consultantName}
              </span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Hammer size={16} className="text-primary/70 shrink-0" />
              <span className="truncate" title={project.contractorName}>
                {project.contractorName}
              </span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Wallet size={16} className="text-primary/70 shrink-0" />
              <span>{project.value}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Ruler size={16} className="text-primary/70 shrink-0" />
              <span>{project.builtUpArea}</span>
            </div>
          </div>
          
          <div className="pt-2 border-t flex items-center justify-between">
            <div className="flex items-center gap-1 text-[13px] text-muted-foreground">
              <MapPin size={14} />
              {project.buildingType}
            </div>
            <span className="text-primary font-semibold text-sm group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
              View Details &rarr;
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
