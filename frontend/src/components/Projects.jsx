import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { X, TrendingUp, Clock, CheckCircle2, Wrench } from 'lucide-react';
import { projectsData } from '../mock';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('all');

  const categories = ['all', ...new Set(projectsData.map(p => p.category))];
  const filteredProjects = filter === 'all' 
    ? projectsData 
    : projectsData.filter(p => p.category === filter);

  return (
    <>
      <section id="projects" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Projects & Case Studies</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-8"></div>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Explore detailed case studies showcasing real-world impact and results
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <Button
                key={category}
                onClick={() => setFilter(category)}
                variant={filter === category ? 'default' : 'outline'}
                className={`capitalize ${
                  filter === category
                    ? 'bg-slate-700 hover:bg-slate-800 text-white'
                    : 'border-slate-300 text-slate-700 hover:bg-slate-100'
                } transition-all`}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <Card
                key={project.id}
                className={`group hover:shadow-xl transition-all duration-300 cursor-pointer border-2 ${
                  project.featured ? 'border-blue-300 bg-gradient-to-br from-blue-50 to-white' : 'border-slate-200 bg-white'
                } hover:border-blue-400`}
                onClick={() => setSelectedProject(project)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <Badge className="bg-slate-700 text-white hover:bg-slate-800">
                      {project.category}
                    </Badge>
                    {project.featured && (
                      <Badge className="bg-blue-600 text-white hover:bg-blue-700">
                        Featured
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-slate-600 flex items-center mt-2">
                    <Clock className="w-4 h-4 mr-2" />
                    {project.duration}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-slate-700 leading-relaxed line-clamp-3">{project.description}</p>
                  
                  <div className="pt-2">
                    <p className="text-sm font-semibold text-slate-900 mb-2">Key Impact:</p>
                    <div className="space-y-1">
                      {project.impact.slice(0, 2).map((item, index) => (
                        <div key={index} className="flex items-start text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 mr-2 text-green-600 flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.technologies.map((tech, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 text-xs font-medium bg-slate-100 text-slate-700 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <Button
                    variant="outline"
                    className="w-full mt-4 border-slate-300 text-slate-700 hover:bg-slate-700 hover:text-white transition-all"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProject(project);
                    }}
                  >
                    View Case Study
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelectedProject(null)}
        >
          <div 
            className="bg-white rounded-2xl max-w-4xl w-full my-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white border-b border-slate-200 p-6 rounded-t-2xl flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <Badge className="bg-slate-700 text-white">
                    {selectedProject.category}
                  </Badge>
                  {selectedProject.featured && (
                    <Badge className="bg-blue-600 text-white">Featured</Badge>
                  )}
                  <span className="text-sm text-slate-600 flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {selectedProject.duration}
                  </span>
                </div>
                <h2 className="text-3xl font-bold text-slate-900">{selectedProject.title}</h2>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors flex-shrink-0"
              >
                <X className="w-6 h-6 text-slate-700" />
              </button>
            </div>

            <div className="p-6 space-y-8">
              {/* Overview */}
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">Overview</h3>
                <p className="text-slate-700 leading-relaxed">{selectedProject.description}</p>
              </div>

              {/* Challenge */}
              <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg">
                <h3 className="text-xl font-semibold text-slate-900 mb-3 flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-red-600" />
                  Challenge
                </h3>
                <p className="text-slate-700 leading-relaxed">{selectedProject.challenge}</p>
              </div>

              {/* Solution */}
              <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg">
                <h3 className="text-xl font-semibold text-slate-900 mb-3 flex items-center">
                  <Wrench className="w-5 h-5 mr-2 text-blue-600" />
                  Solution
                </h3>
                <p className="text-slate-700 leading-relaxed">{selectedProject.solution}</p>
              </div>

              {/* Impact */}
              <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-r-lg">
                <h3 className="text-xl font-semibold text-slate-900 mb-4 flex items-center">
                  <CheckCircle2 className="w-5 h-5 mr-2 text-green-600" />
                  Impact & Results
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {selectedProject.impact.map((item, index) => (
                    <div key={index} className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 mr-3 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-700 font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <div>
                <h3 className="text-xl font-semibold text-slate-900 mb-4">Technologies Used</h3>
                <div className="flex flex-wrap gap-3">
                  {selectedProject.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="px-4 py-2 text-sm font-medium bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Projects;