import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Target, Users, Trophy, Image } from 'lucide-react'
import profileData from '../data/profile.json'
import programsData from '../data/programs.json'
import newsData from '../data/news.json'
import galleryData from '../data/gallery.json'

function Home() {
  const featuredPrograms = programsData.filter(p => p.featured || p.status === 'Berlangsung').slice(0, 3)
  const featuredNews = newsData.filter(n => n.featured).slice(0, 2)
  const featuredGallery = galleryData.slice(0, 6)

  return (
    <div className="space-y-32 pb-32">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero text-white">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-grid" />
        <div className="relative container-narrow section-spacing">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
              <Target className="w-4 h-4 mr-2" />
              <span className="text-sm font-medium">Organisasi Siswa Intra Sekolah</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold tracking-tight mb-6">
              OSIS SMA <span className="text-gold-400">Angkasa 1</span> Jakarta
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-10 leading-relaxed max-w-2xl mx-auto">
              {profileData.tagline} – Wadah pengembangan potensi siswa melalui kegiatan intra dan ekstrakurikuler.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/tentang" className="btn-primary">
                Jelajahi Kami
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
              <Link to="/program" className="btn-outline text-white border-white hover:bg-white/10">
                Program Kerja
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section>
        <div className="container-narrow">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-gold-100 text-gold-800 font-medium mb-6">
                <Users className="w-4 h-4 mr-2" />
                Tentang Kami
              </div>
              <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
                Mengenal <span className="text-gold-500">OSIS</span> Lebih Dekat
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
                OSIS SMA Angkasa 1 Jakarta merupakan organisasi siswa yang bertujuan untuk mengembangkan potensi, kreativitas, dan kepemimpinan siswa melalui berbagai program kerja yang berorientasi pada kemajuan sekolah.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="p-4 rounded-xl bg-gray-50 dark:bg-navy-800">
                  <div className="text-3xl font-bold text-gold-500 mb-2">10+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Program Kerja</div>
                </div>
                <div className="p-4 rounded-xl bg-gray-50 dark:bg-navy-800">
                  <div className="text-3xl font-bold text-gold-500 mb-2">5</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Bidang Kerja</div>
                </div>
              </div>
              <Link to="/tentang" className="btn-secondary">
                Pelajari Lebih Lanjut
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-3xl overflow-hidden bg-gradient-sky">
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  <div className="text-center">
                    <Trophy className="w-24 h-24 mx-auto text-white/80 mb-6" />
                    <div className="text-white text-2xl font-bold mb-2">Berprestasi</div>
                    <div className="text-white/90">Dalam berbagai bidang</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Programs */}
      <section>
        <div className="container-narrow">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
              Program <span className="text-gold-500">Unggulan</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Berbagai kegiatan yang dirancang untuk pengembangan potensi siswa.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPrograms.map((program) => (
              <div key={program.id} className="card-base p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className={`badge-${program.status === 'Berlangsung' ? 'primary' : program.status === 'Selesai' ? 'secondary' : 'outline'}`}>
                    {program.status}
                  </span>
                  <span className="text-sm text-gray-500">{program.category}</span>
                </div>
                <h3 className="text-xl font-bold mb-3">{program.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6 line-clamp-3">
                  {program.description}
                </p>
                <Link
                  to="/program"
                  className="inline-flex items-center text-gold-600 hover:text-gold-700 font-medium"
                >
                  Detail Program
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/program" className="btn-outline">
              Lihat Semua Program
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Latest News & Gallery */}
      <section>
        <div className="container-narrow">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Latest News */}
            <div>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-heading font-bold">Berita Terbaru</h2>
                <Link to="/berita" className="text-gold-600 hover:text-gold-700 font-medium">
                  Semua Berita →
                </Link>
              </div>
              <div className="space-y-6">
                {featuredNews.map((news) => (
                  <Link
                    key={news.id}
                    to={`/berita/${news.slug}`}
                    className="group block"
                  >
                    <div className="card-base p-6 hover:shadow-card-hover transition-all duration-300">
                      <div className="flex items-center justify-between mb-3">
                        <span className="badge-outline">{news.category}</span>
                        <span className="text-sm text-gray-500">{new Date(news.date).toLocaleDateString('id-ID')}</span>
                      </div>
                      <h3 className="text-lg font-bold mb-3 group-hover:text-gold-600 transition-colors">
                        {news.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 line-clamp-2">
                        {news.excerpt}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Gallery Preview */}
            <div>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-heading font-bold">Galeri Kegiatan</h2>
                <Link to="/galeri" className="text-gold-600 hover:text-gold-700 font-medium">
                  Semua Foto →
                </Link>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {featuredGallery.map((item) => (
                  <Link
                    key={item.id}
                    to="/galeri"
                    className="group block"
                  >
                    <div className="aspect-square rounded-xl overflow-hidden bg-gray-200 dark:bg-navy-800 relative">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Image className="w-12 h-12 text-gray-400 group-hover:text-gold-500 transition-colors" />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                        <div className="text-white text-sm font-medium truncate">
                          {item.title}
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home