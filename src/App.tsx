import { useState } from 'react';
import { Bell, MessageCircle, House, Layers3, CalendarDays, UsersRound, UserRound, Clock3, MapPin, Coins, GraduationCap, ChevronRight, Flame, ClipboardCheck, ArrowUpRight, Menu, X } from 'lucide-react';

type Section = 'Главная' | 'Навыки' | 'Расписание' | 'Наставничество' | 'Профиль';
const items: {label: Section; icon: typeof House}[] = [
  {label:'Главная',icon:House},{label:'Навыки',icon:Layers3},{label:'Расписание',icon:CalendarDays},{label:'Наставничество',icon:UsersRound}
];

function Pattern(){return <div className="pattern" aria-hidden="true" />}
function Nav({active,onSelect}:{active:Section;onSelect:(s:Section)=>void}){
 return <><nav className="nav-list">{items.map(({label,icon:Icon})=><button key={label} className={active===label?'nav-link selected':'nav-link'} onClick={()=>onSelect(label)}><Icon/><span>{label}</span><i/></button>)}<div className="nav-rule"/><button className={active==='Профиль'?'nav-link selected':'nav-link'} onClick={()=>onSelect('Профиль')}><UserRound/><span>Профиль</span></button></nav></>
}
function Dashboard({go}:{go:(s:Section)=>void}){
 return <main className="main-area"><Pattern/><header className="topline"><div className="crumb">ЛИЧНЫЙ КАБИНЕТ <b>/</b> СОТРУДНИК</div><div className="top-actions"><button aria-label="Уведомления"><Bell/><i/></button><button aria-label="Сообщения"><MessageCircle/></button></div></header>
 <section className="hero">
  <div className="portrait-panel"><img className="portrait character-photo" src="/bar_lk/ilyaz-original-20261212.webp" alt="Ильяз Салихов в форме HQ!COFFEE" /></div>
  <div className="profile">
   <div className="identity"><div><p className="eyebrow">ПРОФИЛЬ СОТРУДНИКА <span>• ACTIVE</span></p><h1>Ильяз<br/><em>Салихов</em></h1><div className="role"><GraduationCap/> ТРЕНЕР</div></div><div className="age-card"><div><CalendarDays/><span><small>СТАЖ</small><strong>4 года</strong></span></div><i/><div><Flame/><span><small>ИГРОВОЙ ВОЗРАСТ</small><strong>48 лет</strong></span></div></div></div>
   <div className="progress-card"><div className="progress-head"><div className="level"><small>УРОВЕНЬ</small><strong>48</strong></div><div className="xp">92 350 <small>/ 96 000 XP</small></div></div><div className="progress-track"><div/></div><div className="progress-foot"><span>ДО СЛЕДУЮЩЕГО УРОВНЯ</span><b>96%</b></div></div>
   <div className="cards">
    <button className="tile shift" onClick={()=>go('Расписание')}><div className="tile-head"><CalendarDays/><b>Ближайшая смена</b><ArrowUpRight/></div><div className="shift-detail"><p><CalendarDays/>14 декабря, пн</p><p><Clock3/>08:00 — 21:00</p><p><MapPin/>Зорге (3-я Хорошёвская, 21к1, м. Октябрьское поле / м. Зорге)</p></div><div className="tile-index">01 / SCHEDULE</div></button>
    <div className="tile rate"><div className="tile-head"><Coins/><b>Текущая ставка</b></div><div className="rate-value">420 <small>₽/час</small></div><div className="rate-note">ИНДИВИДУАЛЬНЫЕ УСЛОВИЯ</div><div className="rate-mark">₽</div></div>
    <button className="tile trainees" onClick={()=>go('Наставничество')}><div className="tile-head"><UsersRound/><b>Мои стажёры</b><ArrowUpRight/></div><div className="tile-bottom"><strong>03</strong><span>сотрудника<br/>в обучении</span><div className="avatars"><i>А</i><i>Д</i><i>Е</i></div></div></button>
    <button className="tile exams" onClick={()=>go('Наставничество')}><div className="tile-head"><ClipboardCheck/><b>Аттестации</b><ArrowUpRight/></div><div className="tile-bottom"><strong>02</strong><span>запланированы</span></div><div className="exam-stripe"/></button>
   </div>
   <div className="micro-footer"><span>GROW WITH THE TEAM</span><span>HQ!COFFEE / BAR_LK</span></div>
  </div>
 </section></main>
}
const shifts = [
 ['7 декабря, пн','HQ!','08:00–21:00','done'],
 ['8 декабря, вт','Зорге','08:00–20:00','done'],
 ['9 декабря, ср','Зорге','10:00–22:00','done'],
 ['10 декабря, чт','Зорге','10:00–22:00','done'],
 ['11 декабря, пт','Зорге','08:00–20:00','done'],
 ['12 декабря, сб','Выходной','—','off'],
 ['13 декабря, вс','Выходной','—','off'],
 ['14 декабря, пн','Зорге (3-я Хорошёвская, 21к1, м. Октябрьское поле / м. Зорге)','08:00–21:00','next'],
 ['15 декабря, вт','Зорге','08:00–20:00','upcoming'],
 ['16 декабря, ср','Зорге','08:00–20:00','upcoming'],
 ['17 декабря, чт','Зорге','08:00–20:00','upcoming'],
 ['18 декабря, пт','Зорге','08:00–20:00','upcoming'],
 ['19 декабря, сб','Выходной','—','off'],
 ['20 декабря, вс','Выходной','—','off'],
] as const;
function Schedule(){return <main className="other schedule-page"><Pattern/><p className="eyebrow">HQ!COFFEE / ИЛЬЯЗ САЛИХОВ / ЮДИН К.М.</p><h1>Расписание</h1><p>7–20 декабря 2026 · источник: рабочая таблица</p><div className="schedule-list">{shifts.map(([date,place,time,status])=><div className={`schedule-row ${status}`} key={date}><div className="schedule-date">{date}</div><div className="schedule-place">{place}</div><div className="schedule-time">{time}</div><span className="schedule-status">{status==='done'?'Завершена':status==='next'?'Ближайшая смена':status==='off'?'Выходной':'Предстоит'}</span></div>)}</div><p className="schedule-note">Данные перенесены из строки «ЮДИН К.М.» без изменения филиалов и времени смен.</p></main>}
function Other({section}:{section:Section}){const data:Record<Section,[string,string,string]>={'Главная':['Главная','Твой рабочий профиль','Возвращаемся на главную'],'Навыки':['Навыки','Характеристики персонажа и профессиональные допуски','Раздел навыков готовится к подключению'],'Расписание':['Расписание','Смены на ближайшие две недели','Календарь смен появится здесь'],'Наставничество':['Наставничество','Стажёры, обучение и аттестации','Рабочее пространство наставника готовится'],'Профиль':['Профиль','Личные и рабочие данные','Настройки профиля появятся здесь']};return <main className="other"><Pattern/><p className="eyebrow">HQ!COFFEE / BAR_LK</p><h1>{data[section][0]}</h1><p>{data[section][1]}</p><div className="other-card"><span>РАЗДЕЛ В РАЗРАБОТКЕ</span><strong>{data[section][2]}</strong></div></main>}
export default function App(){
 const [active,setActive]=useState<Section>('Главная');const [open,setOpen]=useState(false);
 const select=(s:Section)=>{setActive(s);setOpen(false)};
 return <div className="app-shell"><aside className={open?'sidebar open':'sidebar'}><div className="brand">HQ!<b>COFFEE</b><span>PERSONAL AREA</span></div><button className="close-menu" onClick={()=>setOpen(false)} aria-label="Закрыть"><X/></button><Nav active={active} onSelect={select}/><div className="sidebar-bottom"><div className="brand-mark">HQ!</div><span>MAKE IT MATTER.</span></div></aside><div className="mobile-header"><button onClick={()=>setOpen(!open)} aria-label="Меню">{open?<X/>:<Menu/>}</button><b>HQ!COFFEE</b><span>BAR_LK</span></div>{active==='Главная'?<Dashboard go={select}/>:active==='Расписание'?<Schedule/>:<Other section={active}/>}<nav className="mobile-nav">{items.map(({label,icon:Icon})=><button key={label} className={active===label?'active':''} onClick={()=>select(label)}><Icon/><span>{label}</span></button>)}</nav></div>
}