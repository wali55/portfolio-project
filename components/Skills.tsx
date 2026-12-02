import Image from "next/image"

const Skills = () => {
  return (
    <div id="skills" className="mx-auto mt-60 max-w-6xl px-6">
      <h1 className="text-center text-4xl font-bold text-neutral-900">
        Skills
      </h1>

      <h2 className="mt-10 text-xl font-semibold">AI Video Production</h2>
      <div className="mt-10 flex w-full flex-wrap items-center gap-10">
        <div className="flex flex-col items-center">
          <h3 className="mt-2 font-medium">AI-generated video creation</h3>
        </div>
        <div className="flex flex-col items-center">
          <h3 className="mt-2 font-medium">AI video prompt engineering</h3>
        </div>
        <div className="flex flex-col items-center">
          <h3 className="mt-2 font-medium">Scene development and sequencing</h3>
        </div>
        <div className="flex flex-col items-center">
          <h3 className="mt-2 font-medium">AI-assisted creative production</h3>
        </div>
        <div className="flex flex-col items-center">
          <h3 className="mt-2 font-medium">Cinematic visual concept development</h3>
        </div>
      </div>

      <h2 className="mt-10 text-xl font-semibold">Creative Development</h2>
      <div className="mt-10 flex w-full flex-wrap items-center gap-10">
        <div className="flex flex-col items-center">
          <h3 className="mt-2 font-medium">Story and concept development</h3>
        </div>
        <div className="flex flex-col items-center">
          <h3 className="mt-2 font-medium">Short-form video storytelling</h3>
        </div>
        <div className="flex flex-col items-center">
          <h3 className="mt-2 font-medium">Character and environment concepts</h3>
        </div>
        <div className="flex flex-col items-center">
          <h3 className="mt-2 font-medium">Animation concepts</h3>
        </div>
        <div className="flex flex-col items-center">
          <h3 className="mt-2 font-medium">Drama and cinematic storytelling</h3>
        </div>
      </div>

      <h2 className="mt-10 text-xl font-semibold">Digital Content</h2>
      <div className="mt-10 flex w-full flex-wrap items-center gap-10">
        <div className="flex flex-col items-center">
          <h3 className="mt-2 font-medium">Facebook Reels content creation</h3>
        </div>
        <div className="flex flex-col items-center">
          <h3 className="mt-2 font-medium">Social media video production</h3>
        </div>
        <div className="flex flex-col items-center">
          <h3 className="mt-2 font-medium">Content development across multiple genres</h3>
        </div>
        <div className="flex flex-col items-center">
          <h3 className="mt-2 font-medium">Creative experimentation</h3>
        </div>
        <div className="flex flex-col items-center">
          <h3 className="mt-2 font-medium">Advertising and promotional video concepts</h3>
        </div>
      </div>
    </div>
  )
}

export default Skills
