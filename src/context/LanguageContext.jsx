import { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export const translations = {
  ro: {
    nav: {
      services: 'Servicii',
      prices: 'Prețuri',
      cafe: 'Cafenea',
      contacts: 'Contacte',
      call: 'Sună',
    },
    hero: {
      title: 'WASH TIME',
      subtitle: 'Spălătorie auto rapidă și servicii de vulcanizare în Chișinău',
      subtitle2: 'Îngrijire premium pentru mașina ta, cu cafea aromată în așteptare',
      ctaCall: 'Sună pentru Rezervare',
      ctaMap: 'Locație pe Hartă',
      book: 'Rezervă Acum',
    },
    services: {
      title: 'Serviciile Noastre',
      subtitle: 'Profesionalism, viteză și calitate la fiecare pas',
      carWash: {
        title: 'Spălătorie Auto',
        items: [
          { name: 'Express Exterior', price: '120 MDL' },
          { name: 'Standard (Interior + Exterior)', price: '220 MDL' },
          { name: 'Premium Detail', price: '450 MDL' },
        ],
      },
      vulcanization: {
        title: 'Vulcanizare',
        items: [
          { name: 'Echilibrare Roți', price: 'de la 60 MDL' },
          { name: 'Schimb Anvelope Sezonier', price: 'de la 350 MDL' },
          { name: 'Reparație Pneu', price: 'de la 80 MDL' },
        ],
      },
      cafe: {
        title: 'Wash Time Café',
        desc1: 'Relaxează-te în confort în timp ce mașina ta este îngrijită de profesioniști.',
        desc2: 'Servește un espresso sau cappuccino premium, savurează gustări fine și folosește Wi-Fi gratuit.',
        desc3: 'Transformăm timpul de așteptare într-un moment de răsfăț.',
      },
    },
    testimonials: {
      title: 'Ce Spun Clienții Noștri',
      items: [
        { name: 'Andrei M.', text: 'Managerul este extrem de plăcut și amabil. Serviciu rapid și de calitate!', rating: 5 },
        { name: 'Elena C.', text: 'Cea mai bună spălătorie din Chișinău. Cafeaua de la cafenea este delicioasă!', rating: 5 },
        { name: 'Dmitrii P.', text: 'Am schimbat anvelopele în 30 de minute. Prețuri corecte, personal profesionist.', rating: 5 },
        { name: 'Maria T.', text: 'Spălarea premium merită fiecare leu. Mașina strălucește ca nouă!', rating: 5 },
        { name: 'Victor R.', text: 'Wi-Fi rapid, cafea excelentă, iar mașina e gata într-un timp record. Recomand!', rating: 5 },
      ],
    },
    footer: {
      schedule: 'Program',
      scheduleTime: 'Zilnic: 08:00 - 21:00',
      address: 'Strada Bariera Sculeni 9/3, Chișinău',
      phone: '+373 605 00 003',
      rights: '© 2025 Wash Time. Toate drepturile rezervate.',
    },
  },
  ru: {
    nav: {
      services: 'Услуги',
      prices: 'Цены',
      cafe: 'Кафе',
      contacts: 'Контакты',
      call: 'Звонок',
    },
    hero: {
      title: 'WASH TIME',
      subtitle: 'Быстрая автомойка и шиномонтаж в Кишиневе',
      subtitle2: 'Премиум уход за вашим авто с ароматным кофе в ожидании',
      ctaCall: 'Позвонить для записи',
      ctaMap: 'Место на Карте',
      book: 'Забронировать Сейчас',
    },
    services: {
      title: 'Наши Услуги',
      subtitle: 'Профессионализм, скорость и качество на каждом этапе',
      carWash: {
        title: 'Автомойка',
        items: [
          { name: 'Экспресс (Кузов)', price: '120 MDL' },
          { name: 'Стандарт (Салон + Кузов)', price: '220 MDL' },
          { name: 'Премиум Детейлинг', price: '450 MDL' },
        ],
      },
      vulcanization: {
        title: 'Шиномонтаж',
        items: [
          { name: 'Балансировка Колес', price: 'от 60 MDL' },
          { name: 'Сезонная Смена Шин', price: 'от 350 MDL' },
          { name: 'Ремонт Шины', price: 'от 80 MDL' },
        ],
      },
      cafe: {
        title: 'Wash Time Кафе',
        desc1: 'Отдохните с комфортом, пока ваша машина находится в руках профессионалов.',
        desc2: 'Насладитесь премиум эспрессо или капучино, легкими закусками и бесплатным Wi-Fi.',
        desc3: 'Мы превращаем время ожидания в момент наслаждения.',
      },
    },
    testimonials: {
      title: 'Отзывы Клиентов',
      items: [
        { name: 'Андрей М.', text: 'Менеджер очень приятный и любезный. Быстрое и качественное обслуживание!', rating: 5 },
        { name: 'Елена К.', text: 'Лучшая мойка в Кишиневе. Кофе в кафе просто восхитительный!', rating: 5 },
        { name: 'Дмитрий П.', text: 'Поменял шины за 30 минут. Адекватные цены, профессиональный персонал.', rating: 5 },
        { name: 'Мария Т.', text: 'Премиум мойка стоит каждой леи. Машина сияет как новая!', rating: 5 },
        { name: 'Виктор Р.', text: 'Быстрый Wi-Fi, отличный кофе, а машина готова в рекордные сроки. Рекомендую!', rating: 5 },
      ],
    },
    footer: {
      schedule: 'График',
      scheduleTime: 'Ежедневно: 08:00 - 21:00',
      address: 'Strada Bariera Sculeni 9/3, Кишинев',
      phone: '+373 605 00 003',
      rights: '© 2025 Wash Time. Все права защищены.',
    },
  },
};

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('ro');
  const t = translations[lang];

  const toggleLang = () => {
    setLang(prev => prev === 'ro' ? 'ru' : 'ro');
  };

  return (
    <LanguageContext.Provider value={{ lang, t, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}

export default LanguageContext;
