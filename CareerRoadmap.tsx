import React, { useState } from 'react';
import Layout from '../components/layout/Layout.tsx';
import { Card } from '../components/ui/Card.tsx';
import { Button } from '../components/ui/Button.tsx';
import RoadmapTimeline from '../components/roadmap/RoadmapTimeline.tsx';
import { careersData } from '../data/careers';
import { Map, Search, Filter } from 'lucide-react';

const CareerRoadmap: React.FC = () => {
  const [selectedCareer, setSelectedCareer] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const categories = ['all', 'Technical', 'Civil', 'Arts', 'Mechanical'];

  const filteredCareers = careersData.filter(career => {
    const matchesSearch = career.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         career.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === 'all' || career.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const selectedCareerData = careersData.find(c => c.id === selectedCareer);

  return (
    <Layout>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center">
              <Map className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Career Roadmaps</h1>
              <p className="text-slate-600">Explore detailed learning paths for your dream career</p>
            </div>
          </div>
        </div>

        {!selectedCareer ? (
          <>
            {/* Search and Filter */}
            <div className="mb-6 space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search careers..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
              
              <div className="flex items-center space-x-2 overflow-x-auto pb-2">
                <Filter className="w-5 h-5 text-slate-500 flex-shrink-0" />
                {categories.map(category => (
                  <button
                    key={category}
                    onClick={() => setFilterCategory(category)}
                    className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
                      filterCategory === category
                        ? 'bg-indigo-600 text-white'
                        : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {category === 'all' ? 'All Categories' : category}
                  </button>
                ))}
              </div>
            </div>

            {/* Career Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCareers.map(career => (
                <Card
                  key={career.id}
                  hover
                  padding="lg"
                  className="cursor-pointer"
                >
                  <div onClick={() => setSelectedCareer(career.id)}>
                    <div className="flex items-center justify-between mb-3">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        career.demand === 'High' ? 'bg-green-100 text-green-700' :
                        career.demand === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-slate-100 text-slate-700'
                      }`}>
                        {career.demand} Demand
                      </span>
                      <span className="text-xs text-slate-500">{career.category}</span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{career.name}</h3>
                    <p className="text-slate-600 mb-4 line-clamp-2">{career.description}</p>
                    
                    <div className="mb-4">
                      <div className="text-sm font-medium text-slate-700 mb-2">Key Skills:</div>
                      <div className="flex flex-wrap gap-1">
                        {career.relatedSkills.slice(0, 3).map((skill, idx) => (
                          <span key={idx} className="px-2 py-1 bg-indigo-50 text-indigo-700 rounded text-xs font-medium">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <Button variant="outline" fullWidth size="sm">
                      View Roadmap
                    </Button>
                  </div>
                </Card>
              ))}
            </div>

            {filteredCareers.length === 0 && (
              <div className="text-center py-12">
                <Map className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-slate-900 mb-2">No careers found</h3>
                <p className="text-slate-600">Try adjusting your search or filters</p>
              </div>
            )}
          </>
        ) : (
          /* Selected Career Detail View */
          <div>
            <Button
              variant="outline"
              onClick={() => setSelectedCareer(null)}
              className="mb-6"
            >
              ← Back to All Careers
            </Button>

            {selectedCareerData && (
              <div>
                <Card className="mb-8" padding="lg">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h2 className="text-3xl font-bold text-slate-900 mb-2">{selectedCareerData.name}</h2>
                      <p className="text-lg text-slate-600">{selectedCareerData.description}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-slate-500 mb-1">Average Salary</div>
                      <div className="text-xl font-bold text-green-600">{selectedCareerData.averageSalary}</div>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-4 pt-4 border-t border-slate-200">
                    <div>
                      <span className="text-sm text-slate-500">Category:</span>
                      <span className="ml-2 font-medium text-slate-900">{selectedCareerData.category}</span>
                    </div>
                    <div>
                      <span className="text-sm text-slate-500">Demand:</span>
                      <span className={`ml-2 font-medium px-2 py-1 rounded ${
                        selectedCareerData.demand === 'High' ? 'bg-green-100 text-green-700' :
                        selectedCareerData.demand === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-slate-100 text-slate-700'
                      }`}>
                        {selectedCareerData.demand}
                      </span>
                    </div>
                  </div>
                </Card>

                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-6">Your Learning Journey</h3>
                  <div className="space-y-2">
                    {selectedCareerData.roadmap.map((stage, index) => (
                      <RoadmapTimeline
                        key={index}
                        stage={stage}
                        index={index}
                        isLast={index === selectedCareerData.roadmap.length - 1}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default CareerRoadmap;
