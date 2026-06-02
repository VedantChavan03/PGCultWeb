import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Carousel from "./components/Carousel";

function App() {
  const informals = ["/src/assets/informals.jpg",
    "/src/assets/inf1.png",
    "/src/assets/inf2.png",
    "/src/assets/inf3.png",
    "/src/assets/inf4.png",]

  const phase1 = ["/src/assets/phase1.png",
    "/src/assets/2.png",
    "/src/assets/3.png",
    "/src/assets/4.png",
    "/src/assets/5.png",]

  const phase2 = ["/src/assets/1.png",
    "/src/assets/16.png",
    "/src/assets/17.png",
    "/src/assets/18.png",
    "/src/assets/19.png",]

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      <Navbar />

      <main className="bg-gray-100">
        <div className="relative w-full bg-black">
          <img src="/src/assets/Phase2.png" alt="" className="blur-[3px] w-full object-cover max-h-[60vh]" />
          <div className="absolute inset-0 flex items-center justify-center">
            <h1 className="text-white text-5xl sm:text-7xl md:text-[100px] font-bold [text-shadow:4px_4px_2px_rgba(0,0,0,1)] text-center px-4" style={{ fontFamily: "SF Pro" }}>
              PG CULT
            </h1>
          </div>
        </div>

        <div className="w-full my-4 justify-center flex">
          <h2 className="bg-gray-100 text-gray-900 text-3xl sm:text-4xl md:text-6xl font-bold text-center w-fit py-3 px-8 rounded-xl" style={{ fontFamily: "SF Pro" }}>
            Events
          </h2>
        </div>

        <div className="flex flex-col md:flex-row my-4 mb-10 gap-8 px-4 md:px-6">
          <Carousel images={informals} />
          <Carousel images={phase1} />
          <Carousel images={phase2} />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;