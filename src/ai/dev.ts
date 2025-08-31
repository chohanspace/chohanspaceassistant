import { config } from 'dotenv';
config();

import '@/ai/flows/handle-unknown-questions.ts';
import '@/ai/flows/answer-website-questions.ts';
import '@/ai/flows/provide-contact-information.ts';