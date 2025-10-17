export default function Projects() {
  return (
    <div className="p-8 max-w-5xl mx-auto space-y-12">
      <section>
        <h3 className="text-3xl font-semibold mb-6">Portfolio</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "Amazon Scraper", img: "/assets/p1.jpg" },
            { title: "Stock Exchange Tracker", img: "/assets/p2.jpg" },
            { title: "Data Structures Visualizer", img: "/assets/p3.jpg" },
          ].map((proj) => (
            <div key={proj.title} className="bg-gray-800 rounded-lg overflow-hidden hover:scale-105 transition">
              <img src={proj.img} alt={proj.title} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h4 className="text-lg font-bold">{proj.title}</h4>
                <p className="text-sm text-gray-400">Short description of this project.</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3 className="text-3xl font-semibold mb-6">Experience</h3>
        <div className="space-y-8">
          <div>
            <h4 className="font-bold text-yellow-400">2024 — Front-End Intern</h4>
            <p className="text-gray-400">Worked on UI components using React and Tailwind, improving performance and design consistency.</p>
          </div>
          <div>
            <h4 className="font-bold text-yellow-400">2023 — Web Developer</h4>
            <p className="text-gray-400">Developed a stock information app integrating REST APIs for live data visualization.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
