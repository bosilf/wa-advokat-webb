import Link from "next/link"


const Header = () => {
  return (
    <nav className="py-6 px-8 flex justify-center gap-8 border-b">
      <Link href="/" className="font-bold">Hem</Link>
      <Link href="/medarbetare" className="hover:text-blue-600">Medarbetare</Link>
      <Link href="/arbetsomraden" className="hover:text-blue-600">Arbetsområden</Link>
      <Link href="/juridikkurser" className="hover:text-blue-600">Utbildning</Link>
    </nav>
  )
}

export default Header