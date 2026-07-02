import {
  StateGraph,
  START,
  END,
  MessagesAnnotation,
} from "@langchain/langgraph";
import { ToolNode } from "@langchain/langgraph/prebuilt";
import { TavilySearch } from "@langchain/tavily";
import { MemorySaver } from "@langchain/langgraph";
import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { ChatGroq } from "@langchain/groq";
const rl = readline.createInterface({ input, output });

const checkPointer = new MemorySaver();

const llm = new ChatGroq({
  model: "openai/gpt-oss-120b",
  temperature: 0,
  maxRetries: 2,
});

const tool = new TavilySearch({
  maxResults: 3,       // Increase this to get a wider pool of jobs
  topic: 'general',     // The category of search, NOT the search term
  searchDepth: 'advanced', 
  timeRange: 'weekly',   // Crucial: Only finds recently posted internships
  
  // Optional: Force Tavily to only look at actual job boards and ATS platforms
  includeDomains: [
    'https://www.linkedin.com/jobs/', 
    'https://wellfound.com/jobs',

  ],
  
  includeAnswer: false, // You want links to apply, not an AI summary of the jobs
  includeRawContent: false
});


const tools = [tool];
const toolNode= new ToolNode(tools)

const callmodel = async (state) => {
  console.log("calling llm with state:",state);
  const response = await llm.invoke(state.messages);
  return { messages: [response] };
};

function shouldContinue(state) {
    // whether to call a tool or end
    const lastMessage = state.messages[state.messages.length - 1];
    if (lastMessage.tool_calls.length > 0) {
        return 'tools';
    }
    return END;
}

const app = new StateGraph(MessagesAnnotation)
  .addNode("agent", callmodel)
  .addNode("tools", toolNode)
  .addEdge(START, "agent")
  .addEdge("tools", "agent")
  .addConditionalEdges("agent", shouldContinue)
  .compile(({checkpointer: checkPointer}));


export default async function agent(input,thread_id="1"){
  const result = await app.invoke(
      { messages: [{ role: "user", content: input }] },
      { configurable: { thread_id } },
    );
  const agentReply = result.messages[result.messages.length - 1].content;
  return agentReply;
}



// async function main() {
//   while (true) {
//     const input = await rl.question("Input: ");
//     //    console.log("input: ", input);
//     const result = await app.invoke(
//       { messages: [{ role: "user", content: input }] },
//       { configurable: { thread_id: "1" } },
//     );
//     //    console.log("result: ", result);
//     console.log(
//       "Response: ",
//       result.messages[result.messages.length - 1].content,
//     );
//   }
// }

// main();
