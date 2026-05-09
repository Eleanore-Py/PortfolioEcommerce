'use client';

import { Header, Footer } from '@/app/components/main';
import { Container, Button } from '@/app/components/support';
import { useState } from 'react';

export default function AboutPage() {
  const [imgError, setImgError] = useState<{ [key: string]: boolean }>({});

  const handleImgError = (id: string) => {
    setImgError((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1 bg-white">
        {/* Hero Section - Modern & Bold */}
        <section className="relative bg-black text-white py-24 md:py-36 overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-700 via-black to-black"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gray-500 rounded-full blur-[120px] opacity-10 animate-pulse"></div>
          </div>
          
          <Container className="relative z-10 text-center">
            <span className="text-gray-400 text-sm font-light tracking-[0.4em] uppercase mb-4 block">Our Identity</span>
            <h1 className="text-5xl md:text-7xl font-bold mb-8 tracking-tighter">
              Defining <span className="text-gray-400">Timeless</span> Elegance
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed font-light">
              TRIM is more than just a brand. It's a commitment to the minimalist aesthetic, 
              crafting premium clothing that speaks through quality and silhouette.
            </p>
          </Container>
        </section>

        {/* Our Story - Split Layout with Image */}
        <section className="py-24">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="relative group">
                <div className="absolute -inset-4 bg-gray-100 rounded-2xl -rotate-2 group-hover:rotate-0 transition duration-500"></div>
                <div className="relative aspect-[4/5] bg-gray-200 rounded-xl overflow-hidden shadow-2xl border-8 border-white">
                  {!imgError['story'] ? (
                    <img 
                      src="/products/Hoodie.jpg" 
                      alt="Our Craft" 
                      className="w-full h-full object-cover grayscale hover:grayscale-0 transition duration-700"
                      onError={() => handleImgError('story')}
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center">
                      <span className="text-gray-500 font-bold italic">The Art of Minimalism</span>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="space-y-8">
                <div>
                  <h2 className="text-4xl font-bold text-black mb-6 tracking-tight">The TRIM Story</h2>
                  <div className="h-1.5 w-20 bg-black mb-8"></div>
                </div>
                <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                  <p>
                    Founded in 2024, TRIM emerged from a vision to strip away the noise of fast fashion. 
                    We believe that the most powerful statements are often the quietest.
                  </p>
                  <p>
                    By focusing exclusively on a monochrome palette, we challenge ourselves to perfect 
                    the elements that truly matter: the weight of the fabric, the precision of the stitch, 
                    and the permanence of the design.
                  </p>
                  <p>
                    Every piece in our collection is a testament to our philosophy: 
                    <span className="text-black font-semibold italic"> "Trim the excess, keep the essence."</span>
                  </p>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Values - Minimalist Grid */}
        <section className="py-24 bg-gray-50">
          <Container>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">Core Principles</h2>
              <p className="text-gray-500 uppercase tracking-widest text-sm">How we build what we build</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                { 
                  title: 'Unyielding Quality', 
                  desc: 'We source only premium long-staple cotton and heavy-duty blends to ensure every garment survives seasons, not just cycles.',
                  icon: '◆'
                },
                { 
                  title: 'Ethical Craft', 
                  desc: 'Our production partners are chosen for their craftsmanship and their commitment to fair labor practices and sustainability.',
                  icon: '▲'
                },
                { 
                  title: 'Radical Simplicity', 
                  desc: 'We design for versatility. Our pieces are built to integrate seamlessly into any wardrobe, transcending fleeting trends.',
                  icon: '■'
                }
              ].map((val, i) => (
                <div key={i} className="bg-white p-10 rounded-xl border border-gray-200 hover:shadow-xl transition-all duration-300 group">
                  <div className="text-3xl mb-6 text-black group-hover:scale-125 transition-transform duration-300 inline-block">{val.icon}</div>
                  <h3 className="text-xl font-bold text-black mb-4 uppercase tracking-tight">{val.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{val.desc}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* Visual Showcase - Wide Image */}
        <section className="py-24">
          <Container>
            <div className="relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden group shadow-2xl">
              {!imgError['showcase'] ? (
                <img 
                  src="/products/shirts.jpg" 
                  alt="Showcase" 
                  className="w-full h-full object-cover grayscale brightness-50 group-hover:scale-105 group-hover:grayscale-0 transition duration-1000"
                  onError={() => handleImgError('showcase')}
                />
              ) : (
                <div className="w-full h-full bg-black flex items-center justify-center"></div>
              )}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center p-8">
                <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tighter italic">"Style is a way to say who you are without having to speak."</h2>
                <p className="text-gray-300 text-lg">— Rachel Zoe</p>
              </div>
            </div>
          </Container>
        </section>

        {/* CTA - Bold & Final */}
        <section className="py-24 bg-white">
          <Container>
            <div className="bg-black rounded-[2rem] p-12 md:p-24 text-center text-white relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gray-800 rounded-full -mr-32 -mt-32 blur-3xl opacity-20"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-gray-800 rounded-full -ml-32 -mb-32 blur-3xl opacity-20"></div>
              
              <div className="relative z-10">
                <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tighter">Become Part of the <span className="text-gray-400">Minimalist</span> Movement.</h2>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <a href="/shop">
                    <Button variant="secondary" size="lg" className="px-12 py-4 rounded-full font-bold">
                      Explore Shop
                    </Button>
                  </a>
                  <a href="/contact">
                    <Button variant="outline" size="lg" className="px-12 py-4 rounded-full font-bold border-white text-white hover:bg-white hover:text-black transition-all">
                      Contact Us
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </main>

      <Footer />
    </div>
  );
}
