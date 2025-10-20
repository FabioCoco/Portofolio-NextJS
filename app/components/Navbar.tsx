import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed w-full top-0 bg-black bg-opacity-80 backdrop-blur-sm text-white p-4 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-yellow-400">
         Fabio Francisco
        </Link>
        <div className="space-x-4">
          <Link href="#about" className="hover:text-yellow-300">About</Link>
          <Link href="#projects" className="hover:text-yellow-300">Projects</Link>
        </div>
      </div>
    </nav>
  );
}