export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Browse This Week',
      description: 'Check out our curated menu of fresh, organic meals updated every week.',
      icon: '📋',
    },
    {
      number: '02',
      title: 'Place Your Order',
      description: 'Order by Sunday for delivery Monday–Thursday. Mix and match meals to your liking.',
      icon: '🛒',
    },
    {
      number: '03',
      title: 'Enjoy at Home',
      description: 'Meals arrive fresh and ready to heat. Just warm, serve, and savor the homemade taste.',
      icon: '🍽️',
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-primary font-sans text-sm font-semibold tracking-wider uppercase mb-2">
            Simple & Easy
          </p>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6 text-balance">
            How Meri Meals Works
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto font-sans">
            Three simple steps to bring delicious, homemade dinners to your table.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="space-y-6">
              <div className="flex items-baseline gap-4">
                <span className="text-5xl font-serif font-bold text-primary/20">{step.number}</span>
                <span className="text-4xl">{step.icon}</span>
              </div>
              <div>
                <h3 className="text-2xl font-serif font-bold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-foreground/60 font-sans leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <a
            href="#menu"
            className="inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground font-sans font-semibold rounded-full hover:opacity-90 transition-all"
          >
            See This Week&apos;s Menu
          </a>
        </div>
      </div>
    </section>
  );
}
