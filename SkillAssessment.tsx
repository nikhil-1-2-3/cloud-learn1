import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout.tsx';
import ProgressBar from '../components/assessment/ProgressBar.tsx';
import QuestionCard, { Question } from '../components/assessment/QuestionCard.tsx';
import { Button } from '../components/ui/Button.tsx';
import { Card } from '../components/ui/Card.tsx';
import { Brain, CheckCircle, ArrowRight } from 'lucide-react';
import { calculateCareerMatches, AssessmentScores } from '../../utils/careerPredictor';

const questions: Question[] = [
  // Technical Skills (5 questions)
  {
    id: 1,
    category: 'technical',
    question: 'How comfortable are you with programming or working with code?',
    options: [
      { value: 1, label: 'Not interested at all' },
      { value: 2, label: 'Slightly interested' },
      { value: 3, label: 'Moderately interested' },
      { value: 4, label: 'Very interested' },
      { value: 5, label: 'Extremely passionate about it' },
    ],
  },
  {
    id: 2,
    category: 'technical',
    question: 'How would you rate your problem-solving abilities with technical challenges?',
    options: [
      { value: 1, label: 'I avoid technical problems' },
      { value: 2, label: 'I need help often' },
      { value: 3, label: 'I can solve some problems' },
      { value: 4, label: 'I enjoy solving technical problems' },
      { value: 5, label: 'I excel at troubleshooting' },
    ],
  },
  {
    id: 3,
    category: 'technical',
    question: 'How interested are you in learning about new technologies?',
    options: [
      { value: 1, label: 'Not interested' },
      { value: 2, label: 'Minimally interested' },
      { value: 3, label: 'Somewhat interested' },
      { value: 4, label: 'Very interested' },
      { value: 5, label: 'I follow tech trends daily' },
    ],
  },
  {
    id: 4,
    category: 'technical',
    question: 'Rate your comfort level with mathematics and logical reasoning.',
    options: [
      { value: 1, label: 'I struggle with math' },
      { value: 2, label: 'Basic math only' },
      { value: 3, label: 'Comfortable with high school math' },
      { value: 4, label: 'Enjoy mathematical challenges' },
      { value: 5, label: 'Excel at advanced mathematics' },
    ],
  },
  {
    id: 5,
    category: 'technical',
    question: 'How do you feel about building or creating software/systems?',
    options: [
      { value: 1, label: 'Not interested' },
      { value: 2, label: 'Prefer using existing tools' },
      { value: 3, label: 'Occasionally customize things' },
      { value: 4, label: 'Like to build my own solutions' },
      { value: 5, label: 'Love creating from scratch' },
    ],
  },
  
  // Soft Skills (5 questions)
  {
    id: 6,
    category: 'softSkills',
    question: 'How would you describe your communication skills?',
    options: [
      { value: 1, label: 'I prefer working alone' },
      { value: 2, label: 'I find it challenging' },
      { value: 3, label: 'Average communicator' },
      { value: 4, label: 'Good at expressing ideas' },
      { value: 5, label: 'Excellent communicator' },
    ],
  },
  {
    id: 7,
    category: 'softSkills',
    question: 'How well do you work in team environments?',
    options: [
      { value: 1, label: 'I prefer solo work' },
      { value: 2, label: 'I find teamwork difficult' },
      { value: 3, label: 'I can collaborate when needed' },
      { value: 4, label: 'I enjoy team projects' },
      { value: 5, label: 'I thrive in teams' },
    ],
  },
  {
    id: 8,
    category: 'softSkills',
    question: 'Rate your adaptability to change and new situations.',
    options: [
      { value: 1, label: 'I resist change' },
      { value: 2, label: 'Change makes me uncomfortable' },
      { value: 3, label: 'I adapt eventually' },
      { value: 4, label: 'I handle change well' },
      { value: 5, label: 'I embrace and lead change' },
    ],
  },
  {
    id: 9,
    category: 'softSkills',
    question: 'How would you describe your time management skills?',
    options: [
      { value: 1, label: 'I often miss deadlines' },
      { value: 2, label: 'I struggle with organization' },
      { value: 3, label: 'I manage time adequately' },
      { value: 4, label: 'I\'m good at planning' },
      { value: 5, label: 'Excellent at prioritizing tasks' },
    ],
  },
  {
    id: 10,
    category: 'softSkills',
    question: 'How do you handle pressure and stress?',
    options: [
      { value: 1, label: 'I get overwhelmed easily' },
      { value: 2, label: 'I struggle under pressure' },
      { value: 3, label: 'I manage somehow' },
      { value: 4, label: 'I stay calm under pressure' },
      { value: 5, label: 'I thrive in high-pressure situations' },
    ],
  },
  
  // Interests (5 questions)
  {
    id: 11,
    category: 'interests',
    question: 'How interested are you in technology and computers?',
    options: [
      { value: 1, label: 'Not interested' },
      { value: 2, label: 'Slightly curious' },
      { value: 3, label: 'Moderately interested' },
      { value: 4, label: 'Very interested' },
      { value: 5, label: 'Passionate about tech' },
    ],
  },
  {
    id: 12,
    category: 'interests',
    question: 'How drawn are you to creative and artistic activities?',
    options: [
      { value: 1, label: 'Not creative' },
      { value: 2, label: 'Minimally creative' },
      { value: 3, label: 'Somewhat creative' },
      { value: 4, label: 'Very creative' },
      { value: 5, label: 'Art is my passion' },
    ],
  },
  {
    id: 13,
    category: 'interests',
    question: 'Are you interested in building physical structures or machines?',
    options: [
      { value: 1, label: 'Not interested' },
      { value: 2, label: 'Slightly curious' },
      { value: 3, label: 'Neutral' },
      { value: 4, label: 'Interested' },
      { value: 5, label: 'Love engineering things' },
    ],
  },
  {
    id: 14,
    category: 'interests',
    question: 'How interested are you in analyzing data and finding patterns?',
    options: [
      { value: 1, label: 'Boring to me' },
      { value: 2, label: 'Not my thing' },
      { value: 3, label: 'It\'s okay' },
      { value: 4, label: 'Find it interesting' },
      { value: 5, label: 'Love data analysis' },
    ],
  },
  {
    id: 15,
    category: 'interests',
    question: 'Would you enjoy helping people solve their problems?',
    options: [
      { value: 1, label: 'Prefer not to' },
      { value: 2, label: 'Not really' },
      { value: 3, label: 'Sometimes' },
      { value: 4, label: 'Yes, I like helping' },
      { value: 5, label: 'Absolutely, it\'s fulfilling' },
    ],
  },
];

const SkillAssessment: React.FC = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);
  const [loading, setLoading] = useState(false);

  const currentQuestion = questions[currentStep];
  const selectedAnswer = answers[currentQuestion?.id] || null;

  const handleSelectAnswer = (value: number) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: value,
    }));
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      calculateResults();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const calculateResults = async () => {
    setLoading(true);
    
    // Calculate scores
    const technicalQuestions = questions.filter(q => q.category === 'technical');
    const softSkillsQuestions = questions.filter(q => q.category === 'softSkills');
    const interestsQuestions = questions.filter(q => q.category === 'interests');

    const technicalScore = technicalQuestions.reduce((sum, q) => sum + (answers[q.id] || 0), 0) / (technicalQuestions.length * 5);
    const softSkillsScore = softSkillsQuestions.reduce((sum, q) => sum + (answers[q.id] || 0), 0) / (softSkillsQuestions.length * 5);
    
    const interests = {
      technology: answers[11] || 3,
      creative: answers[12] || 3,
      building: answers[13] || 3,
      analytical: answers[14] || 3,
      helping: answers[15] || 3,
    };

    const scores: AssessmentScores = {
      technical: technicalScore,
      softSkills: softSkillsScore,
      interests,
    };

    // Simulate calculation delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Store results in localStorage
    const matches = calculateCareerMatches(scores);
    localStorage.setItem('careerei_assessment_results', JSON.stringify({
      scores,
      matches,
      timestamp: Date.now(),
    }));

    setLoading(false);
    setShowResults(true);
  };

  const handleViewResults = () => {
    navigate('/roadmaps');
  };

  if (showResults) {
    return (
      <Layout>
        <div className="max-w-2xl mx-auto">
          <Card className="text-center" padding="lg">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-slate-900 mb-4">Assessment Complete!</h1>
            <p className="text-lg text-slate-600 mb-8">
              Great job! We've analyzed your responses and generated personalized career recommendations based on your skills and interests.
            </p>
            <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-6 mb-8">
              <p className="text-sm text-indigo-900 mb-4">
                Your results include personalized career matches, skill gap analysis, and recommended learning paths.
              </p>
            </div>
            <Button onClick={handleViewResults} size="lg" className="inline-flex items-center">
              View Your Career Roadmaps
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Card>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Skill Assessment</h1>
              <p className="text-sm text-slate-600">Discover your ideal career path</p>
            </div>
          </div>
          
          <ProgressBar currentStep={currentStep + 1} totalSteps={questions.length} />
        </div>

        <div className="mb-8">
          <QuestionCard
            question={currentQuestion}
            selectedAnswer={selectedAnswer}
            onSelectAnswer={handleSelectAnswer}
          />
        </div>

        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentStep === 0}
          >
            Previous
          </Button>
          
          <Button
            onClick={handleNext}
            disabled={!selectedAnswer || loading}
            loading={loading}
          >
            {currentStep === questions.length - 1 ? 'Calculate Results' : 'Next'}
          </Button>
        </div>
      </div>
    </Layout>
  );
};

export default SkillAssessment;
