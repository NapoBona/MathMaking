import { useId, useState } from 'react';
import { questions, questionFraction } from './content';
import type { Item } from './content';

function Fraction({ numerator, denominator }: { numerator: number; denominator: number }) {
  return <span className="fraction" dir="ltr" aria-label={`${numerator} מתוך ${denominator}`}><span>{numerator}</span><span>{denominator}</span></span>;
}

function Shape({ type }: { type: 'circle' | 'triangle' | 'square' }) {
  const gradient = useId();
  return <svg className="shape-art" viewBox="0 0 40 40" aria-hidden="true">
    <defs><linearGradient id={gradient} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#a5d9ff" /><stop offset=".48" stopColor="#579de9" /><stop offset="1" stopColor="#366ac2" /></linearGradient></defs>
    {type === 'circle' && <><circle cx="20" cy="21" r="15" fill={`url(#${gradient})`} stroke="#3569b5" strokeWidth="2" /><ellipse cx="15" cy="14" rx="5" ry="3" fill="#fff" opacity=".55" /></>}
    {type === 'triangle' && <><path d="M20 5 L36 34 H4 Z" fill={`url(#${gradient})`} stroke="#3569b5" strokeWidth="2" strokeLinejoin="round" /><path d="M20 10 L14 21" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity=".55" /></>}
    {type === 'square' && <><rect x="6" y="6" width="28" height="28" rx="2" fill={`url(#${gradient})`} stroke="#3569b5" strokeWidth="2" /><path d="M10 16 V10 H17" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity=".55" /></>}
  </svg>;
}

function ItemBag({ items }: { items: Item[] }) {
  let index = 0;
  const total = items.reduce((sum, item) => sum + item.count, 0);
  return <div className="bag-scene" role="img" aria-label={`בשק: ${items.map(item => `${item.count} ${item.label}`).join(', ')}`}>
    <div className="bag-top" /><div className="bag-string" />
    <div className="bag-body"><div className={`balls ${total > 8 ? 'dense' : ''}`}>{items.flatMap(item =>
      Array.from({ length: item.count }, (_, i) => <span className="practice-item" key={`${item.id}-${i}`} style={{ animationDelay: `${index++ * 120}ms` }} aria-hidden="true">{item.id === 'circle' || item.id === 'triangle' || item.id === 'square' ? <Shape type={item.id} /> : item.symbol}</span>)
    )}</div></div><div className="bag-shadow" />
  </div>;
}

function ItemInventory({ items }: { items: Item[] }) {
  return <section className="inventory" aria-label="רשימת מלאי">
    <h3>רשימת מלאי</h3><ul>{items.map(item => <li key={item.id}><span>{item.symbol} {item.label}</span><b>{item.count}</b></li>)}</ul>
    <div className="inventory-total"><b>סך הכול</b><b>{items.reduce((sum, item) => sum + item.count, 0)}</b></div>
    <p>כשידועות הכמויות, כדאי להכין רשימה ולספור את כל העצמים.</p>
  </section>;
}

export function Practice({ openNotebook, active, lockSummary, remaining, closeSummary }: { openNotebook: () => void; active: boolean; lockSummary: () => void; remaining: number; closeSummary: () => void }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [results, setResults] = useState<(boolean | 'skipped')[]>([]);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [hint, setHint] = useState(false);
  const [inventoryHint, setInventoryHint] = useState(false);
  const [bonusNumerator, setBonusNumerator] = useState('');
  const [bonusDenominator, setBonusDenominator] = useState('');
  const [bonusResult, setBonusResult] = useState<boolean | 'skipped' | null>(null);
  const [finished, setFinished] = useState(false);
  const question = questions[index];
  const correctCount = results.filter(result => result === true).length;
  const answeredCount = results.filter(result => result !== 'skipped').length;
  const skippedCount = results.filter(result => result === 'skipped').length;

  function check() {
    if (selected === null || !question || feedback) return;
    const correct = selected === questionFraction(question)[0];
    setResults(previous => previous.length === index ? [...previous, correct] : previous);
    setFeedback(correct ? 'correct' : 'incorrect');
  }
  function next() {
    setIndex(index + 1);
    setSelected(null); setFeedback(null); setHint(false); setInventoryHint(false);
  }
  function skip() {
    if (results.length !== index) return;
    setResults(previous => [...previous, 'skipped']);
    next();
  }
  function finish() {
    lockSummary();
    setFinished(true);
  }
  function reset() {
    setIndex(0); setSelected(null); setResults([]); setFeedback(null); setHint(false);
    setInventoryHint(false); setBonusNumerator(''); setBonusDenominator(''); setBonusResult(null); setFinished(false);
  }
  const numerator = Number(bonusNumerator);
  const denominator = Number(bonusDenominator);
  const validBonus = bonusNumerator.trim() !== '' && bonusDenominator.trim() !== '' &&
    Number.isSafeInteger(numerator) && Number.isSafeInteger(denominator) &&
    numerator >= 0 && denominator > 0;

  if (!active) return null;

  if (finished) {
    const finalCorrect = correctCount + (bonusResult === true ? 1 : 0);
    const finalIncorrect = results.filter(result => result === false).length + (bonusResult === false ? 1 : 0);
    const finalSkipped = skippedCount + (bonusResult === 'skipped' ? 1 : 0);
    return <div className="page narrow"><div className="completion">
      <div className="completion-icon">🎉</div><span className="pill">סיימתם את המסלול</span>
      <h1>כל הכבוד על התרגול!</h1><p>כל ניסיון הוא הזדמנות ללמוד ולהתקדם.</p>
      <div className="score-grid"><div><strong>{finalCorrect}</strong><span>נכונות</span></div><div><strong>{finalIncorrect}</strong><span>לא נכונות</span></div><div><strong>{finalSkipped}</strong><span>דולגו</span></div></div>
      <p>מתוך {questions.length + 1} שאלות, כולל שאלת הסיכום. הספירה לפי הניסיון הראשון בכל שאלה.</p>
      <p className="teacher-message">📣 קראו לארז המורה שיבוא לראות את התוצאות.</p>
      <button className="primary" disabled={remaining > 0} onClick={() => { reset(); closeSummary(); }}>{remaining > 0 ? `אפשר לסגור בעוד ${remaining} שניות` : 'סגירה וחזרה למסלול'}</button>
    </div></div>;
  }

  if (!question) {
    if (answeredCount === 0) return <div className="page narrow"><div className="bonus-card"><h1>שאלת הסיכום</h1><p>דילגתם על כל השאלות, ולכן אי אפשר לבחור באקראי שאלה שנענתה ולחשב את ההסתברות. גם שאלת הסיכום תיחשב כמדולגת.</p><button className="primary" onClick={() => { setBonusResult('skipped'); finish(); }}>לסיכום התרגול ←</button></div></div>;
    return <div className="page narrow"><div className="page-heading"><span className="pill">✦ שאלת סיכום</span><h1>ההסתברות שלכם!</h1><p>שאלה אחרונה — וגם היא תיכלל בסיכום.</p></div>
      <div className="bonus-card"><h2>אם בוחרים באקראי אחת מ־{answeredCount} השאלות שעניתם עליהן, מה ההסתברות שצדקתם בה בניסיון הראשון?</h2>
        <p>עניתם נכון על <b>{correctCount}</b> מתוך <b>{answeredCount}</b> השאלות שעניתם עליהן. שאלות שדולגו אינן נכללות. כתבו את ההסתברות כשבר; אפשר גם שבר שווה־ערך.</p>
        <div className="bonus-inputs" dir="ltr"><label>מונה<input type="number" min="0" step="1" value={bonusNumerator} onChange={event => setBonusNumerator(event.target.value)} disabled={bonusResult !== null} /></label><span> / </span><label>מכנה<input type="number" min="1" step="1" value={bonusDenominator} onChange={event => setBonusDenominator(event.target.value)} disabled={bonusResult !== null} /></label></div>
        {bonusResult !== null && bonusResult !== 'skipped' && <div className={`feedback ${bonusResult ? 'correct' : 'incorrect'}`} role="status"><b>{bonusResult ? 'נכון מאוד! 🎉' : 'ממשיכים ללמוד 💪'}</b><span>מתוך {answeredCount} שאלות שעניתם עליהן, {correctCount} נענו נכון בניסיון הראשון. לכן ההסתברות היא {correctCount}/{answeredCount}.</span></div>}
        <div className="actions">{bonusResult === null ? <><button className="secondary" onClick={() => { setBonusResult('skipped'); finish(); }}>דילוג על השאלה</button><button className="primary" disabled={!validBonus} onClick={() => setBonusResult(BigInt(numerator) * BigInt(answeredCount) === BigInt(correctCount) * BigInt(denominator))}>בדיקת תשובה ✓</button></> : <button className="primary" onClick={finish}>לסיכום התרגול ←</button>}</div>
      </div></div>;
  }

  const [answer, total] = questionFraction(question);
  const choices = [answer, ...Array.from({ length: total + 1 }, (_, n) => n).filter(n => n !== answer).slice(0, 2)].sort((a, b) => a - b);
  return <div className="page narrow"><div className="page-heading"><span className="pill">✎ תרגול הסתברות</span><h1>עכשיו תורכם!</h1><p>מסתכלים, חושבים ובוחרים תשובה.</p></div>
    <div className="practice-progress"><span>שאלה {index + 1} מתוך {questions.length} · אחריה מחכה שאלת סיכום</span><div className="progress-track" role="progressbar" aria-label="התקדמות בתרגול" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={index}><div style={{ width: `${index / questions.length * 100}%` }} /></div></div>
    <div className="practice-card"><div className="question-art">
      {question.kind === 'dice' ? <div className="dice-explainer"><span className="die large-die">⚄</span><b>קובייה הוגנת</b><div className="dice-faces" dir="ltr">{[1,2,3,4,5,6].map(n => <span key={n}>{n}</span>)}</div><span>שש תוצאות שוות־סיכוי</span></div> : <><div className="bag-display"><ItemBag key={question.id} items={question.items!} />{inventoryHint && <ItemInventory items={question.items!} />}</div><span>כל פריט בשק שווה־סיכוי להיבחר</span>{!inventoryHint && <button className="inventory-hint-button" onClick={() => setInventoryHint(true)}>💡 הצגת רשימת מלאי כרמז</button>}</>}
    </div><div className="question-content"><span className="eyebrow">{question.kind === 'dice' ? 'קובייה' : question.kind === 'shapes' ? 'צורות בשק' : 'פירות בשק'}</span><h2>{question.title}</h2><div className="choices">{choices.map(choice => <button key={choice} className={selected === choice ? 'selected' : ''} disabled={feedback !== null} onClick={() => setSelected(choice)} aria-pressed={selected === choice}><Fraction numerator={choice} denominator={total} /></button>)}</div>{!feedback && <button className="primary submit-desktop" disabled={selected === null} onClick={check}>בדיקת תשובה ✓</button>}<button className="text-button" onClick={() => setHint(!hint)}>💡 {hint ? 'הסתרת רמז' : 'צריכים רמז?'}</button>{hint && <p className="hint">{question.hint}</p>}</div></div>
    {feedback && <div className={`feedback ${feedback}`} role="status"><b>{feedback === 'correct' ? 'יש! תשובה נכונה 🎉' : 'לא נורא, לומדים גם מטעויות 💪'}</b><span>{question.explanation}</span><span>התשובה הנכונה: {answer}/{total}. הסיכום מבוסס על הניסיון הראשון.</span></div>}
    <div className="actions"><button className="secondary" onClick={openNotebook}>📘 מחברת מושגים</button>{!feedback && results.length === index && <button className="secondary" onClick={skip}>דילוג על השאלה</button>}{feedback === 'incorrect' && <button className="secondary" onClick={() => { setFeedback(null); setSelected(null); }}>ניסיון נוסף</button>}{feedback ? <button className="primary" onClick={next}>{index === questions.length - 1 ? 'לשאלת הסיכום' : 'לשאלה הבאה'} ←</button> : <button className="primary submit-mobile" disabled={selected === null} onClick={check}>בדיקת תשובה ✓</button>}</div>
  </div>;
}
