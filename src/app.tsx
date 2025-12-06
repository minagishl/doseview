import { useState } from 'preact/hooks';
import type { Medicine } from './types';
import { MedicineForm } from './components/MedicineForm';
import { MedicineSchedule } from './components/MedicineSchedule';
import { exportAsImage } from './utils/exportImage';

export function App() {
  const [medicines, setMedicines] = useState<Medicine[]>([]);

  const handleAddMedicine = (medicine: Omit<Medicine, 'id'>) => {
    const newMedicine: Medicine = {
      ...medicine,
      id: crypto.randomUUID(),
    };
    setMedicines([...medicines, newMedicine]);
  };

  const handleExportImage = () => {
    exportAsImage(medicines);
  };

  const handleDeleteMedicine = (id: string) => {
    setMedicines(medicines.filter((m) => m.id !== id));
  };

  return (
    <div class="min-h-screen bg-gray-100 py-8 px-4">
      <div class="max-w-6xl mx-auto">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h2 class="text-2xl font-bold mb-4 text-gray-800">薬を追加</h2>
            <MedicineForm onAdd={handleAddMedicine} />

            {medicines.length > 0 && (
              <div class="mt-6 bg-white p-4 rounded-lg border border-gray-300">
                <h3 class="text-lg font-bold mb-3 text-gray-800">
                  登録済みの薬
                </h3>
                <div class="space-y-2">
                  {medicines.map((med) => (
                    <div
                      key={med.id}
                      class="flex items-center justify-between p-2 bg-gray-50 rounded"
                    >
                      <div>
                        <span class="font-medium">{med.name}</span>
                        <span class="text-sm text-gray-600 ml-2">
                          {med.dosage}
                          {med.unit}
                        </span>
                      </div>
                      <button
                        onClick={() => handleDeleteMedicine(med.id)}
                        class="text-red-500 hover:text-red-700 px-2 py-1 cursor-pointer"
                      >
                        削除
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div>
            <h2 class="text-2xl font-bold mb-4 text-gray-800">スケジュール</h2>
            <MedicineSchedule
              medicines={medicines}
              onExport={handleExportImage}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
