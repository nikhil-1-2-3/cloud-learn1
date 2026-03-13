import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/layout/Layout.tsx';
import { useAuth } from '../contexts/AuthContext.tsx';
import { Card } from '../components/ui/Card.tsx';
import { Button } from '../components/ui/Button.tsx';
import { Brain, Map, TrendingUp, Award, ArrowRight, Sparkles } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <Layout>
      <div className="max-w-6xl mx-auto">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">
            Welcome back, {user?.name || 'Student'}!
          </h1>
          <p className="text-lg text-slate-600">
            Ready to explore your career path today?
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card hover className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white border-none">
            <div className="flex flex-col h-full justify-between">
              <div>
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                  <Brain className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">Skill Assessment</h3>
                <p className="text-white/90 mb-4">
                  Take our AI-powered assessment to discover your ideal career path
                </p>
              </div>
              <Link to="/assessment">
                <Button variant="secondary" className="w-full bg-white text-indigo-600 hover:bg-white/90">
                  Start Assessment
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </Card>

          <Card hover className="bg-gradient-to-br from-green-500 to-teal-600 text-white border-none">
            <div className="flex flex-col h-full justify-between">
              <div>
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                  <Map className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">Career Roadmaps</h3>
                <p className="text-white/90 mb-4">
                  Explore detailed learning paths for various careers
                </p>
              </div>
              <Link to="/roadmaps">
                <Button variant="secondary" className="w-full bg-white text-green-600 hover:bg-white/90">
                  View Roadmaps
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </Card>

          <Card hover className="bg-gradient-to-br from-orange-500 to-red-600 text-white border-none">
            <div className="flex flex-col h-full justify-between">
              <div>
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">Market Trends</h3>
                <p className="text-white/90 mb-4">
                  Stay updated with industry demand and job market insights
                </p>
              </div>
              <Link to="/market-trends">
                <Button variant="secondary" className="w-full bg-white text-orange-600 hover:bg-white/90">
                  View Trends
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </Card>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card padding="lg">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Award className="w-6 h-6 text-indigo-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-slate-900 mb-2">Personalized Recommendations</h3>
                <p className="text-slate-600 mb-4">
                  Get career suggestions tailored to your skills, interests, and personality
                </p>
                <Link to="/courses">
                  <Button variant="outline" size="sm">
                    Explore Courses
                  </Button>
                </Link>
              </div>
            </div>
          </Card>

          <Card padding="lg">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-6 h-6 text-purple-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-slate-900 mb-2">AI Resume Improvement</h3>
                <p className="text-slate-600 mb-4">
                  Enhance your resume with AI-powered suggestions and feedback
                </p>
                <Link to="/resume">
                  <Button variant="outline" size="sm">
                    Improve Resume
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        </div>

        {/* Stats Section */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card className="text-center" padding="md">
            <div className="text-3xl font-bold text-indigo-600 mb-1">10+</div>
            <div className="text-sm text-slate-600">Career Paths</div>
          </Card>
          <Card className="text-center" padding="md">
            <div className="text-3xl font-bold text-green-600 mb-1">50+</div>
            <div className="text-sm text-slate-600">Curated Courses</div>
          </Card>
          <Card className="text-center" padding="md">
            <div className="text-3xl font-bold text-purple-600 mb-1">AI</div>
            <div className="text-sm text-slate-600">Powered Insights</div>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
