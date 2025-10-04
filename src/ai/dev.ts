import { config } from 'dotenv';
config();

import '@/ai/flows/personalized-stock-recommendations.ts';
import '@/ai/flows/generate-stock-prediction.ts';
import '@/ai/flows/assess-stock-risk.ts';