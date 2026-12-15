import React from 'react';
import { Heart, ShieldCheck, Info, Sparkles, Mail, Building2, CheckCircle2 } from 'lucide-react';

export default function AboutAppView() {
  const features = [
    'Pengingat otomatis konsumsi Tablet Tambah Darah (TTD)',
    'Pemantauan kepatuhan dan pelacakan kadar Hemoglobin (Hb)',
    'Group Buddy untuk saling menyemangati bersama teman',
    'Artikel edukasi kesehatan remaja & pencegahan anemia',
    'Asisten Konsultasi AI berbasis panduan kesehatan',
  ];

  return (
    <div className='max-w-3xl mx-auto space-y-6 pb-10'>
      {/* Header Card */}
      <div className='bg-white rounded-2xl border border-[#F1DCE4] p-6 sm:p-8 shadow-xs'>
        <div className='flex flex-col sm:flex-row sm:items-center gap-4'>
          <div className='w-14 h-14 rounded-2xl bg-[#FCE7F0] text-[#B8285F] flex items-center justify-center shrink-0'>
            <Heart size={28} />
          </div>
          <div className='flex-1'>
            <div className='flex flex-wrap items-center gap-2'>
              <h1 className='text-2xl font-extrabold text-[#1E1F24] tracking-tight'>FEMORY</h1>
              <span className='px-2.5 py-0.5 text-xs font-bold rounded-full bg-[#FCE7F0] text-[#B8285F]'>
                Versi 1.0.0
              </span>
            </div>
            <p className='text-sm text-[#64748B] mt-1'>
              Sahabat Sehat Cegah Anemia — Ekosistem Layanan Kesehatan Primer Mandiri (SIBIRU)
            </p>
          </div>
        </div>

        <p className='text-sm text-[#334155] leading-relaxed mt-5'>
          FEMORY dirancang untuk membantu remaja putri memantau kepatuhan konsumsi Tablet Tambah
          Darah (TTD), mencatat perkembangan kadar Hb, serta mengakses edukasi dan konsultasi
          kesehatan secara mandiri dan terstruktur.
        </p>
      </div>

      {/* Fitur Utama */}
      <div className='bg-white rounded-2xl border border-[#F1DCE4] p-6 shadow-xs'>
        <div className='flex items-center gap-2 mb-4'>
          <Sparkles size={18} className='text-[#B8285F]' />
          <h2 className='text-base font-bold text-[#1E1F24]'>Fitur Utama Aplikasi</h2>
        </div>
        <ul className='space-y-2.5'>
          {features.map((item, idx) => (
            <li key={idx} className='flex items-start gap-2.5 text-sm text-[#334155]'>
              <CheckCircle2 size={16} className='text-[#B8285F] shrink-0 mt-0.5' />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Keamanan & Institusi */}
      <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
        <div className='bg-white rounded-2xl border border-[#F1DCE4] p-5 shadow-xs'>
          <div className='flex items-center gap-2 mb-2'>
            <ShieldCheck size={18} className='text-emerald-600' />
            <h2 className='text-sm font-bold text-[#1E1F24]'>Privasi & Keamanan Data</h2>
          </div>
          <p className='text-xs text-[#64748B] leading-relaxed'>
            Data akun dan catatan kesehatan Anda disimpan terisolasi per aplikasi dengan enkripsi
            kata sandi, pemulihan akun melalui email terverifikasi, serta perlindungan akses berbasis
            peran.
          </p>
        </div>

        <div className='bg-white rounded-2xl border border-[#F1DCE4] p-5 shadow-xs'>
          <div className='flex items-center gap-2 mb-2'>
            <Building2 size={18} className='text-[#B8285F]' />
            <h2 className='text-sm font-bold text-[#1E1F24]'>Pengembang & Dukungan</h2>
          </div>
          <p className='text-xs text-[#64748B] leading-relaxed mb-3'>
            Dikembangkan untuk ekosistem layanan kesehatan <strong>STIKes Budi Luhur Cimahi</strong>.
          </p>
          <div className='flex items-center gap-2 text-xs text-[#334155]'>
            <Mail size={14} className='text-[#B8285F]' />
            <span>admin@budiluhur.ac.id</span>
          </div>
        </div>
      </div>

      <div className='flex items-center justify-center gap-1.5 text-xs text-[#94A3B8]'>
        <Info size={13} />
        <span>FEMORY v1.0.0 • Bagian dari Ekosistem Aplikasi SIBIRU</span>
      </div>
    </div>
  );
}

