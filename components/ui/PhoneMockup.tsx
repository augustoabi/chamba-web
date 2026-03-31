import ChambaLogo from './ChambaLogo';

interface PhoneMockupProps {
  className?: string;
  screenContent?: React.ReactNode;
}

export default function PhoneMockup({ className = '', screenContent }: PhoneMockupProps) {
  return (
    <div className={`relative ${className}`}>
      {/* Phone frame */}
      <div className="relative w-[280px] h-[580px] bg-neutral-900 rounded-[3rem] p-3 shadow-2xl">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-36 h-7 bg-neutral-900 rounded-b-2xl z-10" />
        {/* Screen */}
        <div className="w-full h-full bg-white rounded-[2.2rem] overflow-hidden">
          {screenContent || (
            <div className="w-full h-full bg-primary-600 flex items-center justify-center">
              <ChambaLogo size={130} color="white" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
