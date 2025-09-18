import React, { useState } from 'react';
import { generateSkillTask, evaluateAnswer, EvaluationResult } from '../services/geminiService';
import { CalculatorIcon, CodeIcon, SearchIcon, GlobeIcon } from './icons';

type View = 'selection' | 'language' | 'task';
type Category = 'Mathematics' | 'Coding' | 'Researching' | 'General Knowledge';

interface SkillBuilderProps {
  onTaskComplete: () => void;
}

const SkillBuilder: React.FC<SkillBuilderProps> = ({ onTaskComplete }) => {
  const [task, setTask] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const [view, setView] = useState<View>('selection');
  const [category, setCategory] = useState<Category | null>(null);

  const [answer, setAnswer] = useState('');
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluationResult, setEvaluationResult] = useState<EvaluationResult | null>(null);

  const handleGenerateTask = async (selectedCategory: Category, language?: string) => {
    setIsLoading(true);
    setError('');
    setTask('');
    setEvaluationResult(null);
    setAnswer('');
    setView('task');
    setCategory(selectedCategory);

    try {
      const generatedTask = await generateSkillTask(selectedCategory, language);
      setTask(generatedTask);
    } catch (err) {
      setError('Failed to generate task. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleSubmitAnswer = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!answer.trim()) return;

    setIsEvaluating(true);
    setEvaluationResult(null);

    try {
      const result = await evaluateAnswer(task, answer);
      setEvaluationResult(result);
      if (result.isCorrect) {
        onTaskComplete();
      }
    } catch (err) {
      setEvaluationResult({ isCorrect: false, feedback: 'An error occurred during evaluation.' });
      console.error(err);
    } finally {
      setIsEvaluating(false);
    }
  };

  const handleCategorySelect = (selectedCategory: Category) => {
    if (selectedCategory === 'Coding') {
      setView('language');
      setCategory(selectedCategory);
    } else {
      handleGenerateTask(selectedCategory);
    }
  };

  const reset = () => {
    setView('selection');
    setTask('');
    setError('');
    setCategory(null);
    setAnswer('');
    setEvaluationResult(null);
  };
  
  const tryAgain = () => {
    setAnswer('');
    setEvaluationResult(null);
  }

  const renderSelection = () => (
    <div className="text-center">
      <h3 className="text-xl font-bold text-gray-700 mb-2">Leisure Period Skill Builder</h3>
      <p className="text-gray-600 mb-6">Choose a category to sharpen your mind and earn credits.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <CategoryCard icon={<CalculatorIcon className="w-10 h-10 mx-auto mb-2 text-blue-500"/>} title="Mathematics" onClick={() => handleCategorySelect('Mathematics')} />
        <CategoryCard icon={<CodeIcon className="w-10 h-10 mx-auto mb-2 text-green-500"/>} title="Coding" onClick={() => handleCategorySelect('Coding')} />
        <CategoryCard icon={<SearchIcon className="w-10 h-10 mx-auto mb-2 text-purple-500"/>} title="Researching" onClick={() => handleCategorySelect('Researching')} />
        <CategoryCard icon={<GlobeIcon className="w-10 h-10 mx-auto mb-2 text-yellow-500"/>} title="General Knowledge" onClick={() => handleCategorySelect('General Knowledge')} />
      </div>
    </div>
  );

  const renderLanguageSelection = () => (
    <div className="text-center">
      <h3 className="text-xl font-bold text-gray-700 mb-2">Choose a Language</h3>
      <p className="text-gray-600 mb-6">Select a language for your coding challenge.</p>
      <div className="flex flex-col space-y-3">
        <button onClick={() => handleGenerateTask('Coding', 'Python')} className="w-full px-4 py-3 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300 transition duration-200">Python</button>
        <button onClick={() => handleGenerateTask('Coding', 'JavaScript')} className="w-full px-4 py-3 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300 transition duration-200">JavaScript</button>
        <button onClick={() => handleGenerateTask('Coding', 'C++')} className="w-full px-4 py-3 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300 transition duration-200">C++</button>
      </div>
      <button onClick={reset} className="mt-6 text-sm text-gray-500 hover:text-gray-700">← Back to categories</button>
    </div>
  );

  const renderTask = () => (
    <div className="w-full text-center">
        <h3 className="text-xl font-bold text-gray-700 mb-4">Your {category} Challenge</h3>
        <div className="mt-6 p-4 border-t border-gray-200 min-h-[100px] flex items-center justify-center">
            {isLoading && <p className="text-center text-gray-500 animate-pulse">Creating a challenge for you...</p>}
            {error && <p className="text-center text-red-500">{error}</p>}
            {task && (
            <div className="bg-indigo-50 p-4 rounded-lg w-full">
                <p className="text-indigo-900 font-medium text-center text-lg">{task}</p>
            </div>
            )}
        </div>

        {task && !isLoading && !error && !evaluationResult && (
            <form onSubmit={handleSubmitAnswer} className="mt-6 w-full max-w-lg mx-auto">
                <label htmlFor="answer-input" className="sr-only">Your Answer</label>
                <textarea
                    id="answer-input"
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    placeholder="Type your answer here..."
                    rows={3}
                    required
                />
                <div className="mt-4 flex flex-col sm:flex-row sm:justify-center sm:space-x-4 space-y-3 sm:space-y-0">
                    <button
                        type="submit"
                        disabled={isEvaluating}
                        className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75 transition duration-200 disabled:bg-blue-400 disabled:cursor-wait"
                    >
                    {isEvaluating ? 'Evaluating...' : 'Submit Answer'}
                    </button>
                    <button
                        type="button"
                        onClick={reset}
                        className="px-6 py-3 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300 transition duration-200"
                    >
                    Skip Task
                    </button>
                </div>
            </form>
        )}

        {evaluationResult && (
            <div className="mt-6 w-full max-w-lg mx-auto">
                <div className={`p-4 rounded-lg ${evaluationResult.isCorrect ? 'bg-green-100 text-green-900' : 'bg-red-100 text-red-900'}`}>
                    <h4 className="font-bold text-lg">{evaluationResult.isCorrect ? 'Correct!' : 'Not Quite'}</h4>
                    <p>{evaluationResult.feedback}</p>
                </div>
                <div className="mt-4 flex justify-center space-x-4">
                    {evaluationResult.isCorrect ? (
                    <button onClick={reset} className="px-6 py-3 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700">
                        Next Challenge (+1 Credit)
                    </button>
                    ) : (
                    <>
                        <button onClick={tryAgain} className="px-6 py-3 bg-yellow-500 text-white font-semibold rounded-lg shadow-md hover:bg-yellow-600">
                        Try Again
                        </button>
                        <button onClick={reset} className="px-6 py-3 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300">
                        Skip Task
                        </button>
                    </>
                    )}
                </div>
            </div>
        )}
        
        {error && (
             <button
                onClick={reset}
                className="mt-6 px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-opacity-75 transition duration-200"
            >
                Try Again
            </button>
        )}
    </div>
  );

  return (
    <div className="bg-white rounded-lg shadow-md p-6 h-full flex items-center justify-center">
        {view === 'selection' && renderSelection()}
        {view === 'language' && renderLanguageSelection()}
        {view === 'task' && renderTask()}
    </div>
  );
};

const CategoryCard: React.FC<{icon: React.ReactNode, title: string, onClick: () => void}> = ({ icon, title, onClick }) => (
    <button onClick={onClick} className="p-6 bg-gray-50 rounded-lg border-2 border-transparent hover:border-blue-500 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
        {icon}
        <h4 className="font-semibold text-gray-800">{title}</h4>
    </button>
);


export default SkillBuilder;