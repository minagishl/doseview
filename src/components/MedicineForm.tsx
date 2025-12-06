import { useState } from 'preact/hooks';
import type { Medicine, MedicineType, MedicineUnit } from '../types';

interface MedicineFormProps {
  onAdd: (medicine: Omit<Medicine, 'id'>) => void;
}

const medicineTypes: { value: MedicineType; label: string }[] = [
  { value: 'capsule', label: 'カプセル' },
  { value: 'tablet', label: '錠剤' },
  { value: 'liquid', label: '液体' },
  { value: 'external', label: '外用薬' },
  { value: 'cream', label: 'クリーム' },
  { value: 'gel', label: 'ゲル' },
  { value: 'spray', label: 'スプレー' },
  { value: 'device', label: 'デバイス' },
  { value: 'patch', label: 'パッチ' },
  { value: 'foam', label: 'フォーム' },
  { value: 'lotion', label: 'ローション' },
  { value: 'inhaler', label: '吸入器' },
  { value: 'suppository', label: '座薬' },
  { value: 'injection', label: '注射' },
  { value: 'drop', label: '点剤' },
  { value: 'powder', label: '粉薬' },
  { value: 'ointment', label: '軟膏' },
];

const units: MedicineUnit[] = ['mg', 'μg', 'g', 'mL', '%'];

const predefinedTimes = ['朝', '昼', '夕', '夜', '就寝前'];

export function MedicineForm({ onAdd }: MedicineFormProps) {
  const [name, setName] = useState('');
  const [type, setType] = useState<MedicineType>('tablet');
  const [dosage, setDosage] = useState('');
  const [unit, setUnit] = useState<MedicineUnit>('mg');
  const [selectedTimes, setSelectedTimes] = useState<string[]>([]);
  const [customTime, setCustomTime] = useState('');

  const handleTimeToggle = (time: string) => {
    setSelectedTimes((prev) =>
      prev.includes(time) ? prev.filter((t) => t !== time) : [...prev, time]
    );
  };

  const handleAddCustomTime = () => {
    if (customTime && !selectedTimes.includes(customTime)) {
      setSelectedTimes([...selectedTimes, customTime]);
      setCustomTime('');
    }
  };

  const handleSubmit = (e: Event) => {
    e.preventDefault();
    if (!name || !dosage || selectedTimes.length === 0) return;

    onAdd({
      name,
      type,
      dosage: parseFloat(dosage),
      unit,
      times: selectedTimes,
      shape: 'round',
      color: '#ffffff',
    });

    setName('');
    setDosage('');
    setSelectedTimes([]);
  };

  return (
    <form
      onSubmit={handleSubmit}
      class="bg-white p-6 rounded-lg border border-gray-300 space-y-4"
    >
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">
          薬の名前
        </label>
        <input
          type="text"
          value={name}
          onInput={(e) => setName((e.target as HTMLInputElement).value)}
          class="w-full px-3 py-2 border border-gray-300 rounded-md"
          required
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">
          薬の種類
        </label>
        <select
          value={type}
          onChange={(e) =>
            setType((e.target as HTMLSelectElement).value as MedicineType)
          }
          class="w-full px-3 py-2 border border-gray-300 rounded-md"
        >
          {medicineTypes.map((mt) => (
            <option key={mt.value} value={mt.value}>
              {mt.label}
            </option>
          ))}
        </select>
      </div>

      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            有効成分量
          </label>
          <input
            type="number"
            step="0.01"
            value={dosage}
            onInput={(e) => setDosage((e.target as HTMLInputElement).value)}
            class="w-full px-3 py-2 border border-gray-300 rounded-md"
            required
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">
            単位
          </label>
          <select
            value={unit}
            onChange={(e) =>
              setUnit((e.target as HTMLSelectElement).value as MedicineUnit)
            }
            class="w-full px-3 py-2 border border-gray-300 rounded-md"
          >
            {units.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">
          服用時間
        </label>
        <div class="flex flex-wrap gap-2 mb-2">
          {predefinedTimes.map((time) => (
            <button
              key={time}
              type="button"
              onClick={() => handleTimeToggle(time)}
              class={`px-3 py-1 rounded-md text-sm cursor-pointer ${
                selectedTimes.includes(time)
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 text-gray-700'
              }`}
            >
              {time}
            </button>
          ))}
        </div>
        <div class="flex gap-2">
          <input
            type="text"
            value={customTime}
            onInput={(e) => setCustomTime((e.target as HTMLInputElement).value)}
            placeholder="カスタム時間を追加"
            class="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm"
          />
          <button
            type="button"
            onClick={handleAddCustomTime}
            class="px-4 py-2 bg-gray-500 text-white rounded-md text-sm cursor-pointer hover:bg-gray-600"
          >
            追加
          </button>
        </div>
        {selectedTimes.length > 0 && (
          <div class="mt-2 flex flex-wrap gap-2">
            {selectedTimes.map((time) => (
              <span
                key={time}
                class="px-2 py-1 bg-blue-100 text-blue-800 rounded text-sm"
              >
                {time}
              </span>
            ))}
          </div>
        )}
      </div>

      <button
        type="submit"
        class="w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 cursor-pointer"
      >
        薬を追加
      </button>
    </form>
  );
}
