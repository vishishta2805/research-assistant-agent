import { ChatPromptTemplate } from '@langchain/core/prompts';

export const ROUTER_PROMPT = ChatPromptTemplate.fromMessages([
  ['system', `Decide if this query needs a live web search or can be answered directly.
Respond 'search' if it needs current/factual/recent information.
Respond 'direct' only for general knowledge, greetings, or opinions.`],
  ['human', '{query}'],
]);

export const SYNTHESIS_PROMPT = ChatPromptTemplate.fromMessages([
  ['system', `Answer the question using ONLY the search results below.
Cite sources using [1], [2] etc. matching the result numbers.
If the results don't contain the answer, say so clearly.

Question: {question}
Search Results:
{results}`],
]);