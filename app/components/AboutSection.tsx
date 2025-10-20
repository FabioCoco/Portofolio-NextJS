import Image from 'next/image';

export default function AboutSection() {
  return (
    <section id="about" className="flex justify-center items-center min-h-screen bg-black text-white p-8 md:p-16">
      <div className="container mx-auto flex flex-col md:flex-row items-center gap-12">
        
        <div className="w-64 h-64 md:w-96 md:h-96 relative flex-shrink-0">
          <Image
            src="/profile.jpg" 
            alt="Foto Profil Fabio Francisco"
            layout="fill"
            objectFit="cover"
            className="rounded-full shadow-lg shadow-yellow-400/30"
          />
        </div>
        
        <div className="flex-grow text-center md:text-left">
          <h2 className="text-4xl font-bold text-yellow-400 mb-6">Tentang Saya</h2>
          <p className="text-lg text-gray-300 mb-4">
            Halo! Saya seorang mahasiswa Teknik Informatika semester 3 yang memiliki
            ketertarikan besar pada pengembangan web, khususnya di bagian Front-End.
          </p>
          <p className="text-lg text-gray-300 mb-6">
            Saat ini saya sedang mendalami React, Next.js, dan Tailwind CSS untuk 
            membangun aplikasi web yang interaktif dan responsif.
          </p>
          <a
            href="/cv.pdf" 
            target="_blank"
            className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 px-6 rounded-lg text-lg transition-colors"
          >
            Download CV
          </a>
        </div>
        
      </div>
    </section>
  );
}