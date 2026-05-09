import { Container, Button } from '../support';

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-black via-gray-900 to-black text-white py-24 md:py-40 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-80 h-80 bg-gray-800 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-8 left-20 w-80 h-80 bg-gray-700 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      </div>

      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="text-gray-400 text-sm font-light tracking-[0.2em] uppercase">Welcome to</span>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight bg-gradient-to-r from-white via-white to-gray-400 bg-clip-text text-transparent">
                Premium Clothing
              </h1>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">Collection</h1>
            </div>
            <p className="text-lg text-gray-300 leading-relaxed max-w-lg">
              Discover our exclusive collection of high-quality clothing with timeless black and white designs. Each piece is carefully crafted for comfort and style.
            </p>
            <div className="flex gap-4 pt-6">
              <a href="/shop">
                <Button variant="secondary">Explore Collection</Button>
              </a>
              <a href="#features">
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-black transition-all">
                  Learn More
                </Button>
              </a>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative h-[450px] md:h-[600px] flex items-center justify-center">
            {/* Decorative cards */}
            <div className="absolute inset-0 flex items-center justify-center scale-75 md:scale-100">
              <div className="absolute w-72 h-96 bg-gray-800 rounded-2xl transform -rotate-12 shadow-2xl border-2 border-gray-700 overflow-hidden opacity-40">
                <img src="/products/Tshirt.jpg" alt="" className="w-full h-full object-cover grayscale" />
              </div>
              <div className="absolute w-72 h-96 bg-gray-800 rounded-2xl transform rotate-12 shadow-2xl border-2 border-gray-700 overflow-hidden opacity-40">
                <img src="/products/shirts.jpg" alt="" className="w-full h-full object-cover grayscale" />
              </div>
              <div className="absolute w-72 h-96 bg-white rounded-2xl shadow-2xl border-4 border-white overflow-hidden group z-10">
                <img 
                  src="/products/Hoodie.jpg" 
                  alt="Featured Product" 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <div className="text-left">
                    <p className="text-white font-bold text-lg">Premium Hoodie</p>
                    <p className="text-gray-300 text-sm">Timeless Style</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
