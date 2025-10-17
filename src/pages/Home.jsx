export default function Home() {
  return (
    <div className="p-8 max-w-5xl mx-auto space-y-12">
      <section className="text-center">
        <h2 className="text-4xl font-bold mb-2">Hi, I'm Sarath Surya 👋</h2>
        <p className="text-gray-400">React Developer | Designer | CSE Student</p>
        <button className="mt-4 bg-yellow-500 text-black px-5 py-2 rounded-lg font-semibold hover:bg-yellow-400 transition">
          Contact Me
        </button>
      </section>

      <section>
        <h3 className="text-2xl font-semibold mb-4 border-b border-gray-700 pb-1">About Me</h3>
        <p className="text-gray-400">
          I'm a front-end developer passionate about creating interactive and visually appealing web experiences using React, Tailwind, and modern web tools.
        </p>
      </section>

      <section>
        <h3 className="text-2xl font-semibold mb-4 border-b border-gray-700 pb-1">My Skills</h3>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
          {["React", "JavaScript", "HTML", "CSS", "Node.js", "Git", "MongoDB", "Vite", "Tailwind", "AWS"].map((skill) => (
            <div key={skill} className="bg-gray-800 text-center p-4 rounded-lg hover:bg-gray-700">
              {skill}
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3 className="text-2xl font-semibold mb-4 border-b border-gray-700 pb-1">Contact</h3>
        <p>Email: <a href="mailto:sarath@example.com" className="text-yellow-400">sarath@example.com</a></p>
        <p>GitHub: <a href="https://github.com/your-github-username" target="_blank" className="text-yellow-400">github.com/your-github-username</a></p>
      </section>
    </div>
  );
}
