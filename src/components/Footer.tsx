import { Link } from "react-router-dom";

const Footer = () => (
    <footer className="border-t border-border bg-background">
        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-6 py-8 md:flex-row">
            <div className="flex items-center gap-6">
                <Link to="/" className="font-mono text-sm text-muted-foreground transition-colors hover:text-primary">
                    Home
                </Link>
                <Link to="/tools" className="font-mono text-sm text-muted-foreground transition-colors hover:text-primary">
                    Tools
                </Link>
                <Link to="/about" className="font-mono text-sm text-muted-foreground transition-colors hover:text-primary">
                    About
                </Link>
            </div>
            <p className="font-mono text-xs text-text-dim">
                No smoke. No mirrors.
            </p>
        </div>
    </footer>
);

export default Footer;
