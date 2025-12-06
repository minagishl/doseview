import { useRef } from 'preact/hooks';
import type { Medicine } from '../types';

interface MedicineScheduleProps {
  medicines: Medicine[];
  onExport: () => void;
}

export function MedicineSchedule({
  medicines,
  onExport,
}: MedicineScheduleProps) {
  const scheduleRef = useRef<HTMLDivElement>(null);

  const groupByTime = () => {
    const groups: { [key: string]: Medicine[] } = {};

    medicines.forEach((medicine) => {
      medicine.times.forEach((time) => {
        if (!groups[time]) {
          groups[time] = [];
        }
        groups[time].push(medicine);
      });
    });

    return Object.entries(groups).sort((a, b) => {
      const timeOrder = ['朝', '昼', '夕', '夜', '就寝前'];
      const indexA = timeOrder.indexOf(a[0]);
      const indexB = timeOrder.indexOf(b[0]);

      if (indexA !== -1 && indexB !== -1) {
        return indexA - indexB;
      }
      if (indexA !== -1) return -1;
      if (indexB !== -1) return 1;
      return a[0].localeCompare(b[0]);
    });
  };

  const timeGroups = groupByTime();

  if (medicines.length === 0) {
    return (
      <div class="text-center text-gray-500 py-8">薬を追加してください</div>
    );
  }

  return (
    <div class="space-y-4">
      <div
        ref={scheduleRef}
        class="bg-white p-8 rounded-lg border border-gray-300"
        id="medicine-schedule"
      >
        <h2 class="text-2xl font-bold text-center mb-6">服薬スケジュール</h2>
        <div class="space-y-6">
          {timeGroups.map(([time, meds]) => (
            <div key={time} class="border-2 border-gray-800 rounded-lg p-4">
              <h3 class="text-xl font-bold mb-4 text-gray-800">{time}</h3>
              <div class="space-y-2">
                {meds.map((med) => (
                  <div key={med.id} class="text-gray-800">
                    <span class="font-bold">{med.name}</span>
                    <span class="text-gray-600 ml-2">
                      {med.dosage}
                      {med.unit}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <button
        onClick={onExport}
        class="w-full bg-green-500 text-white py-3 px-6 rounded-md hover:bg-green-600 font-medium cursor-pointer"
      >
        画像として保存
      </button>
    </div>
  );
}
