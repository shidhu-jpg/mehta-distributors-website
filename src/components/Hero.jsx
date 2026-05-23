export default function Hero({ onCatalogue, onOrder }) {
  const stats = [
    { label: 'Retailers Served', value: '500+' },
    { label: 'Product Categories', value: '8+' },
    { label: 'Same Day Dispatch', value: '✓' },
    { label: 'Years Experience', value: '15+' },
  ];

  return (
    <div className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-primary">
      {/* Diagonal pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            transparent,
            transparent 20px,
            rgba(255,255,255,0.3) 20px,
            rgba(255,255,255,0.3) 22px
          )`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-32 text-center">
        <div className="fade-in-up">
          <span className="inline-block bg-accent/20 text-orange-300 text-sm font-medium px-4 py-1.5 rounded-full mb-6 border border-orange-400/30">
            Trusted by 500+ retailers across the region
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
            Your Trusted<br />
            <span className="text-accent">Wholesale Distributor</span>
          </h1>
          <p className="text-blue-200 text-lg sm:text-xl max-w-2xl mx-auto mb-10">
            Quality products. Reliable supply. Fast delivery across the region.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={onCatalogue}
              className="bg-accent hover:bg-orange-600 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
            >
              Browse Catalogue
            </button>
            <button
              onClick={onOrder}
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary font-semibold px-8 py-4 rounded-xl text-lg transition-all duration-200"
            >
              Place an Order
            </button>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="absolute bottom-0 left-0 right-0">
        <div className="bg-white/10 backdrop-blur-sm border-t border-white/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-white/20">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className="flex flex-col items-center py-5 px-2 float-anim"
                  style={{ animationDelay: `${i * 0.2}s` }}
                >
                  <span className="font-heading font-bold text-2xl text-white">{s.value}</span>
                  <span className="text-blue-200 text-xs sm:text-sm mt-1 text-center">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
