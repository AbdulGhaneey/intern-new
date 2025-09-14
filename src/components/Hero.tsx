"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { motion } from "framer-motion";

const slides = [
  {
    image: "/images/wan22.jpg",
    title: "WAN 2.2 Image generation",
    description:
      "Generate complex images with the brand new and powerful WAN 2.2 model. Exceptional prompt adherence and ultra-realistic textures.",
    button: "Try WAN 2.2",
  },
  {
    image: "/images/flux1.jpg",
    title: "Open Source",
    description:
      "We’re open-sourcing our FLUX1 Krea model. Download the weights, explore the report, or generate with it in Krea Image.",
    button: "Learn More",
  },
  {
    image: "/images/video-gen.jpg",
    title: "Video Generation",
    description:
      "Generate videos with Haiku, Pika, Runway, Luma, and more. Bring your ideas to life with advanced video models.",
    button: "Try Video",
  },
  {
    image: "/images/realtime.jpg",
    title: "Realtime Rendering",
    description:
      "Realtime AI rendering on a canvas. Instant feedback loops for creative workflows.",
    button: "Try Realtime",
  },
  {
    image: "/images/enhancer.jpg",
    title: "Image Enhancer",
    description:
      "Upscale or enhance images and videos up to 2K. Improve quality with a single click.",
    button: "Enhance Now",
  },
  {
    image: "/images/motion-transfer.jpg",
    title: "Motion Transfer",
    description:
      "Transfer motion to images and animate characters with ease using AI-powered tools.",
    button: "Try Motion Transfer",
  },
  {
    image: "/images/train.jpg",
    title: "Train Your Model",
    description:
      "Teach Krea to replicate your style, products, or characters. Custom AI training made simple.",
    button: "Start Training",
  },
];

export default function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center py-16 text-center overflow-hidden mt-16">
      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={32}
        slidesPerView={1}
        loop
        navigation
        pagination={{ clickable: true }}
        className="w-full max-w-4xl 
          [&_.swiper-pagination]:!bottom-[10px] 
          [&_.swiper-button-prev]:!w-8 [&_.swiper-button-prev]:!h-8 
          [&_.swiper-button-next]:!w-8 [&_.swiper-button-next]:!h-8
          [&_.swiper-button-prev::after]:!text-[16px] 
          [&_.swiper-button-next::after]:!text-[16px]"
      >
        {slides.map((slide, idx) => (
          <SwiperSlide key={idx}>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-background text-foreground border border-gray-200 dark:border-gray-700 rounded-2xl shadow-md overflow-hidden flex flex-col md:flex-row items-center transform transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full md:w-1/2 h-64 object-cover"
              />
              <div className="p-8 flex-1 flex flex-col justify-center items-start">
                <h2 className="text-3xl font-bold mb-4 text-foreground">
                  {slide.title}
                </h2>
                <p className="text-gray-600 mb-6">{slide.description}</p>
                <button className="px-6 py-3 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition">
                  {slide.button}
                </button>
              </div>
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
