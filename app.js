/**
 * Route Builder MVP — Truck Driver Route Planning
 * All data persisted in LocalStorage. No backend.
 */

const GRAPHHOPPER_KEY = 'fade416b-3274-4bfb-9b43-9f681ad80440';
const STORAGE_KEY = 'routeBuilderData';

// ========== TRANSLATIONS ==========
const translations = {
  en: {
    appTitle: "Route Builder",
    buildRoute: "Build Route",
    dailyReport: "Daily Report",
    fuelConsumption: "Fuel consumption (L/100km)",
    savedPlaces: "Saved Places",
    newPlace: "New Place",
    currentRoute: "Current Route",
    clearRoute: "Clear Route",
    addFromMap: "Add from map",
    calculate: "Calculate & Draw Route",
    saveAsTemplate: "Save as Template",
    markCompleted: "Mark as Completed Today",
    totalDistance: "Total",
    totalFuel: "Fuel",
    dailyReportTitle: "Daily Report",
    total: "Total",
    exportToText: "Export to text",
    noRoutes: "No routes completed today",
    noSavedPlaces: "No saved places yet.",
    noTemplates: "No saved templates.",
    addPlace: "Add New Place",
    editPlace: "Edit Place",
    placeName: "Name",
    placeType: "Type",
    base: "Base",
    shop: "Shop",
    supplier: "Supplier",
    fuelStation: "Fuel station",
    other: "Other",
    coordinates: "Coordinates",
    save: "Save",
    cancel: "Cancel",
    saveTemplate: "Save Template",
    templateName: "Template name",
    addToRoute: "Add to route",
    edit: "Edit",
    delete: "Delete",
    remove: "Remove",
    close: "Close",
    addAtLeastTwoPoints: "Add at least 2 points to calculate route",
    calculating: "Calculating route...",
    routeCalculated: "Route calculated successfully",
    errorCalculating: "Could not calculate route. Please try again.",
    placeAdded: "Place added",
    placeDeleted: "Place deleted",
    routeCompleted: "Route marked as completed!",
    copiedToClipboard: "Report copied to clipboard!",
    settings: "Settings",
    routingProfile: "Routing profile",
    carProfile: "Car (free tier — follows roads)",
    truckProfile: "Truck (paid GraphHopper plan)",
    smallTruckProfile: "Small truck (paid plan)",
    freeTierNote: "Free GraphHopper keys support car routing only. Truck profiles require a paid subscription; the app falls back to car if unavailable.",
    defaultFuelNote: "Default truck fuel average is 25 L/100km. Adjust based on your vehicle.",
    saveSettings: "Save Settings",
    routeResults: "Route Results",
    straightLineWarning: "Straight-line estimate (routing API unavailable)",
    addPointToRoute: "Add Point to Route?",
    pointName: "Point name",
    action: "Action",
    addToRouteOnly: "Add to current route only",
    saveAsBookmark: "Save as bookmark & add to route",
    add: "Add",
    clearRouteConfirm: "Clear the current route?",
    deletePlaceConfirm: "Delete this place?",
    deleteTemplateConfirm: "Delete this template?",
    enterTemplateName: "Enter a template name.",
    enterPointName: "Enter a name for the point.",
    invalidCoords: "Invalid coordinates.",
    placeUpdated: "Place updated.",
    placeSaved: "Place saved.",
    pointAddedToRoute: "Point added to route.",
    fuelUpdated: "Fuel consumption updated.",
    settingsSaved: "Settings saved.",
    clickMapHint: "Click anywhere on the map to add a point.",
    // Дополнительные ключи
    savedTemplates: "Templates",
    orderMatters: "order matters",
    address: "Address",
    addressOptional: "Address (optional)",
    exampleMondayDelivery: "e.g. Monday delivery run",
    exampleDeliveryStop: "e.g. Delivery stop",
    totalKm: "km",
    totalLiters: "L",
    routeMarkedAsCompleted: "Route marked as completed!",
    reportCopiedToClipboard: "Report copied to clipboard!",
    profileUnavailable: "Truck profile unavailable — using car mode.",
    routingFailed: "Routing failed. Using straight-line estimate.",
    routeIsEmpty: "Route is empty.",
    templateSaved: "Template \"{name}\" saved.",
    templateLoaded: "Template \"{name}\" loaded.",
    templateDeleted: "Template deleted.",
    calculateTheRouteFirst: "Calculate the route first.",
    addedToRoute: "Added to route.",
    couldNotLoadData: "Could not load data. Using defaults.",
    couldNotSaveData: "Could not save data to browser.",
    couldNotCalculateRoute: "Could not calculate route. Please try again.",
    routeCalculatedSuccessfully: "Route calculated successfully!",
    fuelConsumptionUpdated: "Fuel consumption updated.",
    invalidCoordinates: "Invalid coordinates.",
    addAtLeastTwoPointsToCalculateRoute: "Add at least 2 points to calculate route",
    clearTodayReport: "Clear Today",
    clearReportConfirm: "Clear all completed routes for today? This action cannot be undone.",
    reportCleared: "Today's report has been cleared.",
    // Types
    type_base: "Base",
    type_shop: "Shop",
    type_supplier: "Supplier",
    type_fuel: "Fuel",
    type_other: "Other"
  },
  ru: {
    appTitle: "Маршрутный конструктор",
    buildRoute: "Собрать маршрут",
    dailyReport: "Отчёт за день",
    fuelConsumption: "Расход топлива (л/100 км)",
    savedPlaces: "Сохранённые места",
    newPlace: "Новое место",
    currentRoute: "Текущий маршрут",
    clearRoute: "Очистить",
    addFromMap: "Добавить с карты",
    calculate: "Построить и рассчитать",
    saveAsTemplate: "Сохранить как шаблон",
    markCompleted: "Отметить выполненным",
    totalDistance: "Общий путь",
    totalFuel: "Топливо",
    dailyReportTitle: "Отчёт за сегодня",
    total: "Всего",
    exportToText: "Экспорт в текст",
    noRoutes: "Сегодня нет выполненных маршрутов",
    noSavedPlaces: "Нет сохранённых мест",
    noTemplates: "Нет сохранённых шаблонов",
    addPlace: "Добавить место",
    editPlace: "Редактировать место",
    placeName: "Название",
    placeType: "Тип",
    base: "База",
    shop: "Магазин",
    supplier: "Поставщик",
    fuelStation: "Заправка",
    other: "Другое",
    coordinates: "Координаты",
    save: "Сохранить",
    cancel: "Отмена",
    saveTemplate: "Сохранить шаблон",
    templateName: "Название шаблона",
    addToRoute: "В маршрут",
    edit: "Изменить",
    delete: "Удалить",
    remove: "Убрать",
    close: "Закрыть",
    addAtLeastTwoPoints: "Добавьте хотя бы 2 точки для расчёта маршрута",
    calculating: "Построение маршрута...",
    routeCalculated: "Маршрут построен",
    errorCalculating: "Не удалось построить маршрут. Попробуйте ещё раз.",
    placeAdded: "Место добавлено",
    placeDeleted: "Место удалено",
    routeCompleted: "Маршрут отмечен как выполненный!",
    copiedToClipboard: "Отчёт скопирован!",
    settings: "Настройки",
    routingProfile: "Тип маршрута",
    carProfile: "Легковой (бесплатно — по дорогам)",
    truckProfile: "Грузовой (платный тариф GraphHopper)",
    smallTruckProfile: "Малый грузовик (платный тариф)",
    freeTierNote: "Бесплатные ключи GraphHopper поддерживают только легковой режим. Грузовые требуют платной подписки — приложение переключится на легковой, если грузовой недоступен.",
    defaultFuelNote: "Стандартный расход для грузовика — 25 л/100 км. Отрегулируйте под свой автомобиль.",
    saveSettings: "Сохранить настройки",
    routeResults: "Результаты маршрута",
    straightLineWarning: "Расстояние по прямой (API маршрутизации недоступен)",
    addPointToRoute: "Добавить точку в маршрут?",
    pointName: "Название точки",
    action: "Действие",
    addToRouteOnly: "Только в текущий маршрут",
    saveAsBookmark: "Сохранить в закладки и добавить в маршрут",
    add: "Добавить",
    clearRouteConfirm: "Очистить текущий маршрут?",
    deletePlaceConfirm: "Удалить это место?",
    deleteTemplateConfirm: "Удалить этот шаблон?",
    enterTemplateName: "Введите название шаблона.",
    enterPointName: "Введите название точки.",
    invalidCoords: "Неверные координаты.",
    placeUpdated: "Место обновлено.",
    placeSaved: "Место сохранено.",
    pointAddedToRoute: "Точка добавлена в маршрут.",
    fuelUpdated: "Расход топлива обновлён.",
    settingsSaved: "Настройки сохранены.",
    clickMapHint: "Нажмите в любом месте карты, чтобы добавить точку.",
    // Дополнительные ключи
    savedTemplates: "Шаблоны",
    orderMatters: "порядок важен",
    address: "Адрес",
    addressOptional: "Адрес (необязательно)",
    exampleMondayDelivery: "например, Утренняя развозка",
    exampleDeliveryStop: "например, Магазин",
    totalKm: "км",
    totalLiters: "л",
    routeMarkedAsCompleted: "Маршрут отмечен как выполненный!",
    reportCopiedToClipboard: "Отчёт скопирован в буфер!",
    profileUnavailable: "Грузовой профиль недоступен — используется легковой режим.",
    routingFailed: "Ошибка маршрутизации. Используется оценка по прямой.",
    routeIsEmpty: "Маршрут пуст.",
    templateSaved: "Шаблон \"{name}\" сохранён.",
    templateLoaded: "Шаблон \"{name}\" загружен.",
    templateDeleted: "Шаблон удалён.",
    calculateTheRouteFirst: "Сначала постройте маршрут.",
    addedToRoute: "Добавлено в маршрут.",
    couldNotLoadData: "Не удалось загрузить данные. Используются настройки по умолчанию.",
    couldNotSaveData: "Не удалось сохранить данные в браузере.",
    couldNotCalculateRoute: "Не удалось построить маршрут. Попробуйте ещё раз.",
    routeCalculatedSuccessfully: "Маршрут построен!",
    fuelConsumptionUpdated: "Расход топлива обновлён.",
    invalidCoordinates: "Неверные координаты.",
    addAtLeastTwoPointsToCalculateRoute: "Добавьте хотя бы 2 точки для расчёта маршрута",
    clearTodayReport: "Очистить сегодня",
    clearReportConfirm: "Очистить все выполненные маршруты за сегодня? Это действие нельзя отменить.",
    reportCleared: "Отчёт за сегодня очищен.",
    // Types
    type_base: "База",
    type_shop: "Магазин",
    type_supplier: "Поставщик",
    type_fuel: "Заправка",
    type_other: "Другое"
  }
};

let currentLang = localStorage.getItem('language') || 'ru';

function t(key, ...args) {
  let text = translations[currentLang][key] || key;
  // Если есть параметры для подстановки
  if (args.length > 0) {
    const params = args[0];
    for (const [k, v] of Object.entries(params)) {
      text = text.replace(`{${k}}`, v);
    }
  }
  return text;
}

function getTypeLabel(type) {
  return t(`type_${type}`);
}

const defaultData = {
  bookmarks: [
    { id: '1', name: 'База', type: 'base', lat: 54.500552, lng: 55.882553 },
    { id: '2', name: 'Монетка', type: 'shop', lat: 54.484286, lng: 55.889243 },
    { id: '3', name: 'Склад', type: 'supplier', lat: 54.744269, lng: 55.930383 }
  ],
  templates: [],
  completedRoutes: [],
  settings: { fuelPer100km: 25, routingProfile: 'car' },
  currentRoute: []
};

let appData = null;
let currentRouteDistance = 0;
let currentRouteFuel = 0;
let lastRouteUsedFallback = false;
let lastMapClick = { lat: null, lng: null };

let map = null;
let routeLayer = null;
let routeMarkersLayer = null;
let bookmarkMarkersLayer = null;
let sortableInstance = null;

// ─── LocalStorage ───────────────────────────────────────────────────────────

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      appData = { ...defaultData, ...parsed };
      if (!Array.isArray(appData.bookmarks)) appData.bookmarks = [];
      if (!Array.isArray(appData.templates)) appData.templates = [];
      if (!Array.isArray(appData.completedRoutes)) appData.completedRoutes = [];
      if (!Array.isArray(appData.currentRoute)) appData.currentRoute = [];
      if (!appData.settings) appData.settings = { fuelPer100km: 25, routingProfile: 'car' };
      if (!appData.settings.routingProfile) appData.settings.routingProfile = 'car';
    } else {
      appData = structuredClone(defaultData);
      saveData();
    }
  } catch (err) {
    console.error('LocalStorage read failed:', err);
    appData = structuredClone(defaultData);
    showToast(t('couldNotLoadData'), 'warning');
  }
}

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
  } catch (err) {
    console.error('LocalStorage write failed:', err);
    showToast(t('couldNotSaveData'), 'warning');
  }
}

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function getTodayDateString() {
  return new Date().toISOString().slice(0, 10);
}

function refreshAllUI() {
  // Update header title
  const headerTitle = document.querySelector('header h1');
  if (headerTitle) headerTitle.innerHTML = `<i class="fas fa-route mr-2"></i>${t('appTitle')}`;
  
  // Update tab buttons
  const tabBuildBtn = document.getElementById('tab-build');
  const tabReportBtn = document.getElementById('tab-report');
  if (tabBuildBtn) tabBuildBtn.textContent = t('buildRoute');
  if (tabReportBtn) tabReportBtn.textContent = t('dailyReport');
  
  // Update fuel label
  const fuelLabel = document.querySelector('label[for="fuel-input"]');
  if (fuelLabel) fuelLabel.textContent = t('fuelConsumption');
  
  // Находим все секции внутри view-build (прямые потомки)
  const allSections = document.querySelectorAll('#view-build > section');
  
  // Блок 1: Saved Places (первая секция)
  if (allSections.length >= 1) {
    const savedPlacesSection = allSections[0];
    const savedPlacesTitle = savedPlacesSection.querySelector('h2');
    if (savedPlacesTitle) {
      savedPlacesTitle.innerHTML = `<i class="fas fa-map-pin text-accent mr-1"></i> ${t('savedPlaces')}`;
    }
  }
  
  // Блок 2: Current Route (вторая секция)
  if (allSections.length >= 2) {
    const currentRouteSection = allSections[1];
    const currentRouteTitle = currentRouteSection.querySelector('h2');
    if (currentRouteTitle) {
      currentRouteTitle.innerHTML = `<i class="fas fa-truck text-accent mr-1"></i> ${t('currentRoute')} <span class="text-slate-400 font-normal text-xs">(${t('orderMatters')})</span>`;
    }
  }
  
  // Блок 3: Templates (третья секция)
  if (allSections.length >= 3) {
    const templatesSection = allSections[2];
    const templatesTitle = templatesSection.querySelector('h2');
    if (templatesTitle) {
      templatesTitle.innerHTML = `<i class="fas fa-bookmark text-accent mr-1"></i> ${t('savedTemplates')}`;
    }
  }
  
  // Кнопки внутри секций
  const newPlaceBtn = document.getElementById('btn-new-place');
  if (newPlaceBtn) newPlaceBtn.innerHTML = `<i class="fas fa-plus mr-1"></i> ${t('newPlace')}`;
  
  const clearBtn = document.getElementById('btn-clear-route');
  if (clearBtn) clearBtn.innerHTML = `<i class="fas fa-trash mr-1"></i> ${t('clearRoute')}`;
  
  const addFromMapBtn = document.getElementById('btn-add-from-map');
  if (addFromMapBtn) addFromMapBtn.innerHTML = `<i class="fas fa-crosshairs mr-1"></i> ${t('addFromMap')}`;
  
  const saveTemplateBtn = document.getElementById('btn-save-template');
  if (saveTemplateBtn) saveTemplateBtn.innerHTML = `<i class="fas fa-save mr-1"></i> ${t('saveAsTemplate')}`;
  
  const calculateBtn = document.getElementById('btn-calculate');
  if (calculateBtn) calculateBtn.innerHTML = `<i class="fas fa-calculator mr-2"></i> ${t('calculate')}`;
  
  const completeBtn = document.getElementById('btn-complete');
  if (completeBtn) completeBtn.innerHTML = `<i class="fas fa-check mr-2"></i> ${t('markCompleted')}`;
  
  const exportBtn = document.getElementById('btn-export-report');
  if (exportBtn) exportBtn.innerHTML = `<i class="fas fa-copy mr-2"></i> ${t('exportToText')}`;

  const clearReportBtn = document.getElementById('btn-clear-report');
  if (clearReportBtn) clearReportBtn.innerHTML = `<i class="fas fa-trash mr-2"></i> ${t('clearTodayReport')}`;
  
  const routeResultsTitle = document.querySelector('#route-results h2');
  if (routeResultsTitle) routeResultsTitle.textContent = t('routeResults');
  
  // Обновляем текст в результатах маршрута
  const totalDistanceText = document.querySelector('#route-results .space-y-2 p:first-child');
  if (totalDistanceText) {
    totalDistanceText.innerHTML = `<i class="fas fa-ruler text-accent mr-2"></i>${t('totalDistance')}: <span id="result-distance" class="font-bold text-white">—</span> km`;
  }
  
  const totalFuelText = document.querySelector('#route-results .space-y-2 p:nth-child(2)');
  if (totalFuelText) {
    totalFuelText.innerHTML = `<i class="fas fa-gas-pump text-accent mr-2"></i>${t('totalFuel')}: <span id="result-fuel" class="font-bold text-white">—</span> L`;
  }
  
  const warningText = document.getElementById('result-fallback-warning');
  if (warningText) warningText.innerHTML = `<i class="fas fa-exclamation-triangle mr-1"></i>${t('straightLineWarning')}`;
  
  // Update modal titles
  const placeModalTitle = document.getElementById('modal-place-title');
  if (placeModalTitle) placeModalTitle.textContent = t('addPlace');
  
  const saveModalBtn = document.querySelector('#form-place button[type="submit"]');
  if (saveModalBtn) saveModalBtn.textContent = t('save');
  
  const cancelModalBtn = document.querySelector('#form-place .btn-secondary');
  if (cancelModalBtn) cancelModalBtn.textContent = t('cancel');
  
  // Update form labels
  const nameLabel = document.querySelector('label[for="place-name"]');
  if (nameLabel) nameLabel.textContent = t('placeName');
  
  const typeLabel = document.querySelector('label[for="place-type"]');
  if (typeLabel) typeLabel.textContent = t('placeType');
  
  const addressLabel = document.querySelector('label[for="place-address"]');
  if (addressLabel) addressLabel.textContent = t('addressOptional');
  
  // Update select options
  const typeSelect = document.getElementById('place-type');
  if (typeSelect) {
    const options = typeSelect.options;
    if (options[0]) options[0].text = t('base');
    if (options[1]) options[1].text = t('shop');
    if (options[2]) options[2].text = t('supplier');
    if (options[3]) options[3].text = t('fuelStation');
    if (options[4]) options[4].text = t('other');
  }
  
  // Map click modal
  const mapClickTitle = document.querySelector('#modal-map-click h3');
  if (mapClickTitle) mapClickTitle.textContent = t('addPointToRoute');
  
  const nameLabel2 = document.querySelector('label[for="map-click-name"]');
  if (nameLabel2) nameLabel2.textContent = t('pointName');
  
  const actionLabel = document.querySelector('label[for="map-click-action"]');
  if (actionLabel) actionLabel.textContent = t('action');
  
  const actionSelect = document.getElementById('map-click-action');
  if (actionSelect) {
    const opts = actionSelect.options;
    if (opts[0]) opts[0].text = t('addToRouteOnly');
    if (opts[1]) opts[1].text = t('saveAsBookmark');
  }
  
  const addModalBtn = document.querySelector('#form-map-click button[type="submit"]');
  if (addModalBtn) addModalBtn.textContent = t('add');
  
  const cancelMapClickBtn = document.querySelector('#modal-map-click .btn-secondary');
  if (cancelMapClickBtn) cancelMapClickBtn.textContent = t('close');
  
  // Template modal
  const templateTitle = document.querySelector('#modal-template h3');
  if (templateTitle) templateTitle.textContent = t('saveTemplate');
  
  const templateNameLabel = document.querySelector('label[for="template-name"]');
  if (templateNameLabel) templateNameLabel.textContent = t('templateName');
  
  // Settings modal
  const settingsTitle = document.querySelector('#modal-settings h3');
  if (settingsTitle) settingsTitle.textContent = t('settings');
  
  const fuelSettingLabel = document.querySelector('label[for="settings-fuel"]');
  if (fuelSettingLabel) fuelSettingLabel.textContent = t('fuelConsumption');
  
  const profileLabel = document.querySelector('label[for="settings-profile"]');
  if (profileLabel) profileLabel.textContent = t('routingProfile');
  
  const profileSelect = document.getElementById('settings-profile');
  if (profileSelect) {
    const profOpts = profileSelect.options;
    if (profOpts[0]) profOpts[0].text = t('carProfile');
    if (profOpts[1]) profOpts[1].text = t('truckProfile');
    if (profOpts[2]) profOpts[2].text = t('smallTruckProfile');
  }
  
  const freeNote = document.querySelector('#modal-settings p:first-of-type');
  if (freeNote) freeNote.textContent = t('freeTierNote');
  
  const defaultNote = document.querySelector('#modal-settings p:last-of-type');
  if (defaultNote && defaultNote !== freeNote) defaultNote.textContent = t('defaultFuelNote');
  
  const saveSettingsBtn = document.querySelector('#form-settings button[type="submit"]');
  if (saveSettingsBtn) saveSettingsBtn.textContent = t('saveSettings');
  
  // Re-render dynamic lists
  renderBookmarksList();
  renderCurrentRouteList();
  renderTemplatesList();
  renderDailyReportTab();
  
  // Update empty hints
  const routeEmptyHint = document.getElementById('route-empty-hint');
  if (routeEmptyHint && appData.currentRoute.length === 0) {
    routeEmptyHint.textContent = t('addAtLeastTwoPointsToCalculateRoute');
  }
  
  // Placeholders for inputs
  const addressInput = document.getElementById('place-address');
  if (addressInput) addressInput.placeholder = t('addressOptional');
  
  const mapClickNameInput = document.getElementById('map-click-name');
  if (mapClickNameInput) mapClickNameInput.placeholder = t('exampleDeliveryStop');
  
  const templateNameInput = document.getElementById('template-name');
  if (templateNameInput) templateNameInput.placeholder = t('exampleMondayDelivery');
  
  // Report labels
  const reportDateSpan = document.getElementById('report-date');
  if (reportDateSpan) {
    reportDateSpan.textContent = new Date().toLocaleDateString(currentLang === 'ru' ? 'ru-RU' : 'en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
  
  const reportTotalLabel = document.querySelector('#report-totals p');
  if (reportTotalLabel) {
    const totalKmSpan = document.getElementById('report-total-km');
    const totalFuelSpan = document.getElementById('report-total-fuel');
    const totalKm = totalKmSpan ? totalKmSpan.textContent : '0';
    const totalFuel = totalFuelSpan ? totalFuelSpan.textContent : '0';
    reportTotalLabel.innerHTML = `${t('total')}: <span id="report-total-km">${totalKm}</span> ${t('totalKm')} · <span id="report-total-fuel">${totalFuel}</span> ${t('totalLiters')}`;
  }
  
  const dailyReportTitle = document.querySelector('#view-report h2');
  if (dailyReportTitle) {
    dailyReportTitle.innerHTML = `<i class="fas fa-clipboard-list text-accent mr-1"></i> ${t('dailyReportTitle')} — <span id="report-date"></span>`;
    // Восстанавливаем дату после перезаписи innerHTML
    const newReportDateSpan = document.getElementById('report-date');
    if (newReportDateSpan) {
      newReportDateSpan.textContent = new Date().toLocaleDateString(currentLang === 'ru' ? 'ru-RU' : 'en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    }
  }
  
  // Обновляем заголовок Daily Report в табе
  const reportTabBtn = document.getElementById('tab-report');
  if (reportTabBtn) reportTabBtn.textContent = t('dailyReport');
  
  // Обновляем кнопку "Load" в шаблонах при переключении языка
  document.querySelectorAll('.btn-load-template').forEach(btn => {
    if (btn.textContent === 'Load' || btn.textContent === 'Загрузить') {
      btn.textContent = t('addToRoute');
    }
  });
  
  // Принудительно обновляем карту
  if (map) {
    setTimeout(() => map.invalidateSize(), 100);
  }
}

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('language', lang);
  refreshAllUI();
}

// ─── Bookmark CRUD ──────────────────────────────────────────────────────────

function getAllBookmarks() {
  return appData.bookmarks;
}

function getBookmarkById(id) {
  return appData.bookmarks.find(b => b.id === id);
}

function addBookmark(name, type, lat, lng, address) {
  const bookmark = {
    id: generateId(),
    name: name.trim(),
    type,
    lat: parseFloat(lat),
    lng: parseFloat(lng)
  };
  if (address) bookmark.address = address.trim();
  appData.bookmarks.push(bookmark);
  saveData();
  renderBookmarksList();
  renderBookmarkMarkers();
  return bookmark;
}

function editBookmark(id, updates) {
  const idx = appData.bookmarks.findIndex(b => b.id === id);
  if (idx === -1) return null;
  appData.bookmarks[idx] = { ...appData.bookmarks[idx], ...updates };
  saveData();
  renderBookmarksList();
  renderCurrentRouteList();
  renderBookmarkMarkers();
  return appData.bookmarks[idx];
}

function deleteBookmark(id) {
  appData.bookmarks = appData.bookmarks.filter(b => b.id !== id);
  appData.templates = appData.templates.map(t => ({
    ...t,
    pointIds: t.pointIds.filter(pid => pid !== id)
  }));
  appData.currentRoute = appData.currentRoute.filter(
    p => p.bookmarkId !== id
  );
  saveData();
  renderBookmarksList();
  renderCurrentRouteList();
  renderTemplatesList();
  renderBookmarkMarkers();
  updateActionButtons();
}

// ─── Route Building ─────────────────────────────────────────────────────────

function getCurrentRoutePoints() {
  return appData.currentRoute.map(entry => {
    if (entry.bookmarkId) {
      const bm = getBookmarkById(entry.bookmarkId);
      if (bm) return { ...bm, routeEntryId: entry.id };
    }
    return {
      id: entry.id,
      name: entry.name,
      type: entry.type || 'other',
      lat: entry.lat,
      lng: entry.lng,
      routeEntryId: entry.id
    };
  });
}

function addPointToCurrentRoute(pointIdOrObject) {
  let entry;
  if (typeof pointIdOrObject === 'string') {
    const bm = getBookmarkById(pointIdOrObject);
    if (!bm) return;
    entry = { id: generateId(), bookmarkId: pointIdOrObject };
  } else {
    entry = {
      id: generateId(),
      name: pointIdOrObject.name,
      type: pointIdOrObject.type || 'other',
      lat: pointIdOrObject.lat,
      lng: pointIdOrObject.lng
    };
  }
  appData.currentRoute.push(entry);
  saveData();
  renderCurrentRouteList();
  updateActionButtons();
}

function removePointFromCurrentRoute(index) {
  appData.currentRoute.splice(index, 1);
  saveData();
  renderCurrentRouteList();
  updateActionButtons();
  clearRouteFromMap();
  hideRouteResults();
}

function reorderPoints(oldIndex, newIndex) {
  const item = appData.currentRoute.splice(oldIndex, 1)[0];
  appData.currentRoute.splice(newIndex, 0, item);
  saveData();
  renderCurrentRouteList(false);
}

function clearCurrentRoute() {
  appData.currentRoute = [];
  currentRouteDistance = 0;
  currentRouteFuel = 0;
  saveData();
  renderCurrentRouteList();
  clearRouteFromMap();
  hideRouteResults();
  updateActionButtons();
}

// ─── Routing & Calculation ──────────────────────────────────────────────────

/**
 * Build GraphHopper route URL with chained &point= parameters.
 * Uses profile= (not deprecated vehicle=). Free tier: car, bike, foot only.
 */
function buildGraphHopperUrl(points, profile) {
  const base = 'https://graphhopper.com/api/1/route';
  const params = new URLSearchParams();
  points.forEach(p => {
    params.append('point', `${p.lat},${p.lng}`);
  });
  params.set('profile', profile || appData.settings.routingProfile || 'car');
  params.set('key', GRAPHHOPPER_KEY);
  params.set('points_encoded', 'false');
  return `${base}?${params.toString()}`;
}

function getGraphHopperErrorMessage(data) {
  if (data.message) return data.message;
  if (data.hints && data.hints.length) {
    return data.hints.map(h => h.message || h).filter(Boolean).join('; ');
  }
  return 'Unknown routing error';
}

async function fetchGraphHopperRoute(pointsArray, profile) {
  const url = buildGraphHopperUrl(pointsArray, profile);
  const response = await fetch(url);
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const msg = getGraphHopperErrorMessage(data);
    const err = new Error(msg || `GraphHopper API error: ${response.status}`);
    err.status = response.status;
    err.profile = profile;
    throw err;
  }

  if (data.message && !data.paths) {
    throw new Error(getGraphHopperErrorMessage(data));
  }

  if (!data.paths || !data.paths[0]) {
    throw new Error('No route found');
  }

  return data;
}

async function calculateRouteDistance(pointsArray) {
  if (pointsArray.length < 2) {
    throw new Error('At least 2 points required');
  }

  if (GRAPHHOPPER_KEY === 'YOUR_KEY_HERE' || !GRAPHHOPPER_KEY) {
    return calculateHaversineFallback(pointsArray);
  }

  const preferredProfile = appData.settings.routingProfile || 'car';
  const profilesToTry = preferredProfile === 'car'
    ? ['car']
    : [preferredProfile, 'car'];

  let lastError = null;

  for (const profile of profilesToTry) {
    try {
      const data = await fetchGraphHopperRoute(pointsArray, profile);
      lastRouteUsedFallback = false;

      if (profile !== preferredProfile) {
        showToast(t('profileUnavailable'),
          'warning'
        );
      }

      const distanceMeters = data.paths[0].distance;
      const coordinates = data.paths[0].points?.coordinates || null;
      return {
        distanceKm: distanceMeters / 1000,
        coordinates,
        fallback: false,
        profile
      };
    } catch (err) {
      lastError = err;
      console.error(`GraphHopper routing failed (${profile}):`, err.message);
      if (profile === 'car' || profilesToTry.length === 1) break;
    }
  }

  if (lastError) {
    showToast(t('routingFailed'), 'warning');
  }

  return calculateHaversineFallback(pointsArray);
}

function calculateHaversineFallback(pointsArray) {
  lastRouteUsedFallback = true;
  let totalKm = 0;
  for (let i = 1; i < pointsArray.length; i++) {
    totalKm += haversineDistance(
      pointsArray[i - 1].lat,
      pointsArray[i - 1].lng,
      pointsArray[i].lat,
      pointsArray[i].lng
    );
  }
  const coordinates = pointsArray.map(p => [p.lng, p.lat]);
  return { distanceKm: totalKm, coordinates, fallback: true };
}

function haversineDistance(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function toRad(deg) {
  return (deg * Math.PI) / 180;
}

function calculateFuel(distanceKm, fuelPer100km) {
  return (distanceKm / 100) * fuelPer100km;
}

function drawRouteOnMap(pointsArray, routeCoordinates) {
  clearRouteFromMap();

  if (routeCoordinates && routeCoordinates.length > 1) {
    const latLngs = routeCoordinates.map(c => [c[1], c[0]]);
    routeLayer = L.polyline(latLngs, {
      color: '#f97316',
      weight: 5,
      opacity: 0.9,
      className: 'route-line'
    }).addTo(map);
    map.fitBounds(routeLayer.getBounds(), { padding: [40, 40] });
  } else if (pointsArray.length >= 2) {
    const latLngs = pointsArray.map(p => [p.lat, p.lng]);
    routeLayer = L.polyline(latLngs, {
      color: '#f97316',
      weight: 5,
      opacity: 0.9,
      dashArray: '8 8',
      className: 'route-line'
    }).addTo(map);
    map.fitBounds(routeLayer.getBounds(), { padding: [40, 40] });
  }

  routeMarkersLayer = L.layerGroup().addTo(map);
  pointsArray.forEach((p, i) => {
    L.circleMarker([p.lat, p.lng], {
      radius: 10,
      fillColor: '#f97316',
      color: '#fff',
      weight: 2,
      fillOpacity: 1
    })
      .bindTooltip(`${i + 1}. ${p.name}`, { permanent: false })
      .addTo(routeMarkersLayer);
  });
}

function clearRouteFromMap() {
  if (routeLayer) {
    map.removeLayer(routeLayer);
    routeLayer = null;
  }
  if (routeMarkersLayer) {
    map.removeLayer(routeMarkersLayer);
    routeMarkersLayer = null;
  }
}

// ─── Template Management ────────────────────────────────────────────────────

function getAllTemplates() {
  return appData.templates;
}

function saveCurrentRouteAsTemplate(templateName) {
  const pointIds = appData.currentRoute
    .map(entry => entry.bookmarkId)
    .filter(Boolean);

  if (pointIds.length === 0 && appData.currentRoute.length === 0) {
    showToast(t('routeIsEmpty'), 'error');
    return;
  }

  const template = {
    id: generateId(),
    name: templateName.trim(),
    pointIds: pointIds.length > 0
      ? pointIds
      : appData.currentRoute.map(e => e.id)
  };

  appData.templates.push(template);
  saveData();
  renderTemplatesList();
  showToast(t('templateSaved', { name: template.name }), 'success');
}

function loadTemplate(templateId) {
  const template = appData.templates.find(t => t.id === templateId);
  if (!template) return;

  appData.currentRoute = [];
  template.pointIds.forEach(pid => {
    const bm = getBookmarkById(pid);
    if (bm) {
      appData.currentRoute.push({ id: generateId(), bookmarkId: pid });
    }
  });

  saveData();
  renderCurrentRouteList();
  updateActionButtons();
  showToast(t('templateLoaded', { name: template.name }), 'success');
}

function deleteTemplate(templateId) {
  appData.templates = appData.templates.filter(t => t.id !== templateId);
  saveData();
  renderTemplatesList();
  showToast(t('templateDeleted'), 'success');
}

// ─── Completed Routes ───────────────────────────────────────────────────────

function markCurrentRouteAsCompleted() {
  const points = getCurrentRoutePoints();
  if (points.length < 2) {
    showToast(t('addAtLeastTwoPoints'), 'error');
    return;
  }
  if (currentRouteDistance <= 0) {
    showToast(t('calculateTheRouteFirst'), 'error');
    return;
  }

  const route = {
    id: generateId(),
    date: getTodayDateString(),
    templateName: points.map(p => p.name).join(' → '),
    totalKm: Math.round(currentRouteDistance * 10) / 10,
    totalFuel: Math.round(currentRouteFuel * 10) / 10,
    points: points.map(p => ({ name: p.name, type: p.type, lat: p.lat, lng: p.lng })),
    savedAt: new Date().toISOString(),
    usedFallback: lastRouteUsedFallback
  };

  appData.completedRoutes.push(route);
  saveData();
  showToast(t('routeMarkedAsCompleted'), 'success');
  renderDailyReportTab();
}

function getTodayCompletedRoutes() {
  const today = getTodayDateString();
  return appData.completedRoutes.filter(r => r.date === today);
}

// ─── UI Rendering ───────────────────────────────────────────────────────────

function renderBookmarksList() {
  const container = document.getElementById('bookmarks-list');
  const bookmarks = getAllBookmarks();

  if (bookmarks.length === 0) {
    container.innerHTML = `<p class="text-slate-400 text-sm italic">${t('noSavedPlaces')}</p>`;
    return;
  }

  container.innerHTML = bookmarks
    .map(
      b => `
    <div class="flex items-center gap-2 bg-slate-700/50 rounded-lg p-2 text-sm">
      <div class="flex-1 min-w-0">
        <span class="font-medium truncate block">${escapeHtml(b.name)}</span>
        <span class="type-badge ${b.type}">${getTypeLabel(b.type)}</span>
      </div>
      <div class="flex gap-1 flex-shrink-0">
        <button class="btn-add-to-route p-2 rounded hover:bg-slate-600 min-w-[36px] min-h-[36px]" data-id="${b.id}" title="Add to route">
          <i class="fas fa-plus text-accent"></i>
        </button>
        <button class="btn-edit-bookmark p-2 rounded hover:bg-slate-600 min-w-[36px] min-h-[36px]" data-id="${b.id}" title="Edit">
          <i class="fas fa-pen text-slate-300"></i>
        </button>
        <button class="btn-delete-bookmark p-2 rounded hover:bg-slate-600 min-w-[36px] min-h-[36px]" data-id="${b.id}" title="Delete">
          <i class="fas fa-trash text-danger"></i>
        </button>
      </div>
    </div>`
    )
    .join('');

  container.querySelectorAll('.btn-add-to-route').forEach(btn => {
    btn.addEventListener('click', () => {
      addPointToCurrentRoute(btn.dataset.id);
      showToast(t('addedToRoute'), 'success');
    });
  });

  container.querySelectorAll('.btn-edit-bookmark').forEach(btn => {
    btn.addEventListener('click', () => openPlaceModal(btn.dataset.id));
  });

  container.querySelectorAll('.btn-delete-bookmark').forEach(btn => {
    btn.addEventListener('click', () => {
      if (confirm(t('deletePlaceConfirm'))) deleteBookmark(btn.dataset.id);
    });
  });
}

function renderCurrentRouteList(reinitSortable = true) {
  const container = document.getElementById('route-list');
  const hint = document.getElementById('route-empty-hint');
  const points = getCurrentRoutePoints();

  container.querySelectorAll('.route-point-item').forEach(el => el.remove());

  if (points.length === 0) {
    if (hint) hint.classList.remove('hidden');
    if (reinitSortable && sortableInstance) {
      sortableInstance.destroy();
      sortableInstance = null;
    }
    return;
  }

  if (hint) hint.classList.add('hidden');

  points.forEach((p, index) => {
    const el = document.createElement('div');
    el.className =
      'route-point-item flex items-center gap-2 bg-slate-700 rounded-lg p-2 text-sm';
    el.dataset.index = index;
    el.innerHTML = `
      <span class="drag-handle px-1"><i class="fas fa-grip-vertical"></i></span>
      <span class="w-6 h-6 rounded-full bg-accent text-white text-xs flex items-center justify-center font-bold flex-shrink-0">${index + 1}</span>
      <div class="flex-1 min-w-0">
        <span class="font-medium truncate block">${escapeHtml(p.name)}</span>
        <span class="type-badge ${p.type}">${getTypeLabel(p.type)}</span>
      </div>
      <button class="btn-remove-point p-2 rounded hover:bg-slate-600 min-w-[36px] min-h-[36px]" data-index="${index}" title="Remove">
        <i class="fas fa-times text-danger"></i>
      </button>`;
    container.appendChild(el);
  });

  container.querySelectorAll('.btn-remove-point').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      removePointFromCurrentRoute(parseInt(btn.dataset.index, 10));
    });
  });

  if (reinitSortable) initSortable();
}

function renderTemplatesList() {
  const container = document.getElementById('templates-list');
  const templates = getAllTemplates();

  if (templates.length === 0) {
    container.innerHTML = `<p class="text-slate-400 text-sm italic">${t('noTemplates')}</p>`;
    return;
  }

  container.innerHTML = templates
    .map(
      t => `
    <div class="flex items-center gap-2 bg-slate-700/50 rounded-lg p-2 text-sm">
      <span class="flex-1 truncate font-medium">${escapeHtml(t.name)}</span>
      <span class="text-xs text-slate-400">${t.pointIds.length} pts</span>
      <button class="btn-load-template px-2 py-1 rounded hover:bg-slate-600 text-accent min-h-[36px]" data-id="${t.id}">Load</button>
      <button class="btn-delete-template px-2 py-1 rounded hover:bg-slate-600 text-danger min-h-[36px]" data-id="${t.id}">
        <i class="fas fa-trash"></i>
      </button>
    </div>`
    )
    .join('');

  container.querySelectorAll('.btn-load-template').forEach(btn => {
    btn.addEventListener('click', () => loadTemplate(btn.dataset.id));
  });

  container.querySelectorAll('.btn-delete-template').forEach(btn => {
    btn.addEventListener('click', () => {
      if (confirm(t('deleteTemplateConfirm'))) deleteTemplate(btn.dataset.id);
    });
  });
}

function renderDailyReportTab() {
  const dateEl = document.getElementById('report-date');
  const listEl = document.getElementById('report-list');
  const totalsEl = document.getElementById('report-totals');
  const exportBtn = document.getElementById('btn-export-report');
  const clearBtn = document.getElementById('btn-clear-report');

  dateEl.textContent = new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const routes = getTodayCompletedRoutes();

  if (routes.length === 0) {
    listEl.innerHTML = `<p class="text-slate-400 text-sm italic">${t('noRoutes')}</p>`;
    totalsEl.classList.add('hidden');
    exportBtn.disabled = true;
    if (clearBtn) clearBtn.disabled = true;
    return;
  }

  let totalKm = 0;
  let totalFuel = 0;

  listEl.innerHTML = routes
    .map(r => {
      totalKm += r.totalKm;
      totalFuel += r.totalFuel;
      const time = r.savedAt
        ? new Date(r.savedAt).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })
        : '—';
      return `
      <div class="bg-slate-700/50 rounded-lg p-3 text-sm">
        <p class="font-medium mb-1">${escapeHtml(r.templateName)}</p>
        <div class="flex justify-between text-slate-300">
          <span>${r.totalKm} ${t('totalKm')}</span>
          <span>${r.totalFuel} ${t('totalLiters')}</span>
          <span>${time}</span>
        </div>
        ${r.usedFallback ? `<p class="text-yellow-400 text-xs mt-1">${t('straightLineWarning')}</p>` : ''}
      </div>`;
    })
    .join('');

  document.getElementById('report-total-km').textContent = Math.round(totalKm * 10) / 10;
  document.getElementById('report-total-fuel').textContent = Math.round(totalFuel * 10) / 10;
  totalsEl.classList.remove('hidden');
  exportBtn.disabled = false;
  if (clearBtn) clearBtn.disabled = false;
}

function hideRouteResults() {
  document.getElementById('route-results').classList.add('hidden');
  currentRouteDistance = 0;
  currentRouteFuel = 0;
}

function showRouteResults(distanceKm, fuelLiters, fallback) {
  const section = document.getElementById('route-results');
  section.classList.remove('hidden');
  document.getElementById('result-distance').textContent = Math.round(distanceKm * 10) / 10;
  document.getElementById('result-fuel').textContent = Math.round(fuelLiters * 10) / 10;

  const warning = document.getElementById('result-fallback-warning');
  if (fallback) {
    warning.classList.remove('hidden');
  } else {
    warning.classList.add('hidden');
  }
}

function updateActionButtons() {
  const points = getCurrentRoutePoints();
  const hasEnough = points.length >= 2;

  document.getElementById('btn-calculate').disabled = !hasEnough;
  document.getElementById('btn-clear-route').disabled = points.length === 0;
  document.getElementById('btn-save-template').disabled = points.length === 0;
  document.getElementById('btn-complete').disabled = !hasEnough || currentRouteDistance <= 0;
}

// ─── Map Setup ──────────────────────────────────────────────────────────────

function initMap() {
  map = L.map('map', {
    zoomControl: true,
    attributionControl: true
  }).setView([54.742060, 55.967790], 12);

  L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>',
    subdomains: 'abcd',
    maxZoom: 19
  }).addTo(map);

  bookmarkMarkersLayer = L.layerGroup().addTo(map);

  map.on('click', e => {
    lastMapClick = { lat: e.latlng.lat, lng: e.latlng.lng };
    document.getElementById('map-click-coords').textContent =
      `${e.latlng.lat.toFixed(6)}, ${e.latlng.lng.toFixed(6)}`;
    document.getElementById('map-click-name').value = '';
    openModal('modal-map-click');
  });

  renderBookmarkMarkers();
}

function renderBookmarkMarkers() {
  if (!bookmarkMarkersLayer) return;
  bookmarkMarkersLayer.clearLayers();

  getAllBookmarks().forEach(b => {
    const icon = L.divIcon({
      className: '',
      html: `<div class="bookmark-marker type-${b.type}" title="${escapeHtml(b.name)}"></div>`,
      iconSize: [14, 14],
      iconAnchor: [7, 7]
    });

    L.marker([b.lat, b.lng], { icon })
      .bindPopup(
        `<strong>${escapeHtml(b.name)}</strong><br>
         <span class="type-badge ${b.type}">${getTypeLabel(b.type)}</span>`
      )
      .addTo(bookmarkMarkersLayer);
  });
}

// ─── SortableJS ─────────────────────────────────────────────────────────────

function initSortable() {
  const container = document.getElementById('route-list');
  if (sortableInstance) sortableInstance.destroy();

  sortableInstance = Sortable.create(container, {
    animation: 150,
    handle: '.drag-handle',
    draggable: '.route-point-item',
    ghostClass: 'sortable-ghost',
    dragClass: 'sortable-drag',
    onEnd(evt) {
      if (evt.oldIndex !== evt.newIndex) {
        reorderPoints(evt.oldIndex, evt.newIndex);
      }
    }
  });
}

// ─── Modals ─────────────────────────────────────────────────────────────────

function openModal(id) {
  document.getElementById(id).classList.remove('hidden');
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
}

function openPlaceModal(bookmarkId) {
  const form = document.getElementById('form-place');
  form.reset();

  if (bookmarkId) {
    const bm = getBookmarkById(bookmarkId);
    if (!bm) return;
    document.getElementById('modal-place-title').textContent = t('editPlace');
    document.getElementById('place-id').value = bm.id;
    document.getElementById('place-name').value = bm.name;
    document.getElementById('place-address').value = bm.address || '';
    document.getElementById('place-type').value = bm.type;
    document.getElementById('place-lat').value = bm.lat;
    document.getElementById('place-lng').value = bm.lng;
  } else {
    document.getElementById('modal-place-title').textContent = t('addPlace');
    document.getElementById('place-id').value = '';
    if (lastMapClick.lat !== null) {
      document.getElementById('place-lat').value = lastMapClick.lat.toFixed(6);
      document.getElementById('place-lng').value = lastMapClick.lng.toFixed(6);
    }
  }

  openModal('modal-place');
}

// ─── Toast ──────────────────────────────────────────────────────────────────

function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// ─── Tab Switching ──────────────────────────────────────────────────────────

function switchTab(tab) {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tab);
  });

  document.getElementById('view-build').classList.toggle('hidden', tab !== 'build');
  document.getElementById('view-report').classList.toggle('hidden', tab !== 'report');

  if (tab === 'report') {
    renderDailyReportTab();
  }

  setTimeout(() => map.invalidateSize(), 300);
}

// ─── Loading Overlay ────────────────────────────────────────────────────────

function showLoading(show) {
  document.getElementById('loading-overlay').classList.toggle('hidden', !show);
  document.getElementById('btn-calculate').disabled = show;
}

// ─── Export Report ──────────────────────────────────────────────────────────

function exportReportToText() {
  const routes = getTodayCompletedRoutes();
  if (routes.length === 0) return;

  const date = new Date().toLocaleDateString();
  let text = `${t('dailyReportTitle')} — ${date}\n${'='.repeat(40)}\n\n`;

  let totalKm = 0;
  let totalFuel = 0;

  routes.forEach((r, i) => {
    totalKm += r.totalKm;
    totalFuel += r.totalFuel;
    const time = r.savedAt
      ? new Date(r.savedAt).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })
      : '';
    text += `${i + 1}. ${r.templateName}\n`;
    text += `   ${t('totalDistance')}: ${r.totalKm} ${t('totalKm')} | ${t('totalFuel')}: ${r.totalFuel} ${t('totalLiters')}`;
    if (time) text += ` | Time: ${time}`;
    text += '\n\n';
  });

  text += `${'─'.repeat(40)}\n`;
  text += `${t('total')}: ${Math.round(totalKm * 10) / 10} ${t('totalKm')} | ${Math.round(totalFuel * 10) / 10} ${t('totalLiters')}\n`;

  navigator.clipboard
    .writeText(text)
    .then(() => showToast(t('reportCopiedToClipboard'), 'success'))
    .catch(() => {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      textarea.remove();
      showToast(t('reportCopiedToClipboard'), 'success');
    });
}

function clearTodayReport() {
  const routes = getTodayCompletedRoutes();
  if (routes.length === 0) return;
  
  if (confirm(t('clearReportConfirm'))) {
    const today = getTodayDateString();
    appData.completedRoutes = appData.completedRoutes.filter(r => r.date !== today);
    saveData();
    renderDailyReportTab();
    showToast(t('reportCleared'), 'success');
  }
}

// ─── Event Listeners ────────────────────────────────────────────────────────

function setupEventListeners() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.getElementById('btn-settings').addEventListener('click', () => {
    document.getElementById('settings-fuel').value = appData.settings.fuelPer100km;
    document.getElementById('settings-profile').value =
      appData.settings.routingProfile || 'car';
    openModal('modal-settings');
  });

  document.getElementById('btn-new-place').addEventListener('click', () => openPlaceModal(null));

  document.getElementById('btn-clear-route').addEventListener('click', () => {
    if (appData.currentRoute.length === 0) return;
    if (confirm(t('clearRouteConfirm'))) clearCurrentRoute();
  });

  document.getElementById('btn-add-from-map').addEventListener('click', () => {
    showToast(t('clickMapHint'), 'info');
    if (window.innerWidth < 768) {
      document.getElementById('controls-panel').classList.add('collapsed');
      document.getElementById('panel-toggle-label').textContent = 'Show Controls';
    }
  });

  document.getElementById('btn-calculate').addEventListener('click', async () => {
    const points = getCurrentRoutePoints();
    if (points.length < 2) {
      showToast(t('addAtLeastTwoPointsToCalculateRoute'), 'error');
      return;
    }

    showLoading(true);

    try {
      const result = await calculateRouteDistance(points);
      currentRouteDistance = result.distanceKm;
      currentRouteFuel = calculateFuel(
        result.distanceKm,
        appData.settings.fuelPer100km
      );

      drawRouteOnMap(points, result.coordinates);
      showRouteResults(result.distanceKm, currentRouteFuel, result.fallback);

      if (!result.fallback) {
        showToast(t('routeCalculatedSuccessfully'), 'success');
      }

      updateActionButtons();
    } catch (err) {
      console.error('Route calculation error:', err);
      showToast(t('couldNotCalculateRoute'), 'error');
    } finally {
      showLoading(false);
    }
  });

  document.getElementById('btn-save-template').addEventListener('click', () => {
    document.getElementById('template-name').value = '';
    openModal('modal-template');
  });

  document.getElementById('btn-complete').addEventListener('click', () => {
    markCurrentRouteAsCompleted();
  });

  document.getElementById('btn-export-report').addEventListener('click', exportReportToText);
  document.getElementById('btn-clear-report').addEventListener('click', clearTodayReport);

  document.getElementById('fuel-input').addEventListener('change', e => {
    const val = parseFloat(e.target.value);
    if (val > 0 && val <= 100) {
      appData.settings.fuelPer100km = val;
      saveData();
      if (currentRouteDistance > 0) {
        currentRouteFuel = calculateFuel(currentRouteDistance, val);
        showRouteResults(currentRouteDistance, currentRouteFuel, lastRouteUsedFallback);
      }
      showToast(t('fuelConsumptionUpdated'), 'success');
    }
  });

  document.getElementById('form-place').addEventListener('submit', e => {
    e.preventDefault();
    const id = document.getElementById('place-id').value;
    const data = {
      name: document.getElementById('place-name').value,
      type: document.getElementById('place-type').value,
      lat: parseFloat(document.getElementById('place-lat').value),
      lng: parseFloat(document.getElementById('place-lng').value),
      address: document.getElementById('place-address').value
    };

    if (isNaN(data.lat) || isNaN(data.lng)) {
      showToast(t('invalidCoordinates'), 'error');
      return;
    }

    if (id) {
      editBookmark(id, data);
      showToast(t('placeUpdated'), 'success');
    } else {
      addBookmark(data.name, data.type, data.lat, data.lng, data.address);
      showToast(t('placeSaved'), 'success');
    }

    closeModal('modal-place');
  });

  document.getElementById('form-map-click').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('map-click-name').value.trim();
    const action = document.getElementById('map-click-action').value;

    if (!name) {
      showToast(t('enterPointName'), 'error');
      return;
    }

    if (action === 'bookmark') {
      const bm = addBookmark(name, 'other', lastMapClick.lat, lastMapClick.lng);
      addPointToCurrentRoute(bm.id);
    } else {
      addPointToCurrentRoute({
        name,
        type: 'other',
        lat: lastMapClick.lat,
        lng: lastMapClick.lng
      });
    }

    closeModal('modal-map-click');
    showToast(t('pointAddedToRoute'), 'success');
  });

  document.getElementById('form-template').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('template-name').value.trim();
    if (!name) {
      showToast(t('enterTemplateName'), 'error');
      return;
    }
    saveCurrentRouteAsTemplate(name);
    closeModal('modal-template');
  });

  document.getElementById('form-settings').addEventListener('submit', e => {
    e.preventDefault();
    const val = parseFloat(document.getElementById('settings-fuel').value);
    const profile = document.getElementById('settings-profile').value;
    if (val > 0 && val <= 100) {
      appData.settings.fuelPer100km = val;
      appData.settings.routingProfile = profile;
      document.getElementById('fuel-input').value = val;
      saveData();
      if (currentRouteDistance > 0) {
        currentRouteFuel = calculateFuel(currentRouteDistance, val);
        showRouteResults(currentRouteDistance, currentRouteFuel, lastRouteUsedFallback);
      }
      showToast(t('settingsSaved'), 'success');
    }
    closeModal('modal-settings');
  });

  document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', () => closeModal(btn.dataset.modal));
  });

  document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', () => {
      backdrop.closest('.modal').classList.add('hidden');
    });
  });

  const panel = document.getElementById('controls-panel');
  const panelToggle = document.getElementById('panel-toggle');
  panelToggle.addEventListener('click', () => {
    panel.classList.toggle('collapsed');
    const collapsed = panel.classList.contains('collapsed');
    document.getElementById('panel-toggle-label').textContent = collapsed
      ? 'Show Controls'
      : 'Hide Controls';
    setTimeout(() => map.invalidateSize(), 350);
  });

  if (window.innerWidth < 768) {
    panel.classList.add('collapsed');
  }

  window.addEventListener('resize', () => {
    map.invalidateSize();
  });

  // Language switcher
  document.getElementById('lang-en')?.addEventListener('click', () => setLanguage('en'));
  document.getElementById('lang-ru')?.addEventListener('click', () => setLanguage('ru'));
}

// ─── Init ───────────────────────────────────────────────────────────────────

function init() {
  loadData();
  initMap();
  setupEventListeners();

  // Применяем переводы при загрузке страницы
  refreshAllUI();

  document.getElementById('fuel-input').value = appData.settings.fuelPer100km;
  document.getElementById('report-date').textContent = new Date().toLocaleDateString();

  renderBookmarksList();
  renderCurrentRouteList();
  renderTemplatesList();
  renderDailyReportTab();
  updateActionButtons();
}

document.addEventListener('DOMContentLoaded', init);
