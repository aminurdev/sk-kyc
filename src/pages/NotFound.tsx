import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-5 text-foreground">
      <div className="glass-card max-w-md p-8 text-center">
        <p className="eyebrow text-primary">Error 404</p>
        <h1 className="display mt-3 text-4xl">Page not found</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>
        <a href="/" className="btn btn-primary mt-6 h-11 text-sm">
          <ArrowLeft className="h-4 w-4" />
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
