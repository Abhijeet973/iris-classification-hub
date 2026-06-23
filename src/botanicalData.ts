/**
 * Iris Flower Classification - Botanical Profile Specifications
 * Author: Professional ML & Software Engineer Portfolio Project
 */

import { BotanicalProfile } from './types';

export const BOTANICAL_DATA: { [key: number]: BotanicalProfile } = {
  0: {
    scientificName: "Iris setosa",
    commonName: "Beach Paper Flag Iris / Wild Iris",
    description: "Iris setosa is a species of iris family indigenous to arctic regions of Alaska, Northern Canada, and Russia. It has narrow green leaves and showcases distinct deep violet-blue blossoms with short petals.",
    appearance: {
      sepal: "Broad, rounded, and moderately sized (typically 4.5cm - 5.8cm in length).",
      petal: "Remarkably reduced, bristly, almost microscopic (typically 1.0cm - 1.9cm in length).",
      color: "Rich deep violet, purple, blue-indigo, occasionally white."
    },
    keyIdentifier: "Perfectly separated from other species by its extremely small petal measurements (petal width generally < 0.6cm, petal length < 2.0cm)."
  },
  1: {
    scientificName: "Iris versicolor",
    commonName: "Blue Flag Iris / Harlequin Blueflag",
    description: "Iris versicolor is a species native to Eastern North America and wetland habitats. It forms dense clumps and acts as the official state flower of Maine and provincial flower of Quebec.",
    appearance: {
      sepal: "Elongated, medium-wide, measuring around 5.0cm - 7.0cm in length.",
      petal: "Shorter than sepals, upright, and narrow (typical length of 3.0cm - 5.1cm).",
      color: "Medium lavender-blue, violet-purple with veins of yellow or white at the sepal base."
    },
    keyIdentifier: "Occupies the intermediate size range. Best identified by petal length between 3.0cm and 5.0cm, and petal width between 1.0cm and 1.7cm."
  },
  2: {
    scientificName: "Iris virginica",
    commonName: "Virginia Iris / Great Blue Flag",
    description: "Iris virginica is an herbaceous plant native to the coastal plains of the southeastern United States. It grows robustly in freshwater marshes and along margins of rivers and lakes.",
    appearance: {
      sepal: "Large, spreading, textured sepals measuring 5.8cm to 7.9cm.",
      petal: "Broad, robust, and elongated (measuring from 4.8cm to nearly 7.0cm in length).",
      color: "Deep violet-blue, blue-flag purple with a prominent, bright yellow fuzzy puberulent crest."
    },
    keyIdentifier: "Distinguished by its substantial physical sizes. Characterized by petal length exceeding 5.0cm and petal width exceeding 1.7cm."
  }
};
