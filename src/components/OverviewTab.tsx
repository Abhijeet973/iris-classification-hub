/**
 * Iris Flower Classification - Overview & Dashboard Component
 * Author: Professional ML & Software Engineer Portfolio Project
 */

import React from 'react';
import { Sparkles, Layers, ListChecks, ArrowRight, Activity, Cpu, Database } from 'lucide-react';
import { TabName } from '../types';

interface OverviewTabProps {
  onNavigate: (tab: TabName) => void;
}

export default function OverviewTab({ onNavigate }: OverviewTabProps) {
  const datasetSpecs = [
    { label: 'Total Samples', value: '150', sub: 'Balanced distribution', icon: Database, color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/40 dark:text-blue-400' },
    { label: 'Input Features', value: '4', sub: 'Continuous measurements (cm)', icon: Layers, color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 dark:text-indigo-400' },
    { label: 'Target Classes', value: '3', sub: 'Iris subspecies matching', icon: ListChecks, color: 'text-green-600 bg-green-50 dark:bg-green-950/40 dark:text-green-400' },
    { label: 'Champion Accuracy', value: '96.7%', sub: 'Random Forest / KNN / LogReg', icon: Cpu, color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/40 dark:text-amber-400' },
  ];

  const steps = [
    { title: '1. Data Cleaning & Loading', desc: 'Sourcing dataset from static local CSV files; performing sanity checks for missing parameters or outliers.', icon: Database },
    { title: '2. Exploratory Analysis', desc: 'Charting joint scatter distributions, box-whisker statistical margins, and multi-collinearity Pearson matrices.', icon: Activity },
    { title: '3. Preprocessing Engineering', desc: 'Employing Standard Z-Score normalization parameters to equalize feature scaling for distance estimators.', icon: Layers },
    { title: '4. Model Tuning & Choice', desc: 'Fitting Logistic Regression, Decision Tree, Random Forest, and KNN classifiers, selecting the optimal performer.', icon: Cpu },
  ];

  return (
    <div className="space-y-8 animate-fade-in text-slate-900 dark:text-slate-50">
      
      {/* Hero Welcome Panel */}
      <div className="bg-white border border-slate-200 dark:bg-slate-900 dark:border-slate-800 rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.01)]">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300 rounded-full text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Academic Resume Showcase</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-850 dark:text-slate-50">
            End-to-End Classification System: Iris Flower Species
          </h2>
          <p className="mt-3 text-slate-500 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
            This project provides a comprehensive machine learning pipeline that classifies Iris flowers into Setosa, Versicolor, or Virginica species based on physical characteristics. It implements four distinct classifiers, optimizes their hyperparameter boundaries, and features a production-ready real-time web interface.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              id="hero-go-predictor"
              onClick={() => onNavigate('predictor')}
              className="px-5 py-3 bg-blue-600 dark:bg-blue-700 text-white rounded-2xl hover:bg-blue-700 dark:hover:bg-blue-600 font-bold text-sm transition-all shadow-[0_4px_12px_rgba(37,99,235,0.15)] flex items-center space-x-2 group cursor-pointer"
            >
              <span>Launch Live Predictor</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              id="hero-go-repo"
              onClick={() => onNavigate('about')}
              className="px-5 py-3 bg-slate-50/80 text-slate-700 dark:bg-slate-800 dark:text-slate-200 rounded-2xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-750 font-semibold text-sm transition-all cursor-pointer"
            >
              Verify Python Repository
            </button>
          </div>
        </div>
      </div>

      {/* Dataset Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {datasetSpecs.map((spec, i) => {
          const Icon = spec.icon;
          return (
            <div key={i} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 p-6 rounded-3xl shadow-[0_1px_3px_rgba(0,0,0,0.01)] transition-all hover:border-slate-300 dark:hover:border-slate-700">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold font-mono tracking-wider text-slate-400 dark:text-slate-400 uppercase">
                  {spec.label}
                </span>
                <div className={`p-2.5 rounded-xl ${spec.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-4">
                <div className="text-2xl font-bold font-sans tracking-tight text-slate-800 dark:text-slate-100">
                  {spec.value}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                  {spec.sub}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pipeline Walkthrough / Methodologies */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Core Architecture */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 p-6 rounded-3xl shadow-[0_1px_3px_rgba(0,0,0,0.01)]">
          <h3 className="text-lg font-bold tracking-tight text-slate-850 dark:text-slate-50 flex items-center space-x-2">
            <Cpu className="w-5 h-5 text-blue-500" />
            <span>Structured ML Lifecycle Engineering</span>
          </h3>
          <p className="text-xs text-slate-400 dark:text-slate-400 mt-1">
            How data is pipelined from initial loading through visualization to operational API serving.
          </p>

          <div className="mt-6 space-y-3">
            {steps.map((st, i) => {
              const Icon = st.icon;
              return (
                <div key={i} className="flex space-x-4 p-4 hover:bg-slate-50/50 dark:hover:bg-slate-850/40 rounded-2xl transition-colors border border-transparent hover:border-slate-150 dark:hover:border-slate-800/40">
                  <div className="flex-none">
                    <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 dark:bg-slate-800 dark:text-blue-400 flex items-center justify-center font-mono font-bold text-xs border border-blue-100/60 dark:border-slate-700/60">
                      {i + 1}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-850 dark:text-slate-105">
                      {st.title}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-300 mt-1 leading-relaxed">
                      {st.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Highlight Classifications */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 p-6 rounded-3xl shadow-[0_1px_3px_rgba(0,0,0,0.01)] space-y-5">
          <div className="space-y-1">
            <h3 className="text-lg font-bold tracking-tight text-slate-850 dark:text-slate-50">
              Target Species Profiling
            </h3>
            <p className="text-xs text-slate-400 dark:text-slate-400">
              A glance at the classification labels that our scikit-learn networks decode.
            </p>
          </div>

          <div className="space-y-3">
            {[
              { name: 'Iris Setosa', desc: 'Distinct compact petals & broad sepals. Highly distinguishable with 100% split boundaries utilizing Gini splits.', tag: 'Easiest Separability' },
              { name: 'Iris Versicolor', desc: 'Intermediate dimensions. Displays minor overlap with Virginica, challenging simple linear thresholds.', tag: 'Moderate Boundary' },
              { name: 'Iris Virginica', desc: 'Elongated petals & large robust sepals. Requires complex parametric ensembles for precise classification.', tag: 'Rigorous Separation' },
            ].map((sp, i) => (
              <div key={i} className="p-3.5 bg-slate-50/50 dark:bg-slate-950/40 rounded-2xl border border-slate-100 dark:border-slate-850/60">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{sp.name}</span>
                  <span className="text-[9px] font-bold font-mono px-2 py-0.5 bg-blue-50/60 text-blue-700 dark:bg-slate-800 dark:text-slate-300 rounded-full">{sp.tag}</span>
                </div>
                <p className="text-[11px] text-slate-550 dark:text-slate-300 mt-1.5 leading-relaxed">
                  {sp.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
