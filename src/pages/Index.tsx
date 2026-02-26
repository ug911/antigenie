import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Terminal } from "lucide-react";
import { apps } from "@/data/app";
import AppCard from "@/components/AppCard";

const featuredApps = apps.filter((a) => a.featured);

const Index = () => (
    <div>
        {/* Hero */}
        <section className="relative overflow-hidden">
            {/* Subtle grid bg */}
            <div
                className="pointer-events-none absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage:
                        "linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)",
                    backgroundSize: "60px 60px",
                }}
            />

            <div className="container mx-auto px-6 py-28 md:py-40">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mx-auto max-w-3xl text-center"
                >
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 font-mono text-xs text-muted-foreground">
                        <Terminal size={12} className="text-primary" />
                        AI tools built for people who build
                    </div>

                    <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight md:text-6xl lg:text-7xl">
                        AI tools.{" "}
                        <span className="text-gradient">No magic.</span>
                        <br />
                        Just results.
                    </h1>

                    <p className="mx-auto mb-10 max-w-xl text-lg text-muted-foreground">
                        Anti Genie is a platform for practical AI — tools that solve real problems
                        without the hype, black boxes, or hand-waving.
                    </p>

                    <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                        <Link
                            to="/tools"
                            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-mono text-sm font-semibold text-primary-foreground transition-all hover:glow-md hover:brightness-110"
                        >
                            Explore Tools
                            <ArrowRight size={16} />
                        </Link>
                        <Link
                            to="/about"
                            className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary px-6 py-3 font-mono text-sm font-medium text-secondary-foreground transition-colors hover:bg-accent"
                        >
                            About Anti Genie
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>

        {/* Featured Apps */}
        <section className="border-t border-border">
            <div className="container mx-auto px-6 py-20">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mb-10 flex items-end justify-between"
                >
                    <div>
                        <p className="mb-1 font-mono text-xs uppercase tracking-widest text-primary">
                            Featured
                        </p>
                        <h2 className="text-2xl font-bold md:text-3xl">
                            Built to be used
                        </h2>
                    </div>
                    <Link
                        to="/tools"
                        className="hidden items-center gap-1 font-mono text-sm text-muted-foreground transition-colors hover:text-primary sm:flex"
                    >
                        View all <ArrowRight size={14} />
                    </Link>
                </motion.div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {featuredApps.map((app, i) => (
                        <AppCard key={app.id} app={app} index={i} />
                    ))}
                </div>

                <div className="mt-8 text-center sm:hidden">
                    <Link
                        to="/tools"
                        className="inline-flex items-center gap-1 font-mono text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                        View all tools <ArrowRight size={14} />
                    </Link>
                </div>
            </div>
        </section>
    </div>
);

export default Index;
