// 'use client' if you plan to add interactivity later (e.g., modals, hover effects)
import Image from 'next/image'; // Assuming Next.js Image component for optimization
import { ExternalLink } from 'lucide-react'; // Example icon for an external link

interface WorkCardProps {
  id: number;
  imageUrl: string;
  alt: string;
  className?: string; // For grid span classes like 'row-span-2'
  title?: string; // Optional title for some cards
  description?: string; // Optional description for some cards
  category?: string; // Optional category text
  overlayContent?: React.ReactNode; // For rich, custom content overlays
}

export function WorkCard({ id, imageUrl, alt, className, title, description, category, overlayContent }: WorkCardProps) {
  return (
    <div 
      className={`relative group overflow-hidden rounded-xl shadow-lg transition-all duration-300 ease-in-out
        hover:scale-[1.02] hover:shadow-xl
        ${className || ''} 
        `}
      style={{ 
        // Ensures cards fill their grid area vertically when using row-span
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'flex-end',
        // Optional: A subtle base background for cards before image loads
        background: 'linear-gradient(135deg, #2A1D3A, #1C1226)', 
      }}
    >
      {/* Background Image */}
      <Image
        src={imageUrl}
        alt={alt}
        layout="fill" // Ensures the image fills the parent div
        objectFit="cover" // Covers the area without distortion
        className="transition-transform duration-500 group-hover:scale-105"
      />

      {/* Overlay Content (for text, icons, etc.) */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent p-4 flex flex-col justify-end text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {overlayContent || (
          // Default simple overlay if no custom content is provided
          <>
            {category && <span className="text-xs font-medium text-purple-300 mb-1">{category}</span>}
            {title && <h3 className="text-lg font-semibold leading-tight">{title}</h3>}
            {description && <p className="text-sm text-gray-300 mt-1 line-clamp-2">{description}</p>}
            <ExternalLink className="w-5 h-5 mt-3 text-purple-400 opacity-75 group-hover:opacity-100" />
          </>
        )}
      </div>

      {/* Visually prominent content for specific cards (like the "BUILD YOUR OWN GIFT PACK" title or "3M+")
          This is typically part of the image itself, but we can simulate it if needed.
          For the image you provided, most text seems to be part of the screenshot, so a simple
          hover overlay is a good default. */}

    </div>
  );
}