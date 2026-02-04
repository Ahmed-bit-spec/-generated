// config/AiModel.js
import { DeepSeek } from 'deepseek';

// Initialize DeepSeek client
export const deepseekClient = new DeepSeek({
  apiKey: process.env.DEEPSEEK_API_KEY,
});

// No need to configure model separately for DeepSeek
export default deepseekClient;