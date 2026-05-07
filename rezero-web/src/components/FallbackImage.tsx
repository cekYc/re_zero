import { useState, useEffect } from 'react';

interface FallbackImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  charId: number;
  mode?: 'wrap' | 'hide';
}

const EXTS = ['png', 'jpg', 'jpeg', 'webp'];

export default function FallbackImage({ charId, mode = 'hide', className, style, ...props }: FallbackImageProps) {
  const [extIdx, setExtIdx] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setExtIdx(0);
    setFailed(false);
  }, [charId]);

  const handleError = () => {
    if (extIdx < EXTS.length - 1) {
      setExtIdx(prev => prev + 1);
    } else {
      setFailed(true);
    }
  };

  if (failed) {
    if (mode === 'hide') return null;
    return (
      <div 
        className={className} 
        style={{ ...style, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-elevated)' }}
      >
        <span style={{ color: 'var(--text-tertiary)', fontSize: '0.8rem' }}>Görsel Yok</span>
      </div>
    );
  }

  return (
    <img
      src={`/fotolar/${charId}.${EXTS[extIdx]}`}
      onError={handleError}
      className={className}
      style={style}
      {...props}
    />
  );
}
