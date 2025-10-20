export default function IntroSection() {
  return (
    <section 
      id="home" 
      className="flex flex-col items-center justify-center min-h-screen bg-black text-white p-8"
    >
      <h1 className="text-4xl md:text-6xl font-bold text-center mb-4">
        Halo! Saya Fabio Francisco
      </h1>
      
      <p className="text-lg md:text-2xl text-gray-300 text-center mb-8">
        Mahasiswa Teknik Informatika yang sedang mempelajari front-end development.
      </p>
      
      <a
        href="#projects"
        className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 px-6 rounded-lg text-lg transition-colors"
      >
        Lihat Proyek Saya
      </a>
    </section>
  );
}