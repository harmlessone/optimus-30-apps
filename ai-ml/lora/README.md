# Parameter-efficient LLM fine-tuning
LoRA causal-language-model adaptation of SmolLM2-135M using PyTorch, Transformers and PEFT. Includes answer-only loss masking, deterministic seed, held-out loss comparison against the base model, gradient clipping and adapter serialization. Uses six original synthetic technical QA examples and two held-out examples.

```sh
pip install -r requirements.txt
pytest -q
python train.py --epochs 3
```
Python 3.11 recommended. Downloads base weights from Hugging Face; CPU or CUDA supported. This is a minimal training experiment, not evidence of useful domain adaptation. No weights or evaluation scores are claimed before running it. Review base model license before redistribution. A larger dataset and task-specific evaluation are required for production use.
