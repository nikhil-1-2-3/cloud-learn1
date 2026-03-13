import React, { useState } from 'react';
import Layout from '../components/layout/Layout.tsx';
import { Card } from '../components/ui/Card.tsx';
import { Button } from '../components/ui/Button.tsx';
import { coursesData } from '../../data/careers';
import { BookOpen, Search, ExternalLink } from 'lucide-react';

const Courses: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');

  // Flatten all courses from all careers
  const allCourses = React.useMemo(() => {
    return coursesData.flatMap(career => 
      career.roadmap.flatMap(stage => 
        stage.courses.map(course => ({
          ...course,
          careerName: career.name,
          careerId: career.id,
          stageLevel: stage.level,
        }))
      )
    );
  }, []);

  const filteredCourses = allCourses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.careerName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLevel = selectedLevel === 'all' || course.level === selectedLevel;
    return matchesSearch && matchesLevel;
  });

  const handleSearchCourse = (courseTitle: string) => {
    const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(courseTitle + ' online course')}`;
    window.open(searchUrl, '_blank');
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Course Recommendations</h1>
              <p className="text-slate-600">Curated courses to boost your skills</p>
            </div>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="mb-6 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search courses or careers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
          
          <div className="flex items-center space-x-2">
            {['all', 'Beginner', 'Intermediate', 'Advanced'].map(level => (
              <button
                key={level}
                onClick={() => setSelectedLevel(level)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedLevel === level
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {level === 'all' ? 'All Levels' : level}
              </button>
            ))}
          </div>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course, index) => (
            <Card key={index} hover padding="md">
              <div className="flex flex-col h-full">
                <div className="flex items-start justify-between mb-3">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    course.level === 'Beginner' ? 'bg-green-100 text-green-700' :
                    course.level === 'Intermediate' ? 'bg-blue-100 text-blue-700' :
                    'bg-purple-100 text-purple-700'
                  }`}>
                    {course.level}
                  </span>
                  <span className="text-xs text-slate-500">{course.stageLevel}</span>
                </div>
                
                <h3 className="text-lg font-bold text-slate-900 mb-2 flex-1">{course.title}</h3>
                
                <div className="space-y-2 mb-4">
                  <div className="text-sm text-slate-600">
                    <span className="font-medium">Platform:</span> {course.platform}
                  </div>
                  <div className="text-sm text-slate-600">
                    <span className="font-medium">Duration:</span> {course.duration}
                  </div>
                  <div className="text-sm text-slate-600">
                    <span className="font-medium">Career:</span> {course.careerName}
                  </div>
                </div>
                
                <Button
                  variant="primary"
                  fullWidth
                  size="sm"
                  onClick={() => handleSearchCourse(course.title)}
                  className="inline-flex items-center justify-center"
                >
                  Search on Google
                  <ExternalLink className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-900 mb-2">No courses found</h3>
            <p className="text-slate-600">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Courses;
