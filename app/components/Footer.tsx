export default function Footer() {
  return (
    <footer className="w-full bg-gray-950 text-gray-400 p-8 text-center">
      <p>
        © {new Date().getFullYear()} Fabio Francisco. Dibuat dengan Next.js & Tailwind CSS.
      </p>
      <div className="flex justify-center space-x-4 mt-4">
        <a href="https://github.com/FabioCoco" target="_blank" className="hover:text-yellow-400">GitHub</a>
        <a href="https://www.linkedin.com/in/fabio-francisco-49454029a/" target="_blank" className="hover:text-yellow-400">LinkedIn</a>
      </div>
    </footer>
  );
}