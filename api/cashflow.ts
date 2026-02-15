import { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    // This is where your cashflow processing logic goes
    const response = {
      message: "Cashflow processed successfully",
      timestamp: new Date().toISOString(),
      method: req.method,
      query: req.query,
    };
    
    res.status(200).json(response);
  } catch (error) {
    res.status(500).json({ error: "Failed to process cashflow" });
  }
}
