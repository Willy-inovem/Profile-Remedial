import Image from "next/image";

export default function ProfilPage() {
  return (
    <main className="min-h-screen bg-white font-sans">
      {/* Header merah */}
      <div className="bg-red-700 py-10 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-40 h-40 rounded-full bg-white -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-60 h-60 rounded-full bg-white translate-x-1/4 translate-y-1/4" />
        </div>
        <p className="text-red-200 text-sm font-medium tracking-widest uppercase mb-1">
          Biodata Siswa
        </p>
        <h1 className="text-white text-4xl font-bold tracking-tight">
          Willy Inovem Marwinata
        </h1>
        <p className="text-red-200 mt-2 text-base">XI-RPL 8</p>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-10 space-y-8">
        {/* Foto + Info Cepat */}
        <div className="flex flex-col sm:flex-row gap-8 items-center sm:items-start">
          {/* Foto */}
          <div className="flex-shrink-0">
            <div className="w-44 h-52 rounded-2xl overflow-hidden border-4 border-red-700 shadow-lg relative">
              <Image
                src="/profile/foto.jpeg"
                alt="Foto Willy Inovem Marwinata"
                fill
                className="object-cover object-top"
                priority
              />
            </div>
          </div>

          {/* Info Singkat */}
          <div className="flex-1 space-y-3 text-center sm:text-left">
            <div className="inline-block bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-1 rounded-full font-medium">
              Pelajar Aktif
            </div>

            <div className="space-y-2 pt-1">
              <InfoRow icon="🏫" label="Sekolah" value="SMK / XI-RPL 6" />
              <InfoRow icon="📍" label="Tempat Lahir" value="Kediri" />
              <InfoRow icon="🎂" label="Tanggal Lahir" value="10 November 2008" />
            </div>
          </div>
        </div>

        {/* Motto */}
        <div className="bg-red-700 rounded-2xl px-8 py-6 text-center shadow-md">
          <p className="text-red-200 text-xs tracking-widest uppercase mb-2">
            Motto Hidup
          </p>
          <blockquote className="text-white text-lg font-semibold leading-relaxed italic">
            &ldquo;Jadilah versi terbaik dari diri sendiri setiap harinya.&rdquo;
          </blockquote>
        </div>

        {/* Grid Info Detail */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <InfoCard
            icon="🎮"
            title="Hobi"
            items={["Bermain Game", "Membaca"]}
          />
          <InfoCard
            icon="🌟"
            title="Cita-Cita"
            items={["Sukses secara finansial", "Banyak uang & mandiri"]}
          />
        </div>

        {/* Media Sosial */}
        <div className="rounded-2xl border border-gray-100 bg-gray-50 px-8 py-6">
          <p className="text-gray-400 text-xs tracking-widest uppercase mb-4 font-medium">
            Media Sosial
          </p>
          <a
            href="https://instagram.com/10kaizumo"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 group"
          >
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-rose-500 via-red-600 to-yellow-500 flex items-center justify-center text-white text-xl shadow-sm">
              📷
            </div>
            <div>
              <p className="text-sm text-gray-400">Instagram</p>
              <p className="text-gray-800 font-semibold group-hover:text-red-700 transition-colors">
                @10kaizumo
              </p>
            </div>
            <div className="ml-auto text-gray-300 group-hover:text-red-500 transition-colors text-lg">
              →
            </div>
          </a>
        </div>

        {/* Footer */}
        <div className="text-center pt-4 pb-8">
          <div className="w-16 h-1 bg-red-700 rounded-full mx-auto mb-4" />
          <p className="text-gray-400 text-sm">
            © 2025 · Willy Inovem Marwinata
          </p>
        </div>
      </div>
    </main>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: string;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-lg">{icon}</span>
      <div>
        <p className="text-xs text-gray-400 leading-none">{label}</p>
        <p className="text-gray-800 font-medium text-sm">{value}</p>
      </div>
    </div>
  );
}

function InfoCard({
  icon,
  title,
  items,
}: {
  icon: string;
  title: string;
  items: string[];
}) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-2xl">{icon}</span>
        <h2 className="text-gray-700 font-semibold text-base">{title}</h2>
      </div>
      <ul className="space-y-1">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-2 text-gray-600 text-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}