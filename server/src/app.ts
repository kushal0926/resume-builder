import express, { Request, Response } from 'express';
import { PORT } from './config/env';
import cors from "cors"

const app = express();
app.use(cors())

app.use(express.json());

app.get('/health', (req: Request, res: Response) => {
  res.json({message: "okay."})
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

export default app;