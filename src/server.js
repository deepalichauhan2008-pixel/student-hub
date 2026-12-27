import 'dotenv/config';
import app from './app.js';
import { connectDB } from './config/db.js';

const port = process.env.PORT || 5000;
try {
  await connectDB(process.env.MONGODB_URI);
  app.listen(port, () => console.log(`StudentHub API running at http://localhost:${port}`));
} catch (error) {
  console.error(`Startup failed: ${error.message}`);
  process.exit(1);
}
