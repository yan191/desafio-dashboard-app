const TEXT_SIZES = {
  xsmall: {bodySize: 'text-xs', titleSize: 'text-xl'},
  small: {bodySize: 'text-xs', titleSize: 'text-2xl'},
  normal: {bodySize: 'text-xs', titleSize: 'text-4xl'}
}

export function DashboardLogo({ className, size = 'normal'}: { className?: string, size?: 'normal' | 'small' | 'xsmall' }) {
  const textSize = TEXT_SIZES[size];

  return (
    <div className={className}>
      <p className={`${textSize.bodySize} tracking-widest font-thin leading-none text-white`}>
        DESAFIO
      </p>
      <p className={`${textSize.titleSize} font-bold underline leading-none text-white`}>
        CHAMADOS
      </p>
    </div>
  );
}