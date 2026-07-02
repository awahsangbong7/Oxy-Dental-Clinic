import { useState } from 'react';

const galleryItems = [
  { before: "/img1.jpg", after: "/img2.jpg", category: "Veneers" },
  { before: "/img3.jpg", after: "/img4.jpg", category: "Invisalign" },
  { before: "/img5.jpg", after: "/img6.jpg", category: "Whitening" }
];

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  
  const filteredItems = filter === 'All' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter);

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="bg-slate-950 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-serif mb-6 tracking-tight">Smile Transformations</h1>
          <p className="text-slate-300 text-lg max-w-2xl mx-auto font-light">
            Browse our gallery of real patient results. Life-changing confidence starts with a single visit.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {['All', 'Veneers', 'Invisalign', 'Whitening', 'Implants'].map(cat => (
            <button 
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                filter === cat 
                  ? 'bg-slate-900 text-white shadow-md' 
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, idx) => (
            <div key={idx} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-200 group">
              <div className="relative h-64 overflow-hidden">
                <img src={item.after} alt="After" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute top-4 left-4 right-4 flex justify-between">
                  <span className="bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-slate-900 border border-slate-200">After</span>
                  <span className="bg-slate-900/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-white border border-slate-700">{item.category}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
