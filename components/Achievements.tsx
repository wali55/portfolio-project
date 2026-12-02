import Image from "next/image"

const Achievements = () => {
  return (
    <div id="achievements" className="mx-auto mt-60 max-w-6xl px-6">
      <h1 className="text-center text-4xl font-bold text-neutral-900">
        Achievements
      </h1>

      
      <ul className="mt-10 flex w-full flex-col gap-6">
        
          <li className="mt-1 font-medium">1. Created and published 270+ AI-generated Reel videos.</li>
          <li className="mt-1 font-medium">2. Developed and managed creative content across four Facebook pages.</li>
          <li className="mt-1 font-medium">3. Built an audience of approximately 900 combined followers across the four pages.</li>
          <li className="mt-1 font-medium">4. Produced AI-generated animation, nostalgia, drama, and wildlife encounter content.</li>
          <li className="mt-1 font-medium">5. Created AI-generated advertising videos and film trailer concepts.</li>
          <li className="mt-1 font-medium">6. Explored multiple storytelling formats and visual production styles.</li>
       
      </ul>

    </div>
  )
}

export default Achievements
