import React, { useState } from 'react';
import Layout from '../components/layout/Layout.tsx';
import { Card } from '../components/ui/Card.tsx';
import { Button } from '../components/ui/Button.tsx';
import { FileText, Upload, Sparkles, CheckCircle, ArrowRight } from 'lucide-react';

const ResumeImprovement: React.FC = () => {
  const [resumeText, setResumeText] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState<{
    score: number;
    strengths: string[];
    improvements: string[];
    suggestions: string[];
  } | null>(null);

  const handleAnalyze = async () => {
    if (!resumeText.trim()) return;

    setAnalyzing(true);
    
    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Mock analysis results (replace with real AI API in production)
    setResults({
      score: 72,
      strengths: [
        'Clear contact information',
        'Good use of action verbs',
        'Relevant work experience listed',
      ],
      improvements: [
        'Add quantifiable achievements with numbers',
        'Include more relevant keywords for your target role',
        'Expand on technical skills section',
        'Add a professional summary at the top',
      ],
      suggestions: [
        'Consider adding projects or certifications',
        'Use stronger action verbs like "spearheaded" instead of "worked on"',
        'Include metrics: "Increased sales by 30%" rather than "Improved sales"',
        'Tailor your resume for each job application',
      ],
    });

    setAnalyzing(false);
  };

  const sampleResumes = {
    beginner: `John Doe
Email: john@example.com
Phone: (123) 456-7890

Education:
Bachelor of Science in Computer Science
University Name, 2023

Experience:
Software Developer Intern
Company ABC, Summer 2022
- Worked on web development
- Helped with bug fixes
- Attended team meetings`,

    experienced: `Jane Smith
Senior Software Engineer
Email: jane@example.com

Experience:
Senior Developer - Tech Corp (2020-Present)
- Led development of new features
- Managed team of 5 developers
- Improved system performance

Developer - StartupXYZ (2017-2020)
- Built web applications
- Collaborated with designers
- Fixed bugs and issues`,
  };

  return (
    <Layout>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">AI Resume Improvement</h1>
              <p className="text-slate-600">Get instant feedback to make your resume stand out</p>
            </div>
          </div>
        </div>

        {!results ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Input Section */}
            <Card padding="lg">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Your Resume</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Paste Your Resume Text
                  </label>
                  <textarea
                    value={resumeText}
                    onChange={(e) => setResumeText(e.target.value)}
                    placeholder="Paste your resume content here..."
                    rows={15}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                  />
                </div>

                <Button
                  onClick={handleAnalyze}
                  disabled={!resumeText.trim() || analyzing}
                  loading={analyzing}
                  fullWidth
                  size="lg"
                  className="inline-flex items-center justify-center"
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  {analyzing ? 'Analyzing...' : 'Analyze My Resume'}
                </Button>

                <div className="text-center">
                  <span className="text-sm text-slate-500">Or try a sample:</span>
                  <div className="flex space-x-2 mt-2">
                    <button
                      onClick={() => setResumeText(sampleResumes.beginner)}
                      className="text-xs px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded hover:bg-indigo-100 transition-colors"
                    >
                      Beginner Sample
                    </button>
                    <button
                      onClick={() => setResumeText(sampleResumes.experienced)}
                      className="text-xs px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded hover:bg-indigo-100 transition-colors"
                    >
                      Experienced Sample
                    </button>
                  </div>
                </div>
              </div>
            </Card>

            {/* Info Section */}
            <div className="space-y-6">
              <Card padding="lg" className="bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200">
                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
                  <Sparkles className="w-5 h-5 mr-2 text-indigo-600" />
                  How It Works
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs font-bold">1</span>
                    </div>
                    <span className="text-sm text-slate-700">
                      Paste your resume text or upload your document
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs font-bold">2</span>
                    </div>
                    <span className="text-sm text-slate-700">
                      Our AI analyzes content, structure, and keywords
                    </span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs font-bold">3</span>
                    </div>
                    <span className="text-sm text-slate-700">
                      Get personalized suggestions to improve your resume
                    </span>
                  </li>
                </ul>
              </Card>

              <Card padding="lg">
                <h3 className="text-lg font-bold text-slate-900 mb-4">What We Analyze</h3>
                <div className="space-y-3">
                  {[
                    'Content clarity and impact',
                    'Keyword optimization',
                    'Structure and formatting',
                    'Action verbs usage',
                    'Quantifiable achievements',
                    'Skills presentation',
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <span className="text-sm text-slate-700">{item}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        ) : (
          /* Results Section */
          <div className="space-y-6">
            {/* Score Card */}
            <Card className="bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200" padding="lg">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-2">Resume Analysis Complete!</h2>
                  <p className="text-slate-600">Here's how your resume performs</p>
                </div>
                <div className="text-right">
                  <div className="text-6xl font-bold text-indigo-600 mb-2">{results.score}%</div>
                  <div className="text-sm text-slate-600">Overall Score</div>
                </div>
              </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Strengths */}
              <Card padding="lg">
                <h3 className="text-lg font-bold text-green-700 mb-4 flex items-center">
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Strengths
                </h3>
                <ul className="space-y-2">
                  {results.strengths.map((strength, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 bg-green-600 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-sm text-slate-700">{strength}</span>
                    </li>
                  ))}
                </ul>
              </Card>

              {/* Areas for Improvement */}
              <Card padding="lg">
                <h3 className="text-lg font-bold text-orange-700 mb-4 flex items-center">
                  <ArrowRight className="w-5 h-5 mr-2" />
                  Areas to Improve
                </h3>
                <ul className="space-y-2">
                  {results.improvements.map((improvement, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 bg-orange-600 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-sm text-slate-700">{improvement}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>

            {/* Suggestions */}
            <Card padding="lg">
              <h3 className="text-lg font-bold text-indigo-700 mb-4 flex items-center">
                <Sparkles className="w-5 h-5 mr-2" />
                AI Suggestions
              </h3>
              <ul className="space-y-3">
                {results.suggestions.map((suggestion, idx) => (
                  <li key={idx} className="flex items-start space-x-3 p-3 bg-indigo-50 rounded-lg">
                    <ArrowRight className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-700">{suggestion}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Actions */}
            <div className="flex justify-center space-x-4">
              <Button
                variant="outline"
                onClick={() => {
                  setResults(null);
                  setResumeText('');
                }}
              >
                Analyze Another Resume
              </Button>
              <Button onClick={() => window.print()}>
                Download Report
              </Button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default ResumeImprovement;
