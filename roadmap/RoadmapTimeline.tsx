import React from 'react';
import { CheckCircle, Book, Clock, Award } from 'lucide-react';

interface Course {
  title: string;
  platform: string;
  duration: string;
  level: string;
}

interface RoadmapStageProps {
  stage: {
    level: string;
    title: string;
    description: string;
    skills: string[];
    courses: Course[];
    estimatedDuration: string;
  };
  index: number;
  isLast: boolean;
}

const RoadmapTimeline: React.FC<RoadmapStageProps> = ({ stage, index, isLast }) => {
  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Foundational':
        return 'bg-green-100 text-green-700 border-green-300';
      case 'Intermediate':
        return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'Expert':
        return 'bg-purple-100 text-purple-700 border-purple-300';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-300';
    }
  };

  return (
    <div className="relative pl-8 pb-8">
      {/* Timeline Line */}
      {!isLast && (
        <div className="absolute left-3 top-8 bottom-0 w-0.5 bg-gradient-to-b from-indigo-300 to-indigo-200" />
      )}

      {/* Timeline Node */}
      <div className="absolute left-0 top-0 w-6 h-6 rounded-full bg-indigo-600 border-4 border-white shadow-md flex items-center justify-center">
        <CheckCircle className="w-3 h-3 text-white" />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow duration-300">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${getLevelColor(stage.level)} mb-2`}>
              {stage.level}
            </span>
            <h3 className="text-xl font-bold text-slate-900">{stage.title}</h3>
            <p className="text-slate-600 mt-1">{stage.description}</p>
          </div>
          <div className="flex items-center text-sm text-slate-500">
            <Clock className="w-4 h-4 mr-1" />
            {stage.estimatedDuration}
          </div>
        </div>

        {/* Skills */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-slate-700 mb-2 flex items-center">
            <Award className="w-4 h-4 mr-2" />
            Skills You'll Gain:
          </h4>
          <div className="flex flex-wrap gap-2">
            {stage.skills.map((skill, idx) => (
              <span
                key={idx}
                className="px-3 py-1.5 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Courses */}
        <div>
          <h4 className="text-sm font-semibold text-slate-700 mb-3 flex items-center">
            <Book className="w-4 h-4 mr-2" />
            Recommended Courses:
          </h4>
          <div className="space-y-3">
            {stage.courses.map((course, courseIdx) => (
              <div
                key={courseIdx}
                className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-4 border border-indigo-100"
              >
                <div className="flex justify-between items-start mb-2">
                  <h5 className="font-semibold text-slate-900">{course.title}</h5>
                  <span className={`
                    text-xs px-2 py-1 rounded-full font-medium
                    ${course.level === 'Beginner' ? 'bg-green-100 text-green-700' :
                      course.level === 'Intermediate' ? 'bg-blue-100 text-blue-700' :
                      'bg-purple-100 text-purple-700'}
                  `}>
                    {course.level}
                  </span>
                </div>
                <div className="flex items-center text-sm text-slate-600 space-x-4">
                  <span>{course.platform}</span>
                  <span>•</span>
                  <span>{course.duration}</span>
                </div>
                <button
                  onClick={() => {
                    const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(course.title + ' online course')}`;
                    window.open(searchUrl, '_blank');
                  }}
                  className="mt-3 text-sm text-indigo-600 hover:text-indigo-800 font-medium inline-flex items-center"
                >
                  Search on Google →
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoadmapTimeline;
