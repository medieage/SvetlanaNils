'use client';

import { useState } from 'react';
import Icon from './Icon';

export default function MentorshipBar() {
  const [individual, setIndividual] = useState(false);
  return <div className="mentorship-bar" data-individual={individual}>
    <div className="mentorship-mobile-options" role="group" aria-label="Форматы наставничества">
      <a href="#mentorship"><span>Наставничество</span><strong>35 000 <small>₽</small></strong><Icon name="arrow"/></a>
      <a href="#individual-mentorship"><span>Индивидуально · 1 на 1</span><strong>55 000 <small>₽/мес</small></strong><Icon name="arrow"/></a>
    </div>
    <div className="mentorship-bar-label"><Icon name="mentor"/><span>Наставничество<small>Два формата · доступна рассрочка</small></span></div>
    <div className="mentorship-bar-switch" role="group" aria-label="Формат наставничества">
      <span className="mentorship-bar-slider" aria-hidden="true"/>
      <button type="button" aria-pressed={!individual} onClick={() => setIndividual(false)}>Для авторов</button>
      <button type="button" aria-pressed={individual} onClick={() => setIndividual(true)}>1 на 1</button>
    </div>
    <a className="mentorship-bar-link" href="https://vk.ru/svetikanilsla" target="_blank" rel="noopener noreferrer" aria-label={individual ? 'Обсудить индивидуальное наставничество — 55 000 рублей в месяц' : 'Обсудить наставничество для авторов — 35 000 рублей'}><span className="mentorship-bar-price" key={String(individual)}>{individual ? '55 000' : '35 000'} <small>{individual ? '₽/мес' : '₽'}</small></span><span className="mentorship-bar-arrow"><Icon name="arrow"/></span></a>
  </div>;
}
