"use client";
import { WorkCard } from "./WorkCard"; // Make sure this path is correct

// Dummy data with more descriptive content to match the image visually
const works = [
  // Row Spans are used to mimic the irregular masonry height

  // You need to adjust the number of rows in the grid parent accordingly

  {
    id: 1,
    url: "https://plus.unsplash.com/premium_photo-1682086495115-624636cec194?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvamVjdCUyMGRvbmV8ZW58MHx8MHx8fDA%3D",
    span: "row-span-2",
  }, // Tall card (e.g., "Build Your Own Gift Pack")

  {
    id: 2,
    url: "https://images.unsplash.com/file-1715651741414-859baba4300dimage?w=416&dpr=2&auto=format&fit=crop&q=60",
    span: "row-span-1",
  }, // Standard card

  {
    id: 3,
    url: "https://images.unsplash.com/photo-1754548930574-6a995e5eb5a7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cHJvamVjdCUyMGRvbmV8ZW58MHx8MHx8fDA%3D",
    span: "row-span-1",
  }, // Standard card (e.g., "Cloud Data Partner")

  {
    id: 4,
    url: "https://plus.unsplash.com/premium_photo-1682597000300-74d6ad660596?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cHJvamVjdCUyMGRvbmV8ZW58MHx8MHx8fDA%3D",
    span: "row-span-2",
  }, // Tall card (e.g., "The Subject Home")

  {
    id: 5,
    url: "https://images.unsplash.com/photo-1649605659485-93b61ede8019?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cHJvamVjdCUyMGRvbmV8ZW58MHx8MHx8fDA%3D",
    span: "row-span-1",
  }, // Standard card (e.g., "Cyberpunk")

  {
    id: 6,
    url: "https://images.unsplash.com/photo-1694503463012-e0e67dd2e5ae?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHByb2plY3QlMjBkb25lfGVufDB8fDB8fHww",
    span: "row-span-3",
  }, // Extra Tall Card (e.g., Left side NFT scroll)

  {
    id: 7,
    url: "https://images.unsplash.com/photo-1699135187444-936feb8614d3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHByb2plY3QlMjBkb25lfGVufDB8fDB8fHww",
    span: "row-span-2",
  }, // Mid-height card (e.g., Center "Agency" with services)

  {
    id: 8,
    url: "https://images.unsplash.com/photo-1515575550379-b923bc71669b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHByb2plY3QlMjBkb25lfGVufDB8fDB8fHww",
    span: "row-span-2",
  }, // Mid-height card (e.g., Center "Hot Trending" with artists)

  {
    id: 9,
    url: "https://images.unsplash.com/photo-1559989582-d13bd5f6c2bc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHByb2plY3QlMjBkb25lfGVufDB8fDB8fHww",
    span: "row-span-3",
  }, // Extra Tall Card (e.g., Right side crypto screen) // Bottom Row

  {
    id: 10,
    url: "https://images.unsplash.com/photo-1515575550379-b923bc71669b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHByb2plY3QlMjBkb25lfGVufDB8fDB8fHww",
    span: "row-span-1",
  }, // Standard card (e.g., Football team)

  {
    id: 11,
    url: "https://images.unsplash.com/photo-1515575550379-b923bc71669b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHByb2plY3QlMjBkb25lfGVufDB8fDB8fHww",
    span: "row-span-1",
  }, // Standard card (e.g., Healthcare)

  {
    id: 12,
    url: "https://images.unsplash.com/photo-1515575550379-b923bc71669b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHByb2plY3QlMjBkb25lfGVufDB8fDB8fHww",
    span: "row-span-1",
  }, // Standard card (e.g., Finance experts)

  {
    id: 13,
    url: "https://images.unsplash.com/photo-1559989582-d13bd5f6c2bc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHByb2plY3QlMjBkb25lfGVufDB8fDB8fHww",
    span: "row-span-1",
  }, // Standard card (e.g., Basketball)

  {
    id: 14,
    url: "https://images.unsplash.com/photo-1559989582-d13bd5f6c2bc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHByb2plY3QlMjBkb25lfGVufDB8fDB8fHww",
    span: "row-span-1",
  }, // Standard card (e.g., Evolution Mining)
];

export function WorksSection() {
  return (
    <div className="bg-[#120D1A] py-16 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto mb-12 flex flex-col md:flex-row justify-between items-start md:items-end">
        <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4 md:mb-0">
          Our Latest Works
        </h2>
        <p className="text-sm text-gray-400 max-w-sm">
          Based on the description of Metro Solver and the image provided, here
          is a 6-step process that Metro Solver uses to scale a customer's
          business.
        </p>
      </div>

      {/* The Grid Container for the masonry layout */}
      <div
        className="max-w-7xl mx-auto grid 
                   grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 
                   auto-rows-[minmax(150px,auto)] sm:auto-rows-[minmax(180px,auto)] lg:auto-rows-[minmax(200px,auto)] 
                   gap-4 sm:gap-6"
      >
        {works.map((work) => (
          <WorkCard
            key={work.id}
            id={work.id}
            imageUrl={work.url}
            alt={work.alt || `Project ${work.id}`}
            className={work.span}
            title={work.title}
            category={work.category}
            // You can add specific overlayContent for complex cards here if needed
          />
        ))}
      </div>
    </div>
  );
}
