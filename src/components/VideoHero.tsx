'use client'
import { PlayCircle } from "lucide-react";

export function VideoHero() {
  return (
    <div className="relative w-full overflow-hidden bg-gray-900 pt-16 pb-12">
      <div className="mx-auto max-w-4xl px-4">
        {/* Aspect Ratio Box (16:9 for video) */}
        <div className="relative pt-[56.25%] rounded-lg overflow-hidden shadow-2xl">
          {/* Video Placeholder (Using a background image from the screenshot) */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('/path/to/your/video-thumbnail.jpg')",
              // You'll need to save the screenshot area as an image and use its path
            }}
          >
            {/* Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/30">
              <button
                aria-label="Play video"
                className="text-white hover:text-indigo-400 transition-colors"
              >
                <PlayCircle className="w-16 h-16 md:w-20 md:h-20" fill="white" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}