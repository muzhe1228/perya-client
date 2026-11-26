import { BrowserRouter } from "react-router-dom";
import { AppRoutes } from "@/router";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { usePlayerSessionBootstrap } from "@/hooks/usePlayerSession";

export default function App() {
  usePlayerSessionBootstrap();

  return (
    <BrowserRouter>
      <ErrorBoundary>
        <div className="shell-wrapper">
          <div className="background-layer" />
          <div className="phone-container">
            <div className="main-screen">
              <AppRoutes />
            </div>
          </div>
        </div>
      </ErrorBoundary>
    </BrowserRouter>
  );
}
