import { useState } from "react";
import { motion } from "framer-motion";
import { apps, categories, statuses } from "@/data/app";
import AppCard from "@/components/AppCard";
import type { AppTool } from "@/data/app";

const Tools = () => {
    const [activeCategory, setActiveCategory] = useState<string | null>(null);
    const [activeStatus, setActiveStatus] = useState<AppTool["status"] | null>(null);

    const filtered = apps.filter((app) => {
        if (activeCategory && app.category !== activeCategory) return false;
        if (activeStatus && app.status !== activeStatus) return false;
        return true;
    });

    const FilterChip = ({
        label,
        active,
        onClick,
    }: {
        label: string;
        active: boolean;
        onClick: () => void;
    }) => (
        <button
            onClick={onClick}
            className={`rounded-full border px-3 py-1 font-mono text-xs transition-all ${active
                ? "border-primary/50 bg-primary/10 text-primary"
                : "border-border bg-secondary text-muted-foreground hover:text-foreground"
                }`}
        >
            {label}
        </button>
    );

    return (
        <div className="container mx-auto px-6 py-20">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <p className="mb-1 font-mono text-xs uppercase tracking-widest text-primary">
                    Directory
                </p>
                <h1 className="mb-2 text-3xl font-bold md:text-4xl">All Tools</h1>
                <p className="mb-8 max-w-lg text-muted-foreground">
                    Every AI tool we've built — practical, transparent, and ready to use.
                </p>
            </motion.div>

            {/* Filters */}
            <div className="mb-10 flex flex-wrap gap-2">
                <FilterChip
                    label="All"
                    active={!activeCategory && !activeStatus}
                    onClick={() => {
                        setActiveCategory(null);
                        setActiveStatus(null);
                    }}
                />
                {categories.map((cat) => (
                    <FilterChip
                        key={cat}
                        label={cat}
                        active={activeCategory === cat}
                        onClick={() =>
                            setActiveCategory(activeCategory === cat ? null : cat)
                        }
                    />
                ))}
                <span className="mx-1 self-center text-border">|</span>
                {statuses.map((s) => (
                    <FilterChip
                        key={s}
                        label={s}
                        active={activeStatus === s}
                        onClick={() =>
                            setActiveStatus(activeStatus === s ? null : s)
                        }
                    />
                ))}
            </div>

            {/* Grid */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((app, i) => (
                    <AppCard key={app.id} app={app} index={i} />
                ))}
            </div>

            {filtered.length === 0 && (
                <p className="py-20 text-center font-mono text-sm text-muted-foreground">
                    No tools match the current filters.
                </p>
            )}
        </div>
    );
};

export default Tools;
