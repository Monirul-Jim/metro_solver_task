'use client'
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Palette, 
  Code2, 
  Video, 
  Megaphone, 
  PenTool, 
  Search, 
  Box, 
  ShoppingCart, 
  Calculator, 
  Package, 
  Globe, 
  Shield,
  Users,
  MousePointer
} from "lucide-react";

const services = [
  {
    id: 1,
    icon: Palette,
    title: "Graphic Design",
    description: "We are constantly growing at designing and improving their way our experienced grows ensure very where finding the ideal homes &",
    highlighted: false
  },
  {
    id: 2,
    icon: Code2,
    title: "Web & Software Development",
    description: "We are constantly growing at designing and improving their way our experienced grows ensure very where finding the ideal homes &",
    highlighted: true
  },
  {
    id: 3,
    icon: Video,
    title: "Multimedia & Video Editing",
    description: "We are constantly growing at designing and improving their way our experienced grows ensure very where finding the ideal homes &",
    highlighted: false
  },
  {
    id: 4,
    icon: Megaphone,
    title: "Digital Marketing",
    description: "We are constantly growing at designing and improving their way our experienced grows ensure very where finding the ideal homes &",
    highlighted: false
  },
  {
    id: 5,
    icon: PenTool,
    title: "Creative Writing Solution",
    description: "We are constantly growing at designing and improving their way our experienced grows ensure very where finding the ideal homes &",
    highlighted: false
  },
  {
    id: 6,
    icon: Search,
    title: "SEO",
    description: "We are constantly growing at designing and improving their way our experienced grows ensure very where finding the ideal homes &",
    highlighted: false
  },
  {
    id: 7,
    icon: Box,
    title: "3D Animation & Visualization",
    description: "We are constantly growing at designing and improving their way our experienced grows ensure very where finding the ideal homes &",
    highlighted: false
  },
  {
    id: 8,
    icon: ShoppingCart,
    title: "E-Commerce Solution",
    description: "We are constantly growing at designing and improving their way our experienced grows ensure very where finding the ideal homes &",
    highlighted: false
  },
  {
    id: 9,
    icon: Calculator,
    title: "Accounting",
    description: "We are constantly growing at designing and improving their way our experienced grows ensure very where finding the ideal homes &",
    highlighted: false
  },
  {
    id: 10,
    icon: Package,
    title: "Special Combo",
    description: "We are constantly growing at designing and improving their way our experienced grows ensure very where finding the ideal homes &",
    highlighted: false
  },
  {
    id: 11,
    icon: Globe,
    title: "Premium Website",
    description: "We are constantly growing at designing and improving their way our experienced grows ensure very where finding the ideal homes &",
    highlighted: false
  },
  {
    id: 12,
    icon: Globe,
    title: "Premium Domains",
    description: "We are constantly growing at designing and improving their way our experienced grows ensure very where finding the ideal homes &",
    highlighted: false
  },
  {
    id: 13,
    icon: Shield,
    title: "Proxy",
    description: "We are constantly growing at designing and improving their way our experienced grows ensure very where finding the ideal homes &",
    highlighted: false
  },
  {
    id: 14,
    icon: Users,
    title: "Meet Mat. Ayra Siddika Meem (Academy)",
    description: "We are constantly growing at designing and improving their way our experienced grows ensure very where finding the ideal homes &",
    highlighted: false
  },
  {
    id: 15,
    icon: MousePointer,
    title: "",
    description: "We are constantly growing at designing and improving their way our experienced grows ensure very where finding the ideal homes &",
    highlighted: false
  }
];

export default function ServicesSection() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      <div className="container mx-auto px-6 py-16">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl mb-6 text-white">Our Services</h1>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Enter your personal and create something, where finding the ideal
            home is effortless and comfortable today with our assistance.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <Card 
                key={service.id}
                className={`p-6 bg-gradient-to-br transition-all duration-300 hover:scale-105 border ${
                  service.highlighted 
                    ? 'from-purple-800/50 to-purple-900/50 border-purple-500/50 shadow-purple-500/25 shadow-xl' 
                    : 'from-slate-800/50 to-slate-900/50 border-gray-700/50 hover:border-purple-500/30'
                }`}
              >
                <div className="flex flex-col h-full">
                  {/* Icon */}
                  <div className={`mb-4 p-3 rounded-lg w-fit ${
                    service.highlighted 
                      ? 'bg-purple-600/30' 
                      : 'bg-gray-700/30'
                  }`}>
                    <IconComponent className={`w-6 h-6 ${
                      service.highlighted 
                        ? 'text-purple-300' 
                        : 'text-gray-300'
                    }`} />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg mb-3 text-white">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-grow">
                    {service.description}
                  </p>

                  {/* Read More Link */}
                  <Button 
                    variant="link" 
                    className={`p-0 h-auto justify-start text-sm ${
                      service.highlighted 
                        ? 'text-purple-300 hover:text-purple-200' 
                        : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    Read More →
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}