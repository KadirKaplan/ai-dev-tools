import express from "express";
import { generateTestScenario } from "./testGenerator.js";
import { analyzeLog } from "./logAnalyzer.js";
import { reviewCode } from "./codeReviewer.js";
import "dotenv/config";
import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./swagger.js";
const app = express();
app.use(express.json());
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.post("/generate-test", async (req, res) => {
  try {
    const { description } = req.body;
    if (!description) {
      res.status(400).json({ error: "description is required" });
      return;
    }
    const result = await generateTestScenario(description);
    res.json({ result });
  } catch (error) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.post("/analyze-log", async (req, res) => {
  try {
    const { log } = req.body;
    if (!log) {
      res.status(400).json({ error: "log is required" });
      return;
    }
    const result = await analyzeLog(log);
    res.json({ result });
  } catch (error) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.post("/review-code", async (req, res) => {
  try {
    const { code } = req.body;
    if (!code) {
      res.status(400).json({ error: "code is required" });
      return;
    }
    const result = await reviewCode(code);
    res.json({ result });
  } catch (error) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});