import React from 'react'
import { Users, Award, Mail, MapPin, Phone } from 'lucide-react'
import officersData from '../data/officers.json'

function Structure() {
  const leadership = [
    { ...officersData.ketua, level: 'Ketua OSIS' },
    { ...officersData.wakil, level: 'Wakil Ketua' },
    { ...officersData.sekretaris, level: 'Sekretaris' },
    { ...officersData.bendahara, level: 'Bendahara' },
  ]

  return (
    <div className="section-spacing">
      <div className="container-narrow">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
            Struktur <span className="text-gold-500">Organisasi</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Kepengurusan OSIS SMA Angkasa 1 Jakarta periode 2024/2025.
          </p>
        </div>

        {/* Leadership Team */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gold-100 text-gold-800 font-medium mb-4">
              <Award className="w-5 h-5 mr-2" />
              Tim Kepemimpinan
            </div>
            <h2 className="text-3xl font-heading font-bold">Struktur Kepemimpinan</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {leadership.map((leader) => (
              <div key={leader.level} className="card-base p-6 text-center">
                <div className="w-24 h-24 rounded-full bg-gradient-sky mx-auto mb-6 flex items-center justify-center overflow-hidden">
                  {leader.photo === '/placeholder.svg' ? (
                    <Users className="w-12 h-12 text-white" />
                  ) : (
                    <img
                      src={leader.photo}
                      alt={leader.name}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <div className="mb-2">
                  <div className="text-lg font-bold text-navy-900 dark:text-white">
                    {leader.name}
                  </div>
                  <div className="text-sm text-gray-500">{leader.period}</div>
                </div>
                <div className="badge-primary mx-auto mb-4">
                  {leader.level}
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {leader.bio}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Divisions */}
        <div>
          <div className="text-center mb-12">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-sky-100 text-sky-800 font-medium mb-4">
              <Users className="w-5 h-5 mr-2" />
              Bidang Kerja
            </div>
            <h2 className="text-3xl font-heading font-bold">Bidang & Koordinator</h2>
          </div>
          <div className="space-y-12">
            {officersData.bidang.map((division, index) => (
              <div key={index} className="card-base p-8">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="text-2xl font-heading font-bold text-navy-900 dark:text-white">
                      {division.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">
                      Bertanggung jawab atas kegiatan terkait bidang {division.name.toLowerCase()}.
                    </p>
                  </div>
                  <div className="badge-secondary">{division.anggota.length} Anggota</div>
                </div>

                {/* Coordinator */}
                <div className="mb-8">
                  <h4 className="text-lg font-bold mb-4 flex items-center">
                    <Award className="w-5 h-5 text-gold-500 mr-2" />
                    Koordinator Bidang
                  </h4>
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 rounded-full bg-gradient-gold flex items-center justify-center overflow-hidden flex-shrink-0">
                      {division.koordinator.photo === '/placeholder.svg' ? (
                        <Users className="w-8 h-8 text-white" />
                      ) : (
                        <img
                          src={division.koordinator.photo}
                          alt={division.koordinator.name}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                    <div>
                      <div className="font-bold text-lg text-navy-900 dark:text-white">
                        {division.koordinator.name}
                      </div>
                      <div className="text-sm text-gray-500 mb-2">
                        {division.koordinator.position}
                      </div>
                      <p className="text-gray-600 dark:text-gray-400">
                        {division.koordinator.bio}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Members */}
                <div>
                  <h4 className="text-lg font-bold mb-4">Anggota Bidang</h4>
                  <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {division.anggota.map((member, memberIndex) => (
                      <div key={memberIndex} className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50 dark:bg-navy-800">
                        <div className="w-10 h-10 rounded-full bg-gradient-sky flex items-center justify-center overflow-hidden">
                          {member.photo === '/placeholder.svg' ? (
                            <Users className="w-5 h-5 text-white" />
                          ) : (
                            <img
                              src={member.photo}
                              alt={member.name}
                              className="w-full h-full object-cover"
                            />
                          )}
                        </div>
                        <div>
                          <div className="font-medium text-navy-900 dark:text-white">
                            {member.name}
                          </div>
                          <div className="text-sm text-gray-500">Anggota</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Footer */}
        <div className="mt-16 p-8 rounded-3xl bg-gradient-hero text-white">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-heading font-bold mb-6">
              Ingin Bergabung atau Memberi Saran?
            </h3>
            <p className="text-gray-300 mb-8">
              Hubungi pengurus OSIS untuk informasi lebih lanjut tentang kegiatan atau jika ingin menjadi bagian dari organisasi.
            </p>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
              <div className="flex items-center justify-center space-x-3">
                <Mail className="w-5 h-5" />
                <span>osis@angkasa1.sch.id</span>
              </div>
              <div className="flex items-center justify-center space-x-3">
                <MapPin className="w-5 h-5" />
                <span>SMA Angkasa 1 Jakarta</span>
              </div>
              <div className="flex items-center justify-center space-x-3">
                <Phone className="w-5 h-5" />
                <span>[Nomor Kontak OSIS]</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Structure