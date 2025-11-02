import React from 'react';
import { Card, CardContent } from './ui/card';
import { Mail, Phone, Linkedin, Github, MapPin, Download } from 'lucide-react';
import { Button } from './ui/button';
import { profileData, certificationsData } from '../mock';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Get in Touch</h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            I'm always open to discussing new opportunities, collaborations, or just connecting with fellow professionals.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Contact Information</h3>
              <div className="space-y-4">
                <Card className="group hover:shadow-lg transition-all border-slate-200 hover:border-blue-300">
                  <CardContent className="p-6 flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-600 mb-1">Email</p>
                      <a href={`mailto:${profileData.email}`} className="text-slate-900 font-semibold hover:text-blue-600 transition-colors">
                        {profileData.email}
                      </a>
                    </div>
                  </CardContent>
                </Card>

                <Card className="group hover:shadow-lg transition-all border-slate-200 hover:border-blue-300">
                  <CardContent className="p-6 flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-600 mb-1">Phone</p>
                      <a href={`tel:${profileData.phone}`} className="text-slate-900 font-semibold hover:text-blue-600 transition-colors">
                        {profileData.phone}
                      </a>
                    </div>
                  </CardContent>
                </Card>

                <Card className="group hover:shadow-lg transition-all border-slate-200 hover:border-blue-300">
                  <CardContent className="p-6 flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-600 mb-1">Location</p>
                      <p className="text-slate-900 font-semibold">{profileData.location}</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Connect on Social</h3>
              <div className="flex space-x-4">
                <a
                  href={profileData.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-14 h-14 rounded-lg bg-slate-100 text-slate-700 hover:bg-blue-600 hover:text-white transition-all hover:scale-110"
                >
                  <Linkedin className="w-6 h-6" />
                </a>
                <a
                  href={profileData.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-14 h-14 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-800 hover:text-white transition-all hover:scale-110"
                >
                  <Github className="w-6 h-6" />
                </a>
                <a
                  href={`mailto:${profileData.email}`}
                  className="flex items-center justify-center w-14 h-14 rounded-lg bg-slate-100 text-slate-700 hover:bg-blue-600 hover:text-white transition-all hover:scale-110"
                >
                  <Mail className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>

          {/* Certifications & Resume */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Certifications</h3>
              <div className="space-y-3">
                {certificationsData.map((cert, index) => (
                  <Card key={index} className="group hover:shadow-lg transition-all border-slate-200 hover:border-blue-300">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-semibold text-slate-900 mb-1">{cert.name}</h4>
                          <p className="text-sm text-slate-600">{cert.issuer}</p>
                        </div>
                        <span className="text-sm font-semibold text-blue-600 ml-4">{cert.year}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <Card className="bg-gradient-to-br from-slate-700 to-blue-600 text-white border-0">
              <CardContent className="p-8 text-center space-y-4">
                <Download className="w-12 h-12 mx-auto" />
                <h3 className="text-2xl font-bold">Download Resume</h3>
                <p className="text-white/90">
                  Get a comprehensive overview of my experience, skills, and achievements.
                </p>
                <Button
                  onClick={() => window.open(profileData.resumeUrl, '_blank')}
                  className="bg-white text-slate-700 hover:bg-slate-100 font-semibold px-6 py-3 transition-all hover:scale-105"
                  size="lg"
                >
                  <Download className="w-5 h-5 mr-2" />
                  Download PDF
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;