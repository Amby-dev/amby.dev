<template>
    <BlogPage
        title="Knowledge Base Chat Bot"
        subtitle="A conversational RAG application that crawls knowledge sources, generates vector embeddings, and answers questions grounded in retrieved context using Laravel, Livewire, and Symfony AI."
        :tags="['Laravel', 'Livewire', 'Symfony AI', 'OpenAI API', 'PostgreSQL', 'pgvector']"
        image="/static/livewire-rag.png"
    >
        <BlogParagraph heading="Overview">
            <p>
                This application crawls a knowledge base, splits the content into chunks, generates vector embeddings
                via OpenAI, and stores them in PostgreSQL with pgvector for semantic retrieval. Users can chat with an
                AI assistant that retrieves the most relevant chunks for each question and grounds its answers in the
                source material. Every response includes citations so the user can verify what the AI is drawing from.
            </p>
        </BlogParagraph>

        <BlogParagraph heading="Tech Stack">
            <ul>
                <li>
                    <strong>Backend:</strong> PHP 8.3 / Laravel 12, Livewire 4.1
                </li>
                <li>
                    <strong>AI Platform:</strong> Symfony AI component library (platform abstraction, vectoriser,
                    document store, indexer, retriever) with OpenAI as the provider
                </li>
                <li>
                    <strong>Models:</strong> <code>text-embedding-3-small</code> for embeddings,
                    <code>gpt-4o-mini</code> for chat
                </li>
                <li>
                    <strong>Database:</strong> PostgreSQL 17 with pgvector extension for cosine similarity search
                </li>
                <li>
                    <strong>Frontend:</strong> Tailwind CSS 4, Alpine.js, Vite 7, VT323 pixel font
                </li>
                <li>
                    <strong>Infrastructure:</strong> Docker Compose via Laravel Sail (app, PostgreSQL with pgvector,
                    Redis)
                </li>
            </ul>
        </BlogParagraph>

        <BlogParagraph heading="Purpose">
            <p>
                I built this as a hands-on way to learn how RAG pipelines work end to end. Rather than using a
                pre-built solution, I wanted to implement each stage myself: crawling, chunking, embedding, storage,
                retrieval, and prompt construction. The UK Personal Finance Wiki was a good fit as a knowledge source
                because it's well-structured, publicly accessible, and covers a domain where grounded answers matter
                more than creative ones.
            </p>
            <p>
                Livewire was a deliberate choice over a heavier frontend framework. The entire UI is server-rendered
                with no JavaScript framework, which kept the focus on the backend pipeline rather than frontend
                complexity.
            </p>
        </BlogParagraph>

        <BlogParagraph heading="Crawling & Chunking">
            <p>
                The crawler fetches the sitemap XML from the knowledge source, parses each URL with Symfony DomCrawler,
                and extracts the page content. It uses a two-level chunking strategy: the primary split is by
                <code>h2</code> and <code>h3</code> headings, so each section between headings becomes its own chunk.
                If a section exceeds 20,000 characters, a secondary split breaks it into paragraphs and greedily
                accumulates them until the limit.
            </p>
            <p>
                Each chunk carries metadata including the source key, page title, section heading, URL, and chunk
                index. This metadata gets stored alongside the embedding and is used later when building citations in
                the AI response.
            </p>
        </BlogParagraph>

        <BlogParagraph heading="Symfony AI Integration">
            <p>
                Rather than using the OpenAI PHP SDK directly, the project uses the Symfony AI component library. This
                provides a typed abstraction layer with interfaces for platforms, message bags, document stores,
                vectorisers, indexers, and retrievers. The benefit is that the AI provider is swappable without
                touching application code.
            </p>
            <p>
                The indexing pipeline loads crawled documents into memory, sends each one to OpenAI for embedding via
                the vectoriser, and writes the resulting vectors into pgvector through the Symfony AI Postgres store.
                The store is configured with cosine distance, which is the standard choice for semantic similarity with
                text embeddings.
            </p>
        </BlogParagraph>

        <BlogParagraph heading="Retrieval & Chat">
            <p>
                When a user sends a message, the system embeds the query, runs a cosine similarity search against
                pgvector, and retrieves the top 5 matching chunks. These chunks are formatted as context blocks
                (labelled with their page title and section) and injected into the system prompt alongside the full
                conversation history. The AI model then generates a response grounded in the retrieved context.
            </p>
            <p>
                The system prompt is stored in the database rather than hardcoded, with template variables for the
                source name and context blocks that get substituted at runtime. It instructs the model to base answers
                strictly on the provided context, admit when the context is insufficient rather than guessing, and cite
                sources using a consistent notation.
            </p>
            <p>
                Every AI response saves the retrieved chunks as JSON alongside the message. This means you can audit
                exactly which documents were used to generate any given answer.
            </p>
        </BlogParagraph>

        <BlogParagraph heading="Session-Based Access">
            <p>
                There's no full authentication system. Instead, a password gate protects the entry point. When a user
                enters the correct password, a new conversation is created and its UUID is stored in the PHP session.
                The user can only send messages in conversations they created. Anyone with the conversation URL can
                view it, but only the creator can interact.
            </p>
            <p>
                This keeps the access model simple while still preventing unauthorised use of the OpenAI API. Full
                authentication is on the roadmap for when the project supports multiple knowledge sources and
                persistent conversation history.
            </p>
        </BlogParagraph>

        <BlogParagraph heading="The UI">
            <p>
                The frontend has a pixel-art aesthetic inspired by Stardew Valley. It uses the VT323 monospace font,
                a pink and amber colour palette, pixel-style box shadows on inputs and buttons, and animated falling
                petals on the password gate page. The entire interface is built with Livewire and Tailwind CSS 4 (using
                the new Vite plugin approach) with no JavaScript framework.
            </p>
        </BlogParagraph>

        <BlogParagraph heading="Give it a go">
            <p>
                If you want to try it for yourself, you can ask it anything about UK personal finance.
            </p>
            <div class="stardew-box">
                <p class="stardew-text">You'll need the password to get in.</p>
                <div class="stardew-input-row">
                    <button
                        v-if="!passwordRevealed"
                        class="stardew-btn"
                        @click="revealPassword"
                    >
                        Reveal password
                    </button>
                    <span v-else class="stardew-password">{{ revealedPassword }}</span>
                </div>
                <a
                    href="https://livewire-rag.amby.dev"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="stardew-link"
                >Visit the Chat Bot &rarr;</a>
            </div>
        </BlogParagraph>
    </BlogPage>
</template>

<script setup>
import { ref } from 'vue';
import BlogPage from '../components/blog/BlogPage.vue';
import BlogParagraph from '../components/blog/BlogParagraph.vue';
import BlogImage from '../components/blog/BlogImage.vue';

const passwordRevealed = ref(false);
const revealedPassword = ref('');

function revealPassword() {
    const parts = [83, 77, 73, 76, 69];
    revealedPassword.value = parts.map(c => String.fromCharCode(c)).join('');
    passwordRevealed.value = true;
}
</script>

<style scoped>
:deep(.stardew-box) {
    background: #fdf2f8;
    border: 3px solid #78350f;
    border-radius: 6px;
    padding: 1.25rem 1.5rem;
    margin-top: 1rem;
    box-shadow: 3px 3px 0 rgba(120, 53, 15, 0.5);
    image-rendering: pixelated;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.75rem;
}

:deep(.stardew-text) {
    font-family: 'VT323', monospace;
    font-size: 1.15rem;
    color: #78350f;
    margin: 0;
    line-height: 1.4;
}

:deep(.stardew-input-row) {
    display: flex;
    align-items: center;
    gap: 0.75rem;
}

:deep(.stardew-btn) {
    font-family: 'VT323', monospace;
    font-size: 1.1rem;
    background: #fbcfe8;
    border: 3px solid #78350f;
    border-radius: 4px;
    color: #9d174d;
    padding: 0.4rem 1rem;
    cursor: pointer;
    box-shadow: 3px 3px 0 rgba(120, 53, 15, 0.5);
    image-rendering: pixelated;
    transition: background 0.15s ease;
    letter-spacing: 0.03em;
    font-weight: 700;
}

:deep(.stardew-btn:hover) {
    background: #f9a8d4;
}

:deep(.stardew-btn:active) {
    transform: translateY(1px);
    box-shadow: none;
}

:deep(.stardew-password) {
    font-family: 'VT323', monospace;
    font-size: 1.4rem;
    color: #9d174d;
    letter-spacing: 0.15em;
    background: #fffbeb;
    border: 3px solid #78350f;
    border-radius: 4px;
    padding: 0.3rem 1rem;
    box-shadow: 3px 3px 0 rgba(120, 53, 15, 0.5);
}

:deep(.stardew-link) {
    font-family: 'VT323', monospace;
    font-size: 1.1rem;
    color: #9d174d !important;
    font-weight: 700;
    letter-spacing: 0.03em;
    border-bottom: none !important;
    transition: color 0.15s ease;
}

:deep(.stardew-link:hover) {
    color: #78350f !important;
    border-bottom: none !important;
}
</style>
