import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <h1 className="mb-4 font-serif text-5xl font-medium">404</h1>
        <p className="mb-4 text-xl text-muted-foreground">Esta página no existe</p>
        <a href="/" className="text-foreground underline underline-offset-4">
          Volver al inicio
        </a>
      </div>
    </div>
  );
};

export default NotFound;
