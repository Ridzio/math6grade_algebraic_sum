
import React, { useState } from 'react';
import { CheckCircle2, XCircle, HelpCircle, Eye } from 'lucide-react';
import { ExerciseData } from '../types';

interface ExerciseProps {
  data: ExerciseData;
  onSuccess?: () => void;
}

export const Exercise: React.FC<ExerciseProps> = ({ data, onSuccess }) => {
  const [value, setValue] = useState('');
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'correct' | 'incorrect'>('idle');
  const [attempts, setAttempts] = useState(0);
  const maxAttempts = 2;

  const isLocked = status === 'correct' || (attempts >= maxAttempts && status === 'incorrect');

  const checkAnswer = () => {
    if (isLocked) return;

    let isCorrect = false;
    if (data.type === 'input') {
      const normalizedInput = value.trim().replace(/\s/g, '');
      const normalizedCorrect = Array.isArray(data.correctAnswer) 
        ? data.correctAnswer.map(ans => ans.trim().replace(/\s/g, ''))
        : [data.correctAnswer.trim().replace(/\s/g, '')];
      
      isCorrect = normalizedCorrect.includes(normalizedInput);
    } else if (data.type === 'choice') {
      isCorrect = selectedOption === data.correctAnswer;
    }

    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);

    if (isCorrect) {
      setStatus('correct');
      onSuccess?.();
    } else {
      setStatus('incorrect');
    }
  };

  const getCorrectAnswerDisplay = () => {
    if (Array.isArray(data.correctAnswer)) {
      return data.correctAnswer[0];
    }
    return data.correctAnswer;
  };

  return (
    <div className={`bg-white rounded-xl shadow-sm border overflow-hidden mb-6 transition-all hover:shadow-md text-slate-900 ${
      status === 'correct' ? 'border-green-200 shadow-green-50' : 
      (attempts >= maxAttempts && status === 'incorrect') ? 'border-red-200 shadow-red-50' : 'border-slate-200'
    }`}>
      <div className="bg-slate-50 px-6 py-3 border-b border-slate-200 flex items-center justify-between">
        <h3 className="font-semibold text-slate-700 flex items-center gap-2">
          <HelpCircle size={18} className="text-blue-500" />
          Задание
        </h3>
        <div className="flex items-center gap-4">
          <span className={`text-xs font-medium px-2 py-1 rounded-full ${
            attempts >= maxAttempts && status !== 'correct' ? 'bg-red-100 text-red-600' : 'bg-slate-200 text-slate-600'
          }`}>
            Попытки: {attempts}/{maxAttempts}
          </span>
          {status === 'correct' && (
            <span className="flex items-center gap-1 text-green-600 text-sm font-medium">
              <CheckCircle2 size={16} /> Верно
            </span>
          )}
          {status === 'incorrect' && attempts < maxAttempts && (
            <span className="flex items-center gap-1 text-red-600 text-sm font-medium">
              <XCircle size={16} /> Неверно
            </span>
          )}
          {status === 'incorrect' && attempts >= maxAttempts && (
            <span className="flex items-center gap-1 text-red-600 text-sm font-medium">
              <XCircle size={16} /> Попытки закончились
            </span>
          )}
        </div>
      </div>
      
      <div className="p-6">
        <div className="mb-4 text-slate-800 leading-relaxed font-medium">
          {data.question}
        </div>
        
        {data.description && (
          <div className="mb-4 text-sm text-slate-500 italic">
            {data.description}
          </div>
        )}

        {data.type === 'input' && (
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={value}
              disabled={isLocked}
              onChange={(e) => {
                setValue(e.target.value);
                setStatus('idle');
              }}
              onKeyDown={(e) => e.key === 'Enter' && checkAnswer()}
              placeholder={data.placeholder || "Введите ответ..."}
              className={`flex-1 px-4 py-2 rounded-lg border focus:ring-2 outline-none transition-all bg-white text-slate-900 ${
                status === 'incorrect' ? 'border-red-300 ring-red-100' : 
                status === 'correct' ? 'border-green-300 ring-green-100' :
                'border-slate-300 focus:border-blue-500 focus:ring-blue-100'
              } ${isLocked ? 'bg-slate-100 cursor-not-allowed opacity-75' : ''}`}
            />
            <button
              onClick={checkAnswer}
              disabled={isLocked}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100"
            >
              Проверить
            </button>
          </div>
        )}

        {data.type === 'choice' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {data.options?.map((option, idx) => (
              <button
                key={idx}
                disabled={isLocked}
                onClick={() => {
                  setSelectedOption(option);
                  setStatus('idle');
                }}
                className={`text-left px-4 py-3 rounded-lg border transition-all ${
                  selectedOption === option
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-slate-200 hover:border-slate-300 bg-white text-slate-700'
                } ${isLocked ? 'cursor-not-allowed' : ''} ${
                  isLocked && option === data.correctAnswer ? 'ring-2 ring-green-500 border-green-500' : ''
                } ${isLocked && selectedOption === option && option !== data.correctAnswer ? 'ring-2 ring-red-500 border-red-500' : ''}`}
              >
                {option}
              </button>
            ))}
            <div className="col-span-full mt-2">
              <button
                onClick={checkAnswer}
                disabled={!selectedOption || isLocked}
                className="w-full sm:w-auto px-8 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors disabled:cursor-not-allowed"
              >
                Ответить
              </button>
            </div>
          </div>
        )}

        {status === 'incorrect' && attempts >= maxAttempts && (
          <div className="mt-4 p-4 bg-red-50 text-red-800 rounded-lg border border-red-100 animate-in fade-in slide-in-from-top-2">
            <div className="flex items-center gap-2 font-bold mb-1">
              <Eye size={18} />
              Правильный ответ:
            </div>
            <div className="font-mono text-lg bg-white p-2 rounded border border-red-200 inline-block shadow-sm">
              {getCorrectAnswerDisplay()}
            </div>
          </div>
        )}

        {data.hint && status === 'incorrect' && attempts < maxAttempts && (
          <div className="mt-4 p-3 bg-amber-50 text-amber-700 text-sm rounded-lg border border-amber-100">
            <strong>Подсказка:</strong> {data.hint}
          </div>
        )}
      </div>
    </div>
  );
};
