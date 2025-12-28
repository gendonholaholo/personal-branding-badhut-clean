import Link from "next/link"

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 mix-blend-difference py-8 px-6 md:px-12 flex justify-between items-start">
      <div className="flex flex-col">
        <span className="text-xl font-bold tracking-tighter uppercase">Professional Name</span>
        <span className="text-xs opacity-60 uppercase tracking-widest">Videographer & Editor</span>
      </div>
      <div className="flex gap-8 text-xs uppercase tracking-widest font-medium">
        <Link href="#work" className="hover:opacity-60 transition-opacity underline-offset-4 hover:underline">
          Work
        </Link>
        <Link href="#about" className="hover:opacity-60 transition-opacity underline-offset-4 hover:underline">
          About
        </Link>
        <Link href="#contact" className="hover:opacity-60 transition-opacity underline-offset-4 hover:underline">
          Contact
        </Link>
      </div>
    </nav>
  )
}
