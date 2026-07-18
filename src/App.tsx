import Livemoments from "../src/Components/LiveMoments/Livemoments";
import Gallery from "../src/Components/Gallery/Gallery";
import BookNow from "./Components/BookNow/BookNow";
import HeroIntroTransition from "./Components/HeroIntroTransition";
function App() {
  return (
    <main className="bg-[#050505]">
      <HeroIntroTransition/>
      <Livemoments/>
      <Gallery/>
      <BookNow/>
    </main>
  );
}

export default App;