import { useEffect, useState } from 'react';
import { colorNames, lessons } from './content';
import type { Color } from './content';
import { Practice } from './Practice';

type Screen = 'home' | 'learn' | 'practice' | 'lab';

function Fraction({ value }: { value: [number, number] }) {
  return <span className="fraction" dir="ltr" aria-label={`${value[0]} מתוך ${value[1]}`}><span>{value[0]}</span><span>{value[1]}</span></span>;
}

function Bag({ counts }: { counts: Record<Color, number> }) {
  let ballIndex = 0;
  return <div className="bag-scene" aria-label={`בשק ${counts.blue} כדורים כחולים, ${counts.orange} כתומים ו־${counts.purple} סגולים`}>
    <div className="bag-top" /><div className="bag-string" />
    <div className="bag-body"><div className={`balls ${Object.values(counts).reduce((a, b) => a + b, 0) > 8 ? 'dense' : ''}`}>{(Object.keys(counts) as Color[]).flatMap(color =>
      Array.from({ length: counts[color] }, (_, i) => <span className={`ball ${color}`} key={`${color}-${i}`} style={{ animationDelay: `${ballIndex++ * 120}ms` }}><span>{color === 'blue' ? '●' : color === 'orange' ? '▲' : '★'}</span></span>)
    )}</div></div>
    <div className="bag-shadow" />
  </div>;
}

function Inventory({ counts }: { counts: Record<Color, number> }) {
  const total = Object.values(counts).reduce((sum, count) => sum + count, 0);
  return <section className="inventory" aria-label="רשימת מלאי">
    <h3>רשימת מלאי</h3>
    <ul>{(Object.keys(counts) as Color[]).map(color => <li key={color}><span><span className={`inventory-marker ${color}`} aria-hidden="true">{color === 'blue' ? '●' : color === 'orange' ? '▲' : '★'}</span> {colorNames[color]}</span><b>{counts[color]}</b></li>)}</ul>
    <div className="inventory-total"><b>סך הכול</b><b>{total}</b></div>
    <p>כשידועות הכמויות, כדאי להכין רשימה ולספור את כל העצמים.</p>
  </section>;
}

function Notebook({ close }: { close: () => void }) {
  return <div className="overlay" onClick={close}><section className="drawer" role="dialog" aria-modal="true" aria-labelledby="notebook-title" onClick={event => event.stopPropagation()}>
    <div className="drawer-head"><div><span className="eyebrow">תמיד כאן בשבילך</span><h2 id="notebook-title">מחברת המושגים 📘</h2></div><button className="icon-btn" onClick={close} aria-label="סגירה">✕</button></div>
    <article><h3>ניסוי אקראי</h3><p>פעולה שלא יודעים מראש מה תהיה התוצאה שלה, כמו הטלת קובייה.</p></article>
    <article><h3>מאורע</h3><p>תוצאה או קבוצת תוצאות שמעניינת אותנו. למשל, הוצאת כדור כחול.</p></article>
    <article><h3>חישוב הסתברות</h3><p>כאשר כל התוצאות האפשריות שוות־סיכוי:</p><div className="formula">הסתברות = <span className="fraction words"><span>תוצאות רצויות</span><span>כל התוצאות האפשריות</span></span></div></article>
    <article><h3>המאורע המשלים</h3><p>כל התוצאות שאינן במאורע. הסתברות המשלים שווה ל־1 פחות הסתברות המאורע.</p></article>
    <article id="fraction-help"><h3>כפל שברים</h3><p>כופלים מונה במונה ומכנה במכנה. למשל:</p><div className="formula" dir="ltr"><Fraction value={[1, 2]} /> × <Fraction value={[2, 3]} /> = <Fraction value={[2, 6]} /></div></article>
  </section></div>;
}

export function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [dark, setDark] = useState(false);
  const [summaryDeadline, setSummaryDeadline] = useState<number | null>(null);
  const [clock, setClock] = useState(0);
  const [notebook, setNotebook] = useState(false);
  const [lesson, setLesson] = useState(0);
  const [counts, setCounts] = useState<Record<Color, number>>({ blue: 2, orange: 1, purple: 1 });
  const [draws, setDraws] = useState<Color[]>([]);
  const [die, setDie] = useState<number | null>(null);
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const remaining = summaryDeadline === null ? 0 : Math.max(0, Math.ceil((summaryDeadline - clock) / 1000));

  useEffect(() => {
    if (summaryDeadline === null) return;
    const timer = window.setInterval(() => {
      const now = Date.now();
      setClock(now);
      if (now >= summaryDeadline) setSummaryDeadline(null);
    }, 250);
    return () => window.clearInterval(timer);
  }, [summaryDeadline]);

  function lockSummary() {
    const now = Date.now();
    setClock(now);
    setSummaryDeadline(now + 10000);
  }

  function draw() {
    if (!total) return;
    let value = Math.floor(Math.random() * total);
    for (const color of Object.keys(counts) as Color[]) {
      value -= counts[color];
      if (value < 0) { setDraws(previous => [...previous, color]); return; }
    }
  }
  function changeCount(color: Color, amount: number) {
    setCounts(previous => ({ ...previous, [color]: Math.max(0, Math.min(5, previous[color] + amount)) }));
    setDraws([]);
  }
  const nav: { id: Screen; icon: string; label: string }[] = [
    { id: 'home', icon: '⌂', label: 'המסלול שלי' }, { id: 'learn', icon: '✦', label: 'לומדים' },
    { id: 'practice', icon: '✎', label: 'מתרגלים' }, { id: 'lab', icon: '⚄', label: 'המעבדה' },
  ];

  return <div className="app" data-theme={dark ? 'dark' : 'light'}>
    <header className="header"><button className="brand" disabled={remaining > 0} onClick={() => setScreen('home')}><span className="brand-icon">✳</span><span><span className="brand-black">טוב ש</span><span className="brand-blue">אבין</span><small>לומדים. מגלים. מתקדמים.</small></span></button>
      <nav className="nav" aria-label="ניווט ראשי">{nav.map(item => <button key={item.id} disabled={remaining > 0} className={screen === item.id ? 'active' : ''} onClick={() => setScreen(item.id)}><span>{item.icon}</span>{item.label}</button>)}</nav>
      <button className="theme-button" onClick={() => setDark(!dark)} aria-label={dark ? 'מעבר למצב בהיר' : 'מעבר למצב כהה'} aria-pressed={dark}>{dark ? '☀️' : '🌙'}</button>
      <button className="notebook-button" aria-label="מחברת מושגים" onClick={() => setNotebook(true)}>📘 <span>מחברת מושגים</span></button>
    </header>
    <main>
      {screen === 'home' && <div className="page home">
        <div className="welcome"><div><span className="pill">✦ מתחילים כאן</span><h1>מוכנים לגלות<br /><span>מה הסיכוי?</span></h1><p>לומדים הסתברות, מתנסים ומשחקים.<br />צעד קטן בכל פעם, בקצב שלכם.</p><button className="primary" onClick={() => setScreen('learn')}>יאללה, מתחילים <span>←</span></button></div><div className="hero-art"><div className="orbit one">✦</div><div className="orbit two">?</div><Bag counts={{ blue: 2, orange: 1, purple: 1 }} /><div className="hero-die">⚄</div></div></div>
        <div className="section-title"><div><span className="eyebrow">המסע שלנו</span><h2>קורס הסתברות</h2></div><span className="soft-tag">הקורס הראשון שלך ✨</span></div>
        <div className="course-grid"><button className="course-card" onClick={() => setScreen('learn')}><span className="card-icon yellow">✦</span><span><b>מגלים את הבסיס</b><small>מושגים ראשונים והסברים פשוטים</small></span><span className="arrow">←</span></button><button className="course-card" onClick={() => setScreen('practice')}><span className="card-icon lavender">✎</span><span><b>מתרגלים ביחד</b><small>שאלות, רמזים ורגעי הצלחה</small></span><span className="arrow">←</span></button><button className="course-card" onClick={() => setScreen('lab')}><span className="card-icon mint">⚄</span><span><b>מעבדת הניסויים</b><small>קובייה, כדורים והרבה סקרנות</small></span><span className="arrow">←</span></button></div>
        <p className="footnote">זוהי גרסה ראשונית. התקדמות עדיין לא נשמרת בין ביקורים.</p>
      </div>}
      {screen === 'learn' && <div className="page narrow"><div className="page-heading"><span className="pill">✦ לומדים ביחד</span><h1>הסתברות, מההתחלה</h1><p>מסבירים בפשטות, ואז מגלים בעצמנו.</p></div>
        <div className="progress" aria-label={`שלב ${lesson + 1} מתוך ${lessons.length}`}>{lessons.map((item, i) => <button key={item.title} className={i === lesson ? 'current' : i < lesson ? 'done' : ''} onClick={() => setLesson(i)} aria-label={`שלב ${i + 1}: ${item.title}`}>{i + 1}</button>)}</div>
        <div className="lesson-card"><div className="lesson-visual"><span>✦</span>{lesson === 0 || lesson >= 3 ? <div className="dice-explainer"><div className="die large-die">⚄</div><b>קובייה הוגנת</b><div className="dice-faces" dir="ltr">{[1,2,3,4,5,6].map(n => <span key={n}>{n}</span>)}</div><span>שש תוצאות שוות־סיכוי</span></div> : <div className="bag-display"><Bag key={lesson} counts={{ blue: 2, orange: 1, purple: lesson === 1 ? 0 : 1 }} /><Inventory counts={{ blue: 2, orange: 1, purple: lesson === 1 ? 0 : 1 }} /></div>}</div><div className="lesson-copy"><span className="eyebrow">שלב {lesson + 1} מתוך {lessons.length}</span><h2>{lessons[lesson]!.title}</h2><p>{lessons[lesson]!.text}</p><div className="example"><b>בואו נראה דוגמה</b><p>{lessons[lesson]!.example}</p></div><button className="text-button" onClick={() => setNotebook(true)}>רוצים להיזכר במושג? פתחו את המחברת ←</button></div></div>
        <div className="actions"><button className="secondary" disabled={lesson === 0} onClick={() => setLesson(lesson - 1)}>השלב הקודם</button><button className="primary" onClick={() => lesson < lessons.length - 1 ? setLesson(lesson + 1) : setScreen('practice')}>{lesson < lessons.length - 1 ? 'ממשיכים' : 'בואו נתרגל'} ←</button></div></div>}
      <Practice active={screen === 'practice'} openNotebook={() => setNotebook(true)} lockSummary={lockSummary} remaining={remaining} closeSummary={() => { setSummaryDeadline(null); setScreen('home'); }} />
      {screen === 'lab' && <div className="page narrow"><div className="page-heading"><span className="pill">⚄ מעבדת הניסויים</span><h1>מה יקרה הפעם?</h1><p>משנים, מנסים ומגלים את ההסתברות.</p></div><div className="lab-grid"><section className="lab-card"><h2>שק הכדורים</h2><p>בחרו כמה כדורים מכל צבע יהיו בשק.</p><div className="bag-display"><Bag counts={counts} /><Inventory counts={counts} /></div><div className="counters">{(Object.keys(counts) as Color[]).map(color => <div key={color}><span className={`dot ${color}`} />{colorNames[color]}<button onClick={() => changeCount(color, -1)} aria-label={`הפחתת כדור ${colorNames[color]}`}>−</button><b>{counts[color]}</b><button onClick={() => changeCount(color, 1)} aria-label={`הוספת כדור ${colorNames[color]}`}>+</button></div>)}</div><button className="primary full" onClick={draw} disabled={!total}>הוציאו כדור ✨</button><p className="lab-result" aria-live="polite">{draws.length ? `יצא כדור ${colorNames[draws[draws.length - 1]!]}.` : 'מוכנים לניסיון הראשון?'}</p><p className="tiny">הכדור מוחזר לשק אחרי כל ניסיון. ניסיונות: {draws.length}</p>{draws.length > 0 && <p className="tiny">תוצאות: כחול {draws.filter(x => x === 'blue').length} · כתום {draws.filter(x => x === 'orange').length} · סגול {draws.filter(x => x === 'purple').length}</p>}</section>
        <section className="lab-card die-card"><h2>קוביית המזל</h2><p>איזה מספר יופיע הפעם?</p><div className="die" aria-live="polite">{die ?? '⚄'}</div><button className="primary full" onClick={() => setDie(Math.floor(Math.random() * 6) + 1)}>הטילו קובייה 🎲</button><p className="tiny">לכל מספר בקובייה הוגנת יש סיכוי של 1 מתוך 6.</p></section></div></div>}
    </main>
    <footer>נבנה בשביל רגעי ה״הבנתי!״ ✨</footer>
    {notebook && <Notebook close={() => setNotebook(false)} />}
  </div>;
}
