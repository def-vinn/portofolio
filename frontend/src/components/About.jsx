import React from 'react';
import { Card, CardContent } from './ui/card';
import { TrendingUp, Award, Target, Users } from 'lucide-react';
import { aboutData } from '../mock';

const About = () => {
  const highlightIcons = {
    "Years of Experience": TrendingUp,
    "Projects Completed": Target,
    "Efficiency Improvement": Award,
    "Cost Reduction": Users
  };

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">About Me</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Summary */}
          <div className="space-y-6">
            <p className="text-lg text-slate-700 leading-relaxed">
              {aboutData.summary}
            </p>
            <div className="pt-4">
              <h3 className="text-xl font-semibold text-slate-900 mb-4">Core Competencies</h3>
              <div className="space-y-3">
                {[
                  'Strategic production planning and scheduling',
                  'Advanced data analysis and visualization',
                  'Process optimization and Lean Six Sigma',
                  'Cross-functional team coordination',
                  'ERP systems and inventory management'
                ].map((competency, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <p className="text-slate-700">{competency}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Highlights */}
          <div className="grid grid-cols-2 gap-4">
            {aboutData.highlights.map((highlight, index) => {
              const Icon = highlightIcons[highlight.label] || Award;
              return (
                <Card
                  key={index}
                  className="group hover:shadow-lg transition-all duration-300 border-slate-200 hover:border-blue-300"
                >
                  <CardContent className="p-6 text-center">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-blue-50 text-blue-600 mb-4 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <Icon className="w-7 h-7" />
                    </div>
                    <p className="text-3xl sm:text-4xl font-bold text-slate-900 mb-2">
                      {highlight.value}
                    </p>
                    <p className="text-sm text-slate-600">{highlight.label}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;