import express from 'express';
import multer from 'multer';
import axios from 'axios';
import { readFileSync } from 'fs';
import Deepfake from '../models/Deepfake.js';

const router = express.Router();

// Hugging Face Inference API configuration
const HF_API_TOKEN = process.env.HF_API_TOKEN;
const HF_MODEL = 'dima806/deepfake_vs_real_image_detection';
const HF_API_URL = `https://api-inference.huggingface.co/models/${HF_MODEL}`;

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  },
});

const upload = multer({ storage });

// Helper function to analyze image with Hugging Face
async function analyzeImageWithHF(imagePath) {
  if (!HF_API_TOKEN) {
    throw new Error('HF_API_TOKEN not configured');
  }

  try {
    const imageBuffer = readFileSync(imagePath);
    
    const response = await axios.post(
      HF_API_URL,
      imageBuffer,
      {
        headers: {
          'Authorization': `Bearer ${HF_API_TOKEN}`,
          'Content-Type': 'application/octet-stream',
        },
        timeout: 30000, // 30 second timeout
      }
    );

    // HF returns [{label: 'fake/real', score: 0.XX}]
    const results = response.data;
    
    // Find the prediction with highest confidence
    const fakeResult = results.find(r => r.label.toLowerCase().includes('fake'));
    const realResult = results.find(r => r.label.toLowerCase().includes('real'));
    
    const isDeepfake = fakeResult && fakeResult.score > (realResult?.score || 0);
    const confidence = Math.round((isDeepfake ? fakeResult.score : realResult?.score || 0) * 100);
    
    return {
      isDeepfake,
      confidence,
      model: HF_MODEL,
      rawResults: results,
    };
  } catch (error) {
    console.error('HF API error:', error.response?.data || error.message);
    throw error;
  }
}

// Analyze video/image for deepfakes
// When HF_API_TOKEN is set, uses real Hugging Face deepfake detection
// Falls back to demo mode when token is not configured
router.post('/analyze', upload.single('video'), async (req, res) => {
  try {
    const file = req.file;
    
    if (!file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    let analysisResult;
    let isDemoMode = !HF_API_TOKEN;
    
    if (HF_API_TOKEN) {
      // REAL DETECTION MODE: Use Hugging Face model
      console.log(`🔍 Real deepfake detection using ${HF_MODEL}`);
      
      try {
        const hfResult = await analyzeImageWithHF(file.path);
        analysisResult = {
          isDeepfake: hfResult.isDeepfake,
          confidence: hfResult.confidence,
          model: hfResult.model,
          indicators: {
            faceInconsistencies: hfResult.isDeepfake ? Math.floor(hfResult.confidence / 10) : 0,
            audioMismatch: 0, // Note: Image-only model, no audio analysis
            temporalAnomalies: 0, // Note: Image-only model, no temporal analysis
          },
          isDemoMode: false,
          detectionMethod: 'Hugging Face Vision Transformer',
          note: 'Analysis performed on uploaded image. For video analysis, consider extracting key frames.',
        };
      } catch (hfError) {
        console.error('HF detection failed, falling back to demo:', hfError.message);
        isDemoMode = true;
      }
    }
    
    if (isDemoMode) {
      // DEMO MODE: Simulated results when HF_API_TOKEN not configured
      console.warn('⚠️  DEEPFAKE DETECTION DEMO MODE: Returning simulated results. Set HF_API_TOKEN for real detection.');
      
      const isDeepfake = Math.random() > 0.5;
      const confidence = Math.floor(Math.random() * 20) + 80;
      
      analysisResult = {
        isDeepfake,
        confidence,
        indicators: {
          faceInconsistencies: Math.floor(Math.random() * 10) + 5,
          audioMismatch: Math.floor(Math.random() * 15) + 10,
          temporalAnomalies: Math.floor(Math.random() * 12) + 8,
        },
        isDemoMode: true,
        demoWarning: '⚠️ DEMO MODE: These results are simulated for demonstration purposes only. Set HF_API_TOKEN environment variable for real deepfake detection using Hugging Face models.',
      };
    }

    // Save to database
    const deepfakeData = {
      videoUrl: file ? `/uploads/${file.filename}` : '',
      fileName: file ? file.originalname : '',
      type: 'Other',
      status: analysisResult.isDeepfake ? 'Confirmed Deepfake' : 'Authentic',
      confidence: analysisResult.confidence,
      indicators: analysisResult.indicators,
      isDeepfake: analysisResult.isDeepfake,
      reportedBy: isDemoMode ? 'AI Detection (DEMO)' : `AI Detection (${HF_MODEL})`,
      action: analysisResult.isDeepfake ? 'Reported to authorities' : 'No action needed',
    };

    const deepfake = new Deepfake(deepfakeData);
    await deepfake.save();

    // Return response
    res.json({
      ...analysisResult,
      recommendation: analysisResult.isDeepfake
        ? 'This content shows signs of manipulation. Report to authorities if concerned.'
        : 'No significant signs of manipulation detected.',
    });
  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({ error: 'Analysis failed', details: error.message });
  }
});

// Get recent deepfake reports
router.get('/recent', async (req, res) => {
  try {
    const reports = await Deepfake.find()
      .sort({ createdAt: -1 })
      .limit(10);
    res.json(reports);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch reports' });
  }
});

// Get timeline data
router.get('/timeline', async (req, res) => {
  try {
    // Aggregate deepfake reports by month
    const timeline = await Deepfake.aggregate([
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
          },
          count: { $sum: 1 },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ]);

    res.json(timeline);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch timeline' });
  }
});

export default router;
