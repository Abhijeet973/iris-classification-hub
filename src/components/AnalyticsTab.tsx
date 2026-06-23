/**
 * Iris Flower Classification - Exploratory Data Analysis (EDA) Tab
 * Author: Professional ML & Software Engineer Portfolio Project
 */

import React, { useState, useEffect } from 'react';
import { 
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, 
  Tooltip, Legend, BarChart, Bar, ResponsiveContainer 
} from 'recharts';
import { BarChart3, AlertCircle, Info, RefreshCw, HelpCircle } from 'lucide-react';
import { IrisDataRow } from '../types';

export default function AnalyticsTab() {
  const [dataset, setDataset] = useState<IrisDataRow[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Stats averages
  const [averages, setAverages] = useState<any[]>([]);

  const fetchDataset = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const response = await fetch('/api/dataset');
      if (!response.ok) {
        throw new Error('Could not contact dataset backend endpoints');
      }
      const val = await response.json();
      const records: IrisDataRow[] = val.data || [];
      setDataset(records);
      calculateAverages(records);
    } catch (err: any) {
      console.error(err);
      setErrorMsg('Failed to populate exploratory measurements. Loading fallback.');
    } finally {
      setLoading(false);
    }
  };

  const calculateAverages = (records: IrisDataRow[]) => {
    const sumMap: { [key: string]: { sl: number; sw: number; pl: number; pw: number; cnt: number } } = {
      setosa: { sl: 0, sw: 0, pl: 0, pw: 0, cnt: 0 },
      versicolor: { sl: 0, sw: 0, pl: 0, pw: 0, cnt: 0 },
      virginica: { sl: 0, sw: 0, pl: 0, pw: 0, cnt: 0 }
    };

    records.forEach(r => {
      const sp = r.species;
      if (sumMap[sp]) {
        sumMap[sp].sl += r.sepal_length;
        sumMap[sp].sw += r.sepal_width;
        sumMap[sp].pl += r.petal_length;
        sumMap[sp].pw += r.petal_width;
        sumMap[sp].cnt++;
      }
    });

    const calculatedAvg = Object.entries(sumMap).map(([speciesKey, sum]) => ({
      species: speciesKey.charAt(0).toUpperCase() + speciesKey.slice(1),
      'Sepal Length': Number((sum.sl / sum.cnt).toFixed(2)),
      'Sepal Width': Number((sum.sw / sum.cnt).toFixed(2)),
      'Petal Length': Number((sum.pl / sum.cnt).toFixed(2)),
      'Petal Width': Number((sum.pw / sum.cnt).toFixed(2)),
    }));

    setAverages(calculatedAvg);
  };

  useEffect(() => {
    fetchDataset();
  }, []);

  // Split datasets per target class for Recharts Scatter series
  const setosaData = dataset.filter(r => r.species === 'setosa');
  const versicolorData = dataset.filter(r => r.species === 'versicolor');
  const virginicaData = dataset.filter(r => r.species === 'virginica');

  // Static Pearson correlation matrix calculated from full 150 rows
  const correlationMatrix = [
    { row: 'Sepal Length', 'Sepal Length': 1.0, 'Sepal Width': -0.118, 'Petal Length': 0.872, 'Petal Width': 0.818 },
    { row: 'Sepal Width', 'Sepal Length': -0.118, 'Sepal Width': 1.0, 'Petal Length': -0.428, 'Petal Width': -0.366 },
    { row: 'Petal Length', 'Sepal Length': 0.872, 'Sepal Width': -0.428, 'Petal Length': 1.0, 'Petal Width': 0.963 },
    { row: 'Petal Width', 'Sepal Length': 0.818, 'Sepal Width': -0.366, 'Petal Length': 0.963, 'Petal Width': 1.0 }
  ];

  return (
    <div className="space-y-6 animate-fade-in text-slate-900 dark:text-slate-50">
      
      {/* Intro info */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold flex items-center space-x-2">
            <BarChart3 className="w-5 h-5 text-blue-500" />
            <span>Exploratory Data Analysis Dashboard</span>
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Analyzing statistics under the hood of classification models. Real-time diagrams generated from local records.
          </p>
        </div>
        <button
          id="btn-refresh-eda"
          onClick={fetchDataset}
          className="self-start sm:self-center bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition-all cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Reload Local Dataset</span>
        </button>
      </div>

      {loading && dataset.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-12 bg-white dark:bg-slate-900 rounded-3xl border border-slate-205 dark:border-slate-800">
          <div className="w-8 h-8 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin mb-3" />
          <p className="text-xs text-slate-500 font-mono text-center">RETRIEVING IRIS DATABASE VALUES...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Scatter Chart - Petal Characteristics */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-[0_1px_3px_rgba(0,0,0,0.01)]">
            <div className="mb-4">
              <div className="flex items-center space-x-1.5">
                <h4 className="text-sm font-bold tracking-tight text-slate-800 dark:text-slate-105">
                  Bivariate Clustering: Petal Length vs Petal Width
                </h4>
                <div className="relative group cursor-help inline-flex items-center">
                  <HelpCircle className="w-3.5 h-3.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-350 transition-colors" />
                  <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-all duration-200 bg-slate-900 dark:bg-slate-950 text-white text-[10px] p-3 rounded-2xl shadow-xl z-40 w-64 leading-relaxed font-sans normal-case text-center font-normal">
                    <strong>Petal Characteristics:</strong>
                    <ul className="mt-1.5 text-left list-disc list-inside space-y-1 text-slate-200">
                      <li><strong>Petal Length (PL):</strong> Span of inner petals attracting visual pollinators.</li>
                      <li><strong>Petal Width (PW):</strong> Cross-sectional transverse measure of inner petals. This is highly diagnostic of species clusters.</li>
                    </ul>
                    <div className="absolute top-full left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-900 dark:bg-slate-950 rotate-45" />
                  </div>
                </div>
              </div>
              <p className="text-[10px] text-slate-400 dark:text-slate-400 mt-0.5">
                Shows the clear decision cluster of Setosa (bottom left) and boundaries between Versicolor and Virginica.
              </p>
            </div>

            <div className="h-64 sm:h-72">
              <ResponsiveContainer width="100%" height="100%">
                <ScatterChart margin={{ top: 10, right: 10, bottom: 20, left: -10 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" className="dark:stroke-slate-800" />
                  <XAxis 
                    type="number" 
                    dataKey="petal_length" 
                    name="Petal Length" 
                    unit="cm" 
                    tick={{ fontSize: 10 }}
                    stroke="#888"
                  />
                  <YAxis 
                    type="number" 
                    dataKey="petal_width" 
                    name="Petal Width" 
                    unit="cm" 
                    tick={{ fontSize: 10 }}
                    stroke="#888"
                  />
                  <Tooltip 
                    cursor={{ strokeDasharray: '3 3' }} 
                    contentStyle={{ fontSize: 12 }}
                  />
                  <Legend wrapperStyle={{ fontSize: 11 }} />
                  <Scatter name="Setosa" data={setosaData} fill="#2563eb" shape="circle" />
                  <Scatter name="Versicolor" data={versicolorData} fill="#10b981" shape="triangle" />
                  <Scatter name="Virginica" data={virginicaData} fill="#f59e0b" shape="square" />
                </ScatterChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Bar Chart - Averages per Species */}
          <div className="bg-white dark:bg-slate-900 border border-slate-205 dark:border-slate-800 p-6 rounded-3xl shadow-[0_1px_3px_rgba(0,0,0,0.01)]">
            <div className="mb-4">
              <div className="flex items-center space-x-1.5">
                <h4 className="text-sm font-bold tracking-tight text-slate-800 dark:text-slate-105">
                  Statistical Clustered Averages Analysis
                </h4>
                <div className="relative group cursor-help inline-flex items-center">
                  <HelpCircle className="w-3.5 h-3.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-350 transition-colors" />
                  <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-all duration-200 bg-slate-900 dark:bg-slate-950 text-white text-[10px] p-3 rounded-2xl shadow-xl z-40 w-64 leading-relaxed font-sans normal-case text-center font-normal">
                    <strong>Botanical Variables:</strong>
                    <ul className="mt-1.5 text-left list-disc list-inside space-y-1 text-slate-200">
                      <li><strong>Sepals (SL/SW):</strong> Protect floral structures and form the outer whorl.</li>
                      <li><strong>Petals (PL/PW):</strong> Colored evolutionary insect attractions. We aggregate average centimeters per species.</li>
                    </ul>
                    <div className="absolute top-full left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-900 dark:bg-slate-950 rotate-45" />
                  </div>
                </div>
              </div>
              <p className="text-[10px] text-slate-400 dark:text-slate-400 mt-0.5">
                Mean measurement dimensions in centimeters for the four input variables across target classes.
              </p>
            </div>

            <div className="h-64 sm:h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={averages} margin={{ top: 10, right: 10, bottom: 20, left: -20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" className="dark:stroke-slate-800" />
                  <XAxis dataKey="species" tick={{ fontSize: 11 }} stroke="#888" />
                  <YAxis tick={{ fontSize: 10 }} stroke="#888" />
                  <Tooltip contentStyle={{ fontSize: 11 }} />
                  <Legend wrapperStyle={{ fontSize: 10 }} />
                  <Bar dataKey="Sepal Length" fill="#3b82f6" />
                  <Bar dataKey="Sepal Width" fill="#60a5fa" />
                  <Bar dataKey="Petal Length" fill="#10b981" />
                  <Bar dataKey="Petal Width" fill="#34d399" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Pearson Correlation Heatmap */}
          <div className="bg-white dark:bg-slate-900 border border-slate-202 dark:border-slate-800/80 p-6 rounded-3xl shadow-[0_1px_3px_rgba(0,0,0,0.01)]">
            <div className="mb-3">
              <div className="flex items-center space-x-1.5">
                <h4 className="text-sm font-bold tracking-tight text-slate-800 dark:text-slate-105">
                  Pearson Feature Correlation Matrix Heatmap
                </h4>
                <div className="relative group cursor-help inline-flex items-center">
                  <HelpCircle className="w-3.5 h-3.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-350 transition-colors" />
                  <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-all duration-200 bg-slate-900 dark:bg-slate-950 text-white text-[10px] p-3 rounded-2xl shadow-xl z-40 w-64 leading-relaxed font-sans normal-case text-center font-normal">
                    <strong>Pearson Correlations:</strong>
                    <ul className="mt-1.5 text-left list-disc list-inside space-y-1 text-slate-200">
                      <li>Measures linear dependence on a scale of -1 to 1.</li>
                      <li>Highly positive values indicate tightly tied measurement dimensions.</li>
                    </ul>
                    <div className="absolute top-full left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-900 dark:bg-slate-950 rotate-45" />
                  </div>
                </div>
              </div>
              <p className="text-[10px] text-slate-400 dark:text-slate-400 mt-0.5">
                Reveals relationships between variables. High positively correlated indicators (close to 1.0) suggest multicollinearity.
              </p>
            </div>

            <div className="mt-4 flex flex-col items-center">
              {/* Correlation table grid representing a beautiful visual heatmap matrix */}
              <div className="w-full max-w-sm border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.01)]">
                <table className="w-full text-xs text-left border-collapse font-mono">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-950 text-slate-500">
                      <th className="p-2.5 border-b border-r border-slate-200 dark:border-slate-800 font-sans font-bold">Features</th>
                      <th className="p-2.5 border-b border-slate-200 dark:border-slate-800 text-center font-sans font-bold relative group cursor-help">
                        <span className="border-b border-dashed border-slate-300 dark:border-slate-700">SL</span>
                        <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2.5 opacity-0 group-hover:opacity-100 transition-all duration-200 bg-slate-900 dark:bg-slate-950 text-white text-[10px] p-2.5 rounded-xl shadow-2xl z-50 w-48 leading-relaxed font-sans normal-case text-center font-normal">
                          <strong>Sepal Length (SL):</strong> Longitudinal length of Calyx whorls.
                          <div className="absolute top-full left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-900 dark:bg-slate-950 rotate-45" />
                        </div>
                      </th>
                      <th className="p-2.5 border-b border-slate-200 dark:border-slate-800 text-center font-sans font-bold relative group cursor-help">
                        <span className="border-b border-dashed border-slate-300 dark:border-slate-700">SW</span>
                        <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2.5 opacity-0 group-hover:opacity-100 transition-all duration-200 bg-slate-900 dark:bg-slate-950 text-white text-[10px] p-2.5 rounded-xl shadow-2xl z-50 w-48 leading-relaxed font-sans normal-case text-center font-normal">
                          <strong>Sepal Width (SW):</strong> Transverse spread across Calyx leaves.
                          <div className="absolute top-full left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-900 dark:bg-slate-950 rotate-45" />
                        </div>
                      </th>
                      <th className="p-2.5 border-b border-slate-200 dark:border-slate-800 text-center font-sans font-bold relative group cursor-help">
                        <span className="border-b border-dashed border-slate-300 dark:border-slate-700">PL</span>
                        <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2.5 opacity-0 group-hover:opacity-100 transition-all duration-200 bg-slate-900 dark:bg-slate-950 text-white text-[10px] p-2.5 rounded-xl shadow-2xl z-50 w-48 leading-relaxed font-sans normal-case text-center font-normal">
                          <strong>Petal Length (PL):</strong> Main longitudinal span of inner Petals.
                          <div className="absolute top-full left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-900 dark:bg-slate-950 rotate-45" />
                        </div>
                      </th>
                      <th className="p-2.5 border-b border-slate-200 dark:border-slate-800 text-center font-sans font-bold relative group cursor-help">
                        <span className="border-b border-dashed border-slate-300 dark:border-slate-700">PW</span>
                        <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2.5 opacity-0 group-hover:opacity-100 transition-all duration-200 bg-slate-900 dark:bg-slate-950 text-white text-[10px] p-2.5 rounded-xl shadow-2xl z-50 w-48 leading-relaxed font-sans normal-case text-center font-normal">
                          <strong>Petal Width (PW):</strong> Cross-sectional transverse measure of Petals.
                          <div className="absolute top-full left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-900 dark:bg-slate-950 rotate-45" />
                        </div>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {correlationMatrix.map((r, i) => {
                      const keys = ['Sepal Length', 'Sepal Width', 'Petal Length', 'Petal Width'] as const;
                      return (
                        <tr key={i} className="border-b border-slate-100 dark:border-slate-800/60">
                          <td className="p-2 border-r border-slate-200 dark:border-slate-800 font-sans font-bold text-[11px] text-slate-700 dark:text-slate-305">
                            {r.row}
                          </td>
                          {keys.map((key) => {
                            const val = r[key];
                            // Get visual color shade based on coefficient
                            let bgColor = 'bg-blue-50/50 dark:bg-blue-950/10';
                            let textWeight = 'text-slate-600 dark:text-slate-400';
                            
                            if (val >= 0.8) {
                              bgColor = 'bg-blue-600 dark:bg-blue-700 text-white';
                              textWeight = 'font-bold text-white';
                            } else if (val >= 0.5) {
                              bgColor = 'bg-blue-400 dark:bg-blue-800 text-white';
                              textWeight = 'font-semibold text-white';
                            } else if (val < 0 && val <= -0.4) {
                              bgColor = 'bg-slate-200 dark:bg-slate-805 text-slate-900 dark:text-slate-200';
                            } else if (val < 0 && val > -0.4) {
                              bgColor = 'bg-slate-50 dark:bg-slate-950 text-slate-500';
                            }

                            return (
                              <td
                                key={key}
                                className={`p-2.5 text-center text-xs border-r border-slate-100 dark:border-slate-800/50 ${bgColor} ${textWeight}`}
                                title={`${r.row} vs ${key} correlation: ${val}`}
                              >
                                {val >= 0 ? ` ${val.toFixed(2)}` : val.toFixed(2)}
                              </td>
                            );
                          })}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="flex justify-between w-full max-w-sm mt-3.5 text-[9px] text-slate-400 font-mono">
                <span className="flex items-center space-x-1">
                  <span className="inline-block w-2.5 h-2.5 bg-blue-600 rounded" />
                  <span>Strong Positive</span>
                </span>
                <span className="flex items-center space-x-1">
                  <span className="inline-block w-2.5 h-2.5 bg-blue-100/50 rounded border border-blue-200" />
                  <span>Weak/None</span>
                </span>
                <span className="flex items-center space-x-1">
                  <span className="inline-block w-2.5 h-2.5 bg-slate-200 dark:bg-slate-800 rounded text-slate-400" />
                  <span>Moderate Negative</span>
                </span>
              </div>
            </div>
          </div>

          {/* Quick analysis brief */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 rounded-3xl shadow-[0_1px_3px_rgba(0,0,0,0.01)] flex flex-col justify-between">
            <div className="space-y-3">
              <h4 className="text-sm font-bold tracking-tight text-slate-800 dark:text-slate-105">
                Statistical Insights Report
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
                The exploratory plots reveal significant, mathematically leverageable properties for standard classifiers:
              </p>
              <ul className="text-xs text-slate-600 dark:text-slate-350 space-y-2.5 leading-relaxed">
                <li className="flex items-start space-x-2">
                  <span className="mt-1 flex-none w-1.5 h-1.5 bg-blue-500 rounded-full" />
                  <span><strong>Petal Dimensions Separator:</strong> Petal Length and Petal Width showcase an astronomical correlation of <strong>0.963</strong>. Plotting them shows Setosa forms a totally isolated clump, allowing decision trees to classify them perfectly at depth 1.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="mt-1 flex-none w-1.5 h-1.5 bg-blue-500 rounded-full" />
                  <span><strong>Versicolor vs Virginica Intersection:</strong> These two species overlap slightly at the petal length 4.8cm - 5.1cm threshold. Distance-based estimators like KNN (k=5) and ensemble models like Random Forest resolve these overlap points more robustly than linear boundaries.</span>
                </li>
              </ul>
            </div>

            <div className="flex space-x-2.5 p-3.5 bg-blue-50/50 border border-blue-100 text-blue-800 dark:bg-slate-950/40 dark:border-slate-800 dark:text-blue-400 rounded-2xl mt-5 text-[11px] leading-relaxed">
              <Info className="w-4 h-4 flex-none mt-0.5" />
              <span>Standard scaler is applied during preprocessing to scale coordinates, ensuring distance measures are not dominated by Sepal Length dimensions.</span>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
