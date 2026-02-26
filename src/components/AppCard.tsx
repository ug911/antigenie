import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { AppTool } from "@/data/app";

const statusColors: Record<AppTool["status"], string> = {
    Live: "bg-primary/15 text-primary border-primary/30",
    Beta: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
    "Coming Soon": "bg-muted text-muted-foreground border-border",
};

const AppCard = ({ app, index = 0 }: { app: AppTool; index?: number }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: index * 0.05 }}
    >
        <Link
            to={`/tools/${app.id}`}
            className="group flex h-full flex-col rounded-lg border border-border bg-card p-6 transition-all duration-300 hover:border-primary/30 hover:glow-sm"
        >
            <div className="mb-3 flex items-center justify-between">
                <span className="font-mono text-xs text-muted-foreground">
                    {app.category}
                </span>
                <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider ${statusColors[app.status]}`}
                >
                    {app.status}
                </span>
            </div>

            <h3 className="mb-1 text-lg font-semibold text-foreground">
                {app.name}
            </h3>
            <p className="mb-4 flex-1 text-sm text-muted-foreground">
                {app.tagline}
            </p>

            <div className="flex items-center gap-1 font-mono text-xs text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {app.status === "Coming Soon" ? "View Details" : "Open App"}
                <ArrowRight size={12} />
            </div>
        </Link>
    </motion.div>
);

export default AppCard;
