import re

with open('src/pages/Home.tsx', 'r') as f:
    content = f.read()

# 1. Fix Virtual Tour Aspect Ratio and Text
old_tour = """          <div className="relative w-full aspect-[4/3] sm:aspect-video rounded-3xl overflow-hidden shadow-2xl bg-slate-950">
            {!playVideo && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-white p-4 sm:p-6">
                {/* Background image for the video tour cover */}
                <img 
                  src="/img13.jpg" 
                  alt="OXY-DENTAL Clinic Tour Cover" 
                  className="absolute inset-0 w-full h-full object-cover opacity-60"
                  referrerPolicy="no-referrer"
                />
                {/* Dark premium overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-slate-900/60"></div>
                
                {/* Play button and elegant text */}
                <div className="relative z-20 flex flex-col items-center max-w-xl mx-auto">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handlePlayVideo}
                    className="w-16 h-16 sm:w-20 sm:h-20 bg-white hover:bg-accent-500 text-brand-900 hover:text-white rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 mb-4 sm:mb-6 group cursor-pointer"
                    aria-label="Play video tour"
                  >
                    <svg className="w-6 h-6 sm:w-8 sm:h-8 fill-current ml-1 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </motion.button>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-serif mb-2 sm:mb-3 text-white font-medium tracking-tight">OXY-DENTAL Virtual Tour</h3>
                  <p className="text-slate-200 text-xs sm:text-sm md:text-base font-light leading-relaxed mb-2 sm:mb-4 px-2">
                    Watch our brief walk-through of Bamenda's leading modern dental facility.
                  </p>
                </div>
              </div>
            )}"""

new_tour = """          <div className="relative w-full aspect-video md:aspect-[21/9] rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl bg-slate-950">
            {!playVideo && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-white p-4 sm:p-6">
                {/* Background image for the video tour cover */}
                <img 
                  src="/img13.jpg" 
                  alt="OXY-DENTAL Clinic Tour Cover" 
                  className="absolute inset-0 w-full h-full object-cover opacity-50"
                  referrerPolicy="no-referrer"
                />
                {/* Dark premium overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
                
                {/* Play button and elegant text */}
                <div className="relative z-20 flex flex-col items-center max-w-xl mx-auto w-full px-4">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handlePlayVideo}
                    className="w-14 h-14 sm:w-20 sm:h-20 bg-brand-500 hover:bg-brand-400 text-white rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 mb-4 sm:mb-6 group cursor-pointer"
                    aria-label="Play video tour"
                  >
                    <svg className="w-6 h-6 sm:w-8 sm:h-8 fill-current ml-1 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </motion.button>
                  <h3 className="text-lg sm:text-2xl md:text-3xl font-serif mb-1 sm:mb-3 text-white font-medium tracking-tight text-center">OXY-DENTAL Virtual Tour</h3>
                  <p className="text-slate-200 text-xs sm:text-sm md:text-base font-light leading-relaxed text-center hidden sm:block">
                    Watch our brief walk-through of Bamenda's leading modern dental facility.
                  </p>
                </div>
              </div>
            )}"""

content = content.replace(old_tour, new_tour)

# 2. Fix OXY-DENTAL CLINIC SERVICES typography and color
old_services = """                <h4 className="text-brand-200 font-semibold tracking-widest uppercase text-base sm:text-lg">OXY-DENTAL CLINIC SERVICES</h4>"""
new_services = """                <h4 className="text-accent-300 font-bold tracking-[0.25em] uppercase text-sm md:text-base drop-shadow-md">OXY-DENTAL CLINIC SERVICES</h4>"""

content = content.replace(old_services, new_services)

with open('src/pages/Home.tsx', 'w') as f:
    f.write(content)

print("done")
