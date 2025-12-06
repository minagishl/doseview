import type { Medicine } from '../types';

interface TimeGroup {
  time: string;
  medicines: Medicine[];
}

export async function exportAsImage(medicines: Medicine[]): Promise<void> {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const groupByTime = (): TimeGroup[] => {
    const groups: { [key: string]: Medicine[] } = {};

    medicines.forEach((medicine) => {
      medicine.times.forEach((time) => {
        if (!groups[time]) {
          groups[time] = [];
        }
        groups[time].push(medicine);
      });
    });

    return Object.entries(groups)
      .sort((a, b) => {
        const timeOrder = ['朝', '昼', '夕', '夜', '就寝前'];
        const indexA = timeOrder.indexOf(a[0]);
        const indexB = timeOrder.indexOf(b[0]);

        if (indexA !== -1 && indexB !== -1) {
          return indexA - indexB;
        }
        if (indexA !== -1) return -1;
        if (indexB !== -1) return 1;
        return a[0].localeCompare(b[0]);
      })
      .map(([time, meds]) => ({ time, medicines: meds }));
  };

  const timeGroups = groupByTime();

  const padding = 60;
  const lineHeight = 30;
  const groupSpacing = 40;
  const headerHeight = 100;
  const timeHeaderHeight = 60;

  const canvasWidth = 800;

  let totalHeight = padding + headerHeight + 40;
  timeGroups.forEach((group) => {
    const groupHeight =
      timeHeaderHeight + group.medicines.length * lineHeight + 55;
    totalHeight += groupHeight + groupSpacing;
  });
  totalHeight += padding;

  canvas.width = canvasWidth;
  canvas.height = totalHeight;

  // 背景
  ctx.fillStyle = '#f9fafb';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // タイトル背景
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.roundRect(padding, padding, canvas.width - padding * 2, headerHeight, 12);
  ctx.fill();
  ctx.strokeStyle = '#e5e7eb';
  ctx.lineWidth = 2;
  ctx.stroke();

  // タイトルテキスト
  ctx.fillStyle = '#111827';
  ctx.font = 'bold 36px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(
    '服薬スケジュール',
    canvas.width / 2,
    padding + headerHeight / 2 + 12
  );

  let currentY = padding + headerHeight + 40;

  for (const group of timeGroups) {
    const boxHeight =
      timeHeaderHeight + group.medicines.length * lineHeight + 55;
    const boxWidth = canvas.width - padding * 2;

    // カード背景
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(padding, currentY, boxWidth, boxHeight, 12);
    ctx.fill();

    // カード枠線
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 2;
    ctx.stroke();

    // 時間帯ヘッダー背景
    ctx.fillStyle = '#f3f4f6';
    ctx.beginPath();
    ctx.roundRect(
      padding,
      currentY,
      boxWidth,
      timeHeaderHeight,
      [12, 12, 0, 0]
    );
    ctx.fill();

    // 時間帯ヘッダー枠線（上と左右）
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 2;
    ctx.stroke();

    // 時間帯ヘッダー下部の境界線
    ctx.beginPath();
    ctx.moveTo(padding, currentY + timeHeaderHeight);
    ctx.lineTo(padding + boxWidth, currentY + timeHeaderHeight);
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 2;
    ctx.stroke();

    // 時間帯テキスト
    ctx.fillStyle = '#111827';
    ctx.font = 'bold 28px sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(
      group.time,
      padding + 30,
      currentY + timeHeaderHeight / 2 + 10
    );

    // 薬のリスト表示
    let medicineY = currentY + timeHeaderHeight + 40;

    for (const medicine of group.medicines) {
      ctx.fillStyle = '#111827';
      ctx.font = 'bold 18px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(medicine.name, padding + 30, medicineY);

      ctx.fillStyle = '#6b7280';
      ctx.font = '16px sans-serif';
      const nameWidth = ctx.measureText(medicine.name).width;
      ctx.fillText(
        `${medicine.dosage}${medicine.unit}`,
        padding + 30 + nameWidth + 15,
        medicineY
      );

      medicineY += lineHeight;
    }

    currentY += boxHeight + groupSpacing;
  }

  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.download = '服薬スケジュール.png';
  link.href = dataUrl;
  link.click();
}
