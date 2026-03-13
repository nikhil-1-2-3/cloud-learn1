import React from 'react';
import Layout from '../components/layout/Layout.tsx';
import { Card } from '../components/ui/Card.tsx';
import { careersData } from '../../data/careers';
import { TrendingUp, TrendingDown, Minus, Briefcase } from 'lucide-react';

const MarketTrends: React.FC = () => {
  const demandStats = {
    High: careersData.filter(c => c.demand === 'High').length,
    Medium: careersData.filter(c => c.demand === 'Medium').length,
    Low: careersData.filter(c => c.demand === 'Low').length,
  };

  const categoryDemand = careersData.reduce((acc, career) => {
    if (!acc[career.category]) {
      acc[career.category] = { High: 0, Medium: 0, Low: 0 };
    }
    acc[career.category][career.demand]++;
    return acc;
  }, {} as Record<string, { High: number; Medium: number; Low: number }>);

  const getDemandIcon = (demand: string) => {
    switch (demand) {
      case 'High':
        return <TrendingUp className="w-6 h-6 text-green-600" />;
      case 'Medium':
        return <Minus className="w-6 h-6 text-yellow-600" />;
      case 'Low':
        return <TrendingDown className="w-6 h-6 text-slate-600" />;
    }
  };

  const getDemandColor = (demand: string) => {
    switch (demand) {
      case 'High':
        return 'bg-green-100 border-green-300 text-green-700';
      case 'Medium':
        return 'bg-yellow-100 border-yellow-300 text-yellow-700';
      case 'Low':
        return 'bg-slate-100 border-slate-300 text-slate-700';
    }
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Market Trends</h1>
              <p className="text-slate-600">Industry demand and job market insights</p>
            </div>
          </div>
        </div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="text-center" padding="lg">
            <div className="flex justify-center mb-3">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                {getDemandIcon('High')}
              </div>
            </div>
            <div className="text-4xl font-bold text-green-600 mb-2">{demandStats.High}</div>
            <div className="text-slate-600 font-medium">High Demand Careers</div>
          </Card>

          <Card className="text-center" padding="lg">
            <div className="flex justify-center mb-3">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                {getDemandIcon('Medium')}
              </div>
            </div>
            <div className="text-4xl font-bold text-yellow-600 mb-2">{demandStats.Medium}</div>
            <div className="text-slate-600 font-medium">Medium Demand Careers</div>
          </Card>

          <Card className="text-center" padding="lg">
            <div className="flex justify-center mb-3">
              <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center">
                {getDemandIcon('Low')}
              </div>
            </div>
            <div className="text-4xl font-bold text-slate-600 mb-2">{demandStats.Low}</div>
            <div className="text-slate-600 font-medium">Stable Careers</div>
          </Card>
        </div>

        {/* Category Breakdown */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Demand by Category</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(categoryDemand).map(([category, stats]) => (
              <Card key={category} padding="md">
                <div className="flex items-center space-x-3 mb-4">
                  <Briefcase className="w-5 h-5 text-indigo-600" />
                  <h3 className="text-lg font-bold text-slate-900">{category}</h3>
                </div>
                
                <div className="space-y-3">
                  {Object.entries(stats).map(([demand, count]) => (
                    <div key={demand} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className={`w-3 h-3 rounded-full ${
                          demand === 'High' ? 'bg-green-500' :
                          demand === 'Medium' ? 'bg-yellow-500' :
                          'bg-slate-500'
                        }`} />
                        <span className="text-sm text-slate-700">{demand}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="flex-1 w-24 bg-slate-200 rounded-full h-2">
                          <div
                            className={`h-2 rounded-full ${
                              demand === 'High' ? 'bg-green-500' :
                              demand === 'Medium' ? 'bg-yellow-500' :
                              'bg-slate-500'
                            }`}
                            style={{ width: `${(count / Object.values(stats).reduce((a, b) => a + b, 0)) * 100}%` }}
                          />
                        </div>
                        <span className="text-sm font-semibold text-slate-900 w-6 text-right">{count}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Career Details */}
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Career Demand Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {careersData.map(career => (
              <Card key={career.id} padding="md" hover>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-slate-900 mb-1">{career.name}</h3>
                    <p className="text-sm text-slate-600 mb-2">{career.description}</p>
                    <div className="flex items-center space-x-4 text-sm">
                      <span className="text-slate-500">Salary:</span>
                      <span className="font-medium text-green-600">{career.averageSalary}</span>
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-medium border ${getDemandColor(career.demand)}`}>
                    {career.demand} Demand
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Insights */}
        <Card className="mt-8 bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200" padding="lg">
          <h3 className="text-xl font-bold text-slate-900 mb-4">Key Insights</h3>
          <ul className="space-y-3">
            <li className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2 flex-shrink-0" />
              <span className="text-slate-700">
                <strong>Technical careers</strong> dominate the high-demand category, especially in software engineering, data science, and cybersecurity.
              </span>
            </li>
            <li className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2 flex-shrink-0" />
              <span className="text-slate-700">
                <strong>Creative fields</strong> like graphic design and video editing show steady medium demand with growing remote opportunities.
              </span>
            </li>
            <li className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-indigo-600 rounded-full mt-2 flex-shrink-0" />
              <span className="text-slate-700">
                <strong>Engineering disciplines</strong> maintain stable demand with specialization being key to career advancement.
              </span>
            </li>
          </ul>
        </Card>
      </div>
    </Layout>
  );
};

export default MarketTrends;
