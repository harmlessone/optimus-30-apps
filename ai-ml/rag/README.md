# Semantic RAG with source attribution
Text ingestion -> overlapping chunks -> MiniLM embeddings -> normalized vector index -> cosine retrieval -> optional grounded LLM answer. Uses an exact in-memory vector index, not a persistent vector database. Synthetic policy documents contain no customer data.

Python 3.11 recommended. Run from this folder:
```sh
pip install -r requirements.txt
python app.py "How do I reset my password?"
python app.py --evaluate
pytest -q
```
For generation set OPENAI_API_KEY and optionally OPENAI_MODEL, then add --generate. First embedding run downloads model weights. Retrieval evaluation reports top-1 source recall on three toy questions; this is not a representative benchmark. Production work includes persistent vector storage, larger held-out evaluation, answer faithfulness checks, prompt-injection testing and access controls. No results have been verified yet.
