import { useState } from 'react';
import { Bell, MessageCircle, House, Layers3, CalendarDays, UsersRound, UserRound, Clock3, MapPin, Coins, GraduationCap, ChevronRight, Flame, ClipboardCheck, ArrowUpRight, Menu, X } from 'lucide-react';

type Section = 'Главная' | 'Навыки' | 'Расписание' | 'Наставничество' | 'Профиль';
const items: {label: Section; icon: typeof House}[] = [
  {label:'Главная',icon:House},{label:'Навыки',icon:Layers3},{label:'Расписание',icon:CalendarDays},{label:'Наставничество',icon:UsersRound}
];

function Pattern(){return <div className="pattern" aria-hidden="true"><span>◖◗ ◉ ◖◗ ◉ ◖◗ ◉ ◖◗ ◉ ◖◗ ◉ ◖◗ ◉ ◖◗ ◉ ◖◗ ◉ ◖◗ ◉ ◖◗ ◉</span></div>}
function Nav({active,onSelect}:{active:Section;onSelect:(s:Section)=>void}){
 return <><nav className="nav-list">{items.map(({label,icon:Icon})=><button key={label} className={active===label?'nav-link selected':'nav-link'} onClick={()=>onSelect(label)}><Icon/><span>{label}</span><i/></button>)}<div className="nav-rule"/><button className={active==='Профиль'?'nav-link selected':'nav-link'} onClick={()=>onSelect('Профиль')}><UserRound/><span>Профиль</span></button></nav></>
}
function Dashboard({go}:{go:(s:Section)=>void}){
 return <main className="main-area"><Pattern/><header className="topline"><div className="crumb">ЛИЧНЫЙ КАБИНЕТ <b>/</b> СОТРУДНИК</div><div className="top-actions"><button aria-label="Уведомления"><Bell/><i/></button><button aria-label="Сообщения"><MessageCircle/></button></div></header>
 <section className="hero">
  <div className="portrait-panel"><div className="portrait-kicker">HQ! / CHARACTER FILE <span>№ 048</span></div><div className="portrait-shape"/><svg className="portrait character-art" viewBox="0 0 360 900" role="img" aria-label="Иллюстрация персонажа Ильяза Салихова в форме HQ!COFFEE">
 <defs><linearGradient id="skin" x2="1" y2="1"><stop stop-color="#f0c39e"/><stop offset="1" stop-color="#b9785c"/></linearGradient><linearGradient id="shirt" x2="1"><stop stop-color="#080808"/><stop offset=".5" stop-color="#292929"/><stop offset="1" stop-color="#080808"/></linearGradient><linearGradient id="pants" x2="1"><stop stop-color="#080808"/><stop offset=".5" stop-color="#252525"/><stop offset="1" stop-color="#050505"/></linearGradient></defs>
 <ellipse cx="178" cy="870" rx="130" ry="17" fill="#000" opacity=".14"/>
 <path d="M75 310 L145 260 L215 260 L290 315 L340 870 L20 870Z" fill="#ff642d" opacity=".16"/>
 <path d="M104 320 Q70 330 64 405 L82 510 L111 502 L126 390Z" fill="url(#skin)"/><path d="M248 320 Q284 330 292 405 L273 510 L245 500 L230 390Z" fill="url(#skin)"/>
 <path d="M143 218 L142 285 L215 285 L214 218Z" fill="url(#skin)"/>
 <path d="M108 100 Q112 36 178 34 Q244 36 247 103 L238 203 Q228 252 177 255 Q126 251 116 205Z" fill="url(#skin)" stroke="#9e684e" stroke-width="2"/>
 <path d="M106 119 Q92 65 127 31 Q165 -4 216 24 Q258 47 247 121 Q228 89 204 79 Q163 102 110 95Z" fill="#211b1a"/><path d="M112 68 Q143 11 205 27 Q225 32 239 59 Q202 41 172 55 Q139 70 112 68Z" fill="#382a26"/>
 <ellipse cx="148" cy="143" rx="5" ry="3.5" fill="#171313"/><ellipse cx="207" cy="143" rx="5" ry="3.5" fill="#171313"/><path d="M177 147 L171 176" stroke="#a56f55" stroke-width="3" stroke-linecap="round"/><path d="M157 197 Q178 207 199 196" fill="none" stroke="#7b4037" stroke-width="3" stroke-linecap="round"/>
 <path d="M117 274 L145 259 L177 280 L211 259 L244 274 Q282 289 304 330 L280 550 L75 550 L53 330 Q77 290 117 274Z" fill="url(#shirt)" stroke="#050505" stroke-width="3"/>
 <path d="M146 260 L177 281 L211 260" fill="none" stroke="#49413d" stroke-width="4"/><text x="177" y="376" fill="#fff" font-size="15" font-weight="800" text-anchor="middle" font-family="Arial">HQ!COFFEE</text>
 <path d="M72 332 Q42 348 49 433 L73 527 Q81 548 103 538 L119 518 L104 405Z" fill="#111"/><path d="M286 332 Q316 348 310 433 L287 527 Q279 548 257 538 L241 518 L256 405Z" fill="#111"/>
 <path d="M82 538 Q177 551 278 538 L292 746 L220 755 L177 708 L134 755 L64 746Z" fill="url(#pants)"/>
 <path d="M65 718 L135 721 L128 837 Q126 858 104 860 L49 856 Q32 851 44 831Z" fill="#151515"/><path d="M220 721 L292 718 L312 831 Q324 851 307 856 L252 860 Q230 858 228 837Z" fill="#151515"/>
 <path d="M47 842 Q80 850 125 840 L132 871 Q128 885 105 888 L37 884 Q20 879 29 861Z" fill="#f3f1ed" stroke="#bdb9b5" stroke-width="4"/><path d="M230 840 Q276 850 311 842 L329 861 Q338 879 321 884 L253 888 Q230 885 226 871Z" fill="#f3f1ed" stroke="#bdb9b5" stroke-width="4"/>
 <path d="M243 427 Q265 444 270 481 L264 500 Q251 506 240 489 L224 459Z" fill="url(#skin)"/><path d="M91 422 Q106 439 129 449 L143 466 Q142 480 126 481 L95 461Z" fill="url(#skin)"/>
 <path d="M107 435 L139 437 L143 483 L112 483Z" fill="#f6f3ef" stroke="#222" stroke-width="4"/><path d="M111 444 L135 444 L135 476 L111 476Z" fill="#fff"/><path d="M114 449 L130 449" stroke="#ff642d" stroke-width="3"/><text x="123" y="469" font-size="7" text-anchor="middle" fill="#111" font-weight="bold">HQ!</text>
 <path d="M100 560 L140 560 L132 587 L96 584Z M218 560 L260 560 L266 584 L229 587Z" fill="#343434"/>
 <path d="M65 632 L133 635 L126 644 L66 644Z M228 635 L293 632 L292 644 L229 644Z" fill="#353535" opacity=".7"/>
 </svg><div className="portrait-stamp">TRAINER<br/>LEVEL 48</div><div className="portrait-bottom"><span>01</span><b>ИЛЬЯЗ САЛИХОВ</b><small>HQ!COFFEE TEAM</small></div></div>
  <div className="profile">
   <div className="identity"><div><p className="eyebrow">ПРОФИЛЬ СОТРУДНИКА <span>• ACTIVE</span></p><h1>Ильяз<br/><em>Салихов</em></h1><div className="role"><GraduationCap/> ТРЕНЕР</div></div><div className="age-card"><div><CalendarDays/><span><small>СТАЖ</small><strong>4 года</strong></span></div><i/><div><Flame/><span><small>ИГРОВОЙ ВОЗРАСТ</small><strong>48 лет</strong></span></div></div></div>
   <div className="progress-card"><div className="progress-head"><div className="level"><small>УРОВЕНЬ</small><strong>48</strong></div><div className="xp">92 350 <small>/ 96 000 XP</small></div></div><div className="progress-track"><div/></div><div className="progress-foot"><span>ДО СЛЕДУЮЩЕГО УРОВНЯ</span><b>96%</b></div></div>
   <div className="cards">
    <button className="tile shift" onClick={()=>go('Расписание')}><div className="tile-head"><CalendarDays/><b>Ближайшая смена</b><ArrowUpRight/></div><div className="shift-detail"><p><CalendarDays/>13 декабря, сб</p><p><Clock3/>08:00 — 16:00</p><p><MapPin/>HQ!COFFEE, Центральный</p></div><div className="tile-index">01 / SCHEDULE</div></button>
    <div className="tile rate"><div className="tile-head"><Coins/><b>Текущая ставка</b></div><div className="rate-value">420 <small>₽/час</small></div><div className="rate-note">ИНДИВИДУАЛЬНЫЕ УСЛОВИЯ</div><div className="rate-mark">₽</div></div>
    <button className="tile trainees" onClick={()=>go('Наставничество')}><div className="tile-head"><UsersRound/><b>Мои стажёры</b><ArrowUpRight/></div><div className="tile-bottom"><strong>03</strong><span>сотрудника<br/>в обучении</span><div className="avatars"><i>А</i><i>Д</i><i>Е</i></div></div></button>
    <button className="tile exams" onClick={()=>go('Наставничество')}><div className="tile-head"><ClipboardCheck/><b>Аттестации</b><ArrowUpRight/></div><div className="tile-bottom"><strong>02</strong><span>запланированы</span></div><div className="exam-stripe"/></button>
   </div>
   <div className="micro-footer"><span>GROW WITH THE TEAM</span><span>HQ!COFFEE / BAR_LK</span></div>
  </div>
 </section></main>
}
function Other({section}:{section:Section}){const data:Record<Section,[string,string,string]>={'Главная':['Главная','Твой рабочий профиль','Возвращаемся на главную'],'Навыки':['Навыки','Характеристики персонажа и профессиональные допуски','Раздел навыков готовится к подключению'],'Расписание':['Расписание','Смены на ближайшие две недели','Календарь смен появится здесь'],'Наставничество':['Наставничество','Стажёры, обучение и аттестации','Рабочее пространство наставника готовится'],'Профиль':['Профиль','Личные и рабочие данные','Настройки профиля появятся здесь']};return <main className="other"><Pattern/><p className="eyebrow">HQ!COFFEE / BAR_LK</p><h1>{data[section][0]}</h1><p>{data[section][1]}</p><div className="other-card"><span>РАЗДЕЛ В РАЗРАБОТКЕ</span><strong>{data[section][2]}</strong></div></main>}
export default function App(){
 const [active,setActive]=useState<Section>('Главная');const [open,setOpen]=useState(false);
 const select=(s:Section)=>{setActive(s);setOpen(false)};
 return <div className="app-shell"><aside className={open?'sidebar open':'sidebar'}><div className="brand">HQ!<b>COFFEE</b><span>PERSONAL AREA</span></div><button className="close-menu" onClick={()=>setOpen(false)} aria-label="Закрыть"><X/></button><Nav active={active} onSelect={select}/><div className="sidebar-bottom"><div className="brand-mark">HQ!</div><span>MAKE IT MATTER.</span></div></aside><div className="mobile-header"><button onClick={()=>setOpen(!open)} aria-label="Меню">{open?<X/>:<Menu/>}</button><b>HQ!COFFEE</b><span>BAR_LK</span></div>{active==='Главная'?<Dashboard go={select}/>:<Other section={active}/>}<nav className="mobile-nav">{items.map(({label,icon:Icon})=><button key={label} className={active===label?'active':''} onClick={()=>select(label)}><Icon/><span>{label}</span></button>)}</nav></div>
}