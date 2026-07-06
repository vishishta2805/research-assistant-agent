import { StateGraph, START, END } from '@langchain/langgraph';
import { ChatGroq } from '@langchain/groq';
import { z } from 'zod';
import { AgentStateAnnotation } from './state.js';
import { webSearch } from './tools.js';
import { ROUTER_PROMPT, SYNTHESIS_PROMPT } from './prompts.js';
import { HumanMessage } from '@langchain/core/messages';

const model = new ChatGroq({ model: 'llama-3.1-8b-instant' });

async function routeQuery(state: typeof AgentStateAnnotation.State) {
  const schema = z.object({ route: z.enum(['search', 'direct']) });
  const prompt = await ROUTER_PROMPT.invoke({ query: state.query });
  const response = await model.withStructuredOutput(schema).invoke(prompt.toString());
  return { route: response.route };
}

function decideNext(state: typeof AgentStateAnnotation.State) {
  return state.route === 'search' ? 'search' : 'directAnswer';
}

async function search(state: typeof AgentStateAnnotation.State) {
  const results = await webSearch(state.query);
  return { searchResults: results };
}

async function synthesize(state: typeof AgentStateAnnotation.State) {
  const prompt = await SYNTHESIS_PROMPT.invoke({
    question: state.query,
    results: state.searchResults,
  });
  const response = await model.invoke(prompt.toString());
  return { messages: [new HumanMessage(state.query), response] };
}

async function directAnswer(state: typeof AgentStateAnnotation.State) {
  const response = await model.invoke(state.query);
  return { messages: [new HumanMessage(state.query), response] };
}

const builder = new StateGraph(AgentStateAnnotation)
  .addNode('router', routeQuery)
  .addNode('search', search)
  .addNode('synthesize', synthesize)
  .addNode('directAnswer', directAnswer)
  .addEdge(START, 'router')
  .addConditionalEdges('router', decideNext, ['search', 'directAnswer'])
  .addEdge('search', 'synthesize')
  .addEdge('synthesize', END)
  .addEdge('directAnswer', END);

export const graph = builder.compile();