import { motion } from "framer-motion";

const About = () => (
    <div className="container mx-auto max-w-3xl px-6 py-20">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-12"
        >
            <div>
                <p className="mb-1 font-mono text-xs uppercase tracking-widest text-primary">
                    About
                </p>
                <h1 className="mb-6 text-3xl font-bold md:text-4xl">
                    AI without the magic show.
                </h1>
                <p className="text-lg leading-relaxed text-muted-foreground">
                    Anti Genie exists because most AI products overpromise and underdeliver.
                    We build tools that do one thing well, explain how they work, and stay
                    out of your way.
                </p>
            </div>

            <div className="space-y-6">
                <div className="rounded-lg border border-border bg-card p-6">
                    <h3 className="mb-2 font-mono text-sm font-semibold text-primary">
                        No black boxes
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                        Every tool comes with a clear explanation of what it does, how it works,
                        and what its limitations are. Transparency isn't a feature — it's the
                        baseline.
                    </p>
                </div>

                <div className="rounded-lg border border-border bg-card p-6">
                    <h3 className="mb-2 font-mono text-sm font-semibold text-primary">
                        No hype
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                        We don't use words like "revolutionary" or "game-changing." We build
                        tools. They work. You decide if they're useful.
                    </p>
                </div>

                <div className="rounded-lg border border-border bg-card p-6">
                    <h3 className="mb-2 font-mono text-sm font-semibold text-primary">
                        Built to be used
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                        Every tool in the Anti Genie ecosystem solves a real problem that someone
                        actually has. If it doesn't pass that test, it doesn't ship.
                    </p>
                </div>
            </div>

            <div>
                <h2 className="mb-4 text-xl font-bold">The philosophy</h2>
                <p className="text-muted-foreground leading-relaxed">
                    The AI industry is full of smoke and mirrors. Demos that look magical
                    but fall apart in production. Products that promise to "transform your
                    workflow" but can't handle edge cases. Anti Genie takes the opposite
                    approach: start with a problem, build the simplest tool that solves it,
                    and iterate based on real usage — not pitch decks.
                </p>
            </div>

            <p className="font-mono text-sm text-text-dim">
                Built with care. Shipped with intent.
            </p>
        </motion.div>
    </div>
);

export default About;
