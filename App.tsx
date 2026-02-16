
import React, { useState } from 'react';
import { BookOpen, Calculator, Info, CheckCircle, ChevronDown, ListChecks, GraduationCap, Download, FileType } from 'lucide-react';
import { MathBlock } from './components/MathBlock';
import { Exercise } from './components/Exercise';
import { Fraction } from './components/Fraction';
import pptxgen from "pptxgenjs";

const App: React.FC = () => {
  const [score, setScore] = useState(0);
  const [activeTab, setActiveTab] = useState<'theory' | 'tasks'>('theory');
  const [isDownloading, setIsDownloading] = useState(false);

  const incrementScore = () => setScore(prev => prev + 1);

  const downloadPresentation = async () => {
    setIsDownloading(true);
    try {
      const pres = new pptxgen();
      
      pres.layout = 'LAYOUT_WIDE';

      // Slide 1: Title
      let slide1 = pres.addSlide();
      slide1.background = { color: 'F1F5F9' };
      slide1.addText("МАТЕМАТИКА", { x: 0.5, y: 1, w: '90%', fontSize: 24, color: '2563EB', bold: true, align: 'center' });
      slide1.addText("Алгебраическая сумма", { x: 0.5, y: 2.5, w: '90%', fontSize: 48, color: '1E293B', bold: true, align: 'center' });
      slide1.addText("Интерактивный учебный модуль", { x: 0.5, y: 4, w: '90%', fontSize: 18, color: '64748B', align: 'center' });

      // Slide 2: Definition
      let slide2 = pres.addSlide();
      slide2.addText("Что такое алгебраическая сумма?", { x: 0.5, y: 0.5, w: '90%', fontSize: 32, color: '2563EB', bold: true });
      slide2.addShape(pres.ShapeType.rect, { x: 0.5, y: 1.5, w: '90%', h: 1.5, fill: { color: 'DBEAFE' } });
      slide2.addText("Алгебраическая сумма — это выражение, которое можно представить в виде суммы положительных и отрицательных чисел.", { 
        x: 0.7, y: 1.6, w: '85%', fontSize: 24, color: '1E3A8A' 
      });

      // Slide 3: Rules
      let slide3 = pres.addSlide();
      slide3.addText("Правила раскрытия скобок", { x: 0.5, y: 0.5, w: '90%', fontSize: 32, color: '2563EB', bold: true });
      const rules = [
        "+(+a) = a",
        "+(−a) = −a",
        "−(+a) = −a",
        "−(−a) = a"
      ];
      rules.forEach((rule, idx) => {
        slide3.addText(rule, { x: 1, y: 1.5 + (idx * 0.8), fontSize: 28, color: '1E293B', fontFace: 'Courier New', bold: true });
      });

      // Slide 4: Terms
      let slide4 = pres.addSlide();
      slide4.addText("Слагаемые алгебраической суммы", { x: 0.5, y: 0.5, w: '90%', fontSize: 32, color: '2563EB', bold: true });
      slide4.addText("Выражение: 17 + (−13) + 51", { x: 1, y: 1.5, fontSize: 24, color: '1E293B' });
      slide4.addText("Слагаемые: 17, −13 и 51", { x: 1.5, y: 2.2, fontSize: 24, color: '2563EB', bold: true });
      
      slide4.addText("Выражение: −27 + 13 − 6 − 37", { x: 1, y: 3.5, fontSize: 24, color: '1E293B' });
      slide4.addText("Вид суммы: −27 + 13 + (−6) + (−37)", { x: 1.5, y: 4.2, fontSize: 20, color: '64748B', italic: true });
      slide4.addText("Слагаемые: −27, 13, −6 и −37", { x: 1.5, y: 4.8, fontSize: 24, color: 'EF4444', bold: true });

      // Slide 5: Laws
      let slide5 = pres.addSlide();
      slide5.addText("Законы сложения", { x: 0.5, y: 0.5, w: '90%', fontSize: 32, color: '2563EB', bold: true });
      slide5.addText("1. Переместительный закон:", { x: 1, y: 1.5, fontSize: 24, color: '1E293B', bold: true });
      slide5.addText("a + b = b + a", { x: 1.5, y: 2, fontSize: 28, color: '4338CA', fontFace: 'Courier New' });
      
      slide5.addText("2. Сочетательный закон:", { x: 1, y: 3.5, fontSize: 24, color: '1E293B', bold: true });
      slide5.addText("(a + b) + c = a + (b + c)", { x: 1.5, y: 4, fontSize: 28, color: '065F46', fontFace: 'Courier New' });

      await pres.writeFile({ fileName: "Algebraic_Sum_Lesson.pptx" });
    } catch (error) {
      console.error("Failed to generate presentation", error);
      alert("Не удалось создать презентацию. Попробуйте еще раз.");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20 text-slate-900">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg text-white shadow-md">
              <BookOpen size={24} />
            </div>
            <h1 className="text-xl font-bold text-slate-800">Алгебраическая сумма</h1>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={downloadPresentation}
              disabled={isDownloading}
              className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-1.5 rounded-full font-medium border border-slate-200 transition-colors disabled:opacity-50"
            >
              {isDownloading ? (
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-slate-500 border-t-transparent"></div>
              ) : (
                <Download size={18} />
              )}
              <span className="hidden sm:inline">Скачать PPTX</span>
            </button>
            <div className="flex items-center gap-2 bg-blue-50 px-4 py-1.5 rounded-full text-blue-700 font-semibold border border-blue-100">
              <CheckCircle size={18} />
              <span>Прогресс: {score}</span>
            </div>
          </div>
        </div>

        {/* Tabs Navigation */}
        <div className="max-w-4xl mx-auto px-4 flex gap-1 mt-2">
          <button 
            onClick={() => setActiveTab('theory')}
            className={`flex items-center gap-2 px-6 py-3 font-semibold transition-all border-b-4 ${
              activeTab === 'theory' 
                ? 'border-blue-600 text-blue-600 bg-blue-50/50' 
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'
            }`}
          >
            <GraduationCap size={20} />
            Теория
          </button>
          <button 
            onClick={() => setActiveTab('tasks')}
            className={`flex items-center gap-2 px-6 py-3 font-semibold transition-all border-b-4 ${
              activeTab === 'tasks' 
                ? 'border-blue-600 text-blue-600 bg-blue-50/50' 
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50'
            }`}
          >
            <ListChecks size={20} />
            Задания
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {activeTab === 'theory' ? (
          <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Теория 1 */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-1 bg-blue-600 rounded-full"></div>
                  <h2 className="text-2xl font-bold text-slate-800">1. Понятие алгебраической суммы</h2>
                </div>
              </div>
              
              <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 mb-6 shadow-sm">
                <p className="text-blue-900 text-lg leading-relaxed">
                  <strong>Алгебраическая сумма</strong> — это выражение, которое можно представить в виде суммы положительных и отрицательных чисел.
                </p>
              </div>

              <div className="space-y-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <h3 className="font-bold text-slate-700 mb-3 flex items-center gap-2">
                    <Calculator size={18} className="text-blue-500" />
                    Пример 1: Запись без скобок
                  </h3>
                  <p className="text-slate-600 mb-4">Примеры упрощения выражений:</p>
                  <ul className="space-y-3 list-none">
                    <li className="flex gap-2 items-center">
                      <span className="font-bold text-blue-600">а)</span>
                      <span className="font-mono bg-slate-100 px-3 py-1 rounded text-slate-900 border border-slate-200">−56 + (+15) + (−7) = −56 + 15 − 7</span>
                    </li>
                    <li className="flex gap-2 items-center">
                      <span className="font-bold text-blue-600">б)</span>
                      <span className="font-mono bg-slate-100 px-3 py-1 rounded text-slate-900 border border-slate-200">(+17) + (−13) + (−5) = 17 − 13 − 5</span>
                    </li>
                    <li className="flex gap-2 items-center">
                      <span className="font-bold text-blue-600">в)</span>
                      <span className="font-mono bg-slate-100 px-3 py-1 rounded text-slate-900 border border-slate-200">23 + (+73) − (−54) = 23 + 73 + 54</span>
                    </li>
                    <li className="flex gap-2 items-center">
                      <span className="font-bold text-blue-600">г)</span>
                      <span className="font-mono bg-slate-100 px-3 py-1 rounded text-slate-900 border border-slate-200">−(−6) + (−12) − 4 = 6 − 12 − 4</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-amber-50 p-6 rounded-xl border border-amber-200">
                  <h3 className="font-bold text-amber-800 mb-3 flex items-center gap-2">
                    <Info size={18} />
                    Обрати внимание!
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center font-mono text-lg font-bold text-slate-900">
                    <div className="bg-white p-2 rounded shadow-sm border border-amber-100">+(+a) = a</div>
                    <div className="bg-white p-2 rounded shadow-sm border border-amber-100">+(−a) = −a</div>
                    <div className="bg-white p-2 rounded shadow-sm border border-amber-100">−(+a) = −a</div>
                    <div className="bg-white p-2 rounded shadow-sm border border-amber-100">−(−a) = a</div>
                  </div>
                </div>
              </div>
            </section>

            {/* Слагаемые */}
            <section>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-8 w-1 bg-blue-600 rounded-full"></div>
                <h2 className="text-2xl font-bold text-slate-800">2. Слагаемые алгебраической суммы</h2>
              </div>

              <div className="space-y-4 text-slate-700">
                <p>Важно уметь называть слагаемые, из которых состоит сумма:</p>
                
                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                  <h3 className="font-bold mb-3 text-slate-800">Пример 2: Определение слагаемых</h3>
                  <div className="space-y-4">
                    <div className="p-3 border-l-4 border-slate-300 bg-slate-50">
                      <p className="font-bold text-slate-900">а) 17 + (−13) + 51</p>
                      <p className="mt-1 text-slate-800">Слагаемыми являются числа: <span className="text-blue-700 font-bold">17</span>, <span className="text-blue-700 font-bold">−13</span> и <span className="text-blue-700 font-bold">51</span>.</p>
                    </div>
                    
                    <div className="p-3 border-l-4 border-slate-300 bg-slate-50">
                      <p className="font-bold text-slate-500 line-through decoration-slate-300">б) −27 + 13 − 6 − 37</p>
                      <p className="mb-2 text-slate-800">Выражение перепишем в виде:</p>
                      <p className="font-mono font-bold mb-2 text-slate-900">−27 + 13 + (−6) + (−37)</p>
                      <p className="text-slate-800">Оно состоит из слагаемых: <span className="text-red-700 font-bold">−27</span>, <span className="text-blue-700 font-bold">13</span>, <span className="text-red-700 font-bold">−6</span> и <span className="text-red-700 font-bold">−37</span>.</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Законы */}
            <section>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-8 w-1 bg-blue-600 rounded-full"></div>
                <h2 className="text-2xl font-bold text-slate-800">3. Законы сложения</h2>
              </div>
              
              <p className="mb-6 text-slate-700">Для алгебраических сумм выполняются стандартные законы сложения:</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
                  <h3 className="font-bold text-indigo-900 mb-2 font-serif uppercase tracking-tight text-sm">Закон №1</h3>
                  <h4 className="font-bold text-slate-800 text-lg mb-2">Переместительный</h4>
                  <p className="font-mono text-xl text-indigo-900 mb-3 bg-white/50 p-2 rounded">a + b = b + a</p>
                  <div className="text-sm text-indigo-700 italic">
                    От перестановки слагаемых сумма не меняется.
                  </div>
                </div>

                <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100">
                  <h3 className="font-bold text-emerald-900 mb-2 font-serif uppercase tracking-tight text-sm">Закон №2</h3>
                  <h4 className="font-bold text-slate-800 text-lg mb-2">Сочетательный</h4>
                  <p className="font-mono text-xl text-emerald-900 mb-3 bg-white/50 p-2 rounded">(a + b) + c = a + (b + c)</p>
                  <div className="text-sm text-emerald-700 italic">
                    Порядок выполнения действий сложения не важен.
                  </div>
                </div>
              </div>
            </section>

            <section className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm text-center">
              <div className="max-w-md mx-auto">
                <FileType className="mx-auto text-blue-600 mb-4" size={48} />
                <h3 className="text-xl font-bold text-slate-800 mb-2">Нужна версия для печати?</h3>
                <p className="text-slate-500 mb-6">Вы можете скачать презентацию со всеми правилами и примерами в формате PowerPoint.</p>
                <button 
                  onClick={downloadPresentation}
                  disabled={isDownloading}
                  className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-blue-100 transition-all flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {isDownloading ? "Создание презентации..." : "Скачать презентацию (.pptx)"}
                  {!isDownloading && <Download size={20} />}
                </button>
              </div>
            </section>
          </div>
        ) : (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Контрольные задания</h2>
              <p className="text-slate-500 max-w-lg mx-auto">Выполни задания, чтобы закрепить пройденный материал. У тебя есть 2 попытки на каждое упражнение.</p>
            </div>

            <Exercise 
              onSuccess={incrementScore}
              data={{
                id: 'ex-equal-1',
                type: 'choice',
                question: 'Не вычисляя, определи, какие из данных выражений имеют равные значения:',
                options: [
                  '−40−11 и 11−40', 
                  '−11+40 и 40−11', 
                  '11−40 и −40−11', 
                  '−11+40 и 11−40'
                ],
                correctAnswer: '−11+40 и 40−11',
                hint: 'Примени переместительный закон. -11+40 это то же самое, что (+40)+(-11) или 40-11.'
              }}
            />

            <Exercise 
              onSuccess={incrementScore}
              data={{
                id: 'ex-sum-repeat',
                type: 'input',
                question: 'Вычисли сумму: −4+(−4)+(−4)+(−4)+(−4)+(−4)+(−4) =',
                placeholder: 'Напр: -28',
                correctAnswer: '-28'
              }}
            />

            <Exercise 
              onSuccess={incrementScore}
              data={{
                id: 'ex-variables',
                type: 'input',
                question: 'Представь выражение в виде суммы трёх слагаемых: −8 − p − t = (−8) + ...',
                description: 'Запишите недостающую часть (знаки и буквы без пробелов)',
                placeholder: '(-p)+(-t)',
                correctAnswer: '(-p)+(-t)'
              }}
            />

            <Exercise 
              onSuccess={incrementScore}
              data={{
                id: 'ex-fractions',
                type: 'input',
                question: (
                  <span className="flex items-center flex-wrap">
                    Вычти (если это необходимо, дробь сократи): 
                    <Fraction num="1" den="5" /> 
                    − (−
                    <Fraction num="1" den="8" />
                    ) =
                  </span>
                ),
                description: 'Ответ запиши в виде обыкновенной дроби через косую черту (/) без пробелов',
                placeholder: 'Напр: 13/40',
                correctAnswer: '13/40',
                hint: 'Приведи к общему знаменателю 40: 8/40 + 5/40'
              }}
            />

            <Exercise 
              onSuccess={incrementScore}
              data={{
                id: 'ex-rational-calc',
                type: 'input',
                question: 'Представь выражение −46 + 27 − 54 в виде суммы и вычисли значение.',
                description: 'Запиши только итоговое значение данного выражения',
                placeholder: 'Ответ',
                correctAnswer: '-73',
                hint: 'Сложи сначала отрицательные числа: -46 и -54'
              }}
            />

            <Exercise 
              onSuccess={incrementScore}
              data={{
                id: 'ex-simplify-zeros',
                type: 'input',
                question: 'Запиши выражение без скобок и найди его значение: 23 + (−23) − 96 − (−96) =',
                description: 'Запиши конечное число (значение выражения)',
                placeholder: 'Результат',
                correctAnswer: '0'
              }}
            />

            <Exercise 
              onSuccess={incrementScore}
              data={{
                id: 'ex-alg-sum-repr',
                type: 'input',
                question: 'Запиши данное выражение как алгебраическую сумму (слагаемые не меняй местами): 8 + (−2) + (−2) + 4 =',
                description: 'Запиши выражение без пробелов, раскрыв скобки (если нужно)',
                placeholder: '8-2-2+4',
                correctAnswer: '8-2-2+4'
              }}
            />

            <Exercise 
              onSuccess={incrementScore}
              data={{
                id: 'ex-alg-sum-value',
                type: 'input',
                question: 'Вычисли значение выражения из предыдущего задания: 8 − 2 − 2 + 4 =',
                correctAnswer: '8'
              }}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Exercise 
                onSuccess={incrementScore}
                data={{
                  id: 'ex-long-1',
                  type: 'input',
                  question: 'Вычисли значение выражения: 5 − 8 + 2 − 11 − 8 =',
                  correctAnswer: '-20'
                }}
              />
              <Exercise 
                onSuccess={incrementScore}
                data={{
                  id: 'ex-long-2',
                  type: 'input',
                  question: 'Вычисли значение выражения: 14 − 2 + 7 − 2 + 11 − 3 =',
                  correctAnswer: '25'
                }}
              />
            </div>

            <div className="bg-blue-600 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Calculator size={120} />
              </div>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Calculator size={28} />
                Финальный вызов
              </h2>
              <p className="opacity-90 mb-8 max-w-md">Рационально реши алгебраическое выражение: 7 + (−3) + (−9) + 5 + (−1)</p>
              
              <div className="space-y-4 text-slate-900">
                <Exercise 
                  onSuccess={incrementScore}
                  data={{
                    id: 'final-step-1',
                    type: 'input',
                    question: 'Шаг 1: Запиши выражение без скобок (без пробелов)',
                    correctAnswer: '7-3-9+5-1'
                  }}
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Exercise 
                    onSuccess={incrementScore}
                    data={{
                      id: 'final-step-2',
                      type: 'input',
                      question: 'Шаг 2: Сумма положительных',
                      correctAnswer: '12'
                    }}
                  />
                  <Exercise 
                    onSuccess={incrementScore}
                    data={{
                      id: 'final-step-3',
                      type: 'input',
                      question: 'Шаг 3: Сумма отрицательных',
                      correctAnswer: '-13'
                    }}
                  />
                </div>
                <Exercise 
                  onSuccess={incrementScore}
                  data={{
                    id: 'final-step-4',
                    type: 'input',
                    question: 'Шаг 4: Итоговое значение',
                    correctAnswer: '-1'
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer sticky bar */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 py-3 shadow-lg z-20">
        <div className="max-w-4xl mx-auto px-4 flex justify-between items-center">
          <p className="text-slate-500 text-xs sm:text-sm">© 2024 Интерактивный учебник • Алгебра</p>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-1 text-blue-600 font-semibold text-sm hover:underline"
          >
            Наверх <ChevronDown size={16} className="rotate-180" />
          </button>
        </div>
      </footer>
    </div>
  );
};

export default App;
