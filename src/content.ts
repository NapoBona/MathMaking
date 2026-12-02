export type Color = 'blue' | 'orange' | 'purple';
export const colorNames: Record<Color, string> = {
  blue: 'כחול', orange: 'כתום', purple: 'סגול',
};

export type Item = { id: string; label: string; symbol: string; count: number };
export type Question = {
  id: string;
  kind: 'dice' | 'shapes' | 'fruits';
  title: string;
  items?: Item[];
  favorable: string[];
  hint: string;
  explanation: string;
};

export const lessons = [
  { title: 'מהי הסתברות?', text: 'הסתברות מתארת עד כמה מאורע צפוי להתרחש. לפני הניסוי אנחנו לא יודעים איזו תוצאה נקבל.', example: 'כשמטילים קובייה, אפשר לקבל אחד מהמספרים 1 עד 6.' },
  { title: 'תוצאות רצויות ואפשריות', text: 'כשהתוצאות האפשריות שוות־סיכוי, מחלקים את מספר התוצאות הרצויות במספר כל התוצאות האפשריות.', example: 'בשק עם שני כדורים כחולים וכדור כתום, הסיכוי לכחול הוא 2 מתוך 3.' },
  { title: 'המאורע המשלים', text: 'המשלים של מאורע כולל את כל התוצאות שבהן המאורע לא מתקיים. סכום ההסתברויות של מאורע ומשלימו הוא 1.', example: 'המשלים של „כחול” הוא „לא כחול”: כתום או סגול, אם אלה הצבעים האחרים בשק.' },
  { title: 'מבלתי אפשרי לוודאי', text: 'הסתברות נמצאת בין 0 ל־1. מאורע בלתי אפשרי הוא בעל הסתברות 0; מאורע ודאי הוא בעל הסתברות 1.', example: 'בקובייה רגילה אי אפשר לקבל 7, ובטוח לקבל מספר בין 1 ל־6.' },
  { title: 'מגלים את הקובייה', text: 'בקובייה הוגנת שש פאות, המסומנות במספרים 1 עד 6. לכל מספר יש אותו סיכוי להופיע.', example: 'המספרים הזוגיים הם 2, 4 ו־6: שלוש תוצאות רצויות מתוך שש. ההסתברות היא 3/6.' },
];

const shapes: Item[] = [
  { id: 'circle', label: 'עיגול', symbol: '●', count: 2 },
  { id: 'triangle', label: 'משולש', symbol: '▲', count: 3 },
  { id: 'square', label: 'ריבוע', symbol: '■', count: 1 },
];
const fruits: Item[] = [
  { id: 'apple', label: 'תפוח אדום', symbol: '🍎', count: 2 },
  { id: 'strawberry', label: 'תות אדום', symbol: '🍓', count: 1 },
  { id: 'banana', label: 'בננה צהובה', symbol: '🍌', count: 2 },
  { id: 'lemon', label: 'לימון צהוב', symbol: '🍋', count: 1 },
];

export const questions: Question[] = [
  { id:'die-1', kind:'dice', title:'מה ההסתברות לקבל 4 בהטלת קובייה הוגנת?', favorable:['4'], hint:'כמה פאות מציגות את המספר 4?', explanation:'רק פאה אחת מציגה 4, מתוך שש פאות.' },
  { id:'die-2', kind:'dice', title:'מה ההסתברות לקבל מספר זוגי?', favorable:['2','4','6'], hint:'המספרים הזוגיים הם 2, 4 ו־6.', explanation:'יש שלושה מספרים זוגיים: 2, 4 ו־6, מתוך שש תוצאות.' },
  { id:'die-3', kind:'dice', title:'מה ההסתברות לקבל מספר גדול מ־4?', favorable:['5','6'], hint:'אילו מספרים בקובייה גדולים ממש מ־4?', explanation:'רק 5 ו־6 גדולים מ־4: שתי תוצאות מתוך שש.' },
  { id:'die-4', kind:'dice', title:'מה ההסתברות לא לקבל 6?', favorable:['1','2','3','4','5'], hint:'ספרו את כל התוצאות שאינן 6.', explanation:'המשלים של 6 כולל את המספרים 1 עד 5: חמש תוצאות מתוך שש.' },
  { id:'die-5', kind:'dice', title:'מה ההסתברות לקבל מספר גדול מ־6?', favorable:[], hint:'האם יש בקובייה פאה כזו?', explanation:'אין בקובייה פאה גדולה מ־6, ולכן ההסתברות היא אפס מתוך שש.' },
  { id:'shape-1', kind:'shapes', title:'מה ההסתברות להוציא משולש?', items:shapes, favorable:['triangle'], hint:'ספרו את המשולשים ואז את כל הצורות.', explanation:'יש שלושה משולשים מתוך שש צורות.' },
  { id:'shape-2', kind:'shapes', title:'מה ההסתברות להוציא עיגול?', items:shapes, favorable:['circle'], hint:'כמה עיגולים יש בשק?', explanation:'יש שני עיגולים מתוך שש צורות.' },
  { id:'shape-3', kind:'shapes', title:'מה ההסתברות להוציא צורה שאינה משולש?', items:shapes, favorable:['circle','square'], hint:'המשלים כולל את העיגולים ואת הריבוע.', explanation:'שני עיגולים וריבוע אחד הם שלוש צורות מתוך שש.' },
  { id:'shape-4', kind:'shapes', title:'מה ההסתברות להוציא עיגול או ריבוע?', items:shapes, favorable:['circle','square'], hint:'חברו את מספר העיגולים ואת מספר הריבועים.', explanation:'שני עיגולים וריבוע אחד הם שלוש תוצאות רצויות מתוך שש.' },
  { id:'shape-5', kind:'shapes', title:'מה ההסתברות לא להוציא ריבוע?', items:shapes, favorable:['circle','triangle'], hint:'אילו צורות אינן ריבוע?', explanation:'שני עיגולים ושלושה משולשים הם חמש צורות מתוך שש.' },
  { id:'fruit-1', kind:'fruits', title:'מה ההסתברות להוציא תפוח?', items:fruits, favorable:['apple'], hint:'ספרו את התפוחים בלבד, לא את כל הפירות האדומים.', explanation:'יש שני תפוחים מתוך שישה פירות.' },
  { id:'fruit-2', kind:'fruits', title:'מה ההסתברות להוציא פרי אדום?', items:fruits, favorable:['apple','strawberry'], hint:'גם התפוחים וגם התות אדומים.', explanation:'שני תפוחים ותות אחד הם שלושה פירות אדומים מתוך שישה.' },
  { id:'fruit-3', kind:'fruits', title:'מה ההסתברות להוציא בננה?', items:fruits, favorable:['banana'], hint:'אל תכללו את הלימון, אף שגם הוא צהוב.', explanation:'יש שתי בננות מתוך שישה פירות.' },
  { id:'fruit-4', kind:'fruits', title:'מה ההסתברות להוציא פרי צהוב?', items:fruits, favorable:['banana','lemon'], hint:'גם הבננות וגם הלימון צהובים.', explanation:'שתי בננות ולימון אחד הם שלושה פירות צהובים מתוך שישה.' },
  { id:'fruit-5', kind:'fruits', title:'מה ההסתברות להוציא פרי שאינו תפוח?', items:fruits, favorable:['strawberry','banana','lemon'], hint:'ספרו את כל הפירות מלבד התפוחים.', explanation:'תות, שתי בננות ולימון הם ארבעה פירות מתוך שישה.' },
];

export function questionFraction(question: Question): [number, number] {
  if (question.kind === 'dice') return [question.favorable.length, 6];
  const items = question.items ?? [];
  return [items.filter(item => question.favorable.includes(item.id)).reduce((sum, item) => sum + item.count, 0), items.reduce((sum, item) => sum + item.count, 0)];
}

export function secondsOff(streak: number): number {
  return Math.min(60, 30 + Math.max(0, streak - 1) * 10);
}
