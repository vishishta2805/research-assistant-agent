import 'dotenv/config';
import { graph } from './graph.js';

async function main() {
  const query = process.argv[2] || "What's the latest news on AI regulation in 2026?";
  const result = await graph.invoke({ query });
  const lastMessage = result.messages[result.messages.length - 1];
  console.log(lastMessage?.content ?? "No response generated");
}

main();