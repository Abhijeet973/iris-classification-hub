/**
 * Iris Flower Classification - Live Interactive ML Predictor Tab
 * Author: Professional ML & Software Engineer Portfolio Project
 */

import React, { useState, useEffect } from 'react';
import { Sparkles, Sliders, Play, RotateCcw, AlertCircle, Info, CheckCircle2, HelpCircle } from 'lucide-react';
import { PredictionInputs, PredictionResponse } from '../types';
import { BOTANICAL_DATA } from '../botanicalData';

export default function PredictorTab() {
  const [inputs, setInputs] = useState<PredictionInputs>({
    sepal_length: 5.8,
    sepal_width: 3.0,
    petal_length: 3.8,
    petal_width: 1.2,
  });

  const [model, setModel] = useState<string>('random_forest');
  const [loading, setLoading] = useState<boolean>(false);
  const [prediction, setPrediction] = useState<PredictionResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Quick Seed Presets
  const presets = [
    { label: 'Typical Setosa', values: { sepal_length: 5.1, sepal_width: 3.5, petal_length: 1.4, petal_width: 0.2 }, desc: 'Short petals' },
    { label: 'Typical Versicolor', values: { sepal_length: 5.9, sepal_width: 2.7, petal_length: 4.1, petal_width: 1.3 }, desc: 'Medium size' },
    { label: 'Typical Virginica', values: { sepal_length: 6.9, sepal_width: 3.1, petal_length: 5.7, petal_width: 2.1 }, desc: 'Elongated petal' },
  ];

  const handleSliderChange = (feature: keyof PredictionInputs, value: number) => {
    setInputs(prev => ({
      ...prev,
      [feature]: value
    }));
  };

  const applyPreset = (values: PredictionInputs) => {
    setInputs(values);
  };

  const triggerPrediction = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const response = await fetch('/api/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...inputs,
          model: model
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Server classification rejected');
      }

      const data: PredictionResponse = await response.json();
      setPrediction(data);
    } catch (err: any) {
      console.error('Prediction Failure:', err);
      setErrorMsg(err.message || 'Connecting to prediction pipeline failed.');
    } finally {
      setLoading(false);
    }
  };

  // Perform prediction instantly upon input modifications for seamless UX
  useEffect(() => {
    const timer = setTimeout(() => {
      triggerPrediction();
    }, 250); // Debounce prediction call
    return () => clearTimeout(timer);
  }, [inputs, model]);

  // Check physical dimensions safety (helpful helper notice)
  const isSuspiciousCoords = inputs.petal_length < inputs.petal_width || inputs.sepal_length < inputs.sepal_width;

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Tab intro */}
      <div>
        <h3 className="text-xl font-bold text-zinc-950 dark:text-zinc-50 flex items-center space-x-2">
          <Sliders className="w-5 h-5 text-blue-500" />
          <span>Real-time Classification Workspace</span>
        </h3>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
          Adjust continuous flower lengths/widths or click seed presets. Predictions update dynamically using our deployed model profiles.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column - Slide controls */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-[0_1px_3px_rgba(0,0,0,0.01)] space-y-6">
          
          {/* Quick presets buttons */}
          <div>
            <span className="text-xs font-semibold text-slate-805 dark:text-slate-100 block mb-2">
              Apply Species Representative Plant Seeds:
            </span>
            <div className="grid grid-cols-3 gap-2">
              {presets.map((p, idx) => (
                <button
                  id={`preset-btn-${idx}`}
                  key={idx}
                  onClick={() => applyPreset(p.values)}
                  className="px-2.5 py-2 text-left border border-slate-200 dark:border-slate-800 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-850/60 transition-colors cursor-pointer"
                >
                  <p className="text-[11px] font-bold text-slate-900 dark:text-slate-100 truncate">{p.label}</p>
                  <p className="text-[9px] text-slate-400 dark:text-slate-400 truncate mt-0.5">{p.desc}</p>
                </button>
              ))}
            </div>
          </div>

          <hr className="border-slate-100 dark:border-slate-800" />

          {/* Slider input blocks */}
          <div className="space-y-4">
            
            {/* Sepal Length slider */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center space-x-1.5 relative group cursor-help">
                  <span className="font-semibold text-zinc-805 dark:text-zinc-200 border-b border-dashed border-zinc-300 dark:border-zinc-750">Sepal Length (SL)</span>
                  <HelpCircle className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-350 transition-colors" />
                  <div className="pointer-events-none absolute bottom-full left-0 mb-2.5 opacity-0 group-hover:opacity-100 transition-all duration-200 bg-slate-900 dark:bg-slate-950 text-white text-[10.5px] p-3 rounded-2xl shadow-2xl z-20 w-60 leading-relaxed font-sans normal-case text-left">
                    <strong>Sepal Length (SL):</strong> The longitudinal length of the outermost leaf-like whorl (sepal) of the iris flower, which protects the bud before blooming.
                    <div className="absolute top-full left-6 w-2 h-2 bg-slate-900 dark:bg-slate-950 rotate-45" />
                  </div>
                </div>
                <span className="font-mono bg-zinc-50 dark:bg-zinc-900 px-2 py-0.5 rounded border border-zinc-100 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100">
                  {inputs.sepal_length.toFixed(1)} cm
                </span>
              </div>
              <input
                id="slider-sepal-length"
                type="range"
                min="4.0"
                max="8.0"
                step="0.1"
                value={inputs.sepal_length}
                onChange={(e) => handleSliderChange('sepal_length', parseFloat(e.target.value))}
                className="w-full accent-blue-600 dark:accent-blue-500 cursor-pointer h-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-lg"
              />
              <div className="flex justify-between text-[9px] text-zinc-400 font-mono">
                <span>4.0 cm</span>
                <span>8.0 cm</span>
              </div>
            </div>

            {/* Sepal Width slider */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center space-x-1.5 relative group cursor-help">
                  <span className="font-semibold text-zinc-805 dark:text-zinc-200 border-b border-dashed border-zinc-300 dark:border-zinc-750">Sepal Width (SW)</span>
                  <HelpCircle className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-350 transition-colors" />
                  <div className="pointer-events-none absolute bottom-full left-0 mb-2.5 opacity-0 group-hover:opacity-100 transition-all duration-200 bg-slate-900 dark:bg-slate-950 text-white text-[10.5px] p-3 rounded-2xl shadow-2xl z-20 w-60 leading-relaxed font-sans normal-case text-left">
                    <strong>Sepal Width (SW):</strong> The transverse width across the calyx leaf-like structure, defining the protective outer circular base.
                    <div className="absolute top-full left-6 w-2 h-2 bg-slate-900 dark:bg-slate-950 rotate-45" />
                  </div>
                </div>
                <span className="font-mono bg-zinc-50 dark:bg-zinc-900 px-2 py-0.5 rounded border border-zinc-100 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100">
                  {inputs.sepal_width.toFixed(1)} cm
                </span>
              </div>
              <input
                id="slider-sepal-width"
                type="range"
                min="2.0"
                max="4.5"
                step="0.1"
                value={inputs.sepal_width}
                onChange={(e) => handleSliderChange('sepal_width', parseFloat(e.target.value))}
                className="w-full accent-blue-600 dark:accent-blue-500 cursor-pointer h-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-lg"
              />
              <div className="flex justify-between text-[9px] text-zinc-400 font-mono">
                <span>2.0 cm</span>
                <span>4.5 cm</span>
              </div>
            </div>

            {/* Petal Length slider */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center space-x-1.5 relative group cursor-help">
                  <span className="font-semibold text-zinc-805 dark:text-zinc-200 border-b border-dashed border-zinc-300 dark:border-zinc-750">Petal Length (PL)</span>
                  <HelpCircle className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-350 transition-colors" />
                  <div className="pointer-events-none absolute bottom-full left-0 mb-2.5 opacity-0 group-hover:opacity-100 transition-all duration-200 bg-slate-900 dark:bg-slate-950 text-white text-[10.5px] p-3 rounded-2xl shadow-2xl z-20 w-60 leading-relaxed font-sans normal-case text-left">
                    <strong>Petal Length (PL):</strong> The straight longest span of the premium inner petals, majorly determining vector insect pollination landing fields.
                    <div className="absolute top-full left-6 w-2 h-2 bg-slate-900 dark:bg-slate-950 rotate-45" />
                  </div>
                </div>
                <span className="font-mono bg-zinc-50 dark:bg-zinc-900 px-2 py-0.5 rounded border border-zinc-100 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100">
                  {inputs.petal_length.toFixed(1)} cm
                </span>
              </div>
              <input
                id="slider-petal-length"
                type="range"
                min="1.0"
                max="7.0"
                step="0.1"
                value={inputs.petal_length}
                onChange={(e) => handleSliderChange('petal_length', parseFloat(e.target.value))}
                className="w-full accent-blue-600 dark:accent-blue-500 cursor-pointer h-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-lg"
              />
              <div className="flex justify-between text-[9px] text-zinc-400 font-mono">
                <span>1.0 cm</span>
                <span>7.0 cm</span>
              </div>
            </div>

            {/* Petal Width slider */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center space-x-1.5 relative group cursor-help">
                  <span className="font-semibold text-zinc-805 dark:text-zinc-200 border-b border-dashed border-zinc-300 dark:border-zinc-750">Petal Width (PW)</span>
                  <HelpCircle className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-350 transition-colors" />
                  <div className="pointer-events-none absolute bottom-full left-0 mb-2.5 opacity-0 group-hover:opacity-100 transition-all duration-200 bg-slate-900 dark:bg-slate-950 text-white text-[10.5px] p-3 rounded-2xl shadow-2xl z-20 w-60 leading-relaxed font-sans normal-case text-left">
                    <strong>Petal Width (PW):</strong> The maximum transverse measurement of the inner petal blade. This acts as a pivotal split threshold in Decision Trees.
                    <div className="absolute top-full left-6 w-2 h-2 bg-slate-900 dark:bg-slate-950 rotate-45" />
                  </div>
                </div>
                <span className="font-mono bg-zinc-50 dark:bg-zinc-900 px-2 py-0.5 rounded border border-zinc-100 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100">
                  {inputs.petal_width.toFixed(1)} cm
                </span>
              </div>
              <input
                id="slider-petal-width"
                type="range"
                min="0.1"
                max="2.5"
                step="0.1"
                value={inputs.petal_width}
                onChange={(e) => handleSliderChange('petal_width', parseFloat(e.target.value))}
                className="w-full accent-blue-600 dark:accent-blue-500 cursor-pointer h-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-lg"
              />
              <div className="flex justify-between text-[9px] text-zinc-400 font-mono">
                <span>0.1 cm</span>
                <span>2.5 cm</span>
              </div>
            </div>

          </div>

          <hr className="border-slate-100 dark:border-slate-800" />

          {/* Model selection dropdown */}
          <div>
            <label className="text-xs font-bold text-slate-850 dark:text-slate-200 block mb-1.5">
              Active Optimization Classifier Model:
            </label>
            <select
              id="model-selector"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="w-full border border-slate-205 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 rounded-xl px-3.5 py-2 text-sm text-slate-850 dark:text-slate-100 outline-none focus:border-blue-500 transition-colors"
            >
              <option value="logistic_regression">Logistic Regression (Multinomial)</option>
              <option value="decision_tree">Decision Tree Classifier</option>
              <option value="random_forest">Random Forest Classifier (Champion)</option>
              <option value="knn">K-Nearest Neighbors (KNN, k=5)</option>
            </select>
          </div>

          {/* Safety alert message */}
          {isSuspiciousCoords && (
            <div className="flex space-x-2 p-3 bg-teal-50 border border-teal-150 text-teal-800 dark:bg-teal-950/20 dark:border-teal-900 dark:text-teal-400 rounded-xl">
              <AlertCircle className="w-4 h-4 flex-none mt-0.5" />
              <p className="text-[10px] leading-relaxed">
                <strong>Anatomical Check:</strong> Flower width measurements rarely exceed longitudinal lengths. These entries might fit irregular specimens.
              </p>
            </div>
          )}

        </div>

        {/* Right Column - Results metrics panel */}
        <div className="lg:col-span-7 space-y-4">
          
          {errorMsg && (
            <div className="p-4 bg-red-50 text-red-800 border border-red-200 dark:bg-red-950/30 dark:border-red-900 dark:text-red-300 rounded-2xl flex items-center space-x-2">
              <AlertCircle className="w-5 h-5 flex-none" />
              <p className="text-xs">{errorMsg}</p>
            </div>
          )}

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-3xl p-6 sm:p-8 shadow-[0_1px_3px_rgba(0,0,0,0.01)] relative overflow-hidden">
            
            {loading && !prediction && (
              <div className="absolute inset-0 bg-white/70 dark:bg-slate-900/70 z-10 flex items-center justify-center">
                <div className="flex flex-col items-center space-y-2">
                  <div className="w-8 h-8 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" />
                  <p className="text-xs text-slate-500 dark:text-slate-450 font-mono text-center">MODEL DEPLOYMENT INFERENCE...</p>
                </div>
              </div>
            )}

            {prediction ? (
              <div className="space-y-6">
                
                {/* Result header banner */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
                  <div>
                    <span className="text-[10px] font-mono font-bold tracking-wider text-blue-600 dark:text-blue-400 uppercase">
                      Prediction Output
                    </span>
                    <h4 className="text-2xl font-extrabold text-slate-850 dark:text-slate-50 mt-1">
                      {prediction.predicted_species}
                    </h4>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="text-right">
                      <span className="text-[9px] text-slate-400 block font-mono">CONFIDENCE SCORE</span>
                      <span className="text-lg font-bold font-mono text-slate-900 dark:text-slate-100">
                        {prediction.confidence_score.toFixed(1)}%
                      </span>
                    </div>
                    {/* Ring score wrapper */}
                    <div className="relative w-11 h-11">
                      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                        <path
                          className="text-slate-100 dark:text-slate-800"
                          strokeWidth="3.5"
                          stroke="currentColor"
                          fill="transparent"
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        />
                        <path
                          className="text-blue-600 dark:text-blue-400 transition-all duration-300"
                          strokeWidth="3.5"
                          strokeDasharray={`${prediction.confidence_score}, 100`}
                          strokeLinecap="round"
                          stroke="currentColor"
                          fill="transparent"
                          d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Botanical Profile metadata */}
                {BOTANICAL_DATA[prediction.species_index] && (
                  <div className="p-5 bg-slate-50/50 dark:bg-slate-950/40 rounded-2xl border border-slate-100 dark:border-slate-850/60 space-y-3.5">
                    
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold tracking-tight text-slate-900 dark:text-slate-205">
                        Botanical Description Matrix
                      </span>
                      <span className="text-[10px] italic text-slate-500 font-serif">
                        {BOTANICAL_DATA[prediction.species_index].scientificName}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-350 leading-relaxed font-sans">
                      {BOTANICAL_DATA[prediction.species_index].description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px] pt-1">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-1.5 relative group cursor-help">
                          <span className="font-bold text-slate-900 dark:text-slate-200 border-b border-dashed border-slate-300 dark:border-slate-700">Sepals:</span>
                          <HelpCircle className="w-3 h-3 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 transition-colors" />
                          <div className="pointer-events-none absolute bottom-full left-0 mb-2 opacity-0 group-hover:opacity-100 transition-all duration-200 bg-slate-900 dark:bg-slate-950 text-white text-[10px] p-2.5 rounded-xl shadow-xl z-25 w-48 leading-relaxed font-sans font-normal normal-case text-left">
                            <strong>Sepils (Calyx):</strong> Outermost green whorl that supports & protects the flower structure.
                            <div className="absolute top-full left-4 w-2 h-2 bg-slate-900 dark:bg-slate-950 rotate-45" />
                          </div>
                        </div>
                        <p className="text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800/85">
                          {BOTANICAL_DATA[prediction.species_index].appearance.sepal}
                        </p>
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center space-x-1.5 relative group cursor-help">
                          <span className="font-bold text-slate-900 dark:text-slate-200 border-b border-dashed border-slate-300 dark:border-slate-700">Petals:</span>
                          <HelpCircle className="w-3 h-3 text-slate-400 dark:text-slate-500 hover:text-slate-600 dark:hover:text-slate-300 transition-colors" />
                          <div className="pointer-events-none absolute bottom-full left-0 mb-2 opacity-0 group-hover:opacity-100 transition-all duration-200 bg-slate-900 dark:bg-slate-950 text-white text-[10px] p-2.5 rounded-xl shadow-xl z-25 w-48 leading-relaxed font-sans font-normal normal-case text-left">
                            <strong>Petals (Corolla):</strong> Innermost bright visual banner whorl facilitating vector insect pollination.
                            <div className="absolute top-full left-4 w-2 h-2 bg-slate-900 dark:bg-slate-950 rotate-45" />
                          </div>
                        </div>
                        <p className="text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800/85">
                          {BOTANICAL_DATA[prediction.species_index].appearance.petal}
                        </p>
                      </div>
                    </div>

                    <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800 text-[10px]">
                      <span className="font-bold text-slate-900 dark:text-slate-200 block mb-0.5">Ecological Key Identifier:</span>
                      <p className="text-slate-500 dark:text-slate-400 font-mono leading-relaxed">
                        {BOTANICAL_DATA[prediction.species_index].keyIdentifier}
                      </p>
                    </div>

                  </div>
                )}

                {/* Probability Distribution bars */}
                <div className="space-y-3 pt-2">
                  <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 block">
                    Softmax Model Probability Breakdown:
                  </span>
                  <div className="space-y-2.5">
                    {(Object.entries(prediction.class_probabilities) as [string, number][]).map(([lbl, val]) => {
                      const isWinning = lbl.toLowerCase() === prediction.predicted_species.toLowerCase();
                      return (
                        <div key={lbl} className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className={`font-mono ${isWinning ? 'font-bold text-blue-600 dark:text-blue-400' : 'text-zinc-600 dark:text-zinc-450'}`}>
                              Iris {lbl} {isWinning && '✓'}
                            </span>
                            <span className="font-mono text-zinc-500">{val.toFixed(1)}%</span>
                          </div>
                          <div className="h-2 bg-zinc-100 dark:bg-zinc-900 rounded-full overflow-hidden">
                            <div
                              style={{ width: `${val}%` }}
                              className={`h-full rounded-full transition-all duration-500 ${
                                isWinning 
                                  ? 'bg-blue-600 dark:bg-blue-500' 
                                  : 'bg-zinc-300 dark:bg-zinc-700'
                              }`}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Footer notes */}
                <div className="flex items-center space-x-2 text-[10px] text-zinc-500 dark:text-zinc-400 pt-3 border-t border-zinc-150 dark:border-zinc-805">
                  <Info className="w-3.5 h-3.5" />
                  <span>Prediction served by endpoint <code>POST /api/predict</code> utilizing {prediction.model_used}.</span>
                </div>

              </div>
            ) : (
              <div className="text-center py-12 text-zinc-500">
                <p>Establishing predictive services connection...</p>
              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}
