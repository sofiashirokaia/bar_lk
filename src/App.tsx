import { useEffect, useState } from 'react';
import {
  Bell, MessageCircle, House, Layers3, CalendarDays, UsersRound,
  UserRound, Clock3, MapPin, Coins, GraduationCap, ChevronRight,
  Flame, Check, Menu, X, Coffee, ClipboardCheck
} from 'lucide-react';

type Section = 'Главная' | 'Навыки' | 'Расписание' | 'Наставничество' | 'Профиль';

const navigation: { label: Section; icon: typeof House }[] = [
  { label: 'Главная', icon: House },
  { label: 'Навыки', icon: Layers3 },
  { label: 'Расписание', icon: CalendarDays },
  { label: 'Наставничество', icon: UsersRound },
];

function BrandPattern() {
  return <div className="brand-pattern" aria-hidden="true"><span>◉ ◖◗ ◉ ◖◗ ◉ ◖◗ ◉ ◖◗ ◉ ◖◗ ◉</span></div>;
}

function Character() {
  return (
    <div className="character-stage">
      <div className="orange-shape" />
      <div className="character-glow" />
      <div className="character-placeholder" aria-label="Иллюстрация персонажа Ильяза">
        <div className="avatar-head">
          <div className="avatar-hair" />
          <div className="avatar-face">
            <i className="eye eye-left" /><i className="eye eye-right" />
            <i className="nose" /><i className="mouth" />
          </div>
        </div>
        <div className="avatar-neck" />
        <div className="avatar-shirt"><span>HQ!COFFEE</span></div>
        <div className="avatar-arm arm-left" />
        <div className="avatar-arm arm-right" />
        <div className="avatar-cup"><Coffee size={18} /><small>HQ!</small></div>
        <div className="avatar-pants"><i /><i /></div>
        <div className="avatar-shoes"><i /><i /></div>
      </div>
      <div className="character-caption"><span className="caption-dot" /> ПЕРСОНАЖ БАРИСТА</div>
    </div>
  );
}

function Home() {
  return (
    <main className="dashboard">
      <BrandPattern />
      <header className="topbar">
        <div className="mobile-brand">HQ!COFFEE</div>
        <div className="top-actions">
          <button className="icon-button" aria-label="Уведомления"><Bell /><b /></button>
          <button className="icon-button" aria-label="Сообщения"><MessageCircle /></button>
        </div>
      </header>

      <section className="profile-hero">
        <Character />
        <div className="profile-content">
          <div className="identity-row">
            <div>
              <p className="eyebrow">ЛИЧНЫЙ КАБИНЕТ / СОТРУДНИК</p>
              <h1>Ильяз<br className="name-break" /> Салихов</h1>
              <span className="role-pill"><GraduationCap size={20} /> Тренер</span>
            </div>
            <div className="tenure-card">
              <div><CalendarDays size={28} /><span><small>Стаж</small><strong>4 года</strong></span></div>
              <i />
              <div><Flame size={29} /><span><small>Игровой возраст</small><strong>48 лет</strong></span></div>
            </div>
          </div>

          <section className="xp-card">
            <div className="xp-topline">
              <div><span className="level-label">УРОВЕНЬ</span><strong>48</strong></div>
              <span className="xp-value">92 350 <small>/ 96 000 XP</small></span>
            </div>
            <div className="xp-track"><div className="xp-fill" /></div>
          </section>

          <div className="info-grid">
            <button className="info-card shift-card" onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: 'Расписание' }))}>
              <div className="card-heading"><CalendarDays /><strong>Ближайшая смена</strong><ChevronRight className="card-arrow" /></div>
              <div className="shift-line"><CalendarDays /><span>13 декабря, сб</span></div>
              <div className="shift-line"><Clock3 /><span>08:00 – 16:00</span></div>
              <div className="shift-line"><MapPin /><span>HQ!COFFEE, Центральный</span></div>
            </button>
            <div className="info-card rate-card">
              <div className="card-heading"><Coins /><strong>Ставка</strong></div>
              <div className="rate-value">420 ₽<span>/час</span></div>
              <p>Текущая ставка</p>
            </div>
            <button className="info-card compact-card" onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: 'Наставничество' }))}>
              <div className="card-heading"><UsersRound /><strong>Мои стажёры</strong><ChevronRight className="card-arrow" /></div>
              <div className="compact-detail"><span>3 сотрудника</span><div className="mini-avatars"><i>А</i><i>Д</i><i>Е</i></div></div>
            </button>
            <button className="info-card compact-card assessment-card" onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: 'Наставничество' }))}>
              <div className="card-heading"><ClipboardCheck /><strong>Аттестации</strong><ChevronRight className="card-arrow" /></div>
              <div className="compact-detail"><span>2 запланированы</span><span className="status-dot"><Check size={13} /></span></div>
            </button>
          </div>
        </div>
      </section>
      <footer className="dashboard-footer"><span>HQ!COFFEE</span><span>РАСТИ. УЧИСЬ. СОЗДАВАЙ.</span></footer>
    </main>
  );
}

function SimpleSection({ section }: { section: Section }) {
  const copy: Record<Section, { title: string; subtitle: string }> = {
    'Главная': { title: 'Главная', subtitle: 'Твой рабочий профиль' },
    'Навыки': { title: 'Навыки', subtitle: 'Профессиональные навыки и допуски' },
    'Расписание': { title: 'Расписание', subtitle: 'Твои смены на ближайшие две недели' },
    'Наставничество': { title: 'Наставничество', subtitle: 'Стажёры, обучение и аттестации' },
    'Профиль': { title: 'Профиль', subtitle: 'Личные и рабочие данные' },
  };
  return <main className="placeholder-section"><BrandPattern /><p className="eyebrow">HQ!COFFEE / BAR_LK</p><h1>{copy[section].title}</h1><p>{copy[section].subtitle}</p><div className="coming-soon"><span>РАЗДЕЛ В РАЗРАБОТКЕ</span><strong>{section}</strong><small>Сейчас собираем первый экран — главную страницу Ильяза.</small></div></main>;
}

export default function App() {
  const [active, setActive] = useState<Section>('Главная');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = (event: Event) => setActive((event as CustomEvent<Section>).detail);
    window.addEventListener('navigate', handler);
    return () => window.removeEventListener('navigate', handler);
  }, []);

  return (
    <div className="app-shell">
      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-brand">HQ!COFFEE</div>
        <button className="mobile-close" onClick={() => setMenuOpen(false)} aria-label="Закрыть меню"><X /></button>
        <nav>
          {navigation.map(({ label, icon: Icon }) => (
            <button key={label} className={`nav-item ${active === label ? 'active' : ''}`} onClick={() => { setActive(label); setMenuOpen(false); }}>
              <Icon size={22} strokeWidth={2.2} /><span>{label}</span>
            </button>
          ))}
          <div className="nav-divider" />
          <button className={`nav-item profile-nav ${active === 'Профиль' ? 'active' : ''}`} onClick={() => { setActive('Профиль'); setMenuOpen(false); }}>
            <UserRound size={22} /><span>Профиль</span>
          </button>
        </nav>
        <div className="sidebar-bottom"><span>HQ!COFFEE</span><small>BARISTA PERSONAL AREA</small></div>
      </aside>

      <div className="mobile-top"><button onClick={() => setMenuOpen(true)} aria-label="Открыть меню"><Menu /></button><strong>HQ!COFFEE</strong><span>BAR_LK</span></div>
      {active === 'Главная' ? <Home /> : <SimpleSection section={active} />}
    </div>
  );
}