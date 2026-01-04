'use client'
import { InfiniteMovingCards } from "./ui/infinite-moving-cards";
import {cn }from "@/lib/utils"
const plantTestimonials = [
  {
    quote:
      "I genuinely never thought I could keep plants alive, but these made the whole experience feel effortless. The plants arrived healthy and strong, and over time my space started to feel calmer, brighter, and actually alive. It didn’t just improve my room — it improved how I feel in it.",
    name: "Levi Ackerman",
    title: "Indoor Plant Owner",
  },
  {
    quote:
      "The quality of the plants is unreal. Every leaf looked fresh, full, and clearly cared for long before it reached my home. Within just a few days, my space felt warmer and more intentional, like it finally had character instead of just furniture.",
    name: "Erwin Smith",
    title: "Home Decor Enthusiast",
  },
  {
    quote:
      "Every plant arrived thriving — no broken stems, no dryness, no signs of stress. It honestly felt like unboxing something living rather than a regular product. That level of care made me feel confident as a first-time plant parent.",
    name: "Nanami Kento",
    title: "First-Time Plant Parent",
  },
  {
    quote:
      "I love how these plants are both low-maintenance and beautiful. They don’t demand constant attention, yet they completely elevate the space. It’s perfect for someone who wants greenery and calm without the pressure of getting everything right.",
    name: "Meow Meow",
    title: "Apartment Resident",
  },
  {
    quote:
      "Adding these plants completely changed the mood of my workspace. The environment feels more peaceful, more focused, and somehow warmer. It’s easier to stay present and productive when there’s a bit of nature around you.",
    name: "Tomioka Giyuu",
    title: "Remote Worker",
  },
];



function Testimonials() {
  return (
    <div>
        
    
         <div className="h-[40rem] rounded-md flex flex-col antialiased   bg-gradient-to-b
                  from-[#bad596] to-[#E0E7D7]  items-center justify-center relative overflow-hidden">
                      <div
        className={cn(
          "absolute inset-0",
          "[background-size:40px_40px]",
          "[background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
          "dark:[background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]",
        )}
      />
      <InfiniteMovingCards
        items={plantTestimonials}
        direction="right"
        speed="slow"
      />
    </div>
    </div>
 
  )
}

export default Testimonials