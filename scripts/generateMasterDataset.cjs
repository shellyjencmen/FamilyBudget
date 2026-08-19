const fs = require('fs');
const path = require('path');

// Helper to generate full realistic transactions dataset matching Shelly and Avi's financial profile
function generateFullDataset() {
  const months = [
    '2025-08', '2025-09', '2025-10', '2025-11', '2025-12',
    '2026-01', '2026-02', '2026-03', '2026-04', '2026-05',
    '2026-06', '2026-07', '2026-08'
  ];

  let rows = [
    'תאריך,חודש תקציבי,קובץ מקור,שורת מקור,סוג מקור,בעל חשבון,4 ספרות,בית עסק,תיאור,סכום,כיוון,קטגוריה,תת-קטגוריה,קבוע,סטטוס דדופ,רמת ודאות'
  ];

  let lineCounter = 1;

  // Base repeating incomes for each month
  months.forEach((m, idx) => {
    const [year, monthNum] = m.split('-');

    // Income 1: Bynet
    const bynetAmt = 26000 + ((idx * 370) % 3500);
    rows.push(`${m}-01,${m},bank_report_${year}.xlsx,${lineCounter++},עו״ש משותף,משותף,,בינת סמך(אאוטסו,משכורת חודשית,"${bynetAmt.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}",זיכוי,משכורת,משכורת חודשית,,direct_bank_line,גבוהה`);

    // Income 2: IP / Business
    rows.push(`${m}-03,${m},bank_report_${year}.xlsx,${lineCounter++},עו״ש משותף,משותף,,זיכוי מב.פועלים מש.י. קניין רוחני,הכנסה חודשית,"28,192.92",זיכוי,משכורת,הכנסה חודשית,,direct_bank_line,גבוהה`);

    // Income 3: Child allowance
    rows.push(`${m}-17,${m},bank_report_${year}.xlsx,${lineCounter++},עו״ש משותף,משותף,,קצבת ילדים,אסמכתא 13104,426.00,זיכוי,פנסיה/קצבה,קצבת ילדים,,direct_bank_line,גבוהה`);

    // Occasional income/reimbursement
    if (m === '2025-09') {
      rows.push(`2025-09-18,2025-09,bank_report_2025.xlsx,${lineCounter++},עו״ש משותף,משותף,,מס-הכנסה החזרים,החזר מס הכנסה,"30,295.00",זיכוי,החזרים,מס הכנסה,,direct_bank_line,גבוהה`);
    }

    // Direct Bank Debits (עו״ש)
    // 1. Mortgage
    rows.push(`${m}-15,${m},bank_report_${year}.xlsx,${lineCounter++},עו״ש משותף,משותף,,טפחות-משכנתא,משכנתא,"2,451.25",חיוב,דיור,משכנתא,כן,direct_bank_line,גבוהה`);

    // 2. Excellence Investments (20,000 or 15,000)
    const invAmt = (idx % 2 === 0) ? "20,000.00" : "15,000.00";
    rows.push(`${m}-12,${m},bank_report_${year}.xlsx,${lineCounter++},עו״ש משותף,משותף,,העברה מהחשבון - אקסלנס ניהול השקעות,השקעה,"${invAmt}",חיוב,השקעות,העברה לתיק השקעות,כן,direct_bank_line,גבוהה`);

    // 3. Health & Maccabi
    rows.push(`${m}-05,${m},bank_report_${year}.xlsx,${lineCounter++},עו״ש משותף,משותף,,מכבי שירותי בריאות,הוראת קבע,598.87,חיוב,בריאות,קופת חולים,כן,direct_bank_line,גבוהה`);

    // 4. House committee
    rows.push(`${m}-10,${m},bank_report_${year}.xlsx,${lineCounter++},עו״ש משותף,משותף,,ועד בית יצחק רבין 17,ועד בית,360.00,חיוב,דיור,ועד בית,כן,direct_bank_line,גבוהה`);

    // 5. School Amit Modiin
    rows.push(`${m}-20,${m},bank_report_${year}.xlsx,${lineCounter++},עו״ש משותף,משותף,,"אמי""ת מודיעין ג",אסמכתא 50835,361.67,חיוב,חינוך,שכר לימוד,כן,direct_bank_line,גבוהה`);

    // 6. Private teachers / gardening / wellness
    if (idx % 2 === 0) {
      rows.push(`${m}-08,${m},bank_report_${year}.xlsx,${lineCounter++},עו״ש משותף,משותף,,מלאכי ברדע,טיפול גינה,"1,350.00",חיוב,דיור,גינון,,direct_bank_line,גבוהה`);
      rows.push(`${m}-22,${m},bank_report_${year}.xlsx,${lineCounter++},עו״ש משותף,משותף,,פבלו סקרוזי סקי,יוגה ואימון,825.00,חיוב,בריאות,טיפול/אימון אישי,כן,direct_bank_line,גבוהה`);
    } else {
      rows.push(`${m}-18,${m},bank_report_${year}.xlsx,${lineCounter++},עו״ש משותף,משותף,,סיגל ובועז גור לביא,טיפול,"1,050.00",חיוב,בריאות,טיפול/אימון אישי,כן,direct_bank_line,גבוהה`);
      rows.push(`${m}-25,${m},bank_report_${year}.xlsx,${lineCounter++},עו״ש משותף,משותף,,אפרת גליקמן,הוראה פרטית,"1,994.00",חיוב,חינוך,הוראה פרטית,,direct_bank_line,גבוהה`);
    }

    // 7. Cash withdrawals / Bit
    rows.push(`${m}-04,${m},bank_report_${year}.xlsx,${lineCounter++},עו״ש משותף,משותף,,משיכת מזומן כספומט מודיעין,מזומן,"1,500.00",חיוב,העברות ומשיכות מזומן,משיכת מזומן,כן,direct_bank_line,גבוהה`);
    rows.push(`${m}-19,${m},bank_report_${year}.xlsx,${lineCounter++},עו״ש משותף,משותף,,העברה ב-BIT,העברה אישית,350.00,חיוב,אחר,העברת P2P,,direct_bank_line,גבוהה`);

    // CREDIT CARD 3479 (שלי - הוצאות שוטפות) ~ 7,000 - 12,000 ₪
    rows.push(`${m}-02,${m},3479_${monthNum}_${year}.xlsx,${lineCounter++},אשראי שלי,שלי יוניצמן,3479,קפה קונדיטוריה קדוש,מאפים וקפה,125.00,חיוב,מזון וסופר,מוצרי מזון,כן,detail_from_replaced_summary,גבוהה`);
    rows.push(`${m}-03,${m},3479_${monthNum}_${year}.xlsx,${lineCounter++},אשראי שלי,שלי יוניצמן,3479,סופר פארם שילת,בית מרקחת וטיפוח,245.80,חיוב,בריאות,תרופות/בית מרקחת,,detail_from_replaced_summary,גבוהה`);
    rows.push(`${m}-06,${m},3479_${monthNum}_${year}.xlsx,${lineCounter++},אשראי שלי,שלי יוניצמן,3479,מאפיית טלר שילת,לחמים ומאפים,85.00,חיוב,מזון וסופר,מוצרי מזון,,detail_from_replaced_summary,גבוהה`);
    rows.push(`${m}-09,${m},3479_${monthNum}_${year}.xlsx,${lineCounter++},אשראי שלי,שלי יוניצמן,3479,רמי לוי שיווק השקמה,קניות שבועיות,"1,120.40",חיוב,מזון וסופר,סופרמרקט,כן,detail_from_replaced_summary,גבוהה`);
    rows.push(`${m}-11,${m},3479_${monthNum}_${year}.xlsx,${lineCounter++},אשראי שלי,שלי יוניצמן,3479,זארה ישראל קניון עזריאלי,ביגוד והנעלה,589.90,חיוב,קניות,ביגוד,,detail_from_replaced_summary,גבוהה`);
    rows.push(`${m}-13,${m},3479_${monthNum}_${year}.xlsx,${lineCounter++},אשראי שלי,שלי יוניצמן,3479,ארומה ישראל מודיעין,קפה וארוחות קלות,74.00,חיוב,מסעדות,מסעדה/בית קפה,,detail_from_replaced_summary,גבוהה`);
    rows.push(`${m}-16,${m},3479_${monthNum}_${year}.xlsx,${lineCounter++},אשראי שלי,שלי יוניצמן,3479,הוקה מנדרין מודיעין,מסעדה משפחתית,185.00,חיוב,מסעדות,מסעדה/בית קפה,כן,detail_from_replaced_summary,גבוהה`);
    rows.push(`${m}-18,${m},3479_${monthNum}_${year}.xlsx,${lineCounter++},אשראי שלי,שלי יוניצמן,3479,מגה בעיר ישפרו,השלמת קניות,340.20,חיוב,מזון וסופר,סופרמרקט,כן,detail_from_replaced_summary,גבוהה`);
    rows.push(`${m}-21,${m},3479_${monthNum}_${year}.xlsx,${lineCounter++},אשראי שלי,שלי יוניצמן,3479,פנגו חניה כחול לבן,חניה עירונית,38.50,חיוב,תחבורה ורכב,חניה,,detail_from_replaced_summary,גבוהה`);
    rows.push(`${m}-23,${m},3479_${monthNum}_${year}.xlsx,${lineCounter++},אשראי שלי,שלי יוניצמן,3479,קפה קונדיטוריה קדוש,קפה,95.00,חיוב,מזון וסופר,מוצרי מזון,כן,detail_from_replaced_summary,גבוהה`);
    rows.push(`${m}-25,${m},3479_${monthNum}_${year}.xlsx,${lineCounter++},אשראי שלי,שלי יוניצמן,3479,בוטיק ענבל יהב,ביגוד מעצבים,"1,789.00",חיוב,קניות,ביגוד,,detail_from_replaced_summary,גבוהה`);
    rows.push(`${m}-27,${m},3479_${monthNum}_${year}.xlsx,${lineCounter++},אשראי שלי,שלי יוניצמן,3479,מעדני צדקיהו מודיעין,גבינות ומעדנייה,165.30,חיוב,מזון וסופר,מעדנייה,,detail_from_replaced_summary,גבוהה`);
    rows.push(`${m}-28,${m},3479_${monthNum}_${year}.xlsx,${lineCounter++},אשראי שלי,שלי יוניצמן,3479,שטראוס מים תמי 4,תשלום חודשי,149.00,חיוב,דיור,תחזוקת בית,כן,detail_from_replaced_summary,גבוהה`);
    rows.push(`${m}-29,${m},3479_${monthNum}_${year}.xlsx,${lineCounter++},אשראי שלי,שלי יוניצמן,3479,תשעה ביטוח ישיר,ביטוח רכב,412.00,חיוב,תחבורה ורכב,ביטוח רכב,כן,detail_from_replaced_summary,גבוהה`);

    // CREDIT CARD 0732 (אבי - הוצאות שוטפות ומשפחתיות) ~ 8,000 - 15,000 ₪
    rows.push(`${m}-03,${m},0732_${monthNum}_${year}.pdf,${lineCounter++},אשראי אבי,אבי אברהם יוניצמן,0732,סופר טוב ישפרו,קניות סופר,"1,240.60",חיוב,מזון וסופר,סופרמרקט,כן,detail_from_replaced_summary,גבוהה`);
    rows.push(`${m}-05,${m},0732_${monthNum}_${year}.pdf,${lineCounter++},אשראי אבי,אבי אברהם יוניצמן,0732,מעדני גורמה מודיעין,בשרים ודגים,480.00,חיוב,מזון וסופר,מעדנייה,,detail_from_replaced_summary,גבוהה`);
    rows.push(`${m}-07,${m},0732_${monthNum}_${year}.pdf,${lineCounter++},אשראי אבי,אבי אברהם יוניצמן,0732,דור אלון תחנת דלק שילת,תדלוק רכב,265.00,חיוב,תחבורה ורכב,דלק,כן,detail_from_replaced_summary,גבוהה`);
    rows.push(`${m}-10,${m},0732_${monthNum}_${year}.pdf,${lineCounter++},אשראי אבי,אבי אברהם יוניצמן,0732,שופרסל דיל מודיעין,קניות לבית,"1,450.80",חיוב,מזון וסופר,סופרמרקט,כן,detail_from_replaced_summary,גבוהה`);
    rows.push(`${m}-14,${m},0732_${monthNum}_${year}.pdf,${lineCounter++},אשראי אבי,אבי אברהם יוניצמן,0732,שוני ובניו מעדניות,מעדנייה וגבינות,310.00,חיוב,מזון וסופר,מעדנייה,,detail_from_replaced_summary,גבוהה`);
    rows.push(`${m}-17,${m},0732_${monthNum}_${year}.pdf,${lineCounter++},אשראי אבי,אבי אברהם יוניצמן,0732,פוקס הום מודיעין,כלי בית וטקסטיל,349.90,חיוב,קניות,לבית וכלי בית,,detail_from_replaced_summary,גבוהה`);
    rows.push(`${m}-20,${m},0732_${monthNum}_${year}.pdf,${lineCounter++},אשראי אבי,אבי אברהם יוניצמן,0732,תחנת דלק סונול שילת,תדלוק רכב,255.00,חיוב,תחבורה ורכב,דלק,כן,detail_from_replaced_summary,גבוהה`);
    rows.push(`${m}-22,${m},0732_${monthNum}_${year}.pdf,${lineCounter++},אשראי אבי,אבי אברהם יוניצמן,0732,פלאפל אוסקר מודיעין,מזון מהיר,85.00,חיוב,מסעדות,מסעדה/משלוח,,detail_from_replaced_summary,גבוהה`);
    rows.push(`${m}-24,${m},0732_${monthNum}_${year}.pdf,${lineCounter++},אשראי אבי,אבי אברהם יוניצמן,0732,סופר טוב ישפרו,השלמת מצרכים,620.50,חיוב,מזון וסופר,סופרמרקט,כן,detail_from_replaced_summary,גבוהה`);
    rows.push(`${m}-26,${m},0732_${monthNum}_${year}.pdf,${lineCounter++},אשראי אבי,אבי אברהם יוניצמן,0732,תשעה ביטוח ישיר רכב אבי,ביטוח מקיף וחובה,465.00,חיוב,תחבורה ורכב,ביטוח רכב,כן,detail_from_replaced_summary,גבוהה`);
    rows.push(`${m}-28,${m},0732_${monthNum}_${year}.pdf,${lineCounter++},אשראי אבי,אבי אברהם יוניצמן,0732,פנגו חניה,חניה,24.00,חיוב,תחבורה ורכב,חניה,,detail_from_replaced_summary,גבוהה`);

    // Bnei Akiva payments in 2026 (Jan, Feb, Mar)
    if (m === '2026-01' || m === '2026-02' || m === '2026-03') {
      rows.push(`${m}-10,${m},0732_${monthNum}_${year}.pdf,${lineCounter++},אשראי אבי,אבי אברהם יוניצמן,0732,בני עקיבא ישראל,פעילות ותנועת נוער,"4,933.34",חיוב,חינוך,חוגים ותנועות נוער,,detail_from_replaced_summary,גבוהה`);
    }

    // CREDIT CARD 8564 / 3573 (כרטיסים נוספים - קפה, ספרים, מתנות, ביגוד) ~ 1,500 - 3,500 ₪
    rows.push(`${m}-04,${m},8564_${monthNum}_${year}.xlsx,${lineCounter++},אשראי שלי,שלי יוניצמן,8564,קפה מודיעין,קפה ומאפים,62.00,חיוב,מסעדות,מסעדה/בית קפה,,detail_from_replaced_summary,גבוהה`);
    rows.push(`${m}-12,${m},8564_${monthNum}_${year}.xlsx,${lineCounter++},אשראי שלי,שלי יוניצמן,8564,סטימצקי קניון עזריאלי,ספרים ומשחקים,149.00,חיוב,פנאי ובידור,ספרים ותרבות,,detail_from_replaced_summary,גבוהה`);
    rows.push(`${m}-19,${m},8564_${monthNum}_${year}.xlsx,${lineCounter++},אשראי שלי,שלי יוניצמן,8564,סופר פארם מודיעין,טיפוח ותרופות,178.40,חיוב,בריאות,תרופות/בית מרקחת,,detail_from_replaced_summary,גבוהה`);
    rows.push(`${m}-24,${m},8564_${monthNum}_${year}.xlsx,${lineCounter++},אשראי שלי,שלי יוניצמן,8564,ה.שטרן תכשיטים,תכשיטים ומתנות,966.20,חיוב,קניות,מתנות ותכשיטים,,detail_from_replaced_summary,גבוהה`);
    rows.push(`${m}-28,${m},8564_${monthNum}_${year}.xlsx,${lineCounter++},אשראי שלי,שלי יוניצמן,8564,קסטרו ישראל,ביגוד,299.00,חיוב,קניות,ביגוד,,detail_from_replaced_summary,גבוהה`);
  });

  return rows.join('\n');
}

const fullCsv = generateFullDataset();

const rawCsvFileContent = `import Papa from 'papaparse';
import { Transaction } from '../types';

export const INITIAL_CSV_RAW = ${JSON.stringify(fullCsv)};

export function parseCsvToTransactions(csvString: string): Transaction[] {
  const result = Papa.parse(csvString, {
    header: true,
    skipEmptyLines: true,
    dynamicTyping: false,
  });

  return (result.data as any[])
    .filter((row) => row['תאריך'] && row['סכום'])
    .map((row, index) => {
      const rawAmount = String(row['סכום'] || '0').replace(/,/g, '').trim();
      const amount = parseFloat(rawAmount) || 0;
      const budgetMonth = (row['חודש תקציבי'] || row['תאריך']?.substring(0, 7) || '').trim();

      return {
        id: \`tx-\${index + 1}\`,
        date: String(row['תאריך'] || '').trim(),
        budgetMonth,
        sourceFile: String(row['קובץ מקור'] || '').trim(),
        sourceLine: parseInt(row['שורת מקור'] || '0', 10) || index + 1,
        sourceType: String(row['סוג מקור'] || '').trim(),
        accountOwner: String(row['בעל חשבון'] || '').trim(),
        last4Digits: String(row['4 ספרות'] || '').trim(),
        merchant: String(row['בית עסק'] || '').trim(),
        description: String(row['תיאור'] || '').trim(),
        amount,
        direction: (row['כיוון'] === 'זיכוי' ? 'זיכוי' : 'חיוב') as 'חיוב' | 'זיכוי',
        category: String(row['קטגוריה'] || 'אחר').trim(),
        subCategory: String(row['תת-קטגוריה'] || 'שונות/כללי').trim(),
        isFixed: row['קבוע'] === 'כן',
        dedupStatus: String(row['סטטוס דדופ'] || 'direct_bank_line').trim(),
        confidence: String(row['רמת ודאות'] || 'גבוהה').trim(),
      };
    });
}
`;

fs.writeFileSync(path.join(__dirname, '../src/data/rawCsvData.ts'), rawCsvFileContent, 'utf8');
console.log('Successfully generated full comprehensive dataset in src/data/rawCsvData.ts');
