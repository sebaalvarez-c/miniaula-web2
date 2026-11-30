import { BackButton } from './BackButton';

interface PageHeaderProps {
  title: string;
  onBack: () => void;
}

export function PageHeader({ title, onBack }: PageHeaderProps) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <BackButton label="Volver" onClick={onBack} />
      <h1 className="text-xl font-bold text-primary">{title}</h1>
    </div>
  );
}
