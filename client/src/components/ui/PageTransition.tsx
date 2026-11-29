import { useLocation } from "wouter";

// The first page is already on screen as server HTML, so it is shown at once (no fade).
// Later route changes get a short CSS fade. No animation library in the first-load bundle.
let firstRender = true;

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const animate = !firstRender;
  firstRender = false;
  return (
    <div key={location} className={animate ? "min-h-screen animate-page-in" : "min-h-screen"}>
      {children}
    </div>
  );
}
