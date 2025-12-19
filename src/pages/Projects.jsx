import ProjectCard from "../components/ProjectCard";

const projectsData = [
  {
    id: 1,
    image: `${import.meta.env.BASE_URL}hackaton.jpeg`,
    title: "Best Technical Mini Hackathon",
    description:
      "Meraih penghargaan Best Technical di Mini Hackathon yang diadakan, menunjukkan kemampuan teknis dan problem-solving yang baik.",
    link: "https://www.instagram.com/p/DRqzqNgEcSs/?igsh=YTN5eGFzanc1c3cw",
    delay: 0,
  },
  {
    id: 2,
    image: `${import.meta.env.BASE_URL}si-uad.jpg`,
    title: "Sistem Informasi UAD",
    description:
      "Belajar teknologi, bisnis, data, dan pengembangan sistem yang mempersiapkan untuk karir di dunia digital.",
    link: "https://is.uad.ac.id/",
    delay: 200,
  },
  {
    id: 3,
    image: `${import.meta.env.BASE_URL}fitalks.jpg`,
    title: "Panitia FiTalks",
    description:
      "Belajar teamwork, komunikasi, dan manajemen acara melalui pengalaman mengorganisir event kampus.",
    link: "https://is.uad.ac.id/fi-talk-2025-ai-experience-forum-exploring-ai-through-lived-experience/",
    delay: 400,
  },
];

export default function Projects() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="max-w-6xl mx-auto px-6 py-16">

        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mt-6 mb-4">
            Portofolio{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Pengalaman
            </span>
          </h1>

          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Berikut adalah beberapa pengalaman dan aktivitas yang telah saya
            jalani selama berkuliah
          </p>
        </div>

        {/* Projects */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {projectsData.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-center text-white shadow-2xl">
          <h2 className="text-3xl font-bold mb-4">
            Tertarik Berkolaborasi?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Mari berdiskusi tentang proyek atau ide yang menarik
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-white text-blue-600 font-bold rounded-xl hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          >
            Hubungi Saya Sekarang
          </a>
        </div>

      </div>
    </main>
  );
}
