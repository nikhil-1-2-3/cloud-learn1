import React from 'react';
import { Card } from '../ui/Card';

export interface Question {
  id: number;
  category: 'technical' | 'softSkills' | 'interests';
  question: string;
  options: {
    value: number;
    label: string;
  }[];
}

interface QuestionCardProps {
  question: Question;
  selectedAnswer: number | null;
  onSelectAnswer: (value: number) => void;
}

const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  selectedAnswer,
  onSelectAnswer,
}) => {
  return (
    <Card className="w-full max-w-3xl mx-auto" padding="lg">
      <div className="mb-6">
        <span className={`
          inline-block px-3 py-1 rounded-full text-xs font-medium mb-3
          ${question.category === 'technical' 
            ? 'bg-indigo-100 text-indigo-700' 
            : question.category === 'softSkills'
            ? 'bg-green-100 text-green-700'
            : 'bg-purple-100 text-purple-700'
          }
        `}>
          {question.category === 'technical' ? 'Technical Skills' : 
           question.category === 'softSkills' ? 'Soft Skills' : 'Interests'}
        </span>
        <h2 className="text-2xl font-bold text-slate-900">{question.question}</h2>
      </div>

      <div className="space-y-3">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => onSelectAnswer(option.value)}
            className={`
              w-full p-4 rounded-lg border-2 text-left transition-all duration-200
              hover:border-indigo-300 hover:bg-indigo-50
              ${selectedAnswer === option.value
                ? 'border-indigo-600 bg-indigo-50 shadow-md'
                : 'border-slate-200 bg-white'
              }
            `}
          >
            <div className="flex items-center">
              <div className={`
                w-6 h-6 rounded-full border-2 flex items-center justify-center mr-4 flex-shrink-0
                ${selectedAnswer === option.value
                  ? 'border-indigo-600 bg-indigo-600'
                  : 'border-slate-300'
                }
              `}>
                {selectedAnswer === option.value && (
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
              <span className={`text-base ${selectedAnswer === option.value ? 'font-medium text-indigo-900' : 'text-slate-700'}`}>
                {option.label}
              </span>
            </div>
          </button>
        ))}
      </div>
    </Card>
  );
};

export default QuestionCard;
