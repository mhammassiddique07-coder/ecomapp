
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ResponsiveBanner from "./ResponsiveBanner.jsx";

const EMPTY_IMAGES = [];

function ImageSliderBanner({
  images = EMPTY_IMAGES,
  title,
  tagline = "Discover. Feel. Belong.",
  mobileTitle,
  compactMobileContent = false,
  buttonText = "Explore Collection",
  buttonTo = "/shop",
  interval = 3000,
  imageFit = "contain",
  fillViewport = false,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Move to the next image
  const nextSlide = () => {
    setCurrentIndex((previousIndex) =>
      (previousIndex + 1) % images.length
    );
  };

  // Move to the previous image
  const previousSlide = () => {
    setCurrentIndex((previousIndex) =>
      (previousIndex - 1 + images.length) % images.length
    );
  };

  // Automatically change images
  useEffect(() => {
    if (isPaused || images.length <= 1) {
      return;
    }

    const timer = setInterval(() => {
      setCurrentIndex((previousIndex) =>
        (previousIndex + 1) % images.length
      );
    }, interval);

    return () => clearInterval(timer);
  }, [images.length, interval, isPaused]);

  // Do not render if there are no images
  if (images.length === 0) {
    return null;
  }

  return (
    <section
      className={`hs-image-slider ${fillViewport ? "hs-image-slider--viewport" : ""}`}
      data-image-fit={imageFit}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsPaused(false);
        }
      }}
      aria-label={`${title || "HS Collection"} image banner`}
    >
      <div className="hs-image-slider__stage">
        {images.map((image, index) => (
          <ResponsiveBanner
            key={image.desktop}
            desktop={image.desktop}
            mobile={image.mobile}
            alt={`${title || "HS Collection"} campaign banner ${index + 1}`}
            ariaHidden={currentIndex !== index}
            pictureClassName="absolute inset-0 h-full w-full"
            className={`
              hs-image-slider__image absolute inset-0 h-full w-full
              ${imageFit === "cover" ? "object-cover object-top" : "object-contain"}
              transition-opacity duration-1000
              motion-reduce:transition-none
              ${currentIndex === index ? "opacity-100" : "opacity-0"}
            `}
            priority={index === 0}
          />
        ))}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-black/5 via-[#17382F]/20 to-[#09251D]/50 lg:via-[#17382F]/35 lg:to-[#09251D]/90"
        />

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={previousSlide}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full border border-white/40 bg-black/25 px-3 py-2 text-white transition hover:bg-black/60 sm:left-6"
            >
              &#10094;
            </button>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next image"
              className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full border border-white/40 bg-black/25 px-3 py-2 text-white transition hover:bg-black/60 sm:right-6"
            >
              &#10095;
            </button>
          </>
        )}

        {images.length > 1 && (
          <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2 sm:bottom-5">
            {images.map((image, index) => (
              <button
                key={image.desktop}
                type="button"
                onClick={() => setCurrentIndex(index)}
                aria-label={`Go to image ${index + 1}`}
                aria-current={currentIndex === index ? "true" : undefined}
                className={`
                  h-2 rounded-full transition-all duration-300
                  ${currentIndex === index ? "w-8 bg-[#C9A568]" : "w-2 bg-white/70 hover:bg-white"}
                `}
              />
            ))}
          </div>
        )}
      </div>

      <div className="hs-image-slider__copy">
        <p className={`${compactMobileContent ? "hidden sm:block" : ""} mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#E3C58D] sm:mb-3 sm:text-sm`}>
          HS Collection
        </p>

        <h1 className="hidden font-serif font-semibold leading-tight text-[#FFF8EF] lg:block lg:text-6xl xl:text-7xl">
          {title}
        </h1>
        <h1 className="font-serif text-2xl font-semibold leading-tight text-[#FFF8EF] sm:text-3xl lg:hidden">
          {mobileTitle || title}
        </h1>

        <p className={`${compactMobileContent ? "hidden sm:block" : ""} mt-2 font-serif text-base font-medium text-[#E3B765] sm:mt-4 sm:text-xl lg:text-2xl`}>
          {tagline}
        </p>

        <Link
          to={buttonTo}
          className="mt-4 inline-flex whitespace-nowrap items-center justify-center rounded-full border border-[#C9A568] bg-[#C9A568] px-5 py-2.5 font-serif text-sm font-semibold text-[#17382F] transition-all duration-300 hover:bg-transparent hover:text-[#FFF8EF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E3C58D] sm:mt-7 sm:px-9 sm:py-3.5"
        >
          {buttonText}
        </Link>
      </div>
    </section>
  );
}

export default ImageSliderBanner;
