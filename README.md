# Research Assistant Agent

A LangGraph-based agent that dynamically routes queries between live web search and direct LLM response, synthesizing cited answers grounded in real-time search results.

## Architecture
User query → Router (LLM decides: search vs. direct) → 
  - Search path: Tavily web search → Synthesis (cited answer)
  - Direct path: Direct LLM response

## Tech Stack
LangGraph, Groq (Llama 3.1), Tavily Search API, TypeScript

## Example queries
- "What's the latest news on the Fed interest rate decision?" → routes to search
- "What's 25 * 4?" → routes to direct
- "What is the capital of France?" → routes to direct
