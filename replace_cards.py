import re

with open('src/App.tsx', 'r') as f:
    content = f.read()

target = """                className="bg-white rounded-3xl border border-gold/20 overflow-hidden shadow-[0_10px_30px_rgba(45,90,39,0.06)] hover:shadow-[0_20px_40px_rgba(45,90,39,0.12)] transition-all duration-300 cursor-pointer flex flex-col group"
              >
                {/* Photo & Badge */}
                <div className="relative h-56 overflow-hidden bg-primary-dark/10">
                  <img
                    src={reciter.image}
                    alt={reciter.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  <div className="absolute top-3 right-3 bg-primary/90 backdrop-blur-md text-gold text-xs px-3 py-1 rounded-full border border-gold/30 font-medium">
                    {reciter.location}
                  </div>
                  <div className="absolute bottom-3 right-3 left-3 text-white">
                    <h3 className="text-xl font-bold font-amiri text-gold mb-0.5">{reciter.arabicName}</h3>
                    <p className="text-xs text-cream/80 truncate">{reciter.name}</p>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-4">
                    {reciter.description}
                  </p>
                  <button
                    className="w-full py-2.5 px-4 bg-primary text-cream font-medium rounded-xl text-xs flex items-center justify-center gap-2 group-hover:bg-gold group-hover:text-primary transition-colors shadow-sm"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    استمع للتلاوات
                  </button>
                </div>"""

replacement = """                className="bg-white rounded-2xl md:rounded-3xl border border-gold/20 overflow-hidden shadow-[0_10px_30px_rgba(45,90,39,0.06)] hover:shadow-[0_20px_40px_rgba(45,90,39,0.12)] transition-all duration-300 cursor-pointer flex flex-col group"
              >
                {/* Photo & Badge */}
                <div className="relative h-32 md:h-48 lg:h-56 overflow-hidden bg-primary-dark/10">
                  <img
                    src={reciter.image}
                    alt={reciter.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  <div className="absolute top-2 right-2 md:top-3 md:right-3 bg-primary/90 backdrop-blur-md text-gold text-[8px] md:text-xs px-2 py-0.5 md:px-3 md:py-1 rounded-full border border-gold/30 font-medium max-w-[80%] truncate">
                    {reciter.location}
                  </div>
                  <div className="absolute bottom-2 right-2 left-2 md:bottom-3 md:right-3 md:left-3 text-white">
                    <h3 className="text-[12px] md:text-xl font-bold font-amiri text-gold mb-0 md:mb-0.5 truncate">{reciter.arabicName}</h3>
                    <p className="text-[8px] md:text-xs text-cream/80 truncate">{reciter.name}</p>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-3 md:p-5 flex-1 flex flex-col justify-between">
                  <p className="text-[9px] md:text-xs text-slate-600 line-clamp-2 leading-snug md:leading-relaxed mb-3 md:mb-4">
                    {reciter.description}
                  </p>
                  <button
                    className="w-full py-2 md:py-2.5 px-1 md:px-4 bg-primary text-cream font-medium rounded-lg md:rounded-xl text-[9px] md:text-xs flex items-center justify-center gap-1 md:gap-2 group-hover:bg-gold group-hover:text-primary transition-colors shadow-sm"
                  >
                    <Play className="w-2.5 h-2.5 md:w-3.5 md:h-3.5 fill-current shrink-0" />
                    <span className="hidden sm:inline">استمع للتلاوات</span>
                    <span className="sm:hidden">استمع</span>
                  </button>
                </div>"""

new_content = content.replace(target, replacement)
with open('src/App.tsx', 'w') as f:
    f.write(new_content)

print(content == new_content)
