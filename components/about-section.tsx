import Image from 'next/image';

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative h-96 md:h-full min-h-96 rounded-2xl overflow-hidden shadow-lg order-2 md:order-1">
            <Image
              src="/images/chef-kitchen.jpg"
              alt="Warm kitchen with fresh ingredients"
              fill
              className="object-cover"
            />
          </div>

          {/* Content */}
          <div className="space-y-6 order-1 md:order-2">
            <div>
              <p className="text-primary font-sans text-sm font-semibold tracking-wider uppercase mb-2">
                Our Story
              </p>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6 text-balance">
                Made with Love, Delivered with Care
              </h2>
            </div>

            <p className="text-lg text-foreground/70 font-sans leading-relaxed">
              Meri Meals was born from a simple idea: great dinners shouldn&apos;t require hours in the kitchen. We believe in organic, homemade food that brings families together.
            </p>

            <p className="text-lg text-foreground/70 font-sans leading-relaxed">
              Every meal is prepared fresh using locally-sourced, organic ingredients. No preservatives, no shortcuts—just real food made the way home-cooked meals should be.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-4">
                <span className="text-3xl flex-shrink-0">🌱</span>
                <div>
                  <h3 className="font-serif font-bold text-foreground text-lg mb-1">
                    100% Organic
                  </h3>
                  <p className="text-foreground/60 font-sans text-sm">
                    All ingredients sourced from local, certified organic farms
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-3xl flex-shrink-0">🍽️</span>
                <div>
                  <h3 className="font-serif font-bold text-foreground text-lg mb-1">
                    Homemade Taste
                  </h3>
                  <p className="text-foreground/60 font-sans text-sm">
                    Meals prepared fresh daily, never frozen or pre-made
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-3xl flex-shrink-0">🚚</span>
                <div>
                  <h3 className="font-serif font-bold text-foreground text-lg mb-1">
                    Quick Delivery
                  </h3>
                  <p className="text-foreground/60 font-sans text-sm">
                    Delivered fresh Monday through Thursday, ready to heat and serve
                  </p>
                </div>
              </div>
            </div>

            <a
              href="#order"
              className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-sans font-semibold rounded-full hover:opacity-90 transition-all mt-6"
            >
              Start Your Order
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
