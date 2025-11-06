import { Link } from "react-router-dom";
import Typography from "./Typography";

export default function Header() {
  return (
    <header className="fixed top-0 w-full bg-#fffffff2 backdrop-blur-md border-b border-border z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="font-bold text-lg">T</span>
          </div>
          <span className="text-xl font-bold text-foreground">
            TrustDisplay
          </span>
        </Link>

        <nav className="hidden md:flex items-center space-x-8">
          <Link
            to="/features"
            className="transition-colors"
          >
            <Typography variant="body1">Features</Typography>
          </Link>
          <Link
            to="/pricing"
            className="transition-colors"
          >
            <Typography variant="body1">Price</Typography>
          </Link>
          <Link
            to="/docs"
            className="transition-colors"
          >
            <Typography variant="body1">Docs</Typography>
          </Link>
        </nav>

        <div className="flex items-center space-x-4">
          <Link to="/login">
            <button>Login</button>
          </Link>
          <Link to="/signup">
            <button>Get Started</button>
          </Link>
        </div>
      </div>
    </header>
  );
}
