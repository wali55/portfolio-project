import Image from "next/image"
import Link from "next/link"

const FBPages = () => {
  return (
    <div id="fb_pages" className="mx-auto mt-60 max-w-6xl px-6">
      <h1 className="text-center text-4xl font-bold text-neutral-900">
        Facebook Pages
      </h1>

      
      <ul className="mt-10 flex w-full flex-col gap-6">
        
          <li className="mt-1 font-medium">1. World of Wali (AI-generated animation): <Link href={"https://www.facebook.com/profile.php?id=61594456185041"} target="_blank" className="underline text-blue-500">View</Link></li>
          <li className="mt-1 font-medium">2. Woke Up In America (AI-generated American nostalgia): <Link href={"https://www.facebook.com/profile.php?id=61594560886638"} target="_blank" className="underline text-blue-500">View</Link></li>
          <li className="mt-1 font-medium">3. One Scene Drama (AI-generated drama series): <Link href={"https://www.facebook.com/profile.php?id=61597069228923"} target="_blank" className="underline text-blue-500">View</Link></li>
          <li className="mt-1 font-medium">4. Wali - Mindset Engineering (AI-generated wild animal encounter): <Link href={"https://www.facebook.com/profile.php?id=61594478087172"} target="_blank" className="underline text-blue-500">View</Link></li>
       
      </ul>

    </div>
  )
}

export default FBPages
