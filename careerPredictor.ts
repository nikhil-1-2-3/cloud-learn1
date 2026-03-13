// Career Path Predictor - Logic engine mapping assessment scores to careers

export interface AssessmentScores {
  technical: number;
  softSkills: number;
  interests: Record<string, number>;
}

export interface CareerMatch {
  careerId: string;
  careerName: string;
  matchPercentage: number;
  category: string;
}

// Map interest categories to career categories
const interestToCareerMap: Record<string, string[]> = {
  'technology': ['software-engineering', 'data-science', 'cybersecurity'],
  'building': ['civil-engineering', 'architecture', 'mechanical-engineering'],
  'creative': ['fine-arts', 'graphic-design', 'video-editing'],
  'machines': ['mechanical-engineering', 'robotics'],
  'analytical': ['data-science', 'cybersecurity'],
  'helping': ['education', 'healthcare'],
};

export const calculateCareerMatches = (scores: AssessmentScores): CareerMatch[] => {
  const { technical, softSkills, interests } = scores;
  
  // Calculate overall score with weights
  const overallScore = (technical * 0.4) + (softSkills * 0.3) + (calculateInterestScore(interests) * 0.3);
  
  // Define all possible careers with their requirements
  const careers: CareerMatch[] = [
    {
      careerId: 'software-engineering',
      careerName: 'Software Engineering',
      matchPercentage: calculateMatch(overallScore, technical, interests['technology'] || 0, 0.85),
      category: 'Technical',
    },
    {
      careerId: 'data-science',
      careerName: 'Data Science',
      matchPercentage: calculateMatch(overallScore, technical, interests['analytical'] || 0, 0.82),
      category: 'Technical',
    },
    {
      careerId: 'cybersecurity',
      careerName: 'Cybersecurity',
      matchPercentage: calculateMatch(overallScore, technical, interests['technology'] || 0, 0.78),
      category: 'Technical',
    },
    {
      careerId: 'civil-engineering',
      careerName: 'Civil Engineering',
      matchPercentage: calculateMatch(overallScore, technical * 0.9, interests['building'] || 0, 0.75),
      category: 'Civil',
    },
    {
      careerId: 'architecture',
      careerName: 'Architecture',
      matchPercentage: calculateMatch(overallScore, technical * 0.7, interests['building'] || 0, 0.72, interests['creative'] || 0),
      category: 'Arts',
    },
    {
      careerId: 'fine-arts',
      careerName: 'Fine Arts',
      matchPercentage: calculateMatch(overallScore, technical * 0.5, interests['creative'] || 0, 0.65),
      category: 'Arts',
    },
    {
      careerId: 'graphic-design',
      careerName: 'Graphic Design',
      matchPercentage: calculateMatch(overallScore, technical * 0.6, interests['creative'] || 0, 0.70),
      category: 'Arts',
    },
    {
      careerId: 'mechanical-engineering',
      careerName: 'Mechanical Engineering',
      matchPercentage: calculateMatch(overallScore, technical, interests['machines'] || 0, 0.76),
      category: 'Mechanical',
    },
    {
      careerId: 'robotics',
      careerName: 'Robotics',
      matchPercentage: calculateMatch(overallScore, technical, interests['machines'] || 0, 0.80, interests['technology'] || 0),
      category: 'Mechanical',
    },
    {
      careerId: 'video-editing',
      careerName: 'Video Editing',
      matchPercentage: calculateMatch(overallScore, technical * 0.6, interests['creative'] || 0, 0.68),
      category: 'Arts',
    },
  ];

  // Sort by match percentage (highest first)
  return careers.sort((a, b) => b.matchPercentage - a.matchPercentage);
};

const calculateInterestScore = (interests: Record<string, number>): number => {
  const values = Object.values(interests);
  if (values.length === 0) return 0.5;
  const sum = values.reduce((acc, val) => acc + val, 0);
  return sum / values.length;
};

const calculateMatch = (
  overallScore: number,
  technicalScore: number,
  interestScore: number,
  baseWeight: number,
  bonusInterest?: number
): number => {
  let match = (overallScore * baseWeight * 100) +
              (technicalScore * 0.2 * 100) +
              (interestScore * 0.3 * 100);
  
  if (bonusInterest !== undefined) {
    match += bonusInterest * 0.1 * 100;
  }
  
  // Cap at 100
  return Math.min(Math.round(match), 100);
};

export const getTopCareers = (scores: AssessmentScores, limit: number = 5): CareerMatch[] => {
  const allMatches = calculateCareerMatches(scores);
  return allMatches.slice(0, limit);
};

export const getBestFitCategory = (scores: AssessmentScores): string => {
  const matches = calculateCareerMatches(scores);
  const topMatch = matches[0];
  
  if (!topMatch) return 'Technical';
  
  return topMatch.category;
};
