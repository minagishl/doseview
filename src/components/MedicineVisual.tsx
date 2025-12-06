import type { Medicine } from '../types';

interface MedicineVisualProps {
  medicine: Medicine;
  size?: 'small' | 'medium' | 'large';
}

export function MedicineVisual({
  medicine,
  size = 'medium',
}: MedicineVisualProps) {
  const sizeClasses = {
    small: 'w-8 h-8',
    medium: 'w-12 h-12',
    large: 'w-16 h-16',
  };

  const renderShape = () => {
    const baseStyle = {
      backgroundColor: medicine.color,
    };

    switch (medicine.shape) {
      case 'round':
        return (
          <div
            class={`${sizeClasses[size]} rounded-full border-2 border-gray-800`}
            style={baseStyle}
          />
        );
      case 'oval':
        return (
          <div
            class={`${sizeClasses[size]} rounded-full border-2 border-gray-800`}
            style={{ ...baseStyle, transform: 'scaleX(1.4)' }}
          />
        );
      case 'capsule':
        return (
          <div
            class={`${sizeClasses[size]} rounded-full border-2 border-gray-800 flex`}
            style={{ transform: 'scaleX(1.8)' }}
          >
            <div class="w-1/2 h-full" style={baseStyle} />
            <div
              class="w-1/2 h-full"
              style={{
                backgroundColor: adjustBrightness(medicine.color, -20),
              }}
            />
          </div>
        );
      case 'square':
        return (
          <div
            class={`${sizeClasses[size]} rounded-sm border-2 border-gray-800`}
            style={baseStyle}
          />
        );
      default:
        return (
          <div
            class={`${sizeClasses[size]} rounded-md border-2 border-gray-800`}
            style={baseStyle}
          />
        );
    }
  };

  return (
    <div class="flex flex-col items-center gap-2">
      {renderShape()}
      <div class="text-xs text-center">
        <div class="font-medium">{medicine.name}</div>
        <div class="text-gray-600">
          {medicine.dosage}
          {medicine.unit}
        </div>
      </div>
    </div>
  );
}

function adjustBrightness(color: string, amount: number): string {
  const hex = color.replace('#', '');
  const r = Math.max(
    0,
    Math.min(255, parseInt(hex.substring(0, 2), 16) + amount)
  );
  const g = Math.max(
    0,
    Math.min(255, parseInt(hex.substring(2, 4), 16) + amount)
  );
  const b = Math.max(
    0,
    Math.min(255, parseInt(hex.substring(4, 6), 16) + amount)
  );
  return `#${r.toString(16).padStart(2, '0')}${g
    .toString(16)
    .padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}
