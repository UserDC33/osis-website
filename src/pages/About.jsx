import React from 'react'
import { CheckCircle, Target, Users as UsersIcon, Heart } from 'lucide-react'
import profileData from '../data/profile.json'

function About() {
  return (
    <div className="section-spacing">
      <div className="container-narrow">
        {/* Hero */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
            Tentang <span className="text-gold-500">Kami</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
            {profileData.about.history}
          </p>
        </div>

        {/* Vision & Mission */}
        <div className="grid lg:grid-cols-2 gap-16 mb-16">
          {/* Vision */}
          <div className="bg-gradient-hero text-white rounded-3xl p-8">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm mb-6">
              <Target className="w-5 h-5 mr-2" />
              <span className="font-medium">Visi</span>
            </div>
            <h2 className="text-3xl font-heading font-bold mb-6">Visi Organisasi</h2>
            <p className="text-lg text-gray-300 leading-relaxed">
              {profileData.about.vision}
            </p>
          </div>

          {/* Mission */}
          <div>
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-gold-100 text-gold-800 font-medium mb-6">
              <UsersIcon className="w-5 h-5 mr-2" />
              <span>Misi</span>
            </div>
            <h2 className="text-3xl font-heading font-bold mb-6">Misi Kami</h2>
            <ul className="space-y-4">
              {profileData.about.mission.map((mission, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-gold-500 mr-3 mt-1 flex-shrink-0" />
                  <span className="text-gray-700 dark:text-gray-300">{mission}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Goals */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-heading font-bold mb-4">Tujuan Organisasi</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Target yang ingin kami capai melalui program-program kerja.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {profileData.about.goals.map((goal, index) => (
              <div key={index} className="card-base p-6">
                <div className="text-3xl font-bold text-gold-500 mb-4">{index + 1}</div>
                <p className="text-gray-700 dark:text-gray-300">{goal}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-heading font-bold mb-4">Nilai & Budaya</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Prinsip-prinsip yang menjadi landasan kerja kami.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {profileData.about.values.map((value, index) => (
              <div key={index} className="card-base p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-gold-100 flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-6 h-6 text-gold-600" />
                </div>
                <div className="text-xl font-heading font-bold text-navy-900 dark:text-white">
                  {value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default About