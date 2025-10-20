export default function ProjectsSection() {
  return (
    <section id="projects" className="min-h-screen bg-black text-white p-8 md:p-16">
      <div className="container mx-auto">
        
        <h2 className="text-4xl font-bold text-center text-yellow-400 mb-12">
          Proyek Saya
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          <div className="bg-gray-900 rounded-lg shadow-lg min-h-[300px] 
                          border-2 border-dashed border-gray-700 
                          flex items-center justify-center">
            <p className="text-gray-500 text-lg">Proyek 1 (Soon)</p>
          </div>
          
          <div className="bg-gray-900 rounded-lg shadow-lg min-h-[300px] 
                          border-2 border-dashed border-gray-700 
                          flex items-center justify-center">
            <p className="text-gray-500 text-lg">Proyek 2 (Soon)</p>
          </div>
          
          <div className="bg-gray-900 rounded-lg shadow-lg min-h-[300px] 
                          border-2 border-dashed border-gray-700 
                          flex items-center justify-center">
            <p className="text-gray-500 text-lg">Proyek 3 (Soon)</p>
          </div>

        </div>
      </div>
    </section>
  );
}