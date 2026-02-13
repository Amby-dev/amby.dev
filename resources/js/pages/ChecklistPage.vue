<template>
    <BlogPage
        title="Checklist Onboarding App"
        subtitle="A full-stack SaaS platform for creating, sharing, and tracking checklists — with guest access, custom themes, a public template library, and Stripe-powered subscriptions."
        :tags="['Symfony', 'React', 'PostgreSQL', 'Docker', 'Stripe', 'AWS', 'Amazon SES']"
        image="/static/checklistsmadesimple.png"
    >
        <BlogParagraph heading="Overview">
            <p>
                Checklists Made Simple is a SaaS application for creating and managing onboarding workflows. Users can
                create checklists, customise their appearance, share them via email, and track recipients' progress
                through a dashboard. It runs on a freemium subscription model with Stripe handling payments.
            </p>
        </BlogParagraph>

        <BlogParagraph heading="Tech Stack">
            <ul>
                <li>
                    <strong>Backend:</strong> PHP 8.2 / Symfony 7.3, Doctrine ORM, PostgreSQL 16
                </li>
                <li>
                    <strong>Frontend:</strong> React 19 with React Router 7, TailwindCSS 4.1, Vite
                </li>
                <li>
                    <strong>Infrastructure:</strong> Docker Compose multi-service stack (app, worker, database, nginx,
                    mailer), Amazon SES for production email, AWS EC2
                </li>
                <li>
                    <strong>Payments:</strong> Stripe Checkout + Billing Portal with webhook processing
                </li>
                <li>
                    <strong>Testing:</strong>PHPUnit, Zenstruck Foundry factories, Playwright E2E
                </li>
            </ul>
        </BlogParagraph>


        <BlogParagraph heading="Purpose">
            <p>I built the initial version to solve that specific problem: a simple way to create a checklist, share it,
                and see at a glance what's been completed. From there I expanded it into something more general purpose,
                adding themes, templates, and a subscription model so it could work for a wider audience.</p>
            <p>The idea came from a friend who onboards new doctors at an NHS trust. He was responsible for making sure
                each new starter had access to everything they needed (email accounts, payroll, IT systems) and found it
                difficult to keep track of where each person was in the process. Chasing progress across multiple
                doctors manually was time-consuming and things were easy to miss.</p>
        </BlogParagraph>

        <BlogParagraph heading="Sharing & Guest Access">
            <p>
                Checklists can be shared via email to any address. If the recipient doesn't have an account, a guest
                user is created automatically and they can respond straight away through a unique access token URL. No
                sign-up required.
            </p>
            <p>
                There's also a "personal use" mode where the owner can go through their own checklist as a guest. This
                works by creating a self-share, which reuses the same sharing logic. The owner dashboard shows
                per-recipient progress with completed/incomplete item breakdowns.
            </p>
        </BlogParagraph>

        <BlogParagraph heading="Themes & Templates">
            <BlogImage alt="A screenshot from the theme creator of checklistsmadesimple.com" src="/static/checklistsmadesimple/theme_creator.png" caption="A screenshot from the theme creator of checklistsmadesimple.com"/>
            <p>
                Each checklist has a visual theme (colour palette) applied to its cards and guest view. Users can create
                custom themes through a two-step wizard with live colour preview and tagging.
            </p>
            <p>
                A template system lets users publish checklists as reusable templates. The public template library
                supports search, pagination, and SEO-friendly landing pages. Each template gets its own slug, meta
                description, and sitemap entry.
            </p>
        </BlogParagraph>


        <BlogParagraph heading="Subscriptions & Billing">
            <p>
                The free tier allows 3 checklists with 3 shares each and access to system themes. Premium unlocks
                unlimited checklists, custom themes, and template publishing. Stripe Checkout handles payments with
                monthly/annual pricing, and the Stripe Billing Portal lets users manage their own subscription.
            </p>
            <p>
                The webhook handler includes idempotency tracking via a <code>ProcessedWebhookEvent</code> entity and
                customer ID validation. Upgrade prompts only appear for users who've actually used sharing, with a
                30-day snooze.
            </p>
        </BlogParagraph>

        <BlogParagraph heading="SEO & Template Landing Pages">
            <p>
                Each published template gets its own landing page at
                <code>/template/{slug}</code> with a unique slug, page title, and meta
                description stored in the database.
            </p>
            <p>
                The sitemap is generated dynamically by a Symfony controller. It includes all
                static public pages with hand-tuned priority and change frequency values, plus
                every published landing page with its <code>lastmod</code> date pulled from the
                entity's <code>updatedAt</code> timestamp. Unpublished and soft-deleted pages
                are excluded. A <code>robots.txt</code> blocks crawlers from
                <code>/dashboard</code> and <code>/api/</code> while pointing them at the
                sitemap.
            </p>
            <BlogImage alt="A screenshot of the template library of checklistsmadesimple.com" src="/static/checklistsmadesimple/template_library.png" caption="A screenshot of the template library of checklistsmadesimple.com"/>
            <p>
                The landing pages themselves render the template's checklist items as a preview,
                styled with the template's theme colours, alongside the full description and
                calls to action. The template library page supports keyword search across titles
                and meta descriptions with server-side pagination
            </p>
        </BlogParagraph>

        <BlogParagraph heading="Security & Data Handling">
            <ul>
                <li>
                    JWT authentication with proactive token refresh. The frontend detects tokens expiring within 5
                    minutes and refreshes them before they lapse.
                </li>
                <li>
                    Symfony Voters for fine-grained resource authorisation (checklist, account, template)
                </li>
                <li>
                    HTMLPurifier with active threat detection — rejects injection attempts
                    rather than silently stripping
                </li>
                <li>
                    HTMLPurifier with active threat detection. Injection attempts are rejected outright rather than
                    silently stripped.
                </li>
                <li>
                    Email verification gate blocks sharing until verified
                </li>
                <li>
                    Soft deletes on all entities with Gedmo audit trail (full version history of every field change)
                </li>
                <li>
                    GDPR data export endpoint and full cascading account deletion with preview
                </li>
            </ul>
        </BlogParagraph>

        <BlogParagraph heading="Infrastructure">
            <p>
                The Docker Compose stack runs separate services for the app, an async worker (email queue via Symfony Messenger), database, nginx, and mailer. Production config includes Let's Encrypt SSL, read-only code mounts, and a memory-limited worker.
            </p>
            <p>
                Testing uses three-tier database isolation: a dev DB, a PHPUnit test DB, and a Playwright E2E DB with automated seeding.
            </p>
        </BlogParagraph>

        <BlogParagraph heading="Give it a go">
            <p>
                If you want to try it for yourself, you can sign up and start creating checklists for free.
                <br/>
                <a
                    href="https://checklistsmadesimple.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="cta-link"
                >Visit Checklists Made Simple</a>
            </p>
        </BlogParagraph>
    </BlogPage>
</template>

<script setup>
import BlogPage from '../components/blog/BlogPage.vue';
import BlogParagraph from '../components/blog/BlogParagraph.vue';
import BlogImage from "../components/blog/BlogImage.vue";
</script>

<style scoped>
:deep(.cta-link) {
    background: linear-gradient(to right, #ec4899, #9333ea);
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent !important;
    font-weight: 600;
    border-bottom: none !important;
}

:deep(.cta-link:hover) {
    border-bottom: none !important;
}
</style>
