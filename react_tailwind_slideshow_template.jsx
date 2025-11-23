import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";

export default function App() {
  const slides = [
    { id: 1, img: "https://picsum.photos/800/400?1" },
    { id: 2, img: "https://picsum.photos/800/400?2" },
    { id: 3, img: "https://picsum.photos/800/400?3" },
  ];

  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);

  // Auto slide
  useEffect(() => {
    const timer = setInterval(next, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-green-100 to-green-300 flex flex-col items-center p-4">
      <h1 className="text-3xl font-bold mb-6 text-green-700">Slideshow + Floating Button + Theme</h1>

      {/* Slideshow */}
      <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl shadow-xl">
        <img
          src={slides[index].img}
          className="w-full h-60 object-cover transition-all duration-700"
        />

        {/* Buttons */}
        <button
          onClick={prev}
          className="absolute top-1/2 left-3 -translate-y-1/2 bg-white/70 p-2 rounded-full shadow hover:bg-white"
        >
          <ChevronLeft />
        </button>

        <button
          onClick={next}
          className="absolute top-1/2 right-3 -translate-y-1/2 bg-white/70 p-2 rounded-full shadow hover:bg-white"
        >
          <ChevronRight />
        </button>
      </div>

      {/* Floating Action Button */}
      <button
        className="fixed bottom-6 right-6 bg-green-600 hover:bg-green-700 text-white p-4 rounded-full shadow-2xl"
      >
        <Plus />
      </button>

      {/* Responsive message */}
      <p className="text-sm text-green-800 mt-6 opacity-70">Responsive đẹp cho điện thoại và desktop</p>
    </div>
  );
}