import "dotenv/config";
import { generateTestScenario } from "./testGenerator.js";
import { analyzeLog } from "./logAnalyzer.js";

async function main() {
  console.log("=== TEST SCENARIO GENERATOR ===\n");
  
  const testResult = await generateTestScenario(
    "Login page: enter email and password, click login button, verify redirect to dashboard"
  );
  console.log(testResult);

  console.log("\n=== LOG ANALYZER ===\n");
  
  const logResult = await analyzeLog(
    `TypeError: Cannot read properties of undefined (reading 'id')
    at UserService.getUser (/app/services/user.service.ts:45:23)
    at async AuthController.login (/app/controllers/auth.controller.ts:32:18)`
  );
  console.log(logResult);
}

main().catch(console.error);