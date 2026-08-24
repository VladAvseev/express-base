import { app } from '@/app.js';
import 'dotenv/config';

const port = process.env.PORT || 5001;

app.listen(port, () => {
  process.stdout.write(`Server running on http://localhost:${port}\n`);
});
