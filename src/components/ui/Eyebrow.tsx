interface EyebrowProps {
  children: React.ReactNode;
  light?: boolean;
}

const Eyebrow = ({ children, light }: EyebrowProps) => {
  return (
    <p className={`eyebrow${light ? " eyebrow-light" : ""}`}>
      <span className="eyebrow-mark" /> {children}
    </p>
  );
};

export default Eyebrow;