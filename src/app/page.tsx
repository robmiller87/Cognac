export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-[#FDF8F3]/95 backdrop-blur-sm border-b border-[#D4AF37]/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#" className="text-2xl font-serif font-bold text-[#5C2E0E]">
            Maison Dorée
          </a>
          <div className="hidden md:flex gap-8 text-sm uppercase tracking-wider text-[#5C2E0E]">
            <a href="#heritage" className="hover:text-[#D4AF37] transition">Héritage</a>
            <a href="#collection" className="hover:text-[#D4AF37] transition">Collection</a>
            <a href="#savoir-faire" className="hover:text-[#D4AF37] transition">Savoir-Faire</a>
            <a href="#contact" className="hover:text-[#D4AF37] transition">Contact</a>
          </div>
          <button className="hidden md:block border border-[#D4AF37] text-[#5C2E0E] px-6 py-2 text-sm uppercase tracking-wider hover:bg-[#D4AF37] hover:text-white transition">
            Découvrir
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#5C2E0E] to-[#3D1F0A]">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_#D4AF37_1px,_transparent_1px)] bg-[size:40px_40px]"></div>
        
        <div className="relative z-10 text-center px-6">
          <p className="text-[#D4AF37] uppercase tracking-[0.3em] text-sm mb-6">Depuis 1847</p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white mb-8 leading-tight">
            L'Art du<br />Cognac d'Exception
          </h1>
          <p className="text-[#F4E4BC] text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
            Au cœur de la Grande Champagne, nous perpétuons depuis six générations 
            l'héritage d'un savoir-faire ancestral.
          </p>
          <a 
            href="#collection" 
            className="inline-block bg-[#D4AF37] text-[#5C2E0E] px-10 py-4 text-sm uppercase tracking-wider font-semibold hover:bg-[#F4E4BC] transition"
          >
            Explorer la Collection
          </a>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-[#D4AF37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Heritage Section */}
      <section id="heritage" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-[#D4AF37] uppercase tracking-[0.2em] text-sm mb-4">Notre Héritage</p>
              <h2 className="font-serif text-4xl md:text-5xl text-[#5C2E0E] mb-8 leading-tight">
                Six Générations de Passion
              </h2>
              <p className="text-[#5C2E0E]/80 text-lg leading-relaxed mb-6">
                Fondée en 1847 par Auguste Dorée, notre maison incarne l'excellence 
                du cognac français. Dans les chais séculaires de la Grande Champagne, 
                chaque eau-de-vie raconte une histoire de patience et de perfection.
              </p>
              <p className="text-[#5C2E0E]/80 text-lg leading-relaxed mb-8">
                Aujourd'hui, Cristina Dorée perpétue cet héritage avec la même 
                exigence que ses ancêtres, sélectionnant les plus nobles eaux-de-vie 
                pour créer des assemblages d'exception.
              </p>
              <div className="flex gap-12">
                <div>
                  <p className="font-serif text-4xl text-[#D4AF37] mb-2">177</p>
                  <p className="text-[#5C2E0E]/60 text-sm uppercase tracking-wider">Ans d'Histoire</p>
                </div>
                <div>
                  <p className="font-serif text-4xl text-[#D4AF37] mb-2">6</p>
                  <p className="text-[#5C2E0E]/60 text-sm uppercase tracking-wider">Générations</p>
                </div>
                <div>
                  <p className="font-serif text-4xl text-[#D4AF37] mb-2">∞</p>
                  <p className="text-[#5C2E0E]/60 text-sm uppercase tracking-wider">Passion</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/5] bg-gradient-to-br from-[#9A4E1C] to-[#5C2E0E] rounded-sm">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white/20">
                    <svg className="w-32 h-32 mx-auto mb-4" viewBox="0 0 100 100" fill="currentColor">
                      <path d="M50 10 L65 40 L95 45 L72.5 67.5 L77.5 97.5 L50 82.5 L22.5 97.5 L27.5 67.5 L5 45 L35 40 Z"/>
                    </svg>
                    <p className="uppercase tracking-widest text-sm">Image de la Distillerie</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 border-2 border-[#D4AF37] rounded-sm -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Collection Section */}
      <section id="collection" className="py-24 px-6 bg-gradient-to-b from-[#5C2E0E] to-[#3D1F0A]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[#D4AF37] uppercase tracking-[0.2em] text-sm mb-4">Notre Collection</p>
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-6">
              Des Cognacs d'Exception
            </h2>
            <p className="text-[#F4E4BC]/80 text-lg max-w-2xl mx-auto">
              Chaque bouteille est le fruit d'un assemblage minutieux, 
              révélant la quintessence de nos terroirs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* VSOP */}
            <div className="group">
              <div className="aspect-[3/4] bg-gradient-to-b from-[#9A4E1C]/50 to-[#5C2E0E] rounded-sm mb-6 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-48 bg-[#D4AF37]/20 rounded-full"></div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition flex items-end justify-center pb-8">
                  <button className="border border-[#D4AF37] text-[#D4AF37] px-6 py-2 text-sm uppercase tracking-wider hover:bg-[#D4AF37] hover:text-[#5C2E0E] transition">
                    Découvrir
                  </button>
                </div>
              </div>
              <p className="text-[#D4AF37] text-sm uppercase tracking-wider mb-2">V.S.O.P.</p>
              <h3 className="font-serif text-2xl text-white mb-2">Élégance</h3>
              <p className="text-[#F4E4BC]/60">Vieilli 8 ans en fûts de chêne français</p>
            </div>

            {/* XO */}
            <div className="group">
              <div className="aspect-[3/4] bg-gradient-to-b from-[#D4AF37]/30 to-[#5C2E0E] rounded-sm mb-6 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-48 bg-[#D4AF37]/30 rounded-full"></div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition flex items-end justify-center pb-8">
                  <button className="border border-[#D4AF37] text-[#D4AF37] px-6 py-2 text-sm uppercase tracking-wider hover:bg-[#D4AF37] hover:text-[#5C2E0E] transition">
                    Découvrir
                  </button>
                </div>
              </div>
              <p className="text-[#D4AF37] text-sm uppercase tracking-wider mb-2">X.O.</p>
              <h3 className="font-serif text-2xl text-white mb-2">Prestige</h3>
              <p className="text-[#F4E4BC]/60">Un assemblage d'exception de 25 ans</p>
            </div>

            {/* Hors d'Âge */}
            <div className="group">
              <div className="aspect-[3/4] bg-gradient-to-b from-[#F4E4BC]/20 to-[#5C2E0E] rounded-sm mb-6 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-24 h-48 bg-[#D4AF37]/40 rounded-full"></div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition flex items-end justify-center pb-8">
                  <button className="border border-[#D4AF37] text-[#D4AF37] px-6 py-2 text-sm uppercase tracking-wider hover:bg-[#D4AF37] hover:text-[#5C2E0E] transition">
                    Découvrir
                  </button>
                </div>
              </div>
              <p className="text-[#D4AF37] text-sm uppercase tracking-wider mb-2">Hors d'Âge</p>
              <h3 className="font-serif text-2xl text-white mb-2">L'Absolu</h3>
              <p className="text-[#F4E4BC]/60">Le summum de notre maison, 50 ans</p>
            </div>
          </div>
        </div>
      </section>

      {/* Savoir-Faire Section */}
      <section id="savoir-faire" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[#D4AF37] uppercase tracking-[0.2em] text-sm mb-4">Notre Savoir-Faire</p>
            <h2 className="font-serif text-4xl md:text-5xl text-[#5C2E0E] mb-6">
              L'Excellence à Chaque Étape
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#D4AF37]/10 flex items-center justify-center">
                <span className="font-serif text-3xl text-[#D4AF37]">1</span>
              </div>
              <h3 className="font-serif text-xl text-[#5C2E0E] mb-3">Vendanges</h3>
              <p className="text-[#5C2E0E]/70">
                Récolte manuelle des raisins Ugni Blanc à parfaite maturité
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#D4AF37]/10 flex items-center justify-center">
                <span className="font-serif text-3xl text-[#D4AF37]">2</span>
              </div>
              <h3 className="font-serif text-xl text-[#5C2E0E] mb-3">Distillation</h3>
              <p className="text-[#5C2E0E]/70">
                Double distillation traditionnelle en alambic charentais
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#D4AF37]/10 flex items-center justify-center">
                <span className="font-serif text-3xl text-[#D4AF37]">3</span>
              </div>
              <h3 className="font-serif text-xl text-[#5C2E0E] mb-3">Vieillissement</h3>
              <p className="text-[#5C2E0E]/70">
                Repos patient dans nos fûts de chêne du Limousin
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#D4AF37]/10 flex items-center justify-center">
                <span className="font-serif text-3xl text-[#D4AF37]">4</span>
              </div>
              <h3 className="font-serif text-xl text-[#5C2E0E] mb-3">Assemblage</h3>
              <p className="text-[#5C2E0E]/70">
                L'art du maître de chai pour créer l'harmonie parfaite
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-24 px-6 bg-[#5C2E0E]">
        <div className="max-w-4xl mx-auto text-center">
          <svg className="w-12 h-12 mx-auto mb-8 text-[#D4AF37]" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
          </svg>
          <blockquote className="font-serif text-3xl md:text-4xl text-white leading-relaxed mb-8">
            Le cognac est une patience dorée, une alchimie du temps 
            où chaque année apporte sa lumière.
          </blockquote>
          <p className="text-[#D4AF37] uppercase tracking-wider">
            — Cristina Dorée, Maître de Chai
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <p className="text-[#D4AF37] uppercase tracking-[0.2em] text-sm mb-4">Contact</p>
              <h2 className="font-serif text-4xl md:text-5xl text-[#5C2E0E] mb-8">
                Visitez Notre Domaine
              </h2>
              <p className="text-[#5C2E0E]/80 text-lg leading-relaxed mb-8">
                Nous vous invitons à découvrir notre domaine au cœur de la Grande Champagne. 
                Dégustations privées et visites de nos chais sur rendez-vous.
              </p>
              <div className="space-y-4 text-[#5C2E0E]/80">
                <p className="flex items-center gap-3">
                  <span className="text-[#D4AF37]">📍</span>
                  Château de la Maison Dorée, 16130 Segonzac, France
                </p>
                <p className="flex items-center gap-3">
                  <span className="text-[#D4AF37]">📞</span>
                  +33 (0)5 45 83 XX XX
                </p>
                <p className="flex items-center gap-3">
                  <span className="text-[#D4AF37]">✉️</span>
                  contact@maison-doree.fr
                </p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-sm shadow-lg">
              <h3 className="font-serif text-2xl text-[#5C2E0E] mb-6">Demande de Visite</h3>
              <form className="space-y-6">
                <div>
                  <label className="block text-sm text-[#5C2E0E]/60 uppercase tracking-wider mb-2">Nom</label>
                  <input 
                    type="text" 
                    className="w-full border border-[#D4AF37]/30 px-4 py-3 focus:outline-none focus:border-[#D4AF37] transition"
                    placeholder="Votre nom"
                  />
                </div>
                <div>
                  <label className="block text-sm text-[#5C2E0E]/60 uppercase tracking-wider mb-2">Email</label>
                  <input 
                    type="email" 
                    className="w-full border border-[#D4AF37]/30 px-4 py-3 focus:outline-none focus:border-[#D4AF37] transition"
                    placeholder="votre@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm text-[#5C2E0E]/60 uppercase tracking-wider mb-2">Message</label>
                  <textarea 
                    rows={4}
                    className="w-full border border-[#D4AF37]/30 px-4 py-3 focus:outline-none focus:border-[#D4AF37] transition resize-none"
                    placeholder="Votre message..."
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-[#D4AF37] text-[#5C2E0E] py-4 text-sm uppercase tracking-wider font-semibold hover:bg-[#5C2E0E] hover:text-[#D4AF37] transition"
                >
                  Envoyer
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-[#3D1F0A] text-white/60">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div>
              <p className="font-serif text-2xl text-[#D4AF37] mb-2">Maison Dorée</p>
              <p className="text-sm">Cognac d'Exception depuis 1847</p>
            </div>
            <div className="flex gap-8 text-sm uppercase tracking-wider">
              <a href="#" className="hover:text-[#D4AF37] transition">Mentions Légales</a>
              <a href="#" className="hover:text-[#D4AF37] transition">Vie Privée</a>
              <a href="#" className="hover:text-[#D4AF37] transition">Contact</a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-white/10 text-center text-sm">
            <p>L'abus d'alcool est dangereux pour la santé. À consommer avec modération.</p>
            <p className="mt-2">© 2026 Maison Dorée. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
