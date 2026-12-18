import React, { useState } from 'react'
import { Calendar, Tag, Filter, Clock, CheckCircle } from 'lucide-react'
import programsData from '../data/programs.json'

function Programs() {
  const [selectedCategory, setSelectedCategory] = useState('Semua')
  const [selectedStatus, setSelectedStatus] = useState('Semua')

  const categories = ['Semua', ...new Set(programsData.map(p => p.category))]
  const statuses = ['Semua', 'Rencana', 'Berlangsung', 'Selesai']

  const filteredPrograms = programsData.filter(program => {
    const categoryMatch = selectedCategory === 'Semua' || program.category === selectedCategory
    const statusMatch = selectedStatus === 'Semua' || program.status === selectedStatus
    return categoryMatch && statusMatch
  })

  const getStatusColor = (status) => {
    switch (status) {
      case 'Berlangsung': return 'bg-gold-100 text-gold-800'
      case 'Selesai': return 'bg-green-100 text-green-800'
      case 'Rencana': return 'bg-sky-100 text-sky-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Berlangsung': return <Clock className="w-4 h-4" />
      case 'Selesai': return <CheckCircle className="w-4 h-4" />
      default: return <Calendar className="w-4 h-4" />
    }
  }

  return (
    <div className="section-spacing">
      <div className="container-narrow">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
            Program <span className="text-gold-500">Kerja</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Berbagai program kerja OSIS SMA Angkasa 1 Jakarta untuk periode 2024/2025.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-12 space-y-6">
          <div>
            <div className="flex items-center mb-3">
              <Filter className="w-5 h-5 text-gold-500 mr-2" />
              <span className="font-medium">Kategori:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === cat
                      ? 'bg-gold-500 text-white'
                      : 'bg-gray-100 dark:bg-navy-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-navy-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div className="flex items-center mb-3">
              <Tag className="w-5 h-5 text-gold-500 mr-2" />
              <span className="font-medium">Status:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {statuses.map(status => (
                <button
                  key={status}
                  onClick={() => setSelectedStatus(status)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedStatus === status
                      ? 'bg-navy-800 text-white'
                      : 'bg-gray-100 dark:bg-navy-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-navy-700'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Grid Programs */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPrograms.map(program => (
            <div key={program.id} className="card-base p-6 flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(program.status)}`}>
                  {getStatusIcon(program.status)}
                  <span className="ml-1">{program.status}</span>
                </span>
                <span className="text-sm text-gray-500">{program.category}</span>
              </div>
              <h3 className="text-xl font-bold mb-3">{program.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4 flex-grow">
                {program.description}
              </p>
              {program.tags && (
                <div className="flex flex-wrap gap-2 mt-auto">
                  {program.tags.map(tag => (
                    <span key={tag} className="text-xs px-2 py-1 bg-gray-100 dark:bg-navy-800 rounded">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredPrograms.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📅</div>
            <h3 className="text-2xl font-bold mb-2">Belum ada program</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Tidak ada program yang cocok dengan filter yang dipilih.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Programs