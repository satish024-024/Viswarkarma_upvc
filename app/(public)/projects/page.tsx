"use client";

import React, { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { projectsList } from '@/lib/data/business';
import { SystemType } from '@/types/entities';

export default function ProjectsPage() {
  const [filter, setFilter] = useState<SystemType | 'all'>('all');

  const filteredProjects = filter === 'all' 
    ? projectsList 
    : projectsList.filter(p => p.category === filter);

  return (
    <div className="py-12 sm:py-16 space-y-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
      {/* Page Header */}
      <div className="space-y-3 max-w-2xl">
        <span className="text-xs font-bold text-brand-secondary uppercase tracking-wider block">WHAT WE FABRICATE</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-primary tracking-tight">
          Window, Door & Glass Systems
        </h1>
        <p className="text-sm text-brand-muted leading-relaxed">
          Example uPVC window, aluminium sliding, mosquito mesh and glass railing systems we custom-fabricate to size at our Bommuru workshop in Rajahmundry. Catalogue and representative system photos shown — not completed project photos.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-brand-border pb-4">
        {(['all', 'upvc', 'aluminium', 'mesh', 'glass'] as const).map((cat) => (
          <Button
            key={cat}
            variant={filter === cat ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setFilter(cat)}
            className="capitalize font-bold cursor-pointer"
          >
            {cat === 'all' ? 'All Systems' : cat === 'upvc' ? 'uPVC' : cat === 'mesh' ? 'Mosquito Mesh' : cat}
          </Button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => {
          const useContain = project.image === '/images/upvc-casement.jpg' || project.image === '/images/casement-window.jpg' || project.image === '/images/ss-mesh.jpg';
          return (
          <Card key={project.id} className="group overflow-hidden border-brand-border flex flex-col justify-between bg-white">
            <div>
              <div className={`${useContain ? 'bg-white' : 'bg-slate-100'} border-b border-brand-border aspect-video w-full relative overflow-hidden`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={`${project.title} — example system photo`}
                  loading="lazy"
                  className={`h-full w-full ${useContain ? 'object-contain p-3' : 'object-cover'} group-hover:scale-105 transition-transform duration-300`}
                />
                <div className="absolute top-2 left-2 bg-slate-900/80 text-white text-[9px] px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                  {project.category}
                </div>
                <div className="absolute bottom-2 right-2 bg-white/90 text-slate-700 border border-brand-border text-[9px] px-2 py-0.5 rounded font-semibold">
                  Example Photo
                </div>
              </div>
              <div className="p-4 space-y-2">
                <h3 className="font-bold text-sm text-brand-primary group-hover:text-brand-secondary transition-colors leading-snug">
                  {project.title}
                </h3>
                <p className="text-xs text-brand-muted leading-relaxed">
                  {project.description}
                </p>
              </div>
            </div>
            
            <div className="p-4 pt-3 text-[10px] text-brand-muted border-t border-brand-light mt-2 space-y-1.5 bg-slate-50/50">
              <div className="flex justify-between font-semibold text-brand-primary">
                <span>Service Area:</span>
                <span>{project.location}</span>
              </div>
              <div className="flex justify-between">
                <span>System Class:</span>
                <span>{project.specs.system}</span>
              </div>
              <div className="flex justify-between">
                <span>Series Width:</span>
                <span>{project.specs.series}</span>
              </div>
              <div className="flex justify-between">
                <span>Glass Specs:</span>
                <span className="truncate max-w-[150px]">{project.specs.glass}</span>
              </div>
              <div className="flex justify-between">
                <span>Frame Color:</span>
                <span>{project.specs.color}</span>
              </div>
            </div>
          </Card>
          );
        })}
      </div>

    </div>
  );
}
