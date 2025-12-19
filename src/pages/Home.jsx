import { useState, useEffect } from "react";

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">

      <section className="max-w-6xl mx-auto px-6 py-28">
        <div className="flex flex-col md:flex-row items-center gap-16">

          <div
            className={`flex-1 flex justify-center transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-72 h-72 bg-blue-300 rounded-full blur-2xl opacity-60"></div>
              <div className="absolute -bottom-6 -right-6 w-72 h-72 bg-purple-300 rounded-full blur-2xl opacity-60"></div>

              <img
                src={`${import.meta.env.BASE_URL}profile.neil.jpg`}
                alt="Profil Neil"
                className="relative w-72 h-72 md:w-80 md:h-80 rounded-3xl object-cover shadow-2xl ring-4 ring-white hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>

          <div
            className={`flex-1 transition-all duration-1000 delay-200 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <span className="inline-block mb-5 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
              Selamat Datang 👋
            </span>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-5 leading-tight">
              Halo, Saya{" "}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Neil Melikah Fitri SUM
              </span>
            </h1>

            <p className="text-lg text-gray-600 leading-relaxed mb-10 max-w-xl">
              Mahasiswa{" "}
              <span className="font-semibold text-gray-800">
                Sistem Informasi
              </span>{" "}
              Universitas Ahmad Dahlan yang memiliki minat pada teknologi,
              bisnis, dan pengembangan sistem inovatif.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="/projects"
                className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:shadow-xl transition-all transform hover:-translate-y-1"
              >
                Lihat Portofolio
                <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </a>

              <a
                href="/contact"
                className="px-8 py-4 border-2 border-blue-600 text-blue-600 font-semibold rounded-xl hover:bg-blue-600 hover:text-white transition-all transform hover:-translate-y-1"
              >
                Hubungi Saya
              </a>
            </div>
          </div>

        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="bg-white rounded-2xl p-6 shadow-lg text-center hover:shadow-xl transition transform hover:-translate-y-2">
            <div className="text-4xl mb-3">🎓</div>
            <div className="text-2xl font-bold text-gray-800">S1</div>
            <div className="text-sm text-gray-600">Sistem Informasi</div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg text-center hover:shadow-xl transition transform hover:-translate-y-2">
            <div className="mb-3 flex justify-center">
              <img
                src={`${import.meta.env.BASE_URL}logo-uad.png`}
                alt="Logo UAD"
                className="w-16 h-16 object-contain"
              />
            </div>
            <div className="text-2xl font-bold text-gray-800">UAD</div>
            <div className="text-sm text-gray-600">
              Universitas Ahmad Dahlan
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg text-center hover:shadow-xl transition transform hover:-translate-y-2">
            <div className="text-4xl mb-3">⚡</div>
            <div className="text-2xl font-bold text-gray-800">Active</div>
            <div className="text-sm text-gray-600">Mahasiswa</div>
          </div>

        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Keahlian & Minat
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Membaca Buku",
              desc: "Menambah wawasan dan memperluas sudut pandang",
              color: "from-indigo-500 to-indigo-600",
            },
            {
              title: "Riset & Informasi",
              desc: "Menganalisis dan mengumpulkan data dari berbagai sumber",
              color: "from-purple-500 to-purple-600",
            },
            {
              title: "Menonton Film",
              desc: "Relaksasi sekaligus memahami storytelling",
              color: "from-pink-500 to-pink-600",
            },
          ].map((item, i) => (
            <div
              key={i}
              className={`rounded-2xl p-8 text-white shadow-lg bg-gradient-to-br ${item.color} hover:scale-[1.03] transition`}
            >
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-white/90 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

    </main>
  );
}
