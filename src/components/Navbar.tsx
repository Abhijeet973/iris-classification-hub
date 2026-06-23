/**
 * Iris Flower Classification - Navigation Bar Component
 * Author: Professional ML & Software Engineer Portfolio Project
 */

import React from 'react';
import { BrainCircuit, BarChart3, Binary, Info, FileText, Moon, Sun } from 'lucide-react';
import { TabName } from '../types';

interface NavbarProps {
  currentTab: TabName;
  onTabChange: (tab: TabName) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export default function Navbar({ currentTab, onTabChange, darkMode, onToggleDarkMode }: NavbarProps) {
  const tabs = [
    { id: 'dashboard' as TabName, label: 'Overview', icon: BrainCircuit },
    { id: 'predictor' as TabName, label: 'Predictor', icon: Binary },
    { id: 'analytics' as TabName, label: 'Analytics', icon: BarChart3 },
    { id: 'comparison' as TabName, label: 'Model Benchmark', icon: FileText },
    { id: 'about' as TabName, label: 'Repository & Info', icon: Info },
  ];

  return (
    <header className="border-b transition-colors duration-300 bg-white border-slate-200 dark:bg-slate-900 dark:border-slate-800 sticky top-0 z-40 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo / Title */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onTabChange('dashboard')}>
            <div className="p-2 bg-blue-600 rounded-lg text-white">
              <BrainCircuit className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-800 dark:text-slate-100">
                IrisClassifier
              </h1>
              <p className="text-[9px] font-mono font-medium tracking-wider text-slate-400 dark:text-slate-400 uppercase">
                SYSTEM PORTFOLIO WORKSPACE
              </p>
            </div>
          </div>

          {/* Tab Navigation links */}
          <nav className="hidden md:flex space-x-1 lg:space-x-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = currentTab === tab.id;
              return (
                <button
                  id={`nav-tab-${tab.id}`}
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-blue-50 text-blue-600 dark:bg-slate-800 dark:text-blue-400 font-semibold'
                      : 'text-slate-500 hover:text-slate-850 hover:bg-slate-100/70 dark:text-slate-450 dark:hover:text-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-4 h-4 text-slate-450 dark:text-slate-400" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Area - Theme toggle & Mobile indicator */}
          <div className="flex items-center space-x-3">
            <div className="hidden sm:inline-flex px-3 py-1 bg-green-100 text-green-700 text-[10px] font-bold rounded-full uppercase tracking-wider">
              v1.2 Stable
            </div>
            <button
              id="theme-toggler"
              onClick={onToggleDarkMode}
              className="p-2 text-slate-400 hover:text-slate-650 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-800 rounded-lg transition-all"
              aria-label="Toggle theme brightness"
            >
              {darkMode ? <Sun className="w-5 h-5 text-amber-500" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Tab Helper row */}
      <div className="md:hidden flex items-center justify-around border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 py-2 overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;
          return (
            <button
              id={`nav-mobile-${tab.id}`}
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center px-2 py-1 rounded-md text-[10px] sm:text-xs transition-all ${
                isActive
                  ? 'text-blue-600 dark:text-blue-400 font-semibold'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              <Icon className="w-4 h-4 mb-0.5" />
              <span>{tab.label.split(' ')[0]}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
}
