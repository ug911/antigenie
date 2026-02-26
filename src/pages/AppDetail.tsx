import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { apps } from "@/data/app";

const statusColors: Record<string, string> = {
    Live: "bg-primary/15 text-primary border-primary/30",
    Beta: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
    "Coming Soon": "bg-muted text-muted-foreground border-border",
};

const AppDetail = () => {
    const { id } = useParams<{ id: string }>();
    const app = apps.find((a) => a.id === id);

    if (!app) {
        return (
            <div className="container mx-auto px-6 py-20 text-center">
                <p className="mb-4 font-mono text-muted-foreground">Project not found.</p>
                <Link to="/tools" className="font-mono text-sm text-primary hover:underline">
                    ← Back to projects
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto max-w-3xl px-6 py-20">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <Link
                    to="/tools"
                    className="mb-8 inline-flex items-center gap-1 font-mono text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                    <ArrowLeft size={14} /> Back to projects
                </Link>

                <div className="mb-4 flex items-center gap-3">
                    <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider ${statusColors[app.status]}`}
                    >
                        {app.status}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">
                        {app.category}
                    </span>
                </div>

                <h1 className="mb-2 text-3xl font-bold md:text-4xl">{app.name}</h1>
                <p className="mb-8 text-lg text-muted-foreground">{app.tagline}</p>

                {/* Demo placeholder */}
                <div className="mb-10 flex aspect-video items-center justify-center rounded-lg border border-border bg-secondary">
                    <span className="font-mono text-sm text-muted-foreground">
                        [ demo / screenshot ]
                    </span>
                </div>

                <div className="space-y-8">
                    <div>
                        <h2 className="mb-3 font-mono text-xs uppercase tracking-widest text-primary">
                            What it does
                        </h2>
                        <p className="text-foreground leading-relaxed">{app.description}</p>
                    </div>

                    <div>
                        <h2 className="mb-3 font-mono text-xs uppercase tracking-widest text-primary">
                            Why it exists
                        </h2>
                        <p className="text-foreground leading-relaxed">{app.whyItExists}</p>
                    </div>

                    {app.techStack && app.techStack.length > 0 && (
                        <div>
                            <h2 className="mb-3 font-mono text-xs uppercase tracking-widest text-primary">
                                Tech Stack
                            </h2>
                            <div className="flex flex-wrap gap-2">
                                {app.techStack.map((tech) => (
                                    <span
                                        key={tech}
                                        className="rounded-full border border-border bg-secondary px-3 py-1 font-mono text-xs text-muted-foreground"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <div className="mt-10">
                    {app.status !== "Coming Soon" ? (
                        app.url ? (
                            <a
                                href={app.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-mono text-sm font-semibold text-primary-foreground transition-all hover:glow-md hover:brightness-110"
                            >
                                Launch App
                                <ExternalLink size={14} />
                            </a>
                        ) : (
                            <button
                                disabled
                                className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg bg-primary/50 px-6 py-3 font-mono text-sm font-semibold text-primary-foreground opacity-60"
                            >
                                Launch App
                                <ExternalLink size={14} />
                            </button>
                        )
                    ) : (
                        <p className="font-mono text-sm text-muted-foreground">
                            This project is currently in development. Check back soon.
                        </p>
                    )}
                </div>
            </motion.div>
        </div>
    );
};

export default AppDetail;
