import { CheckCircle } from 'lucide-react';

interface ResultCardProps {
  title: string;
  value: string;
  subtitle?: string;
  confidence?: number;
  onRecalculate?: () => void;
}

export default function ResultCard({ title, value, subtitle, confidence, onRecalculate }: ResultCardProps) {
  return (
    <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-lg shadow-lg p-6 animate-fade-in">
      <div className="flex items-center justify-center mb-4">
        <CheckCircle className="w-12 h-12 text-green-600" />
      </div>

      <h3 className="text-xl font-semibold text-gray-800 text-center mb-2">
        {title}
      </h3>

      <div className="text-center">
        <p className="text-3xl font-bold text-green-700 mb-2">
          {value}
        </p>

        {subtitle && (
          <p className="text-gray-600 text-sm mb-2">
            {subtitle}
          </p>
        )}

        {confidence !== undefined && (
          <p className="text-gray-600 text-sm">
            Confidence: {confidence.toFixed(1)}%
          </p>
        )}
      </div>

      {onRecalculate && (
        <div className="mt-6 text-center">
          <button
            onClick={onRecalculate}
            className="bg-white text-green-700 px-6 py-2 rounded-md border border-green-300 hover:bg-green-50 transition-colors font-medium"
          >
            Recalculate
          </button>
        </div>
      )}
    </div>
  );
}
