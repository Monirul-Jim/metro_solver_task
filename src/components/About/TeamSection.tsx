import { Send, Check, Linkedin, Facebook, Instagram, Twitter, Youtube, X } from 'lucide-react';

// --- Sub-Components ---

// 1. Team Member Card
interface Agent {
  id: number;
  name: string;
  role: string;
  category: string;
  imageUrl: string;
}

const DUMMY_AGENTS: Agent[] = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  name: "Ayesha Siddiqah",
  role: i % 4 === 0 ? "Co-founder, Leader" : "Creative Lead",
  category: ['Agency', 'Creative', 'Leadership', 'Growth Marketing'][i % 4],
  imageUrl: "/path/to/agent-image.jpg" // Replace with a common placeholder image path
}));

const AgentCard = ({ agent }: { agent: Agent }) => (
  <div className="relative w-full aspect-square rounded-xl overflow-hidden group transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl">
    {/* Image Container (Replace with Next.js <Image />) */}
    <div
      className="w-full h-full bg-cover bg-center"
      style={{ backgroundImage: `url(${agent.imageUrl})`, backgroundColor: '#4f46e5' }}
    >
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent p-4 flex flex-col justify-end">
            <h4 className="text-lg font-semibold text-white">{agent.name}</h4>
            <p className="text-sm text-gray-300">{agent.role}</p>
        </div>
        
        {/* Checkmark Icon */}
        <div className="absolute bottom-4 right-4 p-1 bg-green-500 rounded-full">
            <Check className="w-4 h-4 text-white" />
        </div>
    </div>
  </div>
);

// 2. Filter Button
const FilterButton = ({ label, isActive }: { label: string, isActive: boolean }) => (
    <button className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-300 ${
        isActive
        ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/50'
        : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
    }`}>
        {label}
    </button>
);

// 3. Social Media Icon (Recreating the bottom-left block)
const SocialIcon = ({ Icon, href }: { Icon: React.ElementType, href: string }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="p-2 border border-gray-700 rounded-lg text-gray-400 hover:text-white hover:border-purple-500 transition-colors">
        <Icon className="w-5 h-5" />
    </a>
);

// --- Main Component ---

export default function TeamSection() {
  const activeCategory = 'All'; // State management would handle this in a real app

  return (
    <section className="py-20 px-4 sm:px-8 lg:px-12 xl:px-20 bg-gray-900 overflow-hidden"
      style={{
        // Consistent dark background with deep purple tone
        background: 'radial-gradient(at 50% 0%, #1a0833 0%, #0c021a 70%)',
      }}
    >
      <div className="max-w-7xl mx-auto">
        
        {/* --- Agents Section --- */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-8">
            Meet Our Agents
          </h2>

          {/* Filter Bar */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            <FilterButton label="All" isActive={activeCategory === 'All'} />
            <FilterButton label="Agency" isActive={activeCategory === 'Agency'} />
            <FilterButton label="Creative" isActive={activeCategory === 'Creative'} />
            <FilterButton label="Leadership" isActive={activeCategory === 'Leadership'} />
            <FilterButton label="Growth Marketing" isActive={activeCategory === 'Growth Marketing'} />
            <FilterButton label="Technology" isActive={activeCategory === 'Technology'} />
          </div>

          {/* Agents Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {DUMMY_AGENTS.map(agent => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>
          
          {/* View More Button */}
          <div className="mt-12">
            <button className="flex items-center justify-center mx-auto px-8 py-3 rounded-lg font-semibold text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-300 shadow-lg shadow-purple-500/50">
              View More
            </button>
          </div>
        </div>

        {/* --- Contact Form Section --- */}
        <div className="mt-20 pt-16 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Left Block: Call to Action and Socials */}
          <div className="p-8 rounded-xl bg-gray-900/40 border border-white/10 flex flex-col justify-between">
            <div className="space-y-6">
                {/* Placeholder Logo (using a styled div) */}
                <div className="w-12 h-12 border-4 border-purple-500 rounded-full flex items-center justify-center text-xl font-black text-purple-500">
                    M
                </div>

                <h3 className="text-4xl font-bold text-white">
                    Still Have <br />
                    A Questions?
                </h3>
            </div>
            
            {/* Social Media Icons */}
            <div className="flex space-x-3 mt-10 lg:mt-0">
                <SocialIcon Icon={Linkedin} href="#" />
                <SocialIcon Icon={Facebook} href="#" />
                <SocialIcon Icon={Instagram} href="#" />
                <SocialIcon Icon={X} href="#" /> {/* Using X for the Twitter logo */}
                <SocialIcon Icon={Youtube} href="#" />
            </div>
          </div>

          {/* Right Block: Form */}
          <form className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Name"
                className="w-full p-3 rounded-lg bg-transparent border border-gray-700 text-white placeholder-gray-400 focus:border-purple-500 focus:ring-purple-500"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full p-3 rounded-lg bg-transparent border border-gray-700 text-white placeholder-gray-400 focus:border-purple-500 focus:ring-purple-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Enter your number..."
                className="w-full p-3 rounded-lg bg-transparent border border-gray-700 text-white placeholder-gray-400 focus:border-purple-500 focus:ring-purple-500"
              />
              <select
                className="w-full p-3 rounded-lg bg-transparent border border-gray-700 text-gray-400 focus:border-purple-500 focus:ring-purple-500 appearance-none"
              >
                <option value="" disabled>Choose a service</option>
                <option value="support" className="text-gray-900">Support</option>
                <option value="sales" className="text-gray-900">Sales</option>
              </select>
            </div>
            
            <textarea
              placeholder="Message goes in here..."
              rows={5}
              className="w-full p-3 rounded-lg bg-transparent border border-gray-700 text-white placeholder-gray-400 focus:border-purple-500 focus:ring-purple-500 resize-none"
            ></textarea>
            
            {/* Submit Button */}
            <button
              type="submit"
              className="w-full flex items-center justify-center space-x-2 px-6 py-3 rounded-lg font-semibold text-white bg-purple-600 hover:bg-purple-700 transition-colors duration-300 shadow-lg shadow-purple-500/50"
            >
              <Send className="w-5 h-5" />
              <span>Send Message</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}