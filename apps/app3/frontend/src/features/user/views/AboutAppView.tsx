import { ShieldCheck, Info, Sparkles, Mail, Building2, CheckCircle2 } from 'lucide-react';

export default function AboutAppView() {
  const features = [
    'Pemantauan status dan jadwal imunisasi Tetanus Toksoid (TT) pranikah',
    'Validasi interval dosis imunisasi TT1–TT5 secara otomatis',
    'Unggah & verifikasi sertifikat/bukti imunisasi oleh tenaga kesehatan',
    'Edukasi kesehatan pranikah dan persiapan kehamilan sehat',
    'Informasi faskes rujukan & hitung mundur hari pernikahan',
  ];

  return (
    <div className='max-w-3xl mx-auto space-y-6 pb-10'>
      {/* Header Card */}
      <div className='bg-white rounded-2xl border border-[#e6eeff] p-6 sm:p-8 shadow-xs'>
        <div className='flex flex-col sm:flex-row sm:items-center gap-4'>
          <div className='w-14 h-14 rounded-2xl bg-rose-50 text-[#e11d48] flex items-center justify-center shrink-0'>
            <ShieldCheck size={28} />
          </div>
          <div className='flex-1'>
            <div className='flex flex-wrap items-center gap-2'>
              <h1 className='text-2xl font-extrabold text-[#121c2a] tracking-tight'>TEMANI</h1>
              <span className='px-2.5 py-0.5 text-xs font-bold rounded-full bg-rose-50 text-[#e11d48]'>
                Versi 1.1.0
              </span>
            </div>
            <p className='text-sm text-[#64748B] mt-1'>
              Teknologi Edukasi Pranikah & Pemantauan Imunisasi Tetanus — Ekosistem SIBIRU
            </p>
          </div>
        </div>

        <p className='text-sm text-[#334155] leading-relaxed mt-5'>
          TEMANI hadir untuk mendampingi calon pengantin dalam memantau kelengkapan imunisasi
          Tetanus Toksoid (TT), menyimpan bukti vaksinasi secara aman, serta mempelajari edukasi
          kesehatan pranikah.
        </p>
      </div>

      {/* Fitur Utama */}
      <div className='bg-white rounded-2xl border border-[#e6eeff] p-6 shadow-xs'>
        <div className='flex items-center gap-2 mb-4'>
          <Sparkles size={18} className='text-[#e11d48]' />
          <h2 className='text-base font-bold text-[#121c2a]'>Fitur Utama Aplikasi</h2>
        </div>
        <ul className='space-y-2.5'>
          {features.map((item, idx) => (
            <li key={idx} className='flex items-start gap-2.5 text-sm text-[#334155]'>
              <CheckCircle2 size={16} className='text-[#e11d48] shrink-0 mt-0.5' />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Keamanan & Institusi */}
      <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
        <div className='bg-white rounded-2xl border border-[#e6eeff] p-5 shadow-xs'>
          <div className='flex items-center gap-2 mb-2'>
            <ShieldCheck size={18} className='text-emerald-600' />
            <h2 className='text-sm font-bold text-[#121c2a]'>Privasi & Keamanan Data</h2>
          </div>
          <p className='text-xs text-[#64748B] leading-relaxed'>
            Dokumen bukti imunisasi divalidasi menggunakan magic-bytes dan dilindungi kontrol akses
            privat, enkripsi kata sandi, serta pemulihan akun via email terverifikasi.
          </p>
        </div>

        <div className='bg-white rounded-2xl border border-[#e6eeff] p-5 shadow-xs'>
          <div className='flex items-center gap-2 mb-2'>
            <Building2 size={18} className='text-[#e11d48]' />
            <h2 className='text-sm font-bold text-[#121c2a]'>Pengembang & Dukungan</h2>
          </div>
          <p className='text-xs text-[#64748B] leading-relaxed mb-3'>
            Dikembangkan untuk ekosistem layanan kesehatan <strong>STIKes Budi Luhur Cimahi</strong>.
          </p>
          <div className='flex items-center gap-2 text-xs text-[#334155]'>
            <Mail size={14} className='text-[#e11d48]' />
            <span>admin@budiluhur.ac.id</span>
          </div>
        </div>
      </div>

      <div className='flex items-center justify-center gap-1.5 text-xs text-[#94A3B8]'>
        <Info size={13} />
        <span>TEMANI v1.1.0 • Bagian dari Ekosistem Aplikasi SIBIRU</span>
      </div>
    </div>
  );
}

