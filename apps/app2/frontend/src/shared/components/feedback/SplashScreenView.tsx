import { SplashIllustration } from './SplashIllustration';

export interface SplashScreenViewProps {
  statusText?: string;
  fullScreen?: boolean;
}

export function SplashScreenView({
  statusText = 'Memuat aplikasi...',
  fullScreen = true,
}: SplashScreenViewProps) {
  return (
    <div
      className={`relative w-full ${
        fullScreen ? 'h-[100dvh] max-h-[100dvh]' : 'h-full min-h-[420px]'
      } bg-[#FAF8F5] flex flex-col items-center justify-between p-6 sm:p-8 md:p-10 select-none overflow-hidden box-border`}
    >
      <div className='shrink-0 w-full pt-safe h-6 sm:h-8' />

      <div className='flex-1 min-h-0 flex flex-col items-center justify-center text-center my-auto px-4 max-w-sm sm:max-w-md w-full'>
        <div className='mb-5 sm:mb-6'>
          <SplashIllustration size={135} className='sm:w-[155px] sm:h-[155px]' />
        </div>

        <h1 className='font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#182220] tracking-tight mb-2'>
          Pilluna
        </h1>

        <p className='text-sm sm:text-base font-medium text-[#115E59] max-w-xs sm:max-w-sm leading-snug'>
          Pendamping Minum Pil KB
        </p>
      </div>

      <div className='shrink-0 w-full max-w-xs flex flex-col items-center gap-2.5 pb-safe pb-6 sm:pb-8'>
        <div className='flex items-center gap-2'>
          <span className='w-2 h-2 rounded-full bg-[#115E59] animate-pulse' />
          <span className='w-2 h-2 rounded-full bg-[#115E59]/60 animate-pulse delay-150' />
          <span className='w-2 h-2 rounded-full bg-[#C26D53] animate-pulse delay-300' />
        </div>
        <span className='text-xs text-[#72827E] font-medium'>
          {statusText}
        </span>
      </div>
    </div>
  );
}

export default SplashScreenView;
