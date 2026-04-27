import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-background">
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/hero-meal.jpg"
          alt="Fresh homemade meal spread"
          fill
          className="object-cover opacity-20"
          priority
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 py-20 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div>
              <p className="text-primary font-sans text-sm font-semibold tracking-wider uppercase mb-2">
                Fresh Dinners Delivered
              </p>
              <h1 className="text-5xl md:text-6xl font-serif font-bold text-foreground leading-tight text-balance">
                Homemade Meals, Made Simple
              </h1>
            </div>

            <p className="text-lg text-foreground/70 font-sans leading-relaxed max-w-md text-balance">
              Skip the cooking and enjoy organic, farm-to-table dinners delivered fresh to your door. Every meal crafted with care, Monday through Thursday.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#order"
                className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-sans font-semibold rounded-full hover:opacity-90 transition-all text-lg"
              >
                Order This Week
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-primary text-primary font-sans font-semibold rounded-full hover:bg-cream transition-all text-lg"
              >
                Learn More
              </a>
            </div>

            {/* Social Proof */}
            <div className="pt-4 border-t border-primary/10 space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-2xl">⭐</span>
                <span className="font-sans text-sm text-foreground/60">
                  <strong className="text-foreground">50+ meals</strong> delivered this month
                </span>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative h-96 md:h-full min-h-96 rounded-2xl overflow-hidden shadow-2xl hidden md:block">
            <Image
              src="/images/hero-meal.jpg"
              alt="Fresh homemade meal"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
