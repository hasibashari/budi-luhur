import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Check,
  AlertCircle,
  Loader2,
  LogOut,
  Pill,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import { useAuth } from '@/src/features/auth/context/AuthContext';
import { saveUserInitialSetupAction } from '../api/userRepository';
import { Button } from '@/src/shared/components/ui/Button';
import { PillScreeningSection } from '../components/PillScreeningSection';
import { ProofDocumentUploader } from '../components/ProofDocumentUploader';
import { PillTypeCardSelector, PillOption } from '../components/PillTypeCardSelector';
import { BasicProfileFormFields } from '../components/BasicProfileFormFields';
import { PillScreeningAnswers, VerificationDocumentPayload } from '../types';

export type { PillOption };

export function SetupProfileView() {
  const navigate = useNavigate();
  const { user: authUser, updateUser, logout } = useAuth();

  // Wizard Step State (Step 1: Profil & Pil KB, Step 2: Persyaratan & Dokumen)
  const [currentStep, setCurrentStep] = useState<1 | 2>(1);

  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Form States – Step 1: Data Profil Dasar & Pilihan Pil KB
  const [pillType, setPillType] = useState<PillOption>('Pil KB Kombinasi');
  const [schoolOrOrg, setSchoolOrOrg] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const today = new Date();
  const maxDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  const [height, setHeight] = useState<string>('');
  const [weight, setWeight] = useState<string>('');

  // Form States – Step 2: 8 Pertanyaan Skrining Persyaratan
  const [screeningAnswers, setScreeningAnswers] = useState<PillScreeningAnswers>({
    age: '',
    childrenCount: '',
    hasContraindications: null,
    hasHypertension: null,
    hasBloodClotOrStroke: null,
    hasBreastCancer: null,
    hasSevereLiverDisease: null,
    willingToTakeDaily: null,
  });

  // Form States – Step 2: Unggah Dokumen Bukti
  const [uploadedDocument, setUploadedDocument] = useState<VerificationDocumentPayload | null>(
    null,
  );
  const [documentError, setDocumentError] = useState<string | null>(null);

  // Navigasi ke Step 2 setelah validasi Step 1
  const handleNextStep = () => {
    if (!schoolOrOrg.trim()) {
      setErrorMessage('Silakan masukkan nama faskes/puskesmas atau domisili Anda.');
      return;
    }
    setErrorMessage(null);
    setCurrentStep(2);
  };

  // Navigasi kembali ke Step 1
  const handlePrevStep = () => {
    setErrorMessage(null);
    setDocumentError(null);
    setCurrentStep(1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validasi Step 1
    if (!schoolOrOrg.trim()) {
      setErrorMessage('Silakan masukkan nama faskes/puskesmas atau domisili Anda.');
      setCurrentStep(1);
      return;
    }
    if (!authUser?.id) {
      setErrorMessage('Sesi pengguna tidak valid. Silakan login kembali.');
      return;
    }

    // Validasi Step 2: 8 Pertanyaan Skrining
    if (
      screeningAnswers.age === '' ||
      Number(screeningAnswers.age) < 15 ||
      Number(screeningAnswers.age) > 65
    ) {
      setErrorMessage('Silakan masukkan usia akseptor yang valid (15 - 65 tahun).');
      setCurrentStep(2);
      return;
    }

    if (screeningAnswers.childrenCount === '' || Number(screeningAnswers.childrenCount) < 0) {
      setErrorMessage('Silakan masukkan jumlah anak yang valid (minimal 0).');
      setCurrentStep(2);
      return;
    }

    const unansweredYesNo =
      screeningAnswers.hasContraindications === null ||
      screeningAnswers.hasHypertension === null ||
      screeningAnswers.hasBloodClotOrStroke === null ||
      screeningAnswers.hasBreastCancer === null ||
      screeningAnswers.hasSevereLiverDisease === null ||
      screeningAnswers.willingToTakeDaily === null;

    if (unansweredYesNo) {
      setErrorMessage(
        'Mohon lengkapi seluruh 8 pertanyaan pada bagian Persyaratan Penggunaan Pil KB.',
      );
      setCurrentStep(2);
      return;
    }

    // Dokumen bukti bersifat opsional karena akun langsung aktif tanpa verifikasi admin
    setIsSaving(true);
    setErrorMessage(null);
    setDocumentError(null);

    try {
      const res = await saveUserInitialSetupAction(authUser.id, {
        schoolOrOrg: schoolOrOrg.trim(),
        pillType,
        dateOfBirth: dateOfBirth || undefined,
        height: height ? Number(height) : undefined,
        weight: weight ? Number(weight) : undefined,
        screening: screeningAnswers,
        document: uploadedDocument || undefined,
      });

      if (res.success) {
        updateUser({
          schoolOrOrg: schoolOrOrg.trim(),
          pillType,
          isProfileComplete: true,
          verificationStatus: 'Approved',
        });
        navigate('/user/dashboard', { replace: true });
      } else {
        setErrorMessage(res.error || 'Gagal menyimpan data setup profil.');
      }
    } catch {
      setErrorMessage('Terjadi kendala sistem saat menyimpan profil.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className='flex-1 min-h-[100dvh] w-full bg-[#FAF8F5] flex flex-col justify-start sm:justify-center items-center p-3 sm:p-6 md:p-8 pb-6 sm:pb-8 box-border relative overflow-x-hidden'>
      <div className='w-full max-w-2xl bg-white rounded-2xl sm:rounded-3xl border border-[#E6E1D8] shadow-xs p-5 sm:p-8 relative z-10 flex flex-col gap-5 my-auto'>
        {/* Header Pilluna Brand & Step Status */}
        <div>
          <div className='flex items-center justify-between mb-3'>
            <span className='font-display text-lg sm:text-xl font-semibold tracking-tight text-[#182220]'>
              Pilluna
            </span>
            <div className='flex items-center gap-1.5'>
              <span className='text-[11px] sm:text-xs font-semibold text-[#115E59] bg-[#E6F2F0] px-3 py-1 rounded-full border border-[#D3EAE6]'>
                Langkah {currentStep} dari 2
              </span>
            </div>
          </div>

          {/* Stepper Progress Bar & Tabs */}
          <div className='mt-2 mb-4'>
            <div className='grid grid-cols-2 gap-2 text-xs font-semibold mb-2.5'>
              {/* Tab Step 1 */}
              <button
                type='button'
                onClick={() => setCurrentStep(1)}
                className={`flex items-center gap-2 p-2.5 rounded-xl transition-colors text-left cursor-pointer min-w-0 ${
                  currentStep === 1
                    ? 'bg-[#E6F2F0] text-[#115E59] border border-[#D3EAE6]'
                    : 'bg-[#FAF8F5] text-[#72827E] hover:bg-[#F3EFEA] border border-[#E6E1D8]'
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                    currentStep === 1
                      ? 'bg-[#115E59] text-white'
                      : 'bg-[#115E59] text-white'
                  }`}
                >
                  {currentStep === 2 ? <Check size={13} strokeWidth={3} /> : '1'}
                </div>
                <div className='min-w-0 flex-1'>
                  <span className='block text-[11px] sm:text-xs leading-tight font-bold truncate'>
                    Profil & Pil KB
                  </span>
                  <span className='text-[10px] text-[#72827E] font-normal hidden sm:block'>
                    Jenis Pil & Domisili
                  </span>
                </div>
              </button>

              {/* Tab Step 2 */}
              <button
                type='button'
                onClick={() => {
                  if (schoolOrOrg.trim()) {
                    setErrorMessage(null);
                    setCurrentStep(2);
                  } else {
                    setErrorMessage('Silakan isi domisili/faskes sebelum ke langkah skrining.');
                  }
                }}
                className={`flex items-center gap-2 p-2.5 rounded-xl transition-colors text-left cursor-pointer min-w-0 ${
                  currentStep === 2
                    ? 'bg-[#E6F2F0] text-[#115E59] border border-[#D3EAE6]'
                    : 'bg-[#FAF8F5] text-[#72827E] hover:bg-[#F3EFEA] border border-[#E6E1D8]'
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                    currentStep === 2
                      ? 'bg-[#115E59] text-white'
                      : 'bg-[#E6E1D8] text-[#42524E]'
                  }`}
                >
                  2
                </div>
                <div className='min-w-0 flex-1'>
                  <span className='block text-[11px] sm:text-xs leading-tight font-bold truncate'>
                    Skrining Kesehatan
                  </span>
                  <span className='text-[10px] text-[#72827E] font-normal hidden sm:block'>
                    8 Pertanyaan Singkat
                  </span>
                </div>
              </button>
            </div>

            {/* Stepper Progress Line */}
            <div className='w-full h-1.5 bg-[#F3EFEA] rounded-full overflow-hidden flex'>
              <div
                className='h-full bg-[#115E59] transition-all duration-300'
                style={{ width: currentStep === 1 ? '50%' : '100%' }}
              />
            </div>
          </div>

          <div>
            <h1 className='font-display text-xl sm:text-2xl font-semibold text-[#182220] tracking-tight'>
              {currentStep === 1 ? 'Lengkapi Profil Awal' : 'Skrining Kesehatan Singkat'}
            </h1>
            <p className='text-xs sm:text-sm text-[#42524E] mt-1 leading-relaxed'>
              {currentStep === 1
                ? `Halo, ${authUser?.name || 'Akseptor Setia'}. Pilih jenis pil KB yang Anda gunakan dan faskes atau domisili Anda.`
                : 'Jawab 8 pertanyaan skrining medis agar panduan dosis dan pengingat lebih tepat. Anda langsung masuk ke beranda setelahnya.'}
            </p>
          </div>
        </div>

        {/* Error Alert */}
        {errorMessage && (
          <div className='p-3 sm:p-3.5 rounded-2xl bg-[#FEF2F2] border border-[#FECACA] text-[#DC2626] text-xs sm:text-sm font-semibold flex items-center gap-2 animate-fade-in'>
            <AlertCircle size={16} className='text-[#DC2626] shrink-0' />
            <span className='break-words flex-1 min-w-0'>
              {typeof errorMessage === 'string'
                ? errorMessage
                : (errorMessage as any)?.message || JSON.stringify(errorMessage)}
            </span>
          </div>
        )}

        {/* Form Container */}
        <form onSubmit={handleSubmit} noValidate className='flex flex-col gap-4'>
          {/* ============================================================ */}
          {/* LANGKAH 1: DATA PROFIL & PIL KB                              */}
          {/* ============================================================ */}
          {currentStep === 1 && (
            <div className='flex flex-col gap-4 animate-fade-in'>
              {/* Pilihan Jenis Pil KB (Bisa di-klik) */}
              <PillTypeCardSelector value={pillType} onChange={setPillType} />

              {/* Data Profil Dasar (Faskes, Tanggal Lahir, BB/TB) */}
              <BasicProfileFormFields
                schoolOrOrg={schoolOrOrg}
                onSchoolOrOrgChange={setSchoolOrOrg}
                dateOfBirth={dateOfBirth}
                onDateOfBirthChange={setDateOfBirth}
                maxDate={maxDate}
                height={height}
                onHeightChange={setHeight}
                weight={weight}
                onWeightChange={setWeight}
              />

              {/* Action Row - Step 1 */}
              <div className='pt-4 mt-2 border-t border-[#E2E8F0] flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3'>
                <button
                  type='button'
                  onClick={() => logout()}
                  className='w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-3 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-bold transition-all shadow-2xs cursor-pointer min-h-[44px]'
                  title='Keluar dari sesi dan kembali ke halaman masuk'
                >
                  <LogOut size={15} className='text-slate-500' />
                  <span>Ganti Akun</span>
                </button>

                <Button
                  type='button'
                  variant='primary'
                  size='md'
                  shape='pill'
                  onClick={handleNextStep}
                  icon={<ArrowRight size={16} />}
                  className='w-full sm:w-auto px-5 sm:px-8 py-3 font-bold shadow-xs shadow-[#0D9488]/20 text-xs sm:text-sm flex items-center justify-center gap-2 min-h-[44px]'
                >
                  Lanjut ke Persyaratan Skrining
                </Button>
              </div>
            </div>
          )}

          {/* ============================================================ */}
          {/* LANGKAH 2: PERSYARATAN SKRINING MEDIS & UNGGAH DOKUMEN       */}
          {/* ============================================================ */}
          {currentStep === 2 && (
            <div className='flex flex-col gap-4 animate-fade-in'>
              {/* Ringkasan Singkat Pilihan Langkah 1 */}
              <div className='p-3 sm:p-3.5 rounded-2xl bg-[#F0FDFA] border border-[#CCFBF1] flex items-center justify-between gap-2.5 text-xs text-[#0D9488]'>
                <div className='flex items-center gap-2 min-w-0 flex-1'>
                  <Pill size={16} className='shrink-0 text-[#0D9488]' />
                  <div className='truncate flex items-center min-w-0 flex-1'>
                    <span className='font-extrabold text-[#0F172A] shrink-0'>{pillType}</span>
                    <span className='mx-1.5 text-slate-300 shrink-0'>•</span>
                    <span className='text-slate-600 truncate block min-w-0 flex-1'>{schoolOrOrg}</span>
                  </div>
                </div>
                <button
                  type='button'
                  onClick={() => setCurrentStep(1)}
                  className='shrink-0 text-[11px] font-bold text-[#0D9488] underline hover:text-teal-800 cursor-pointer ml-1'
                >
                  Ubah Profil
                </button>
              </div>

              {/* Bagian 1: Persyaratan Penggunaan Pil KB (8 Pertanyaan) */}
              <PillScreeningSection
                answers={screeningAnswers}
                onChange={updated => setScreeningAnswers(prev => ({ ...prev, ...updated }))}
                pillType={pillType}
              />

              {/* Bagian 2: Unggah Dokumen Bukti Status Pernikahan */}
              <ProofDocumentUploader
                document={uploadedDocument}
                onChange={setUploadedDocument}
                error={documentError}
              />

              {/* Action Row - Step 2 */}
              <div className='pt-4 mt-2 border-t border-[#E2E8F0] flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3'>
                <button
                  type='button'
                  onClick={handlePrevStep}
                  className='w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-3 rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-bold transition-all shadow-2xs cursor-pointer min-h-[44px]'
                >
                  <ArrowLeft size={15} className='text-slate-500' />
                  <span>Kembali ke Profil</span>
                </button>

                <Button
                  type='submit'
                  variant='primary'
                  size='md'
                  shape='rounded'
                  disabled={isSaving}
                  icon={
                    isSaving ? (
                      <Loader2 size={15} className='animate-spin' />
                    ) : (
                      <ShieldCheck size={16} />
                    )
                  }
                  className='w-full sm:w-auto px-6 py-3 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 min-h-[44px]'
                >
                  {isSaving ? 'Menyimpan...' : 'Simpan & Masuk ke Beranda'}
                </Button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}

export default SetupProfileView;
