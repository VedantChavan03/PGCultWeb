import { useState } from "react";

export default function Carousel({ images }) {
    const [current, setCurrent] = useState(0);

    const nextSlide = () => setCurrent((prev) => (prev + 1) % images.length);
    const prevSlide = () => setCurrent((prev) => (prev - 1 + images.length) % images.length);

    return (
        <div className="relative w-full max-w-sm sm:max-w-md mx-auto">
            <div className="overflow-hidden rounded-3xl shadow-2xl">
                <div
                    className="flex transition-transform duration-700 ease-in-out"
                    style={{ transform: `translateX(-${current * 100}%)` }}
                >
                    {images.map((image, index) => (
                        <img
                            key={index}
                            src={image}
                            alt=""
                            className="w-full flex-shrink-0 aspect-[4/5] object-cover"
                        />
                    ))}
                </div>
            </div>

            <button
                onClick={prevSlide}
                className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white w-10 h-10 rounded-full shadow-lg text-xl font-bold"
            >
                ‹
            </button>
            <button
                onClick={nextSlide}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white w-10 h-10 rounded-full shadow-lg text-xl font-bold"
            >
                ›
            </button>

            <div className="flex justify-center gap-2 mt-4">
                {images.map((_, index) => (
                    <div
                        key={index}
                        className={`h-2 w-2 rounded-full transition-all ${current === index ? "bg-blue-600 w-6" : "bg-gray-300"}`}
                    />
                ))}
            </div>
        </div>
    );
}