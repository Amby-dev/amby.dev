<template>
    <BlogPage
        title="Stock Analysis Tool"
        subtitle="An event-driven insider trading signal system that scrapes SEC Form 4 filings, generates weighted BUY/SELL/HOLD signals per user, and optimises algorithm parameters through Bayesian machine learning, with live portfolio tracking and real-time updates."
        :tags="['Symfony', 'React', 'Python', 'PostgreSQL', 'Docker', 'OpenAI API']"
        image=""
    >
        <BlogParagraph heading="Overview">
            <p>
                The Stock Analysis Tool analyses insider trading activity from SEC Form 4 filings to generate actionable
                trading signals. It scrapes transaction data, runs a multi-factor scoring algorithm,
                and delivers BUY, SELL, or HOLD recommendations with confidence scores. Each user can tune the
                algorithm's parameters to match their own strategy, and a machine learning pipeline uses Bayesian
                optimisation to converge on the best settings.
            </p>
        </BlogParagraph>

        <BlogParagraph heading="Tech Stack">
            <ul>
                <li>
                    <strong>Backend:</strong> PHP 8.3 / Symfony 7.3, Doctrine ORM, PostgreSQL 16
                </li>
                <li>
                    <strong>Frontend:</strong> React 18 with TypeScript, Material UI, React Query, Recharts, Vite
                </li>
                <li>
                    <strong>Machine Learning:</strong> Python 3.11, scikit-learn, XGBoost, LightGBM, scikit-optimize, pandas
                </li>
                <li>
                    <strong>AI Integration:</strong> OpenAI API (structured JSON responses for upcoming company events)
                </li>
                <li>
                    <strong>Infrastructure:</strong> Docker Compose multi-service stack (app, worker, scheduler, nginx,
                    database, Mercure hub), designed to run on a Raspberry Pi with 7" touchscreen
                </li>
                <li>
                    <strong>Testing:</strong> PHPUnit unit + integration coverage
                </li>
            </ul>
        </BlogParagraph>

        <BlogParagraph heading="Purpose">
            <p>
                I built this because I already had a trading strategy based on insider activity but was doing everything
                manually. Scanning SEC filings each day, cross-referencing insider roles, checking whether trades were
                clustering around the same ticker. It worked, but it was slow and easy to miss things. The screener
                quantifies that strategy into a repeatable, configurable algorithm and removes the manual overhead.
            </p>
            <p>
                The goal was never to replace research. Insider trades are one signal among many, and acting on them
                blindly is a bad idea. The screener is a research assistant: it monitors filings around the clock,
                surfaces the trades worth paying attention to, and provides enough context to decide whether deeper
                analysis is warranted. It's designed to run as an "always on" platform on a Raspberry Pi with a 7"
                touchscreen display, giving a persistent, glanceable view of the latest signals without needing a full
                desktop setup.
            </p>
        </BlogParagraph>

        <BlogParagraph heading="Signal Generation">
            <BlogImage
                src="/static/stockanalysis/signal_generation.jpg"
                alt="Screenshot of the signal generation interface in the Stock Analysis Tool"
                caption="The signal generation interface showing BUY/SELL/HOLD recommendations with confidence scores"
            />
            <p>
                The core algorithm scores each insider transaction based on several weighted factors: the insider's role
                (CEO trades carry more weight than a mid-level officer), transaction value, recency via time decay, and
                ownership change percentage. When multiple insiders trade within the same window, a cluster bonus
                amplifies the score.
            </p>
            <p>
                The system evaluates the buy/sell ratio across all qualifying transactions and generates a signal. BUY
                if the ratio exceeds 0.70 with high confidence, SELL below 0.30, HOLD for anything in between. Every
                signal includes a JSON breakdown of how it was calculated.
            </p>
        </BlogParagraph>

        <BlogParagraph heading="Event-Driven Architecture">
            <p>
                Signal generation is event-driven rather than cron-based. When the scraper finds new transactions, it
                dispatches a message to Symfony Messenger. A handler fans out one job per ticker per user to an async
                queue backed by Doctrine. The worker container processes these independently, so the system scales
                without blocking. Mercure publishes updates to the frontend in real time.
            </p>
        </BlogParagraph>

        <BlogParagraph heading="User-Configurable Algorithm">
            <p>
                Each user has their own set of algorithm parameters: minimum transaction value, cluster detection window,
                insider role weights, buy/sell ratio thresholds, and time decay period. Changing these doesn't require a
                code change or schema migration; the <code>UserSettings</code> entity stores everything and the
                algorithm reads from it at runtime. This also makes per-user backtesting possible with different
                configurations.
            </p>
        </BlogParagraph>

        <BlogParagraph heading="Backtesting & ML Optimisation">
            <p>
                The backtesting engine simulates historical signal generation by iterating through date ranges and
                analysing only the transactions that would have been available at each point. A separate Python pipeline
                uses Bayesian optimisation via scikit-optimize to search the parameter space: lookback days, confidence
                thresholds, position limits. It converges on the best-performing settings over roughly 50 iterations.
            </p>
            <BlogImage
                src="/static/stockanalysis/sector_comparison.jpg"
                alt="Screenshot of the results of a comparison by sector"
                caption="Backtesting results comparing signal performance across sectors"
            />
            <p>
                Although backtests have flaws and bias, the backtest allowed me to test theories on historical data rather
                than trading off a hunch alone.
            </p>
        </BlogParagraph>

        <BlogParagraph heading="Portfolio Tracking">
            <p>
                Users can track real positions against the signals that triggered them. The portfolio system records
                entry price, quantity, and date, fetches current prices via the Twelvedata API, and calculates
                unrealised P&L and ROI in real time. Trade history links back to the originating signal.
            </p>
        </BlogParagraph>

        <BlogParagraph heading="Event Context via OpenAI">
            <BlogImage
                src="/static/tgcstockscreener.png"
                alt="Screenshot of the portfolio tracking dashboard in the Stock Analysis Tool"
                caption="Portfolio tracking with real-time P&L, ROI calculations, and trade history linked to signals"
            />
            <p>
                A signal on its own only tells half the story. Knowing that three insiders at a biopharma company just
                bought stock is interesting; knowing that the company has an FDA approval decision in two weeks makes it
                actionable. The screener integrates with the OpenAI API to pull upcoming company events (trial dates,
                earnings, regulatory milestones) and returns the data as structured JSON. This gets surfaced alongside
                the signal so there's enough context to decide whether to dig deeper or move on.
            </p>
        </BlogParagraph>

        <BlogParagraph heading="In Practice">
            <p>
                The tool has led to real trades. In one case, the screener flagged a cluster of insider buys at
                Biohaven (BHVN) — multiple executives purchasing within a short window. The signal scored high on
                confidence, and after reviewing the upcoming catalysts via the OpenAI integration, I opened a position.
            </p>
            <BlogImage
                src="/static/stockanalysis/biohaven_win.jpg"
                alt="A Biohaven position showing a 21.79% return triggered by an insider trading signal"
                caption="A real position opened after the screener flagged clustered insider buys at Biohaven"
            />
            <p>
                It's one example, not a guarantee. The screener doesn't predict the future — it surfaces the trades
                worth investigating and provides enough context to make an informed decision. Sometimes that leads
                somewhere, sometimes it doesn't. The value is in the process, not any single outcome.
            </p>
        </BlogParagraph>
    </BlogPage>
</template>

<script setup>
import BlogPage from '../components/blog/BlogPage.vue';
import BlogParagraph from '../components/blog/BlogParagraph.vue';
import BlogImage from '../components/blog/BlogImage.vue';
</script>
