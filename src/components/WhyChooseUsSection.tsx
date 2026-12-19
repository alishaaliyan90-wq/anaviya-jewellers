import { Banknote, RefreshCw, ShieldCheck } from 'lucide-react';

const PILLARS = [
  {
    icon: Banknote,
    title: 'Cash on Delivery',
    description:
      'Shop with complete peace of mind across Lahore, Karachi, Islamabad, and over 200 cities in Pakistan. Pay only when your parcel arrives at your doorstep.',
    detail: '2–4 working days nationwide',
  },
  {
    icon: ShieldCheck,
    title: 'Premium Quality',
    description:
      'Every piece is inspected for secure stone setting, smooth skin-friendly edges, and warm antique micro-gold plating that retains its lustre across seasons.',
    detail: 'Velvet box packaging included',
  },
  {
    icon: RefreshCw,
    title: 'Easy Exchange',
    description:
      'Need a different bangle size or prefer another design? Request a straightforward exchange within 7 days of delivery with our support team on WhatsApp.',
    detail: '7-day hassle-free exchange window',
  },
];

export function WhyChooseUsSection() {
  return (
    <section
      id="about"
      aria-labelledby="why-choose-heading"
      className="border-t border-[#E3D7C7] bg-[#FAF6EF] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium tracking-[0.12em] text-[#8A682C] uppercase">
            Why Choose Anaviya Jewellers
          </p>
          <h2
            id="why-choose-heading"
            className="mt-2 font-serif text-3xl font-medium tracking-[-0.01em] text-[#2B1B12] sm:text-4xl"
          >
            Crafted for Celebrations, Built on Trust
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#6E5445]">
            Born in Lahore for modern Pakistani wardrobes, Anaviya Jewellers pairs the heirloom
            grandeur of classic kundan and polki silhouettes with accessible pricing and dependable
            doorstep service.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#E3D7C7] pt-12 md:grid-cols-3 md:gap-0 md:divide-x md:divide-[#E3D7C7]">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="flex flex-col items-start md:px-8 lg:px-10">
                <div className="flex h-11 w-11 items-center justify-center rounded-sm border border-[#DFC99B] bg-[#F2EAE0] text-[#8A682C]">
                  <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-medium text-[#2B1B12]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#6E5445]">
                  {pillar.description}
                </p>
                <p className="mt-4 text-xs font-medium text-[#8A682C]">{pillar.detail}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
