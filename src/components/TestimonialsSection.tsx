const BRAND_COMMITMENTS = [
  {
    quote:
      'Anda tidak perlu lagi repot mengatur banyak pihak berbeda untuk mengurus promosi. Seluruh materi website, desain poster, dan konten dirancang selaras agar citra usaha Anda langsung terlihat profesional.',
    title: 'Koordinasi Terpadu',
    subtitle: 'Satu alur kerja rapi dari konsep hingga siap tayang',
  },
  {
    quote:
      'Anda bebas memilih layanan satuan sesuai prioritas maupun menggabungkan beberapa paket sekaligus tanpa terikat kontrak jangka panjang. Setiap langkah pengerjaan transparan dan dapat Anda pantau kapan saja.',
    title: 'Fleksibel dan Transparan',
    subtitle: 'Investasi promosi yang jelas sesuai tahap usaha Anda',
  },
];

export default function TestimonialsSection() {
  return (
    <section
      aria-label="Komitmen habermedia bagi pertumbuhan usaha Anda"
      className="border-t border-white/[0.12] bg-gradient-to-br from-[#061024] via-[#0B1B3B] to-[#040914] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-5xl px-6">
        <p className="text-center text-xs font-semibold tracking-wide text-white/70">
          Komitmen kami untuk setiap pemilik usaha yang ingin berkembang
        </p>

        <blockquote className="mx-auto mt-6 max-w-4xl text-center font-display text-2xl leading-[1.32] font-semibold tracking-[-0.025em] text-white sm:text-4xl">
          “Usaha yang kuat layak tampil meyakinkan sejak pandangan pertama. Kami menyatukan
          website, desain poster, dan konten promosi dalam satu standar kualitas yang rapi
          agar merek Anda lebih dipercaya dan siap memenangkan perhatian pembeli.”
        </blockquote>

        <div className="mt-8 text-center">
          <p className="font-display text-lg font-bold tracking-tight text-white">
            habermedia
          </p>
          <p className="mt-1 text-sm text-white/70">
            Mitra kreatif digital untuk website, desain poster, dan konten usaha di Indonesia
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-white/[0.16] pt-12 md:grid-cols-2 md:gap-12">
          {BRAND_COMMITMENTS.map((item) => (
            <div key={item.title}>
              <p className="text-base leading-relaxed text-white/85">{item.quote}</p>
              <div className="mt-5">
                <p className="font-display text-sm font-bold text-white">{item.title}</p>
                <p className="mt-0.5 text-xs text-white/65">{item.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
