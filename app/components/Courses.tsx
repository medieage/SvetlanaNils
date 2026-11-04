import Icon from './Icon';

const courses = [
  { id: 284979, number: '02', theme: 'ЗАМЫСЕЛ', title: 'Лучшая идея для вашего рассказа', description: 'Найдите свою идею, выберите посильный замысел и доведите первый рассказ до конца.', price: '17 000', icon: 'idea' as const },
  { id: 275965, number: '03', theme: 'ВООБРАЖЕНИЕ', title: 'Рассказчик внутри: начинаем играть', description: 'Развивайте фантазию через игру, оживляйте героев и открывайте новые возможности своего воображения.', price: '16 000', icon: 'pen' as const },
  { id: 282413, number: '04', theme: 'АВТОРСКИЙ СТИЛЬ', title: 'Тёмные стили от Светланы Нильс', description: 'Отдельный курс Светланы Нильс, посвящённый тёмным стилям. Программа и подробности — на Stepik.', price: '20 000', icon: 'book' as const },
  { id: 295816, number: '05', theme: 'КОМАНДА', title: 'От амбассадора к наставнику: две роли в одной команде', description: 'Трёхнедельный курс для тех, кто хочет представлять бренд Светланы Нильс и помогать ученикам писать книги.', price: '5 000', icon: 'mentor' as const },
];

export default function Courses() {
  return <section id="courses" className="courses section" aria-labelledby="courses-title">
    <div className="section-label">КУРСЫ СВЕТЛАНЫ НИЛЬС · STEPIK</div>
    <div className="section-heading"><h2 id="courses-title">От желания писать —<br/><em>к своей истории.</em></h2><p>Начните с основного курса.<br/>Продолжите темой, которая близка именно вам.</p></div>
    <article className="course-foundation" aria-labelledby="foundation-title">
      <div className="course-foundation-art" aria-hidden="true"><span>ПЕРО ФЕНИКСА</span><Icon name="pen"/><span>ПЕРВАЯ ГЛАВА / 01</span></div>
      <div className="course-foundation-copy"><span className="course-badge">Основной курс · обязателен к приобретению</span><h3 id="foundation-title">Пиши легко: секрет твоего первого произведения</h3><p>Для тех, кто мечтает писать, но пока не знает, с чего начать. Преодолейте страх чистого листа и превратите свои мысли в живые сюжеты вместе со Светланой Нильс.</p><div className="course-purchase"><div className="course-price">10 000 <span>₽</span></div><a className="button" href="https://stepik.org/a/262883" target="_blank" rel="noopener noreferrer"><span className="button-label">Начать с основного курса</span><span className="button-arrow"><Icon name="arrow"/></span></a></div></div>
    </article>
    <div className="course-collection-heading"><h3>Продолжите свой путь</h3><span>Ещё четыре направления для развития</span></div>
    <div className="course-grid">{courses.map(course => <article className="course-card" key={course.id}>
      <div className="course-card-top"><span>{course.number} / {course.theme}</span><Icon name={course.icon}/></div>
      <h3>{course.title}</h3><p>{course.description}</p>
      <div className="course-card-bottom"><div className="course-price">{course.price} <span>₽</span></div><a className="text-link" href={`https://stepik.org/a/${course.id}`} target="_blank" rel="noopener noreferrer" aria-label={`Подробнее на Stepik: ${course.title}`}>О курсе <Icon name="arrow"/></a></div>
    </article>)}</div>
    <p className="courses-note">На все курсы доступна рассрочка. Условия рассрочки обсудим лично во ВКонтакте. Программа, актуальная стоимость и приобретение каждого курса — на Stepik.</p>
  </section>;
}
