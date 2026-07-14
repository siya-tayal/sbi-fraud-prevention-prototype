export default function GoogleLogo({ size = 'large' }) {
  const sizeClass = size === 'large' ? 'text-8xl' : 'text-2xl';
  return (
    <span
      className={`${sizeClass} font-normal select-none tracking-tight`}
      style={{ fontFamily: "'Product Sans', arial, sans-serif" }}
    >
      <span style={{ color: '#4285F4' }}>G</span>
      <span style={{ color: '#EA4335' }}>o</span>
      <span style={{ color: '#FBBC05' }}>o</span>
      <span style={{ color: '#4285F4' }}>g</span>
      <span style={{ color: '#34A853' }}>l</span>
      <span style={{ color: '#EA4335' }}>e</span>
    </span>
  );
}
