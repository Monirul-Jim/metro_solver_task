import { ArrowRight } from 'lucide-react';

// A generic card component for the text blocks
const TextCard = ({ title, content, isMission = false }: { title: string, content: React.ReactNode, isMission?: boolean }) => (
  <div className={`p-8 rounded-xl backdrop-blur-sm shadow-xl transition-all duration-300 ${isMission ? 'bg-purple-900/40 border border-purple-800' : 'bg-gray-900/60 border border-white/10'}`}>
    <h3 className="text-3xl font-bold text-white mb-4">
      {title}
    </h3>
    <div className="text-gray-300 text-lg space-y-3">
      {content}
    </div>
  </div>
);

// A component for the image containers
const ImageContainer = ({ alt, src }: { alt: string, src: string }) => (
  <div className="w-full h-80 md:h-full rounded-xl shadow-2xl overflow-hidden">
    {/* NOTE: Replace this div with a Next.js `<Image />` component for production. */}
    <div
      className="w-full h-full"
      style={{
        backgroundImage: `url('${src}')`, // Use your actual image path
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundColor: '#1f1a30' // Placeholder color
      }}
      aria-label={alt}
    />
  </div>
);

export default function AboutHero() {
  const image1 = 'https://plus.unsplash.com/premium_photo-1661778490723-371305b4fb06?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bWVldGluZ3xlbnwwfHwwfHx8MA%3D%3D'; // Replace with your first image path
  const image2 = 'https://images.unsplash.com/photo-1568992688065-536aad8a12f6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8bWVldGluZ3xlbnwwfHwwfHx8MA%3D%3D'; // Replace with your second image path

  return (
    // Main container with matching dark gradient background
    <section className="py-20 px-4 sm:px-8 lg:px-12 xl:px-20 bg-gray-900 overflow-hidden"
      style={{
        background: 'radial-gradient(at 50% 100%, #1e0a3f 0%, #0c021a 70%)',
      }}
    >
      <div className="max-w-7xl mx-auto space-y-20">

        {/* --- First Section (Image Left, Text Right) --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Image */}
          <div className="lg:order-1">
            <ImageContainer 
              alt="A group of team members analyzing data on multiple screens in an office."
              src={image1}
            />
          </div>

          {/* Right Column: Text Cards */}
          <div className="lg:order-2 space-y-10">
            <TextCard
              title="Metro Solver Mission"
              isMission={true} // Highlight the mission card
              content={
                <p>
                  Our mission is to cover all your digital needs by providing **innovative, comprehensive, and affordable solutions** that meet your specific requirements and exceed your expectations. We are dedicated to delivering top-quality services that empower businesses to succeed in a competitive digital landscape.
                </p>
              }
            />
            
            <TextCard
              title="Metro Solver Story"
              content={
                <>
                  <p>
                    In July 2023, a vision took shape that would redefine the landscape of digital services. This vision came from **Noyemul Karim**, the founder and director of Metro Solver. The story begins with Noyemul and his co-founder, Shazan Mahmud, who faced a significant challenge while trying to launch their first business in the UK. 
                  </p>
                  <p className="flex items-center text-purple-400 font-semibold cursor-pointer hover:underline">
                    Read More 
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </p>
                </>
              }
            />
          </div>
        </div>

        {/* --- Second Section (Text Left, Image Right) --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Text Cards */}
          <div className="space-y-10 lg:order-1">
            <TextCard
              title="Global Reach and Vision"
              content={
                <p>
                  Today, Metro Solver is striving to extend its services worldwide, aiming to meet all digital needs from logo creation and branding to **comprehensive marketing solutions**. The firm's dedicated team of over 100 employees across various sectors ensures continuous improvement in quality and customer satisfaction.
                </p>
              }
            />
            
            <TextCard
              title="Conclusion"
              content={
                <p>
                  Metro Solver's journey from a simple idea to a thriving digital services firm exemplifies resilience, innovation, and a steadfast commitment to solving customer problems. The company continues to evolve, driven by a talented team and visionary leadership, to provide **exceptional digital solutions globally**.
                </p>
              }
            />
          </div>

          {/* Right Column: Image */}
          <div className="lg:order-2">
            <ImageContainer 
              alt="A team of professionals collaborating around a large monitor with data visualization."
              src={image2}
            />
          </div>
        </div>
      </div>
    </section>
  );
}