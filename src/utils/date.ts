export function getArabicDates(): { hijri: string; gregorian: string } {
  try {
    const now = new Date();
    // Gregorian in Arabic
    const gregorian = new Intl.DateTimeFormat('ar-EG', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(now);

    // Hijri in Arabic using Islamic Umm al-Qura calendar
    const hijri = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(now);

    return { hijri, gregorian };
  } catch {
    return {
      hijri: 'هجري',
      gregorian: new Date().toLocaleDateString('ar-EG'),
    };
  }
}

export function toArabicNumerals(num: number, useArabicIndic: boolean = false): string {
  if (!useArabicIndic) return num.toLocaleString('en-US');
  return num.toLocaleString('ar-EG');
}
