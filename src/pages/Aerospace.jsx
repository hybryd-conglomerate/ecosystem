
import { useState } from 'react';
import { Link } from 'react-router-dom';

const services = [
  {
    number: '01',
    title: 'HYBRID AIR',
    subtitle: 'Авиаперевозки',
    desc: 'Подбор маршрутов и рейсов, бронирование билетов, выбор класса обслуживания, питание и специальные условия перелёта.',
    icon: '✈'
  },
  {
    number: '02',
    title: 'HYBRID TRANSFER',
    subtitle: 'Наземный транспорт',
    desc: 'Автомобиль к двери дома, трансфер до терминала, встреча по прибытии, поездки между аэропортами и отелями.',
    icon: '↗'
  },
  {
    number: '03',
    title: 'HYBRID BAGGAGE',
    subtitle: 'Багажная логистика',
    desc: 'Забираем чемоданы у квартиры, маркируем, сопровождаем по маршруту и доставляем непосредственно к номеру.',
    icon: '▣'
  },
  {
    number: '04',
    title: 'HYBRID TERMINAL',
    subtitle: 'Аэропортовый сервис',
    desc: 'Встреча в терминале, помощь с регистрацией, навигацией, досмотром, пересадками и доступом в бизнес-залы.',
    icon: '⌖'
  },
  {
    number: '05',
    title: 'HYBRID STAY',
    subtitle: 'Размещение',
    desc: 'Подбор и бронирование отелей и апартаментов, организация заселения и доставка багажа до номера.',
    icon: '⌂'
  },
  {
    number: '06',
    title: 'HYBRID CONCIERGE',
    subtitle: 'Персональное сопровождение',
    desc: 'Экскурсии, рестораны, билеты на мероприятия, аренда автомобилей, деловые и индивидуальные поручения.',
    icon: '◇'
  }
];

const journey = [
  ['01', 'ДОМ', 'Забираем багаж у двери, подаём автомобиль и помогаем подготовиться к отправлению.'],
  ['02', 'ТРАНСФЕР', 'Доставляем пассажира к аэропорту или аэрокосмическому порту.'],
  ['03', 'ТЕРМИНАЛ', 'Встречаем, сопровождаем, помогаем с регистрацией и прохождением процедур.'],
  ['04', 'ПЕРЕЛЁТ', 'Организуем перелёт и координируем информацию о маршруте.'],
  ['05', 'ПРИБЫТИЕ', 'Встречаем в пункте назначения, организуем трансфер и получение багажа.'],
  ['06', 'НОМЕР', 'Доставляем вещи непосредственно в отель или апартаменты.'],
  ['07', 'ВОЗВРАЩЕНИЕ', 'Забираем багаж у номера и организуем обратный маршрут до двери дома.']
];

const baggage = [
  'Забор багажа непосредственно у двери квартиры',
  'Проверка количества багажных мест',
  'Фотофиксация состояния по запросу',
  'Индивидуальная цифровая маркировка',
  'Фиксация каждой передачи ответственному сотруднику',
  'Доставка к терминалу отправления',
  'Координация перемещения при пересадках',
  'Получение и доставка в отель или апартаменты',
  'Передача лично пассажиру или по согласованному правилу',
  'Забор багажа у номера при возвращении',
  'Доставка до двери квартиры после поездки'
];

const projects = [
  {
    title: 'Гибрид Мантикора',
    desc: 'Высокоскоростной автономный перехватчик нового поколения. Создан для обеспечения безопасности и мониторинга периметра в экстремальных условиях.',
    category: 'AEROSPACE / DEFENSE',
    image: 'manticora.png',
    link: '/tech/manticore'
  },
  {
    title: 'Электроджеты',
    desc: 'Исследования и разработка электрических летательных платформ. Экологичный воздушный транспорт будущего.',
    category: 'AEROSPACE / E-MOBILITY',
    image: 'home-hero.jpg',
    link: '/projects'
  },
  {
    title: 'Орбитальные системы',
    desc: 'Разработка сенсоров и систем связи для работы в условиях открытого космоса и верхних слоёв атмосферы.',
    category: 'AEROSPACE / SPACE',
    image: 'atom-Si.png',
    link: '/tech'
  }
];

const baggageStages = [
  ['Заявка оформлена', 'Маршрут и условия приёма согласованы'],
  ['Принят у двери', 'Количество мест и передача зафиксированы'],
  ['В пути', 'Багаж следует по согласованному маршруту'],
  ['Прибыл в пункт назначения', 'Подтверждена передача принимающей стороне'],
  ['Доставлен к номеру', 'Получение пассажиром подтверждено']
];

export default function Aerospace() {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [passengers, setPassengers] = useState('1');
  const [roundTrip, setRoundTrip] = useState(true);
  const [selectedServices, setSelectedServices] = useState([
    'baggage', 'transfer', 'terminal', 'stay'
  ]);
  const [requestReady, setRequestReady] = useState(false);

  const serviceOptions = [
    ['baggage', 'Забор и доставка багажа'],
    ['transfer', 'Трансфер от двери до двери'],
    ['terminal', 'Сопровождение в терминале'],
    ['flight', 'Подбор и бронирование перелёта'],
    ['stay', 'Отель или апартаменты'],
    ['concierge', 'Персональный консьерж']
  ];

  const toggleService = (id) => {
    setSelectedServices(current =>
      current.includes(id)
        ? current.filter(item => item !== id)
        : [...current, id]
    );
    setRequestReady(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setRequestReady(true);
  };

  return (
    <main className="aerospace-page hybrid-journey">

      {/* HERO */}
      <section
        className="hero hero-home journey-hero"
        style={{ backgroundImage: "url('/img/home-hero.jpg')" }}
      >
        <div className="hero-backdrop" />
        <div className="hero-grid" />

        <div className="hero-content" data-reveal>
          <p className="eyebrow">
            <span className="status-dot" />
            ГИБРИД / AEROSPACE LINES
          </p>

          <p className="journey-overline">HYBRID JOURNEY / DOOR-TO-DOOR SERVICE</p>

          <h1>
            ПУТЕШЕСТВИЕ<br />
            <em>НАЧИНАЕТСЯ У ДВЕРИ.</em>
          </h1>

          <p className="hero-lead">
            Единая служба путешествия. От двери квартиры до номера назначения
            и обратно. Перелёт, трансфер, багаж, размещение и персональное
            сопровождение — в одном маршруте.
          </p>

          <div className="hero-actions">
            <a className="button button-primary journey-button" href="#trip">
              Спланировать путешествие <span>↗</span>
            </a>
            <a className="journey-text-link" href="#how-it-works">
              Как это работает ↓
            </a>
          </div>
        </div>

        <div className="journey-hero-bottom">
          <span>ONE JOURNEY / ONE SERVICE</span>
          <span>HOME — AIRPORT — DESTINATION — HOME</span>
        </div>
      </section>

      {/* INTRO */}
      <section className="section-pad journey-intro">
        <div className="page-heading" data-reveal>
          <span className="section-kicker">01 / ФИЛОСОФИЯ СЕРВИСА</span>
          <h2>
            НЕ ПРОСТО ПЕРЕЛЁТ.<br />
            <em>ЦЕЛОЕ ПУТЕШЕСТВИЕ.</em>
          </h2>
        </div>

        <div className="journey-intro-grid">
          <p className="journey-statement">
            Пассажир оформляет одну поездку.
            Гибрид координирует весь маршрут.
          </p>
          <div className="journey-intro-copy">
            <p>
              Мы объединяем транспорт, авиаперевозки, багажную логистику,
              аэропортовый сервис и размещение в единую систему.
              Пассажиру не нужно самостоятельно связывать между собой
              десятки исполнителей.
            </p>
            <p>
              На каждом этапе путешествия действует единая логика заказа,
              информирования и поддержки. Даже багаж следует по собственному
              контролируемому маршруту.
            </p>
          </div>
        </div>
      </section>

      {/* JOURNEY MAP */}
      <section className="section-pad journey-map" id="how-it-works">
        <div className="page-heading" data-reveal>
          <span className="section-kicker">02 / ПОЛНЫЙ МАРШРУТ</span>
          <h2>ОТ ДВЕРИ <em>ДО ДВЕРИ.</em></h2>
          <p>Все этапы путешествия связаны в одну последовательность.</p>
        </div>

        <div className="journey-timeline">
          {journey.map(([number, title, desc]) => (
            <article className="journey-timeline-item" key={number}>
              <div className="journey-timeline-number">{number}</div>
              <div className="journey-timeline-content">
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
              <span className="journey-timeline-arrow">↗</span>
            </article>
          ))}
        </div>

        <div className="journey-route-line">
          <span>HOME</span><i>→</i>
          <span>TRANSFER</span><i>→</i>
          <span>TERMINAL</span><i>→</i>
          <span>FLIGHT</span><i>→</i>
          <span>STAY</span><i>→</i>
          <span>HOME</span>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section-pad journey-services">
        <div className="page-heading" data-reveal>
          <span className="section-kicker">03 / ЕДИНАЯ ЭКОСИСТЕМА</span>
          <h2>СЛУЖБЫ <em>ПУТЕШЕСТВИЯ.</em></h2>
          <p>Шесть взаимосвязанных направлений единого сервиса Гибрид.</p>
        </div>

        <div className="journey-service-grid">
          {services.map(service => (
            <article className="journey-service-card" key={service.number}>
              <div className="journey-service-top">
                <span>{service.number} / SERVICE</span>
                <b>{service.icon}</b>
              </div>
              <div>
                <small>{service.subtitle}</small>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </div>
              <span className="journey-card-line" />
            </article>
          ))}
        </div>
      </section>

      {/* BAGGAGE */}
      <section className="journey-baggage">
        <div className="journey-baggage-visual">
          <div className="journey-baggage-orbit">
            <div className="journey-suitcase">
              <span>H</span>
            </div>
          </div>
          <p>HYBRID / SMART BAGGAGE</p>
        </div>

        <div className="journey-baggage-info">
          <span className="section-kicker">04 / BAGGAGE LOGISTICS</span>
          <h2>
            ВАШ БАГАЖ.<br />
            <em>НАШ МАРШРУТ.</em>
          </h2>
          <p>
            Забираем чемоданы у двери квартиры, организуем их перемещение
            по маршруту и доставляем непосредственно к номеру отеля
            или апартаментов. При возвращении — забираем у номера
            и возвращаем домой.
          </p>

          <div className="journey-baggage-list">
            {baggage.map((item, index) => (
              <div key={item}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>

          <small className="journey-note">
            Передача багажа производится с подтверждением ответственных
            сторон. Условия перевозки, хранения и доступа согласуются
            с пассажиром заранее.
          </small>
        </div>
      </section>

      {/* TRACKING */}
      <section className="section-pad journey-tracking">
        <div className="page-heading" data-reveal>
          <span className="section-kicker">05 / DIGITAL TRACKING</span>
          <h2>КАЖДЫЙ ЭТАП <em>ПОД КОНТРОЛЕМ.</em></h2>
          <p>
            Цифровая история поездки и отдельная последовательность
            статусов багажа.
          </p>
        </div>

        <div className="journey-tracking-card">
          <div className="journey-tracking-head">
            <strong>HYBRID / BAGGAGE JOURNEY</strong>
            <span>DEMO INTERFACE</span>
          </div>

          {baggageStages.map(([title, desc], index) => (
            <div className="journey-tracking-row" key={title}>
              <span className="journey-tracking-index">
                0{index + 1}
              </span>
              <span className="journey-tracking-dot" />
              <div>
                <strong>{title}</strong>
                <small>{desc}</small>
              </div>
              <span className="journey-tracking-state">
                {index === 0 ? 'START' : '—'}
              </span>
            </div>
          ))}

          <p className="journey-note">
            Демонстрация логики интерфейса. Реальные статусы появятся
            после интеграции с системой заказов и службами исполнения.
          </p>
        </div>
      </section>

      {/* ADDITIONAL CARE */}
      <section className="section-pad journey-care">
        <div className="page-heading" data-reveal>
          <span className="section-kicker">06 / PERSONAL CARE</span>
          <h2>ПУТЕШЕСТВИЕ <em>ПОД ВАШ СЦЕНАРИЙ.</em></h2>
        </div>

        <div className="journey-care-grid">
          <article>
            <span>01 / FAMILY</span>
            <h3>Семейные поездки</h3>
            <p>Детские кресла, коляски, детское питание, помощь семьям с детьми.</p>
          </article>
          <article>
            <span>02 / ACCESSIBILITY</span>
            <h3>Доступная среда</h3>
            <p>Сопровождение пассажиров с ограниченной мобильностью и специальные условия трансфера.</p>
          </article>
          <article>
            <span>03 / BUSINESS</span>
            <h3>Деловые поездки</h3>
            <p>Корпоративные профили, командировки, групповые маршруты и единая отчётность.</p>
          </article>
          <article>
            <span>04 / SPECIAL</span>
            <h3>Особые условия</h3>
            <p>Домашние животные, спортивное оборудование, нестандартный и хрупкий багаж.</p>
          </article>
          <article>
            <span>05 / CONCIERGE</span>
            <h3>Персональный консьерж</h3>
            <p>Рестораны, экскурсии, мероприятия, аренда транспорта и индивидуальные поручения.</p>
          </article>
          <article>
            <span>06 / SUPPORT</span>
            <h3>Поддержка 24/7</h3>
            <p>Помощь при задержках, отменах, изменениях маршрута и проблемах с багажом.</p>
          </article>
        </div>
      </section>

      {/* TRIP BUILDER */}
      <section className="section-pad journey-trip" id="trip">
        <div className="page-heading" data-reveal>
          <span className="section-kicker">07 / TRIP DESIGNER</span>
          <h2>СОБЕРИТЕ <em>СВОЁ ПУТЕШЕСТВИЕ.</em></h2>
          <p>Выберите направление и необходимые услуги.</p>
        </div>

        <form className="journey-form" onSubmit={handleSubmit}>
          <div className="journey-form-heading">
            <span>01 / ROUTE</span>
            <h3>Параметры маршрута</h3>
          </div>

          <div className="journey-form-fields">
            <label>
              <span>ОТКУДА</span>
              <input
                value={origin}
                onChange={e => { setOrigin(e.target.value); setRequestReady(false); }}
                placeholder="Город или адрес отправления"
                required
              />
            </label>
            <label>
              <span>КУДА</span>
              <input
                value={destination}
                onChange={e => { setDestination(e.target.value); setRequestReady(false); }}
                placeholder="Город или место назначения"
                required
              />
            </label>
            <label>
              <span>ДАТА ОТПРАВЛЕНИЯ</span>
              <input
                type="date"
                value={travelDate}
                onChange={e => { setTravelDate(e.target.value); setRequestReady(false); }}
                required
              />
            </label>
            <label>
              <span>ПАССАЖИРЫ</span>
              <select
                value={passengers}
                onChange={e => { setPassengers(e.target.value); setRequestReady(false); }}
              >
                {[1, 2, 3, 4, 5, 6].map(number => (
                  <option value={number} key={number}>{number}</option>
                ))}
              </select>
            </label>
          </div>

          <label className="journey-return-option">
            <input
              type="checkbox"
              checked={roundTrip}
              onChange={e => { setRoundTrip(e.target.checked); setRequestReady(false); }}
            />
            <span>Добавить обратный маршрут</span>
          </label>

          <div className="journey-form-heading">
            <span>02 / SERVICES</span>
            <h3>Выберите услуги</h3>
          </div>

          <div className="journey-options">
            {serviceOptions.map(([id, title]) => (
              <label
                className={selectedServices.includes(id) ? 'journey-option active' : 'journey-option'}
                key={id}
              >
                <input
                  type="checkbox"
                  checked={selectedServices.includes(id)}
                  onChange={() => toggleService(id)}
                />
                <span className="journey-option-check">✓</span>
                <strong>{title}</strong>
              </label>
            ))}
          </div>

          <button className="journey-submit" type="submit">
            СОБРАТЬ СЦЕНАРИЙ ПОЕЗДКИ <span>↗</span>
          </button>

          {requestReady && (
            <div className="journey-request-preview" role="status">
              <span>TRIP CONFIGURATION / READY</span>
              <h3>Сценарий путешествия сформирован.</h3>
              <p><b>Маршрут:</b> {origin} → {destination}</p>
              <p><b>Дата:</b> {travelDate}</p>
              <p><b>Пассажиры:</b> {passengers}</p>
              <p><b>Обратный путь:</b> {roundTrip ? 'Да' : 'Нет'}</p>
              <p>
                <b>Услуги:</b>{' '}
                {serviceOptions
                  .filter(([id]) => selectedServices.includes(id))
                  .map(([, title]) => title)
                  .join(', ') || 'Не выбраны'}
              </p>
              <small>
                Это предварительная конфигурация. Для отправки заявки,
                расчёта стоимости и реального бронирования необходимо
                подключить серверную систему заказов.
              </small>
            </div>
          )}
        </form>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section-pad journey-projects">
        <div className="page-heading" data-reveal>
          <span className="section-kicker">08 / AEROSPACE TECHNOLOGIES</span>
          <h2>ТЕХНОЛОГИИ <em>НАПРАВЛЕНИЯ.</em></h2>
          <p>
            Инженерные разработки конгломерата Гибрид для воздуха,
            атмосферы и космического пространства.
          </p>
        </div>

        <div className="catalog-grid">
          {projects.map((item, index) => (
            <Link
              to={item.link}
              className="catalog-card"
              key={item.title}
              data-reveal
            >
              <div className="catalog-image">
                <img
                  src={`/img/${item.image}`}
                  alt={item.title}
                  loading="lazy"
                />
                <span>0{index + 1}</span>
                <b>↗</b>
              </div>
              <div className="catalog-info">
                <small>{item.category}</small>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FINAL */}
      <section className="journey-final">
        <span>HYBRID / AEROSPACE LINES</span>
        <h2>
          ОТКРЫВАЙТЕ<br />
          <em>НОВЫЕ МАРШРУТЫ.</em>
        </h2>
        <p>Гибрид сопровождает путешествие целиком.</p>
        <a href="#trip" className="journey-final-link">
          СПЛАНИРОВАТЬ ПОЕЗДКУ ↗
        </a>
      </section>

    </main>
  );
}
