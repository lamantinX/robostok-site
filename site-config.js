/**
 * Устаревший конфигурационный файл; собранные страницы его не используют.
 * Данные синхронизированы с _src/facts.json и публичными условиями сайта.
 */

const SITE_CONFIG = {
  contacts: {
    brandName: "РОБОСТОК",
    brandTagline: "Зарядные станции и резервное электропитание",
    phoneDisplay: "+7 949 538-23-46",
    phoneTel: "+79495382346",
    telegramUser: "",
    telegramLink: "",
    workHours: "Звонок и показ — по договорённости"
  },
  legal: {
    entityName: "ИП Орлов Дмитрий Валериевич",
    inn: "930901079909",
    cityMain: "Донецк",
    addressFull: "Донецк; показ и самовывоз по договорённости",
    regionsServed: "Донецк, ДНР (Макеевка, Мариуполь и другие города), ЛНР (Луганск и другие города), Запорожская область (Мелитополь, Бердянск и другие города), Херсонская область, юг России, Москва, Санкт-Петербург и другие регионы РФ. Показ и самовывоз в Донецке по договорённости. Отправка транспортной компанией по России по согласованию. До оплаты уточняем у перевозчика приём груза, тариф и сроки."
  },
  commercial: {
    payment: "Оплата, доставка, гарантия и возврат согласуются до покупки и фиксируются в документах",
    stockNote: "Наличие общее, не по городам: уточняйте по телефону перед покупкой"
  },
  product: {
    name: "Blue Carbon U-Powers 8 кВт·ч",
    capacityWh: 8000,
    battery: "LiFePO4 25,6 В / 314 А·ч",
    maxInverterWatts: 3000,
    peakVa: 4000,
    price: 139440
  },
  // Существующие модели сохранены без изменения характеристик.
  models: [
    { id: "f1200", name: "FOSSiBOT F1200", capacityWh: 1024, maxWatts: 1200, eff: 0.85 },
    { id: "f2400", name: "FOSSiBOT F2400", capacityWh: 2048, maxWatts: 2400, eff: 0.85 },
    { id: "e3800", name: "PECRON E3800LFP", capacityWh: 3840, maxWatts: 3600, eff: 0.88 },
    { id: "f5000", name: "PECRON F5000", capacityWh: 5000, maxWatts: 5000, eff: 0.90 },
    { id: "rezerv", name: "«Народный резерв» 6.2 кВт", capacityWh: 5120, maxWatts: 6200, eff: 0.90 },
    { id: "deye", name: "Deye Премиум 12 кВт 3Ф", capacityWh: 15360, maxWatts: 12000, eff: 0.92 }
  ]
};

function applySiteConfig() {
  if (typeof document === 'undefined') return;

  document.querySelectorAll('[data-config="phoneDisplay"]').forEach(el => {
    el.textContent = SITE_CONFIG.contacts.phoneDisplay;
  });
  document.querySelectorAll('[data-config="phoneTel"]').forEach(el => {
    el.setAttribute('href', `tel:${SITE_CONFIG.contacts.phoneTel}`);
  });
  document.querySelectorAll('[data-config="phoneButtonHero"]').forEach(el => {
    el.setAttribute('href', `tel:${SITE_CONFIG.contacts.phoneTel}`);
    el.textContent = `Позвонить: ${SITE_CONFIG.contacts.phoneDisplay}`;
  });
  document.querySelectorAll('[data-config="phoneButtonCalc"]').forEach(el => {
    el.setAttribute('href', `tel:${SITE_CONFIG.contacts.phoneTel}`);
    el.textContent = `Обсудить подбор по телефону ${SITE_CONFIG.contacts.phoneDisplay}`;
  });
  document.querySelectorAll('[data-config="phoneButtonFooter"]').forEach(el => {
    el.setAttribute('href', `tel:${SITE_CONFIG.contacts.phoneTel}`);
    el.textContent = `Позвонить: ${SITE_CONFIG.contacts.phoneDisplay}`;
  });

  document.querySelectorAll('[data-config="entityName"]').forEach(el => {
    el.textContent = SITE_CONFIG.legal.entityName;
  });
  document.querySelectorAll('[data-config="inn"]').forEach(el => {
    el.textContent = SITE_CONFIG.legal.inn;
  });
  document.querySelectorAll('[data-config="regionsServed"]').forEach(el => {
    el.textContent = SITE_CONFIG.legal.regionsServed;
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', applySiteConfig);
} else {
  applySiteConfig();
}
window.addEventListener('load', applySiteConfig);

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SITE_CONFIG;
}
