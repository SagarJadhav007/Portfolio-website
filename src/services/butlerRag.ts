import { buildKnowledgeCorpus, type ButlerChunk } from '../data/butlerKnowledge';

export interface ButlerResponse {
  reply: string;
  mode: 'local-kb' | 'rag-api';
  sources: Array<{
    title: string;
    link?: { label: string; to: string };
    external?: { label: string; href: string };
  }>;
}

const CORPUS = buildKnowledgeCorpus();

const STOP_WORDS = new Set([
  'the', 'is', 'at', 'which', 'on', 'a', 'an', 'of', 'for', 'to', 'in', 'and',
  'or', 'about', 'me', 'tell', 'what', 'how', 'does', 'do', 'his', 'sagar',
  'mr', 'jadhav', 'can', 'i', 'you', 'this', 'that', 'with', 'are', 'be',
  'there', 'please', 'more', 'want', 'would', 'like', 'know', 'here',
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOP_WORDS.has(w));
}

function scoreChunk(chunk: ButlerChunk, queryTokens: string[], activeSection: string): number {
  let score = 0;
  const hayTitle = chunk.title.toLowerCase();
  const hayContent = chunk.content.toLowerCase();

  // Gentle context boost for the section the user is currently viewing
  if (chunk.section === activeSection) {
    score += 2.5;
  } else if (activeSection.startsWith('project:') && chunk.section === activeSection) {
    score += 4;
  }

  for (const token of queryTokens) {
    if (chunk.keywords.some((kw) => kw === token)) score += 5;
    else if (chunk.keywords.some((kw) => kw.includes(token))) score += 2.5;
    if (hayTitle.includes(token)) score += 3;
    if (hayContent.includes(token)) score += 1.2;
  }

  return score;
}

/**
 * Pluggable Butler RAG query function.
 *
 * When `VITE_BUTLER_API_URL` is configured later, requests are sent straight
 * to your real RAG backend: POST { query, section, history } -> { reply, sources }.
 * Until then, it runs a deterministic local retrieval pass over verified portfolio data
 * so zero answers are fabricated.
 */
export async function queryButler(params: {
  query: string;
  activeSection: string;
}): Promise<ButlerResponse> {
  const { query, activeSection } = params;
  const apiUrl = import.meta.env.VITE_BUTLER_API_URL as string | undefined;

  if (apiUrl) {
    try {
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, section: activeSection }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          reply: string;
          sources?: ButlerResponse['sources'];
        };
        return {
          reply: data.reply,
          mode: 'rag-api',
          sources: data.sources ?? [],
        };
      }
    } catch {
      // Gracefully fall back to local verified KB if remote RAG API is unreachable
    }
  }

  // Simulate crisp processing cadence
  await new Promise((r) => window.setTimeout(r, 280));

  const trimmed = query.trim().toLowerCase();
  if (/^(hi|hey|hello|yo|good evening|good morning)/.test(trimmed)) {
    return {
      reply:
        'Good evening. I am at your service — ask me about Mr. Jadhav’s backend systems, FitX AWS/GitOps pipeline, SystemIQ’s LangGraph architecture, tech stack, or how to reach him.',
      mode: 'local-kb',
      sources: [],
    };
  }

  const tokens = tokenize(query);
  const ranked = CORPUS.map((chunk) => ({
    chunk,
    score: scoreChunk(chunk, tokens, activeSection),
  }))
    .filter((item) => item.score > 2.2)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2);

  if (ranked.length === 0) {
    return {
      reply:
        'My local archive only holds verified notes on Sagar’s profile, skills, education at VESIT, GitHub, and four core projects (SystemIQ, FitX, Booking System, Docs / RCA). Once my remote RAG endpoint is connected, I can answer deeper questions from his code and docs.',
      mode: 'local-kb',
      sources: [
        { title: 'Contact & Links', external: { label: 'Email Sagar', href: 'mailto:jadhavsagar1505@gmail.com' } },
      ],
    };
  }

  const combined = ranked.map((r) => r.chunk.content).join('\n\n');
  const sources = ranked.map((r) => ({
    title: r.chunk.title,
    link: r.chunk.link,
    external: r.chunk.external,
  }));

  return {
    reply: `Certainly. ${combined}`,
    mode: 'local-kb',
    sources,
  };
}
