"use client";
import {cn }from "@/lib/utils"
import { BackgroundGradient } from "@/components/ui/background-gradient";
import { Button } from "@/components/ui/moving-border";

function page() {
  return (
     <div className=" relative min-h-screen pt-32 px-6 antialiased  bg-gradient-to-b
     from-[#E0E7D7]   to-[#bad596] ">
       <div   className={cn(
          "absolute inset-0 z-0",
          "[background-size:40px_40px]",
          "[background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
          "dark:[background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]",
        )}
      />
      <div className="relative z-10 flex justify-center">

      
      <BackgroundGradient className="rounded-[22px] p-1 max-w-lg w-full">
        {/* <form
          action="https://formspree.io/f/mojapjab"  
          method="POST"
          className="bg-white rounded-[20px] p-8 space-y-6"
          onSubmit={() => alert("Message sent!")}
        > */}
        <div className="bg-[#E0E7D7] rounded-[20px] p-8 space-y-6">
          <h1 className="text-3xl font-bold text-center text-[#05250B]">
            Contact Us
          </h1>

          <input
            type="text"
            placeholder="Your Name"
            className="w-full text-black p-3 border rounded-lg focus:outline-none focus:border-transparent focus:ring-2 focus:ring-[#bad596]" required
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full text-black p-3 border rounded-lg focus:outline-none focus:border-transparent focus:ring-2 focus:ring-[#bad596]" required
          />

          <textarea
            placeholder="Your Message"
            rows={5}
            className="w-full text-black p-3 border rounded-lg focus:outline-none focus:border-transparent focus:ring-2 focus:ring-[#bad596]
            "
          />

                   <div className="flex justify-center">
                   <Button
                    borderRadius="1.75rem"
                    className="bg-[#bad596] text-[#05250B] border-xl  justify-center border-[#05250B]"
                    >
                   Send Message
                    </Button>
                   </div>
                
        </div>
      
      </BackgroundGradient>
      </div>
    </div>
  )
}

export default page
