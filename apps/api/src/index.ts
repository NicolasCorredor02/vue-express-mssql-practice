import express from "express";
import type { Request, Response } from "express";

const app = express();
const port = 4000;

app.get("/", (req: Request, res: Response) => {
  res.send("Hello World with TypeScript and ESLint!");
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
