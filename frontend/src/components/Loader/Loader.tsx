interface LoaderProps {
  label?: string;
}

export function Loader({ label = 'Loading' }: LoaderProps) {
  return (
    <div className="loader">
      <span className="loader__orbit" />
      <span>{label}</span>
    </div>
  );
}