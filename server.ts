import express, { Request, Response } from 'express';
import * as path from 'path';
import { createServer as createViteServer } from 'vite';
import { 
  runPredictions, 
  loadIrisDatasetOffline, 
  getComparativeModelMetrics 
} from './src/ml_models.js';

async function bootstrapServer() {
  const app = express();
  const PORT = 3000;

  // JSON request body parser
  app.use(express.json());

  // Disable powered by header
  app.disable('x-powered-by');

  // API 1: Welcome check
  app.get('/api/health', (req: Request, res: Response) => {
    res.json({
      status: 'healthy',
      service: 'Iris Flower Classification Full-Stack Application',
      timestamp: new Date().toISOString()
    });
  });

  // API 2: Load the complete 150 records dataset
  app.get('/api/dataset', (req: Request, res: Response) => {
    try {
      const records = loadIrisDatasetOffline();
      res.json({
        total_records: records.length,
        data: records
      });
    } catch (err: any) {
      res.status(500).json({ error: 'Failed to retrieve dataset records.' });
    }
  });

  // API 3: Retrieve comparative classifiers statistics
  app.get('/api/metrics', (req: Request, res: Response) => {
    res.json(getComparativeModelMetrics());
  });

  // API 4: Prediction router supporting BOTH /predict and /api/predict
  const predictHandler = (req: Request, res: Response) => {
    try {
      const { sepal_length, sepal_width, petal_length, petal_width, model } = req.body;

      if (
        sepal_length === undefined || 
        sepal_width === undefined || 
        petal_length === undefined || 
        petal_width === undefined
      ) {
        res.status(400).json({ 
          error: 'Missing required parameters. Needs: sepal_length, sepal_width, petal_length, petal_width' 
        });
        return;
      }

      const sl = parseFloat(sepal_length);
      const sw = parseFloat(sepal_width);
      const pl = parseFloat(petal_length);
      const pw = parseFloat(petal_width);

      if (isNaN(sl) || isNaN(sw) || isNaN(pl) || isNaN(pw)) {
        res.status(400).json({ error: 'All feature measurement arguments must be valid numbers.' });
        return;
      }

      if (sl <= 0 || sw <= 0 || pl <= 0 || pw <= 0) {
        res.status(422).json({ error: 'Flower dimensions must be positive, non-zero values.' });
        return;
      }

      const selectedModelHex = model ? String(model) : 'random_forest';
      
      const prediction = runPredictions([sl, sw, pl, pw], selectedModelHex);
      
      res.json({
        ...prediction,
        inputs: {
          sepal_length: sl,
          sepal_width: sw,
          petal_length: pl,
          petal_width: pw
        }
      });
    } catch (e: any) {
      res.status(500).json({ error: `Server ML calculation exception: ${e.message}` });
    }
  };

  app.post('/predict', predictHandler);
  app.post('/api/predict', predictHandler);

  // Setup Vite Dev server when not in production, or serve built public assets
  if (process.env.NODE_ENV !== 'production') {
    const viteInstance = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(viteInstance.middlewares);
    console.log('[Dev Engine] Vite middleware loaded correctly.');
  } else {
    // Serve production static build
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
    console.log('[Prod Engine] Distributing static build files.');
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`=================================================`);
    console.log(`ML Portfolio App ready on: http://localhost:${PORT}`);
    console.log(`=================================================`);
  });
}

bootstrapServer().catch((err) => {
  console.error('[CRITICAL] Failed to bootstrap Express+Vite full-stack container:', err);
});
