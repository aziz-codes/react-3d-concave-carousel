import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper";

// Import required Swiper styles (keep minimal and version-compatible)
import "swiper/css";
import "swiper/css/autoplay";

export default function Slider() {
  const autoplay = { delay: 2200, disableOnInteraction: false };

  return (
    <Swiper
      spaceBetween={10}
      slidesPerView={6}
      modules={[Autoplay]}
      autoplay={autoplay}
      onSlideChange={() => console.log("slide change")}
      onSwiper={(swiper) => console.log(swiper)}
    >
      {Array.from({ length: 20 }).map((_, index) => (
        <SwiperSlide key={index}>
          <img
            alt={`Random sample ${index}`}
            src={`https://picsum.photos/seed/picsum${index}/300`}
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
