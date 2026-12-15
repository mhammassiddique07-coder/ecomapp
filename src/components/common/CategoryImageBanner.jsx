import { FiArrowUpRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'

export default function CategoryImageBanner({
  title,
  image,
  to,
  variant = 'card',
}) {
  const sizeClasses =
    variant === 'wide'
      ? 'aspect-[1.5/1] min-h-60 px-4 py-6 sm:aspect-[2.8/1] sm:min-h-64 sm:px-8 lg:aspect-[3.2/1] lg:min-h-[25rem] lg:px-12'
      : 'aspect-[1.8/1] min-h-44 px-4 py-5 sm:aspect-[1.65/1] sm:min-h-52 sm:px-6 lg:min-h-60'

  return (
    <Link
      to={to}
      aria-label={`Explore ${title}`}
      className={`group relative isolate flex items-center justify-end overflow-hidden bg-[#09251D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#E3C58D] ${sizeClasses}`}
    >
      {image && (
        <img
          src={image}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 -z-20 h-full w-full object-contain"
        />
      )}
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-transparent via-[#09251D]/35 to-[#09251D]/90"
      />
      <span className="w-[58%] max-w-xs text-center sm:text-right">
        <span className="block font-serif text-lg font-semibold leading-tight text-[#FFF8EF] sm:text-xl lg:text-2xl">
          {title}
        </span>
        <span className="mt-1 block font-serif text-xs text-[#E3C58D] sm:text-sm">
          Discover. Feel. Belong.
        </span>
        <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#C9A568] bg-[#C9A568] px-3 py-1.5 text-[10px] font-semibold text-[#09251D] transition group-hover:bg-[#E3C58D] sm:mt-4 sm:px-4 sm:text-xs">
          Explore Collection <FiArrowUpRight aria-hidden="true" size={13} />
        </span>
      </span>
    </Link>
  )
}
