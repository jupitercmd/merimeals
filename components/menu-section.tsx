import Image from 'next/image';

interface DailyMenu {
  id: string;
  day: string;
  items: Array<{ name: string; description?: string }>;
  image: string;
}

const dailyMenu: DailyMenu[] = [
  {
    id: '1',
    day: 'Monday, April 27',
    items: [
      { name: 'Organic Jumbo Shrimp Scampi over fresh linguini', description: 'a family recipe with classic scampi elements elevated by a secret ingredient' },
      { name: 'The "Green" Salad', description: 'organic cucumbers, snap peas, avocado, and scallions over romaine and arugula with homemade green goddess dressing' },
      { name: 'Homemade rolls', description: 'perfect for soaking up the scampi sauce' },
    ],
    image: '/images/meal-shrimp.jpg',
  },
  {
    id: '2',
    day: 'Tuesday, April 28',
    items: [
      { name: 'Homemade marinated organic boneless, skinless chicken breast, sliced for serving', description: 'custom marinade with organic olive oil, kosher salt, sweet Spanish paprika, smoked paprika, garlic, thyme, pepper, and shallots' },
      { name: 'Organic English peas', description: 'buttered & seasoned' },
      { name: 'Organic garlic mashed potatoes or garlic cauliflower mashed "potatoes"' },
    ],
    image: '/images/meal-chicken-tuesday.jpg',
  },
  {
    id: '3',
    day: 'Wednesday, April 29',
    items: [
      { name: 'Organic chicken breast cutlets with a custom crust of two bread types, panko, parmesan, and spices', description: 'prepared fried or baked' },
      { name: 'Organic roasted broccoli with vinegar-mustard glaze' },
      { name: 'Organic whole-roasted yellow baby potatoes' },
    ],
    image: '/images/meal-chicken.jpg',
  },
  {
    id: '4',
    day: 'Thursday, April 30',
    items: [
      { name: 'Organic wild-caught salmon with a custom rub of brown sugar, smoked paprika, kosher salt, and pepper' },
      { name: 'Organic crispy roasted green beans with custom aioli for dipping' },
      { name: 'Organic homemade garlic and herb rice pilaf' },
    ],
    image: '/images/meal-salmon.jpg',
  },
];

export default function MenuSection() {
  return (
    <section id="menu" className="py-20 bg-cream">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-primary font-sans text-sm font-semibold tracking-wider uppercase mb-2">
            This Week&apos;s Selection
          </p>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6 text-balance">
            This Week&apos;s Menu
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto font-sans">
            Fresh, organic dinners crafted with care. Choose your meals and enjoy homemade flavor.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {dailyMenu.map((menu) => (
            <div
              key={menu.id}
              className="bg-primary-foreground rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-shadow"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={menu.image}
                  alt={menu.day}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-serif font-bold text-foreground mb-4">
                  {menu.day}
                </h3>
                <div className="space-y-3">
                  {menu.items.map((item, idx) => (
                    <div key={idx}>
                      <p className="font-serif font-bold text-foreground text-base">
                        {item.name}
                      </p>
                      {item.description && (
                        <p className="text-foreground/60 font-sans text-sm leading-relaxed mt-1">
                          {item.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="font-sans text-foreground/60 mb-6">
            Can&apos;t find what you&apos;re looking for?
          </p>
          <a
            href="#order"
            className="inline-flex items-center justify-center px-8 py-4 border-2 border-primary text-primary font-sans font-semibold rounded-full hover:bg-background transition-all"
          >
            Request a Custom Meal
          </a>
        </div>
      </div>
    </section>
  );
}
