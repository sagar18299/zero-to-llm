export const RNN_PROBLEMS = [
  {
    id: 'slow',
    title: 'Slow (No Parallel Training)',
    summary: 'It processes one token step after another—cannot train across a sentence in parallel.',
    analogy: 'Like reading an entire book through a tiny straw, one single word at a time.',
    visualWords: ['The', 'cat', 'sat', 'on', 'the', 'mat'],
    badge: 'Sequential Bottleneck',
  },
  {
    id: 'forgetting',
    title: 'Fading Long-Range Memory',
    summary: 'Information from early sentences degrades by the end of a long passage.',
    analogy: 'Like trying to recall the exact opening sentence after listening to a 300-word speech.',
    fadeDemo: [
      { word: 'Yesterday', opacity: 'opacity-25' },
      { word: 'morning,', opacity: 'opacity-40' },
      { word: 'my', opacity: 'opacity-55' },
      { word: 'neighbor...', opacity: 'opacity-75' },
      { word: 'smiled.', opacity: 'opacity-100' },
    ],
    badge: 'Vanishing Signal',
  },
  {
    id: 'weak-context',
    title: 'Long Path Between Far Words',
    summary: 'Connecting "dog" and "it" across 20 words requires 20 sequential hops instead of 1 direct link.',
    analogy: 'Like passing a whispered message through 20 people in a line instead of speaking directly across the table.',
    sentenceHighlight: true,
    badge: 'Indirect Context',
  },
];

export const TIMELINE_MILESTONES = [
  {
    year: '2017',
    shortTitle: 'Transformer Paper',
    headline: 'Transformer Paper: Parallel Self-Attention Replaces RNNs',
    summary:
      'Google researchers published "Attention Is All You Need", replacing sequential recurrence with direct, parallel Self-Attention.',
    details:
      'Instead of stepping word by word, a Transformer connects every token to related tokens in a single hop (O(1) path length), unlocking massive GPU parallelism during training.',
    analogy: 'Like viewing an entire puzzle board at once instead of peeking through a moving keyhole.',
    models: ['Original Transformer (Vaswani et al.)'],
    tag: 'The Big Bang',
  },
  {
    year: '2018',
    shortTitle: 'BERT & GPT-1',
    headline: 'BERT & GPT-1: Pre-Train Once, Fine-Tune for Many Tasks',
    summary:
      'Transfer learning arrived for language: pre-train on massive unlabeled text first, then adapt to specific tasks quickly.',
    details:
      'BERT used an unmasked Encoder to master reading comprehension and search, while OpenAI’s GPT-1 showed that left-to-right next-token prediction learns rich language structure.',
    analogy: 'Like getting a broad general education first, then taking a short course to specialize.',
    models: ['GPT-1 (Jun 2018)', 'BERT (Oct 2018)'],
    tag: 'Transfer Learning',
  },
  {
    year: '2019',
    shortTitle: 'GPT-2 (1.5B)',
    headline: 'GPT-2 (1.5B): Scaling Up Unlocks Fluent Paragraphs',
    summary:
      'Scaling to 1.5 billion parameters enabled coherent multi-paragraph writing and basic zero-shot task solving.',
    details:
      'Researchers saw that increasing model size and diverse web text caused translation, summarization, and storytelling abilities to emerge without task-specific retraining.',
    analogy: 'Like upgrading from a pocket phrasebook to having read a whole public library.',
    models: ['GPT-2 (1.5B)', 'RoBERTa', 'T5'],
    tag: 'Scale Matters',
  },
  {
    year: '2020',
    shortTitle: 'GPT-3 & RAG Paper',
    headline: 'GPT-3 (175B) & RAG: Few-Shot Prompting and Grounded Retrieval',
    summary:
      'With 175B parameters, GPT-3 learned tasks from a few examples in the prompt—and Lewis et al. introduced RAG to ground generation in external documents.',
    details:
      'In-context (few-shot) learning meant users could steer behavior via plain-text prompts, while the 2020 Retrieval-Augmented Generation (RAG) paper established pairing LLMs with searchable document indexes.',
    analogy: 'Like showing an assistant two sample invoices—plus handing them an open reference binder.',
    models: ['GPT-3 (175B)', 'RAG (Lewis et al., 2020)', 'Kaplan Scaling Laws'],
    tag: 'Few-Shot & RAG Origin',
  },
  {
    year: '2022',
    shortTitle: 'ChatGPT + RLHF',
    headline: 'ChatGPT, RLHF & Chinchilla: Helpful Conversational Assistants',
    summary:
      'Instruction tuning and human preference alignment turned raw predictors into safe, conversational assistants—while Chinchilla proved data scale matters as much as parameter count.',
    details:
      'Raw base models merely continue text. Supervised Fine-Tuning (SFT) plus Reinforcement Learning from Human Feedback (RLHF) taught models to follow instructions honestly and politely.',
    analogy: 'Like a well-read scholar learning clear communication, helpfulness, and good judgment.',
    models: ['InstructGPT', 'ChatGPT (Nov 2022)', 'Chinchilla (70B)'],
    tag: 'Alignment Breakthrough',
  },
  {
    year: '2023',
    shortTitle: 'GPT-4, Llama & Mistral',
    headline: 'GPT-4 & Open-Weight Boom: Customizing LLMs Everywhere',
    summary:
      'GPT-4 leaped ahead in reasoning, while downloadable open-weight models let developers fine-tune and run strong LLMs on their own hardware.',
    details:
      'Meta released Llama / Llama 2 (open-weight under custom licenses) and Mistral released Apache-2.0 open-source models (Mistral 7B and Mixtral 8x7B MoE), sparking rapid community innovation with LoRA, QLoRA, and DPO.',
    analogy: 'Like high-speed printing presses becoming compact enough for any workshop to own.',
    models: ['GPT-4', 'Llama & Llama 2', 'Mistral 7B', 'Mixtral 8x7B (Dec 2023)'],
    tag: 'Open-Weight Boom',
  },
  {
    year: '2024',
    shortTitle: 'Multimodal, MoE & o1',
    headline: 'Native Multimodal Models, Efficient MoE & First Reasoning Models',
    summary:
      'Models gained native vision and voice, Mixture of Experts (MoE) cut compute per token, and OpenAI o1 launched test-time step-by-step reasoning.',
    details:
      'Multimodal LLMs process text, images, and audio in one shared model. Sparse MoE activates only a subset of specialist sub-networks per token, and OpenAI o1 (Sept 2024) showed RL-trained internal Chain-of-Thought dramatically boosts math and coding.',
    analogy: 'Like an expert team that can see diagrams, listen to speech, and pause to double-check tough math.',
    models: ['GPT-4o', 'Claude 3 / 3.5', 'Gemini 1.5', 'DeepSeek-V2', 'OpenAI o1 (Sept 2024)'],
    tag: 'Multimodal & Reasoning',
  },
  {
    year: '2025–2026',
    shortTitle: 'Reasoning, Agents & Live RAG',
    headline: 'Open Reasoning Models, Tool-Using Agents & Agentic RAG',
    summary:
      'Open-weight reasoning models (like DeepSeek-R1), standardized tool protocols (MCP), and multi-step Agentic RAG turned LLMs into autonomous problem solvers.',
    details:
      'Modern systems scale both training and test-time thinking compute: models plan step by step, search live databases iteratively, execute code in sandboxes, and verify their own outputs before replying.',
    analogy: 'Like a researcher who searches primary sources, runs calculations, checks their work, and cites every claim.',
    models: ['DeepSeek-R1', ' Frontier Reasoning Suites', 'MCP Tool Agents', 'Agentic RAG'],
    tag: 'Think, Verify & Act',
  },
];

export const MODEL_FAMILIES = [
  {
    id: 'encoder-only',
    badge: 'A) Encoder-only',
    nickname: 'The Understanders',
    examples: ['BERT', 'RoBERTa', 'DeBERTa'],
    readingStyle: 'Bidirectional (every token sees both left and right context)',
    bestFor: ['Classification', 'Semantic Search & Embeddings', 'Named-Entity & Sentiment Analysis'],
    limitation: 'Not designed for open-ended autoregressive text generation.',
    analogy: 'Like a careful analyst reading an entire document front-to-back to classify or index it.',
    highlight: false,
  },
  {
    id: 'decoder-only',
    badge: 'B) Decoder-only',
    nickname: 'The Generators',
    examples: ['GPT', 'Llama', 'Mistral', 'Claude', 'Gemini'],
    readingStyle: 'Causal left-to-right (predicts one next token at a time)',
    statPill: 'Dominant LLM design today',
    bestFor: ['Chat & Reasoning', 'Code Generation', 'Writing & Summarization', 'Tool-Using Agents'],
    limitation: 'Each token only attends to itself and earlier tokens (causal mask).',
    analogy: 'Like an author reading everything written so far and choosing the sharpest next word.',
    highlight: true,
  },
  {
    id: 'encoder-decoder',
    badge: 'C) Encoder-Decoder',
    nickname: 'The Translators',
    examples: ['Original 2017 Transformer', 'T5', 'BART'],
    readingStyle: 'Encoder reads full input bidirectionally; Decoder generates output via Cross-Attention',
    bestFor: ['Machine Translation', 'Structured Sequence-to-Sequence Tasks'],
    limitation: 'Two-tower architecture is less common for general chat than unified Decoder-only models.',
    analogy: 'Like a simultaneous interpreter who absorbs the full French sentence first, then speaks it in English.',
    highlight: false,
  },
];

// Causal (GPT-style) attention: each word can only look at itself and EARLIER words.
export const ATTENTION_SENTENCE = [
  { word: 'The', index: 0, targets: { 0: 1.0 } },
  { word: 'dog', index: 1, targets: { 0: 0.3, 1: 0.7 } },
  { word: 'chased', index: 2, targets: { 1: 0.6, 2: 0.3, 0: 0.1 } },
  { word: 'its', index: 3, targets: { 1: 0.72, 2: 0.18, 3: 0.1 } },
  { word: 'tail', index: 4, targets: { 3: 0.45, 1: 0.35, 4: 0.2 } },
  { word: 'because', index: 5, targets: { 2: 0.45, 5: 0.3, 4: 0.25 } },
  { word: 'it', index: 6, targets: { 1: 0.82, 4: 0.11, 6: 0.07 } },
  { word: 'was', index: 7, targets: { 6: 0.6, 7: 0.25, 1: 0.15 } },
  { word: 'bored', index: 8, targets: { 1: 0.45, 6: 0.35, 8: 0.2 } },
];

export const TRAINING_PHASES = [
  {
    phase: 'Phase 1',
    title: 'Self-Supervised Pre-Training',
    goal: 'Predict the next token across trillions of web, book, and code tokens.',
    whatHappens:
      'Using massive GPU clusters, the model minimizes cross-entropy loss on next-token prediction—absorbing grammar, world facts, coding patterns, and reasoning building blocks.',
    result: 'Base model that understands language deeply—but merely continues text rather than answering instructions.',
    example: 'Prompt: "What is the capital of France?" → Base model might continue with quiz questions: "What is the capital of Spain?"',
  },
  {
    phase: 'Phase 2',
    title: 'Supervised Fine-Tuning (SFT)',
    goal: 'Train on curated (Instruction → Ideal Response) demonstrations.',
    whatHappens:
      'Engineers train the base model on high-quality question-and-answer conversations, coding solutions, and formatting examples so it adopts an assistant persona.',
    result: 'Instruction-tuned model that follows user directions and formats reliably.',
    example: 'Support assistant example: trained to reply in structured JSON like {"status": "refund_approved", "days": 3}.',
  },
  {
    phase: 'Phase 3',
    title: 'Preference Alignment (RLHF & DPO)',
    goal: 'Align behavior with human rankings for helpfulness, honesty, and safety.',
    whatHappens:
      'Reviewers compare two candidate replies (Chosen vs. Rejected). RLHF trains a separate Reward Model and optimizes the LLM with PPO (plus a KL penalty so it does not drift), whereas DPO (Direct Preference Optimization) skips the separate reward model and optimizes preferences directly with a stable supervised-style loss.',
    result: 'Aligned assistant ready for real users—helpful, honest about uncertainty, and safe.',
    example: 'Politely declines unsafe requests and admits when facts are missing instead of bluffing.',
  },
];

export const COMPARISON_ROWS = [
  {
    feature: 'How It Works',
    prompting: 'Give clear instructions, context, or few-shot examples directly in the prompt.',
    rag: 'Retrieve relevant passages from an external index at query time and place them in the prompt.',
    finetuning: 'Update model weights (usually via LoRA adapters) on domain-specific input/output examples.',
  },
  {
    feature: 'Setup & Cost',
    prompting: 'Fastest & lowest upfront cost (minutes to iterate, zero training).',
    rag: 'Moderate setup (chunking, embedding index, hybrid search; zero weight training).',
    finetuning: 'Highest upfront effort (curating clean training pairs, GPU runs, and evals).',
  },
  {
    feature: 'Best For',
    prompting: 'General tasks, rapid prototyping, reasoning, and API-enforced JSON schemas.',
    rag: 'Frequently changing facts, private company docs, and answers requiring verifiable citations.',
    finetuning: 'Deeply consistent tone/style, specialized domain conventions, shorter prompts, or compact local models.',
  },
  {
    feature: 'Real-Life Analogy',
    prompting: 'Briefing a smart colleague verbally right before a task.',
    rag: 'Handing them an up-to-date reference binder to quote page numbers from.',
    finetuning: 'Sending them through specialized residency training to internalize habits.',
  },
];

export const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: 'Q1: What year was the Transformer paper ("Attention Is All You Need") published?',
    options: ['2012', '2017', '2020', '2022'],
    correctIndex: 1,
    explanation:
      'Google researchers (Vaswani et al.) published "Attention Is All You Need" in 2017, introducing the Transformer architecture.',
  },
  {
    id: 2,
    question: 'Q2: Which Transformer family do GPT, Llama, and Claude belong to?',
    options: ['Encoder-only', 'Encoder-Decoder', 'RNN-only', 'Decoder-only'],
    correctIndex: 3,
    explanation:
      'GPT, Llama, Claude, Mistral, and Gemini are Decoder-only ("The Generators")—they use causally masked self-attention and predict the next token, like the vast majority of modern generative LLMs.',
  },
  {
    id: 3,
    question: 'Q3: What does Causal Self-Attention do inside a Decoder-only LLM?',
    options: [
      'Lets each token look at itself and earlier tokens to gather relevant context',
      'Deletes old paragraphs automatically to save disk space',
      'Lets tokens peek ahead at future words that have not been written yet',
      'Locks the model weights so no more words can be added',
    ],
    correctIndex: 0,
    explanation:
      'Causal Self-Attention connects each token to itself and earlier tokens (blocking future tokens with a −∞ mask)—for example, linking "it" back to "dog".',
  },
  {
    id: 4,
    question: 'Q4: What is LoRA (Low-Rank Adaptation) used for?',
    options: [
      'Splitting text into punctuation marks before training',
      'Deleting hallucinations after a model answers',
      'Freezing the base model and training tiny low-rank adapter matrices cheaply',
      'Connecting an LLM directly to a live web search engine',
    ],
    correctIndex: 2,
    explanation:
      'LoRA freezes the large original weights W and trains small rank-r matrices B and A (W_new = W + (α/r)·B×A), cutting trainable parameters by over 99%.',
  },
  {
    id: 5,
    question: 'Q5: When should you choose RAG over Fine-Tuning?',
    options: [
      'When you only want to adjust writing tone without referencing external facts',
      'When you are inventing a brand-new tokenizer from scratch',
      'When you want the model to forget English grammar',
      'When your facts change frequently and answers must cite up-to-date documents',
    ],
    correctIndex: 3,
    explanation:
      'RAG provides fresh, non-parametric knowledge at query time with verifiable citations (like an open-book exam), whereas Fine-Tuning bakes consistent behavior and style into weights.',
  },
];

export const GLOSSARY_ITEMS = [
  {
    term: 'Token',
    definition:
      'A small unit of text (a whole word, subword piece, space+word, or punctuation) mapped to an integer ID in the model’s vocabulary.',
    analogy: 'Like a numbered LEGO brick used to build sentences.',
  },
  {
    term: 'Embedding',
    definition:
      'A dense vector (list of numbers) representing a token’s meaning so similar concepts sit close together mathematically.',
    analogy: 'Like GPS coordinates on a map of word meanings.',
  },
  {
    term: 'Attention',
    definition:
      'The mechanism using Query, Key, and Value projections so tokens weigh and pull context from related tokens.',
    analogy: 'Like drawing a highlighter link from "it" back to "dog".',
  },
  {
    term: 'Parameter',
    definition:
      'A learned numerical weight inside the neural network’s matrices adjusted during training to reduce prediction loss.',
    analogy: 'Like billions of tiny tuning dials on a giant soundboard.',
  },
  {
    term: 'Epoch',
    definition: 'One complete training pass through every example in a dataset from start to finish.',
    analogy: 'Like reading an entire study textbook once from page 1 to the end.',
  },
  {
    term: 'Fine-tuning',
    definition:
      'Continuing training on a pre-trained model using focused examples to specialize its format, domain conventions, or tone.',
    analogy: 'Like a general physician completing residency to specialize in cardiology.',
  },
  {
    term: 'LoRA',
    definition:
      'Low-Rank Adaptation—freezes base weights W and trains small rank-r matrices B and A (W_new = W + (α/r)·B×A) for fast, low-memory fine-tuning.',
    analogy: 'Like adding transparent overlay notes to a textbook instead of reprinting the entire book.',
  },
  {
    term: 'RLHF',
    definition:
      'Reinforcement Learning from Human Feedback—aligning an LLM using a Reward Model trained on human preference rankings (often simplified today with DPO).',
    analogy: 'Like a coach grading pairs of practice answers to teach good judgment.',
  },
  {
    term: 'Hallucination',
    definition:
      'When an LLM generates fluent, confident statements that are factually false or unsupported by its sources.',
    analogy: 'Like an eloquent speaker bluffing smoothly instead of saying "I don’t know."',
  },
  {
    term: 'KV Cache',
    definition:
      'GPU memory storing past tokens’ Attention Key and Value tensors so autoregressive decoding avoids recomputing earlier context.',
    analogy: 'Like keeping bookmarks on finished pages instead of re-reading Chapter 1 before writing every new word.',
  },
];
