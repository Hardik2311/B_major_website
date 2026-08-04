import { lazy, Suspense } from "react";
import HeroIntroTransition from "./Components/HeroIntroTransition";

const LiveMoments = lazy(() => import("./Components/LiveMoments/Livemoments"));
const Gallery = lazy(() => import("./Components/Gallery/Gallery"));
const BookNow = lazy(() => import("./Components/BookNow/BookNow"));

function App() {
  return (
    <main className="bg-[#050505]">
      <HeroIntroTransition />
      <Suspense fallback={null}>
        <LiveMoments />
      </Suspense>
      <Suspense fallback={null}>
        <Gallery />
      </Suspense>
      <Suspense fallback={null}>
        <BookNow />
      </Suspense>
    </main>
  );
}

export default App;