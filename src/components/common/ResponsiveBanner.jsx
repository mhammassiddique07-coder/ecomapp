function ResponsiveBanner({
  desktop,
  mobile,
  alt,
  className = "block h-auto w-full object-cover",
  pictureClassName = "block w-full",
  priority = false,
  ariaHidden,
}) {
  return (
    <picture className={pictureClassName} aria-hidden={ariaHidden}>
      {mobile && <source media="(max-width: 767px)" srcSet={mobile} />}
      <img
        src={desktop}
        alt={alt}
        className={className}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
      />
    </picture>
  );
}

export default ResponsiveBanner;
