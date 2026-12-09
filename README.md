# LLM Explained — From Zero to Advanced

An interactive, distraction-free educational web app that teaches **Large Language Models (LLMs)** from complete beginner concepts to modern AI engineering—in 10 structured, self-paced steps with live in-browser demos and zero API keys required.

**Live Site:** [https://zero-to-llm.sagar18299.workers.dev/](https://zero-to-llm.sagar18299.workers.dev/)

---

## Highlights

- **Clear 10-Step Linear Roadmap:** Organized into 3 progressive modules (*Beginner → Intermediate → Advanced & Final Check*) with automatic progress tracking saved in `localStorage`.
- **Distraction-Free Study UI:** Calm academic reading palette (`Source Sans 3` + `Source Code Pro`), single-lesson reading view, sticky Course Outline rail, and a slide-over **10-Term Glossary** accessible from any step.
- **Interactive Visuals & Live Playgrounds:** 100% client-side JavaScript—no backend, sign-up, or API keys needed.
- **Kid-Friendly & Deep-Dive Modes:** Toggle between plain-English analogies and exact mathematical formulas inside the 5-stage Transformer Architecture Explorer.

---

## 10-Step Curriculum

### Module 1 · Beginner — Foundations & Core Mechanics
1. **Why Transformers?** — Why sequential RNNs/LSTMs struggled with parallel training, vanishing memory, and long-range hops, and what Google's 2017 *"Attention Is All You Need"* changed.
2. **Timeline (2017–2026)** — Interactive milestone explorer from the 2017 Transformer, BERT/GPT-1, GPT-2, GPT-3 & RAG (2020), ChatGPT/RLHF & Chinchilla (2022), GPT-4 & Open-Weight Boom (2023), Multimodal/MoE & OpenAI o1 (2024), to Open Reasoning Models, MCP Agents & Agentic RAG (2025–2026).
3. **The 3 Model Families & MoE** — Encoder-only (`BERT`, `RoBERTa`), Decoder-only (`GPT`, `Llama`, `Claude`, `Mistral`, `Gemini`), Encoder-Decoder (`T5`, `BART`), Dense vs. Sparse Mixture of Experts (with an interactive Top-2 router), and Text-only vs. Multimodal.
4. **Inside the Transformer Architecture** — 5-stage interactive flow with **Play Flow**, **Kid-Friendly / Deep-Dive** toggle, and 2 end-to-end prompt examples:
   - Stage 1: Subword BPE Tokenization
   - Stage 2: Token Embeddings + 2D Meaning Map
   - Stage 3: RoPE Word-Order Clock Dial (inside every attention layer)
   - Stage 4: Stacked Transformer Block (`32–96×`) with 4 tabs — **Multi-Head & GQA Spotlight**, **Q/K/V & `√dₖ` Scaling + Causal Mask**, **SwiGLU Feed-Forward Network**, and **Residual Highway + Pre-RMSNorm**
   - Stage 5: Final Norm, Unembedding (`W_U` / Weight Tying), Softmax & Autoregressive Loop
   - Side-by-side comparison of **2017 Encoder–Decoder (Cross-Attention)** vs. **Modern Decoder-Only LLMs**
5. **Hands-On Lab: Tokenizer & Temperature** — Live subword tokenizer counter and interactive Temperature (`0.1`–`2.0`) next-token probability & sampling lab.

### Module 2 · Intermediate — Training, RAG & Core Controls
6. **How LLMs Are Trained & LoRA** — Self-Supervised Pre-Training → Supervised Fine-Tuning (SFT) → Preference Alignment (**RLHF** vs. **DPO**), plus Low-Rank Adaptation (`W_new = W + (α/r) · B×A`).
7. **Prompting vs. RAG vs. Fine-Tuning** — Decision matrix, interactive goal helper, Structured Outputs nuance, and how all three combine in production.
8. **Core Mechanics Deep Dive** — 4 interactive demos: **Context Window** memory slider, **Top-k & Top-p** sequential filtering, **6-Stage RAG Pipeline** (with hybrid search & reranking), and **Cross-Entropy Loss & Perplexity** calculator.

### Module 3 · Advanced & Final Check
9. **Scaling, Quantization, KV Cache & Agents** — 5 interactive engineering tools: **Chinchilla & Test-Time Scaling**, **FP32/FP16/INT8/4-bit VRAM Estimator**, **KV Cache RAM (MHA vs. 4× smaller GQA)**, **5-Step Agent Tool-Call Loop**, and **Hallucination & Eval Safety Checklist**.
10. **Final 5-Question Quiz** — Instant feedback, explanations, and score tracker.

---

## Tech Stack

- **Frontend:** [React 18](https://react.dev/) + [Vite 5](https://vite.dev/)
- **Styling:** [Tailwind CSS 3](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Hosting:** [Cloudflare Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/) (`wrangler.jsonc`)

---

## Project Structure

```text
├── index.html                  # App shell + LinkedIn/Twitter OpenGraph meta tags
├── public/
│   └── og-image.png            # 1200x630 social preview card
├── wrangler.jsonc              # Cloudflare Workers static assets config (SPA routing)
├── src/
│   ├── App.jsx                 # Roadmap / Focused Lesson Shell + progress persistence
│   ├── data/
│   │   ├── courseSteps.js      # 3-module, 10-step curriculum metadata
│   │   └── llmContent.js       # Lessons, timeline, quiz, and 10-term glossary data
│   └── components/
│       ├── Navbar.jsx
│       ├── RoadmapHome.jsx
│       ├── GlossaryDrawer.jsx
│       ├── WhyNewIdeaSection.jsx
│       ├── TimelineSection.jsx
│       ├── ModelFamiliesSection.jsx
│       ├── ArchitectureExplorer.jsx
│       ├── InteractivePlaygrounds.jsx
│       ├── TrainingPhasesSection.jsx
│       ├── ComparisonSection.jsx
│       ├── GoingDeeperSection.jsx
│       ├── QuizSection.jsx
│       └── Footer.jsx
```

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start local dev server (http://localhost:5173)
npm run dev

# 3. Build for production (outputs to dist/)
npm run build

# 4. Preview production build locally
npm run preview
```

---

## Deployment (Cloudflare Workers Static Assets)

This repository is configured with `wrangler.jsonc` (`assets.directory = "./dist"`, `not_found_handling = "single-page-application"`).

- **Auto-Deploy:** Every push to `main` automatically builds (`npm run build`) and deploys (`npx wrangler deploy`) to Cloudflare.
- **Manual CLI Deploy:**
  ```bash
  npm run build
  npx wrangler deploy
  ```

---

*Built to make AI simple for everyone.*
