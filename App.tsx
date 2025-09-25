
import React from 'react';
import { FEATURES, GALLERY_IMAGES, NAV_LINKS } from './constants';
import type { Feature } from './types';
import FeatureCard from './components/FeatureCard';
import ActivityFinder from './components/ActivityFinder';

const CedarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-emerald-100" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);


const App: React.FC = () => {

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-stone-50 text-zinc-800 antialiased">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/30 backdrop-blur-md">
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2 text-white">
             <svg className="h-8 w-8 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="font-bold text-2xl font-serif">Ifrane</span>
          </div>
          <ul className="hidden md:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <button onClick={() => scrollToSection(link.id)} className="text-white hover:text-emerald-300 transition-colors duration-300 font-semibold">
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <section id="accueil" className="h-screen bg-cover bg-center flex items-center justify-center text-white" style={{ backgroundImage: "url('https://picsum.photos/seed/ifrane/1920/1080')" }}>
          <div className="bg-black/50 absolute inset-0"></div>
          <div className="relative z-10 text-center px-4">
            <h1 className="text-5xl md:text-7xl font-bold mb-4 font-serif drop-shadow-lg">Parc National d'Ifrane</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto drop-shadow-md">Explorez la majesté des montagnes de l'Atlas, un sanctuaire de nature et de sérénité.</p>
            <button onClick={() => scrollToSection('decouvrir')} className="mt-8 bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3 px-8 rounded-full transition-transform duration-300 ease-in-out hover:scale-105">
              Commencer l'exploration
            </button>
          </div>
        </section>

        {/* Discover Section */}
        <section id="decouvrir" className="py-20 bg-white">
          <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold mb-4 font-serif">Découvrir le Parc</h2>
            <p className="text-lg text-zinc-600 max-w-2xl mx-auto mb-12">Plongez au cœur d'écosystèmes uniques et d'une biodiversité exceptionnelle.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {FEATURES.map((feature: Feature) => (
                <FeatureCard key={feature.title} {...feature} />
              ))}
            </div>
          </div>
        </section>

        {/* Activities Section */}
        <section id="activites" className="py-20 bg-stone-100">
           <div className="container mx-auto px-6">
                <h2 className="text-4xl font-bold mb-4 font-serif text-center">Trouvez Votre Aventure</h2>
                <p className="text-lg text-zinc-600 max-w-2xl mx-auto mb-12 text-center">Laissez notre guide IA vous inspirer pour votre prochaine activité dans le parc.</p>
                <ActivityFinder />
            </div>
        </section>


        {/* Gallery Section */}
        <section id="galerie" className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <h2 className="text-4xl font-bold text-center mb-12 font-serif">Galerie d'Instants</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {GALLERY_IMAGES.map((img, index) => (
                        <div key={index} className={`overflow-hidden rounded-lg shadow-lg ${img.span === 'col' ? 'col-span-2' : ''} ${img.span === 'row' ? 'row-span-2' : ''}`}>
                            <img src={img.src} alt={`Galerie Ifrane ${index + 1}`} className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-emerald-900 text-emerald-100 py-12">
        <div className="container mx-auto px-6 text-center">
          <p className="font-serif text-2xl mb-2">Parc National d'Ifrane</p>
          <p>&copy; {new Date().getFullYear()} Tous droits réservés. Un trésor naturel à préserver.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
