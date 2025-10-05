import { Star, Plus } from 'lucide-react';

// Assuming you are using a standard Shadcn/ui Button component or a custom one.
// For this example, I'll use a simple div styled as a button.
const CustomButton = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <button
    className={`flex items-center justify-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${className}`}
  >
    {children}
  </button>
);

// Stat component for the numbers at the bottom
const StatBlock = ({ number, label }: { number: string, label: string }) => (
  <div className="flex flex-col items-center justify-center p-8 sm:p-12 text-center bg-transparent border border-white/10 backdrop-blur-sm shadow-xl rounded-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:border-white/20">
    <div className="text-5xl sm:text-6xl font-extrabold text-white flex items-center mb-2">
      {number}
      <Plus className="w-8 h-8 text-orange-400 ml-1" />
    </div>
    <p className="text-xl sm:text-2xl font-medium text-gray-300">
      {label}
    </p>
  </div>
);

export default function LandingSection() {
  return (
    // Main Container with dark gradient background
    <section className="min-h-screen pt-20 pb-16 px-4 sm:px-8 lg:px-12 xl:px-20 bg-gray-900 overflow-hidden"
      style={{
        // A deep purple/blue gradient to mimic the original image's background
        background: 'radial-gradient(at 0% 0%, #1e0a3f 0%, #0c021a 70%)',
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Top Section: Text and Image */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center justify-between mb-20">
          
          {/* Left: Text Content */}
          <div className="flex-1 max-w-xl lg:max-w-2xl text-white">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Unveiling the Essence <br />
              Of Our <span className="text-purple-400">Metro Solver</span>
            </h1>
            
            <p className="text-base sm:text-lg text-gray-300 mb-4">
              Welcome to **Metro Solver**, where creativity meets strategy, and brands come to life. We are not just a branding agency; we are architects of identity, storytellers of success, and partners in your journey. Metro Solver is a hub of innovative minds, passionate about turning concepts into captivating brand experiences.
            </p>
            
            <p className="text-base sm:text-lg text-gray-300 mb-8">
              At Path our overarching goal is to redefine industry standards by providing a dynamic and adaptive HR and CRM SaaS platform. We aim to empower businesses of all sizes to optimise their operations, foster employee growth, and cultivate enduring customer relationships.
            </p>
            
            {/* Call to Action Button */}
            <CustomButton className="bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-500/50">
              <Star className="w-5 h-5 fill-white" />
              <span>Book Now</span>
            </CustomButton>
          </div>
          
          {/* Right: Image Container */}
          <div className="flex-1 w-full lg:w-auto relative">
            {/* NOTE: You would replace this `div` with a Next.js `<Image />` component.
              For simplicity and to avoid relying on a specific image source, I'm using a placeholder styled to match the container.
            */}
            <div
              className="w-full h-80 sm:h-[400px] lg:h-[500px] rounded-xl shadow-2xl"
              style={{
                backgroundImage: `url(https://images.unsplash.com/photo-1568992688065-536aad8a12f6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8bWVldGluZ3xlbnwwfHwwfHx8MA%3D%3D)`, // Replace with your image path
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundColor: '#1f1a30' // Placeholder color
              }}
              aria-label="Four team members collaborating around a computer screen"
            >
              {/* If you use a real image, the inner div is not needed */}
            </div>
          </div>
        </div>

        {/* --- */}

        {/* Bottom Section: Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8 pt-12">
          <StatBlock number="150" label="Current Clients" />
          <StatBlock number="25k" label="Completed Projects" />
          <StatBlock number="90" label="Metro Solver Teams" />
        </div>
      </div>
    </section>
  );
}