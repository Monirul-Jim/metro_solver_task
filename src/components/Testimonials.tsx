'use client'
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

interface TestimonialCardProps {
  name: string;
  title: string;
  review: string;
  platform: "Google" | "Trustpilot";
  avatarUrl: string;
  rating: number;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({
  name,
  title,
  review,
  platform,
  avatarUrl,
  rating,
}) => (
  <div className="flex-shrink-0 w-full sm:w-[calc(33%-16px)] p-6 rounded-lg bg-[#1D1627] text-white shadow-2xl transition-all duration-300 hover:scale-[1.02]">
    <div className="flex items-center mb-4">
      <Avatar className="w-12 h-12 mr-3 border-2 border-indigo-400">
        <AvatarImage src={avatarUrl} alt={name} />
        <AvatarFallback>{name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
      </Avatar>
      <div>
        <div className="flex items-center">
          {[...Array(rating)].map((_, i) => (
            <Star key={i} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
          ))}
          {[...Array(5 - rating)].map((_, i) => (
            <Star key={i} className="w-4 h-4 text-gray-500" />
          ))}
        </div>
        <p className="text-lg font-bold">{name}</p>
        <p className="text-xs text-indigo-300">{title}</p>
      </div>
    </div>
    <p className="text-sm italic text-gray-300 line-clamp-4 mb-4">
      &quot;{review}&quot;
    </p>
    <div className="flex items-center text-xs font-semibold">
      <Star className="w-4 h-4 text-yellow-500 mr-1 fill-yellow-500" />
      <span className="text-gray-400">{platform}</span>
      <span className="ml-1 text-gray-500">· Reviews by people</span>
    </div>
  </div>
);

export function Testimonials() {
  const dummyReview = "A dummy review text to match the layout. The service was exceptional and their team delivered beyond my expectations. Highly recommend!";

  return (
    <div className="bg-[#120D1A] py-16 px-4">
      <h2 className="text-3xl font-extrabold text-white text-center mb-4">
        What People Say
      </h2>
      <p className="text-sm text-gray-400 text-center max-w-lg mx-auto mb-12">
        Based on the opinions of Metro Solver we have collected a few positive reviews
        <br />
        (5-Star review) that Metro Solver used to score a customer's business
      </p>

      {/* Testimonials Grid/Carousel */}
      <div className="max-w-6xl mx-auto flex overflow-x-auto justify-center gap-6 pb-4">
        {/* Note: In a real app, this would be a map of an array */}
        <TestimonialCard
          name="Katie Johnson"
          title="Founder of Strato"
          review={dummyReview}
          platform="Google"
          avatarUrl="/path/to/avatar1.png"
          rating={5}
        />
        <TestimonialCard
          name="Wadie Warner"
          title="Founder of Binson"
          review={dummyReview}
          platform="Trustpilot"
          avatarUrl="/path/to/avatar2.png"
          rating={5}
        />
        <TestimonialCard
          name="Jenny Wilson"
          title="Founder of Strato"
          review={dummyReview}
          platform="Google"
          avatarUrl="/path/to/avatar3.png"
          rating={4}
        />
      </div>

      {/* Carousel Navigation */}
      <div className="flex justify-center mt-8 space-x-4">
        <Button
          variant="outline"
          size="icon"
          className="rounded-full w-8 h-8 bg-transparent text-gray-400 border-gray-700 hover:bg-gray-800"
        >
          <ChevronLeft className="w-4 h-4" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="rounded-full w-8 h-8 bg-transparent text-gray-400 border-gray-700 hover:bg-gray-800"
        >
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}