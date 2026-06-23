/**
 * Iris Flower Classification - React Application Main Orchestrator
 * Author: Professional ML & Software Engineer Portfolio Project
 */

import React, { useState, useEffect } from 'react';
import { TabName } from './types';
import Navbar from './components/Navbar';
import OverviewTab from './components/OverviewTab';
import PredictorTab from './components/PredictorTab';
import AnalyticsTab from './components/AnalyticsTab';
import ComparisonTab from './components/ComparisonTab';
import AboutTab from './components/AboutTab';
import { Github, Database, CheckCircle, ArrowUpRight } from 'lucide-react';

export default function App() {
  const [currentTab, setCurrentTab] = useState<TabName>('dashboard');
  const [darkMode, setDarkMode] = useState<boolean>(false);

  // Synchronize dark class list configuration
  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      return next;
    });
  };

  // Preload model triggers on startup so the python models or TS routes wake up early
  useEffect(() => {
    fetch('/api/health').catch(() => {});
  }, []);

  const renderTabContent = () => {
    switch (currentTab) {
      case 'predictor':
        return <PredictorTab />;
      case 'analytics':
        return <AnalyticsTab />;
      case 'comparison':
        return <ComparisonTab />;
      case 'about':
        return <AboutTab />;
      case 'dashboard':
      default:
        return <OverviewTab onNavigate={setCurrentTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-50 flex flex-col font-sans select-none selection:bg-blue-100 dark:selection:bg-blue-900">
      
      {/* Upper Navigation bar */}
      <Navbar
        currentTab={currentTab}
        onTabChange={setCurrentTab}
        darkMode={darkMode}
        onToggleDarkMode={toggleDarkMode}
      />

      {/* Main core layout stage */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full flex flex-col justify-start">
        {renderTabContent()}
      </main>

      {/* Footer statistics branding panel */}
      <footer className="bg-white border-t border-slate-200 py-6 dark:bg-slate-900 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between text-xs text-slate-500 dark:text-slate-400 gap-4">
          
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="inline-block w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
              <span className="font-semibold text-slate-700 dark:text-slate-300">Iris Classification Hub</span>
              <span className="font-mono text-[10px] bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">v1.1.0</span>
            </div>
            <p className="text-[11px] leading-relaxed">
              An academic portfolio showcase project simulating machine learning classifiers. PEP8 compliant pipeline.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 items-center">
            <span className="flex items-center space-x-1 font-mono text-[11px]">
              <CheckCircle className="w-3.5 h-3.5 text-blue-500" />
              <span>Full-Stack Deployed</span>
            </span>
            <span className="flex items-center space-x-1 font-mono text-[11px]">
              <Database className="w-3.5 h-3.5 text-indigo-500" />
              <span>Fisher Local CSV Sourced</span>
            </span>
          </div>

        </div>
      </footer>

    </div>
  );
}
