import React, {useState} from "react";

export default function CareerPortalUI() {
  const [route, setRoute] = useState("home");

  return (
    <div className="min-h-screen bg-gray-50 text-slate-800 antialiased">
      <header className="bg-white shadow-sm sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0">
                <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white font-bold">CP</div>
              </div>
              <div>
                <h1 className="text-xl font-bold leading-tight">Career Portal — UI Prototype</h1>
                <p className="text-xs text-slate-500">Интерфейс по техническому описанию — прототип и styleguide</p>
              </div>
            </div>

            <nav className="hidden md:flex items-center gap-2">
              <NavButton active={route === "home"} onClick={() => setRoute("home")}>Главная</NavButton>
              <NavButton active={route === "scenarios"} onClick={() => setRoute("scenarios")}>Сценарии</NavButton>
              <NavButton active={route === "structure"} onClick={() => setRoute("structure")}>Структура</NavButton>
              <NavButton active={route === "prototype"} onClick={() => setRoute("prototype")}>Прототип</NavButton>
              <NavButton active={route === "profile"} onClick={() => setRoute("profile")}>Профиль</NavButton>
              <NavButton active={route === "style"} onClick={() => setRoute("style")}>Стиль</NavButton>
            </nav>

            <div className="flex items-center gap-3">
              <button className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-emerald-600 text-white text-sm font-medium shadow-sm hover:bg-emerald-700">Войти</button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6">
        {route === "home" && <Home onExplore={setRoute} />}
        {route === "scenarios" && <Scenarios />}
        {route === "structure" && <Structure />}
        {route === "prototype" && <Prototype />}
        {route === "profile" && <Profile />}
        {route === "style" && <StyleGuide />}
      </main>

      <footer className="border-t bg-white mt-10">
        <div className="max-w-7xl mx-auto p-6 text-sm text-slate-500">© {new Date().getFullYear()} Career Portal — прототип интерфейса. Доступны улучшения по запросу.</div>
      </footer>
    </div>
  );
}

function NavButton({children, onClick, active}){
  return (
    <button onClick={onClick} className={`px-3 py-2 rounded-md text-sm font-medium ${active ? 'text-emerald-700 bg-emerald-50' : 'text-slate-700 hover:text-emerald-700 hover:bg-emerald-50'}`}>
      {children}
    </button>
  );
}

function Home({onExplore}){
  return (
    <section className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div>
          <h2 className="text-3xl font-extrabold">Сервис для поиска работы начинающих специалистов</h2>
          <p className="mt-3 text-slate-600">Краткое описание сервиса, ключевые возможности: профиль, публикация резюме, подбор вакансий, трекинг откликов, аналитика для начинающих специалистов и интеграция с учебными кейсами.</p>

          <div className="mt-6 flex gap-3">
            <button onClick={() => onExplore('scenarios')} className="px-4 py-2 rounded-md bg-emerald-600 text-white font-semibold">Посмотреть сценарии</button>
            <button onClick={() => onExplore('prototype')} className="px-4 py-2 rounded-md border border-slate-200 text-slate-700">Открыть прототип</button>
          </div>
        </div>

        <div>
          <div className="bg-white rounded-2xl shadow p-6">
            <h3 className="font-bold text-lg">Быстрый старт</h3>
            <ol className="mt-3 space-y-2 text-sm text-slate-600">
              <li>1. Зарегистрируйтесь и заполните профиль</li>
              <li>2. Добавьте навыки и проектное портфолио</li>
              <li>3. Подписывайтесь на интересующие направления</li>
            </ol>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Студенты" value="40k+" desc="Потенциальная аудитория"/>
        <StatCard title="Фриланс" value="12k+" desc="Активных предложений"/>
        <StatCard title="Стартапы" value="2k+" desc="Партнёров для РКО"/>
      </div>
    </section>
  );
}

function StatCard({title, value, desc}){
  return (
    <div className="bg-white p-4 rounded-xl shadow-sm">
      <div className="text-sm text-slate-500">{title}</div>
      <div className="mt-2 text-2xl font-bold">{value}</div>
      <div className="mt-1 text-xs text-slate-400">{desc}</div>
    </div>
  );
}

function Scenarios(){
  const scenarios = [
    {title: 'Студентка открывает счёт', desc: 'Пошаговая инструкция, подтверждение личности, интеграция с партнёром банка'},
    {title: 'Фрилансер формирует чеки', desc: 'Управление доходами, генерация чеков, сохранение шаблонов'},
    {title: 'Предприниматель открывает РКО', desc: 'Пакет документов, тарифы, подключение эквайринга'}
  ];

  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-bold">Пользовательские сценарии</h2>
      <p className="text-slate-600">Здесь описаны основные сценарии использования сервиса.</p>

      <div className="grid gap-4 md:grid-cols-3 mt-4">
        {scenarios.map((s, i) => (
          <div key={i} className="bg-white p-4 rounded-xl shadow-sm">
            <h3 className="font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{s.desc}</p>
            <div className="mt-4 flex gap-2">
              <button className="px-3 py-1.5 rounded-md bg-emerald-600 text-white text-sm">Открыть</button>
              <button className="px-3 py-1.5 rounded-md border text-sm">Правки</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Structure(){
  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-bold">Структура сервиса</h2>
      <p className="text-slate-600">Иерархия страниц и основные переходы.</p>

      <div className="bg-white rounded-xl p-6 shadow-sm">
        <ul className="space-y-3 text-sm text-slate-700">
          <li><strong>Главная</strong> → Промо, поиск вакансий, регистрация</li>
          <li><strong>Профиль</strong> → Резюме, навыки, портфолио, настройки</li>
          <li><strong>Вакансии</strong> → Фильтры, карточки, отклики</li>
          <li><strong>Кандидатские инструменты</strong> → Генерация чеков, документы для РКО</li>
          <li><strong>Админ</strong> → Управление контентом, аналитика</li>
        </ul>
      </div>
    </section>
  );
}

function Prototype(){
  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-bold">Прототип (интерактивные блоки)</h2>
      <p className="text-slate-600">Ниже — несколько кликабельных компонентов для демонстрации UX.</p>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="font-semibold">Поиск вакансий</h3>
          <SearchBox />
          <JobCard title="Junior Frontend Developer" company="IT Studio" location="Москва"/>
          <JobCard title="Junior Data Analyst" company="AnalyticsPro" location="Санкт-Петербург"/>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="font-semibold">Простой профиль</h3>
          <ProfileCard name="Александра" role="Студентка"/>
        </div>
      </div>
    </section>
  );
}

function SearchBox(){
  return (
    <div className="mt-4">
      <label className="sr-only">Поиск вакансий</label>
      <div className="flex gap-2">
        <input className="flex-1 rounded-lg border border-slate-200 p-2 shadow-sm" placeholder="Поиск по названию, навыкам или городу" />
        <button className="px-4 rounded-lg bg-emerald-600 text-white">Найти</button>
      </div>
    </div>
  );
}

function JobCard({title, company, location}){
  return (
    <div className="mt-4 border rounded-lg p-3 flex items-center justify-between">
      <div>
        <div className="font-semibold">{title}</div>
        <div className="text-sm text-slate-500">{company} · {location}</div>
      </div>
      <div className="flex gap-2">
        <button className="px-3 py-1.5 rounded-md border text-sm">Подробнее</button>
        <button className="px-3 py-1.5 rounded-md bg-emerald-600 text-white text-sm">Откликнуться</button>
      </div>
    </div>
  );
}

function ProfileCard({name, role}){
  return (
    <div className="flex items-center gap-4">
      <div className="h-14 w-14 rounded-full bg-slate-200 flex items-center justify-center font-bold">{name[0]}</div>
      <div>
        <div className="font-semibold">{name}</div>
        <div className="text-sm text-slate-500">{role}</div>
        <div className="mt-3 flex gap-2">
          <button className="px-3 py-1.5 rounded-md border text-sm">Профиль</button>
          <button className="px-3 py-1.5 rounded-md bg-emerald-600 text-white text-sm">Редактировать</button>
        </div>
      </div>
    </div>
  );
}

function Profile(){
  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-bold">Профиль</h2>
      <p className="text-slate-600">Поля профиля оставлены пустыми — можно заполнить позже через форму.</p>

      <div className="bg-white rounded-xl p-6 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="font-semibold">Персональные данные</h3>
          <div className="mt-3 space-y-3">
            <label className="text-sm text-slate-600 block">ФИО</label>
            <input className="w-full p-2 border rounded-md" placeholder=""/>
            <label className="text-sm text-slate-600 block">Роль / Статус</label>
            <input className="w-full p-2 border rounded-md" placeholder=""/>
            <label className="text-sm text-slate-600 block">Город</label>
            <input className="w-full p-2 border rounded-md" placeholder=""/>
          </div>
        </div>

        <div>
          <h3 className="font-semibold">Навыки</h3>
          <div className="mt-3">
            <p className="text-sm text-slate-500">Добавьте навыки в виде тегов</p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <input className="p-2 border rounded-md" placeholder="Навык 1"/>
              <input className="p-2 border rounded-md" placeholder="Навык 2"/>
            </div>
          </div>

          <h3 className="font-semibold mt-6">Портфолио</h3>
          <div className="mt-3 space-y-2">
            <div className="p-3 border rounded-md">
              <div className="text-sm text-slate-600">Проект — название</div>
              <div className="text-xs text-slate-400">Описание (пусто)</div>
            </div>
            <div className="p-3 border rounded-md">
              <div className="text-sm text-slate-600">Сертификат / ссылка</div>
              <div className="text-xs text-slate-400">Описание (пусто)</div>
            </div>
          </div>
        </div>

        <div className="md:col-span-2">
          <h3 className="font-semibold">Активности</h3>
          <div className="mt-3 grid md:grid-cols-3 gap-3">
            <div className="p-3 border rounded-md text-sm text-slate-500">Отклики (0)</div>
            <div className="p-3 border rounded-md text-sm text-slate-500">Избранные (0)</div>
            <div className="p-3 border rounded-md text-sm text-slate-500">Просмотры профиля (0)</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StyleGuide(){
  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-bold">Styleguide</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="font-semibold">Цвета</h3>
          <div className="mt-4 grid grid-cols-3 gap-3">
            <ColorSwatch hex="#0ea5a4" name="Primary (emerald)"/>
            <ColorSwatch hex="#10b981" name="Accent"/>
            <ColorSwatch hex="#3b82f6" name="Blue"/>
            <ColorSwatch hex="#0f172a" name="Dark"/>
            <ColorSwatch hex="#f8fafc" name="Background"/>
            <ColorSwatch hex="#64748b" name="Muted"/>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="font-semibold">Типографика</h3>
          <div className="mt-4 space-y-3">
            <div><div className="text-2xl font-extrabold">H1 — 28pt / 3xl</div></div>
            <div><div className="text-xl font-bold">H2 — 22pt / xl</div></div>
            <div><div className="text-lg font-semibold">H3 — 18pt / lg</div></div>
            <div><div className="text-base">Body — 16pt / base</div></div>
            <div><div className="text-sm text-slate-500">Caption — 14pt / sm</div></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ColorSwatch({hex, name}){
  return (
    <div className="flex items-center gap-3">
      <div className="h-12 w-12 rounded-lg shadow-sm" style={{background: hex}} />
      <div>
        <div className="text-sm font-medium">{name}</div>
        <div className="text-xs text-slate-500">{hex}</div>
      </div>
    </div>
  );
}
