<template>
  <BlogPage
    title="Knowledge Base Chat Bot"
    subtitle="A conversational RAG app that provides contextual answers grounded in a crawled knowledge base."
    :tags="['Laravel', 'Livewire', 'OpenAI API']"
    image="/static/livewire-rag.png"
  >
    <BlogParagraph heading="Overview">
      <p>
        This application crawls knowledge sources, generates vector embeddings
        via OpenAI, and stores them in PostgreSQL with pgvector for semantic
        retrieval. Users can chat with an AI assistant that provides contextual
        answers grounded in the knowledge base.
      </p>
    </BlogParagraph>

    <BlogParagraph heading="Tech Stack">
      <p>
        Built with <strong>Laravel</strong> and <strong>Livewire</strong> for a
        reactive front-end experience without a heavy JavaScript framework. The
        <strong>OpenAI API</strong> handles embedding generation and
        conversational responses, while <strong>pgvector</strong> enables
        efficient similarity search in PostgreSQL.
      </p>
    </BlogParagraph>

    <BlogParagraph heading="Key Features">
      <ul>
        <li>Automated crawling and indexing of knowledge sources</li>
        <li>Vector embedding generation via OpenAI</li>
        <li>Semantic retrieval using pgvector in PostgreSQL</li>
        <li>Conversational chat interface with contextual answers</li>
      </ul>
    </BlogParagraph>
  </BlogPage>
</template>

<script setup>
import BlogPage from '../components/blog/BlogPage.vue';
import BlogParagraph from '../components/blog/BlogParagraph.vue';
</script>
