declare module "*.css";
declare module "*.scss";
declare module "*.sass";

// Allow importing from 'swiper/css' et al when typings are not present
declare module "swiper/css";
declare module "swiper/css/autoplay";

// Provide a minimal declaration for runtime imports from 'swiper'.
// This prevents TypeScript errors when @types/swiper (older) is installed.
declare module "swiper" {
  const SwiperDefault: any;
  export const Autoplay: any;
  export default SwiperDefault;
}
