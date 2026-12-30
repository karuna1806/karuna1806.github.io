/* Personal Knowledge Agent: 28 questions that my notes can answer, and the place where the
   right passage came in four ways of searching. From docs/evals in the public repository. */
(function (root) {
  const SEARCH = {
    questions: [
      "Which index type did I choose for pgvector, and why not IVFFlat?",
      "What distance metric do my embeddings use and why?",
      "How long are query results cached in Redis?",
      "Why did I pick arq instead of Celery?",
      "Why not use Kafka for the queue?",
      "What happens to the system if Redis goes down?",
      "Why use Server-Sent Events rather than WebSockets?",
      "What model size and quantization did I plan to start with?",
      "What are the exit criteria before moving past the skeleton phase?",
      "How many tool calls can the agent make for one query?",
      "How are memories scored when retrieving them?",
      "If the build falls behind schedule, what gets cut first?",
      "What is the difference between the health and readiness endpoints?",
      "Why FastAPI rather than Litestar?",
      "Why is the project written in Python and not Go?",
      "What is prefetch_count=1 for?",
      "What is the embed_model column on chunks used for?",
      "What does superseded_by do?",
      "What does hnsw.ef_search control?",
      "What does load_chunks do?",
      "What is LLM_BASE_URL set to on a GPU box?",
      "Why is there a unique constraint involving content_hash?",
      "How does the design try to stop a small local model from hallucinating?",
      "Which work is kept out of the request path, and why?",
      "Why one Postgres instead of a dedicated vector database, and when would I switch?",
      "How does the architecture make tool use reliable with a 7B model?",
      "How does bench.py measure search latency?",
      "What instructions does the build_prompt function in rag.py give the model?",
    ],
    places: [
      [2, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 2, 3, 1, 1, 9, 4, 11, 1, 1, 1, 2, 5, 1, 1, 2, 1, 1],
      [2, 1, 1, 1, 1, 1, 1, 1, 2, 1, 2, 2, 1, 1, 1, 1, 4, 3, 1, 7, 1, 2, 2, 1, 1, 2, 1, 4],
      [2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 3, 1, 2],
      [1, 1, 1, 1, 3, 2, 1, 1, 1, 1, 1, 3, 1, 1, 1, 8, 14, 16, 1, 1, 3, 1, 8, 1, 1, 1, 2, 1],
    ],
  };
  if (typeof module !== "undefined" && module.exports) module.exports = SEARCH;
  else root.SEARCH = SEARCH;
})(typeof self !== "undefined" ? self : this);
