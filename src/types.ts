/**
 * Iris Flower Classification - Shared TypeScript Type Declarations
 * Author: Professional ML & Software Engineer Portfolio Project
 */

export type TabName = 'dashboard' | 'predictor' | 'analytics' | 'comparison' | 'about';

export interface IrisDataRow {
  sepal_length: number;
  sepal_width: number;
  petal_length: number;
  petal_width: number;
  species: 'setosa' | 'versicolor' | 'virginica';
  speciesIdx: number;
}

export interface PredictionInputs {
  sepal_length: number;
  sepal_width: number;
  petal_length: number;
  petal_width: number;
}

export interface PredictionResponse {
  predicted_species: string;
  species_index: number;
  confidence_score: number;
  class_probabilities: { [key: string]: number };
  model_used: string;
  inputs?: PredictionInputs;
}

export interface ModelMetricDetails {
  label: string;
  accuracy: number;
  precision: number;
  recall: number;
  f1Score: number;
}

export interface ModelMetricsMap {
  [modelKey: string]: ModelMetricDetails;
}

export interface BotanicalProfile {
  scientificName: string;
  commonName: string;
  description: string;
  appearance: {
    sepal: string;
    petal: string;
    color: string;
  };
  keyIdentifier: string;
}
