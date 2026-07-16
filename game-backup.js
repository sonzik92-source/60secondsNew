"use strict";

document.addEventListener("DOMContentLoaded", () => {
/* =========================================================
ПОИСК ЭЛЕМЕНТОВ
========================================================== */

const getElement = (id) => {
const element = document.getElementById(id);

if (!element) {
throw new Error(`Не найден HTML-элемент #${id}`);
}

return element;
};

const screens = [...document.querySelectorAll(".screen")];

const startScreen = getElement("start-screen");
const scavengingScreen = getElement("scavenging-screen");
const bunkerScreen = getElement("bunker-screen");
const journalScreen = getElement("journal-screen");
const gameOverScreen = getElement("game-over-screen");

const startGameButton = getElement("start-game-button");
const restartGameButton = getElement("restart-game-button");

const scavengingCanvas = getElement("scavenging-canvas");
const canvasContext = scavengingCanvas.getContext("2d");

const scavengingTimerElement = getElement("scavenging-timer");
const scavengingFoodCount = getElement("scavenging-food-count");
const scavengingWaterCount = getElement("scavenging-water-count");
const scavengingSoundButton = getElement("scavenging-sound-button");

const interactionHint = getElement("interaction-hint");
const enterBunkerButton = getElement("enter-bunker-button");
const pickupNotification = getElement("pickup-notification");

const currentDayElement = getElement("current-day");
const bunkerFoodCount = getElement("bunker-food-count");
const bunkerWaterCount = getElement("bunker-water-count");
const survivorCount = getElement("survivor-count");
const bunkerSoundButton = getElement("bunker-sound-button");

const mainCharacterImage = getElement("main-character-image");
const mainCharacterName = getElement("main-character-name");
const mainCharacterCondition = getElement("main-character-condition");
const mainCharacterAwayLabel = getElement("main-character-away-label");
const bunkerMainMessage = getElement("bunker-main-message");

const openJournalButton = getElement("open-journal-button");
const nextDayButton = getElement("next-day-button");
const nextDayLockMessage = getElement("next-day-lock-message");

const journalLeftContent = getElement("journal-left-content");
const journalRightContent = getElement("journal-right-content");
const journalNextPageButton = getElement("journal-next-page-button");
const closeJournalButton = getElement("close-journal-button");

const journalEventTemplate = getElement("journal-event-template");
const journalCharacterTemplate = getElement("journal-character-template");

const newcomerModal = getElement("newcomer-modal");
const newcomerImage = getElement("newcomer-image");
const newcomerName = getElement("newcomer-name");
const newcomerDescription = getElement("newcomer-description");
const acceptNewcomerButton = getElement("accept-newcomer-button");
const rejectNewcomerButton = getElement("reject-newcomer-button");

const informationModal = getElement("information-modal");
const informationModalTitle = getElement("information-modal-title");
const informationModalText = getElement("information-modal-text");
const informationModalButton = getElement("information-modal-button");

const gameOverReason = getElement("game-over-reason");
const finalDayValue = getElement("final-day-value");
const finalFoodValue = getElement("final-food-value");
const finalWaterValue = getElement("final-water-value");

const dayTransitionScreen = getElement("day-transition-screen");
const transitionDayNumber = getElement("transition-day-number");

const backgroundMusic = getElement("background-music");
const arrivalSound = getElement("arrival-sound");


/* =========================================================
ОБЩИЕ НАСТРОЙКИ
========================================================== */

const CANVAS_WIDTH = scavengingCanvas.width;
const CANVAS_HEIGHT = scavengingCanvas.height;

const SCAVENGING_DURATION = 60;
const PLAYER_SIZE = 28;
const PLAYER_SPEED = 260;

const FOOD_COLOR = "#ffd11a";
const WATER_COLOR = "#247cff";
const PLAYER_COLOR = "#62d8ff";
const BUNKER_COLOR = "#ffffff";

backgroundMusic.volume = 0.35;
arrivalSound.volume = 0.8;

let soundEnabled = true;
let informationModalCallback = null;
let animationFrameId = null;
let scavengingEndTime = 0;
let previousFrameTime = 0;
let pickupMessageTimer = null;
let changingDay = false;


/* =========================================================
ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
========================================================== */

function randomInteger(minimum, maximum) {
return Math.floor(
Math.random() * (maximum - minimum + 1)
) + minimum;
}

function randomItem(array) {
return array[randomInteger(0, array.length - 1)];
}

function shuffleArray(array) {
const copy = [...array];

for (let index = copy.length - 1; index > 0; index -= 1) {
const randomIndex = randomInteger(0, index);

[copy[index], copy[randomIndex]] = [
copy[randomIndex],
copy[index]
];
}

return copy;
}

function chooseDistinctItems(array, count) {
return shuffleArray(array).slice(0, count);
}

function clamp(value, minimum, maximum) {
return Math.max(minimum, Math.min(maximum, value));
}

function rectanglesIntersect(first, second) {
return (
first.x < second.x + second.width &&
first.x + first.width > second.x &&
first.y < second.y + second.height &&
first.y + first.height > second.y
);
}

function pluralizeDays(value) {
const lastTwoDigits = value % 100;
const lastDigit = value % 10;

if (lastTwoDigits >= 11 && lastTwoDigits <= 14) {
return `${value} дней`;
}

if (lastDigit === 1) {
return `${value} день`;
}

if (lastDigit >= 2 && lastDigit <= 4) {
return `${value} дня`;
}

return `${value} дней`;
}

function safePlay(audioElement) {
if (!soundEnabled) {
return;
}

const playbackPromise = audioElement.play();

if (playbackPromise instanceof Promise) {
playbackPromise.catch(() => {
/*
Некоторые браузеры блокируют звук до первого
взаимодействия пользователя со страницей.
*/
});
}
}

function setSoundEnabled(enabled) {
soundEnabled = enabled;

if (soundEnabled) {
scavengingSoundButton.textContent = "🔊";
bunkerSoundButton.textContent = "🔊";

safePlay(backgroundMusic);
} else {
scavengingSoundButton.textContent = "🔇";
bunkerSoundButton.textContent = "🔇";

backgroundMusic.pause();
arrivalSound.pause();
}
}

function toggleSound() {
setSoundEnabled(!soundEnabled);
}

function showScreen(screenId) {
screens.forEach((screen) => {
screen.classList.remove("screen-active");
});

const targetScreen = getElement(screenId);
targetScreen.classList.add("screen-active");
}

function showInformationModal(title, text, callback = null) {
informationModalTitle.textContent = title;
informationModalText.textContent = text;
informationModalCallback = callback;
informationModal.hidden = false;
}

function closeInformationModal() {
informationModal.hidden = true;

const callback = informationModalCallback;
informationModalCallback = null;

if (typeof callback === "function") {
callback();
}
}

function showPickupMessage(text) {
pickupNotification.textContent = text;
pickupNotification.classList.add("pickup-notification-visible");

clearTimeout(pickupMessageTimer);

pickupMessageTimer = setTimeout(() => {
pickupNotification.classList.remove(
"pickup-notification-visible"
);
}, 900);
}


/* =========================================================
ПЕРСОНАЖИ
========================================================== */

function createCharacter({
id,
name,
description,
goodImage,
badImage,
joinedDay
}) {
return {
id,
name,
description,
goodImage,
badImage,
joinedDay,

alive: true,
inBunker: true,

daysWithoutFood: 0,
daysWithoutWater: 0,

hungerThreshold: randomInteger(3, 5),
thirstThreshold: randomInteger(2, 4),

tiredDays: 0,

expeditionDaysRemaining: 0,
expeditionTotalDays: 0,

deathReason: "",
returnedToday: false
};
}

const CHARACTER_DEFINITIONS = {
hero: {
id: "hero",
name: "Главный герой",
description:
"Первый обитатель бункера и тот, кто успел собрать припасы.",
goodImage: "assets/hero-good.jpg",
badImage: "assets/hero-bad.jpg",
joinedDay: 1
},

vozduhan: {
id: "vozduhan",
name: "Воздухан",
description:
"Незнакомец говорит, что умеет находить безопасные пути через разрушенный город.",
goodImage: "assets/vozduhan-good.jpg",
badImage: "assets/vozduhan-bad.jpg",
joinedDay: 5
},

nn1: {
id: "nn1",
name: "Нн1",
description:
"Она добралась до бункера одна и просит дать ей безопасное место.",
goodImage: "assets/nn1-good.jpg",
badImage: "assets/nn1-bad.jpg",
joinedDay: 7
},

nn2: {
id: "nn2",
name: "Нн2",
description:
"Она утверждает, что знает несколько заброшенных складов с припасами.",
goodImage: "assets/nn2-good.jpg",
badImage: "assets/nn2-bad.jpg",
joinedDay: 10
}
};

const NEWCOMER_SCHEDULE = [
{
day: 5,
characterId: "vozduhan"
},
{
day: 7,
characterId: "nn1"
},
{
day: 10,
characterId: "nn2"
}
];


/* =========================================================
40 ИСТОРИЙ ДЛЯ ЖУРНАЛА
========================================================== */

const JOURNAL_STORIES = [
{
title: "Тишина над головой",
text:
"Сегодня наверху почти ничего не было слышно. Только один раз по потолку прошла слабая дрожь, будто где-то далеко обрушилась стена."
},
{
title: "Старая карта",
text:
"На столе нашли старую карту района. Некоторые улицы на ней уже не существуют, но несколько отмеченных складов всё ещё могут пригодиться."
},
{
title: "Шум в вентиляции",
text:
"Ночью по вентиляционной трубе что-то скреблось. Утром звук исчез, но никто так и не решился открыть решётку."
},
{
title: "Сломанная лампа",
text:
"Одна из ламп несколько раз мигнула и погасла. Пришлось заменить провод и долго искать подходящую деталь среди старых коробок."
},
{
title: "Следы пыли",
text:
"Возле двери появились странные следы в пыли. Они были слишком маленькими для взрослого человека и слишком ровными для крысы."
},
{
title: "Холодная ночь",
text:
"Температура в бункере неожиданно упала. Все старались держаться ближе к лампе и не тратить силы без необходимости."
},
{
title: "Запах дыма",
text:
"Через вентиляцию ненадолго потянуло дымом. Возможно, где-то на поверхности всё ещё продолжается пожар."
},
{
title: "Старое радио",
text:
"Радиоприёмник поймал обрывок чужого голоса. Разобрать удалось только слова о дороге, мосте и красном знаке."
},
{
title: "Шорох за дверью",
text:
"Кто-то или что-то долго ходило по коридору снаружи. Стук не последовал, а шаги постепенно стихли."
},
{
title: "Пыльный ящик",
text:
"Под нижней полкой обнаружился закрытый ящик. Внутри оказались старые инструменты и несколько бесполезных проводов."
},
{
title: "Разговор о прошлом",
text:
"Сегодня все вспоминали обычную жизнь до катастрофы. Даже самые простые вещи теперь кажутся чем-то невероятным."
},
{
title: "Капли на трубе",
text:
"На одной из труб выступили капли. Трубу проверили несколько раз, но заметной течи пока нет."
},
{
title: "Неизвестный сигнал",
text:
"Радио несколько минут передавало повторяющийся короткий сигнал. Он исчез прежде, чем удалось записать последовательность."
},
{
title: "Потерянная фотография",
text:
"Между страницами старого справочника нашли чужую фотографию. Никто в бункере не знает людей, изображённых на ней."
},
{
title: "Скрип двери",
text:
"Главная дверь начала скрипеть сильнее обычного. Петли смазали и ещё раз проверили все замки."
},
{
title: "Слабая надежда",
text:
"Вдалеке несколько раз прозвучал гудок. Возможно, на поверхности всё ещё работает транспорт или генератор."
},
{
title: "Грязный фильтр",
text:
"Воздушный фильтр оказался почти полностью забит пылью. Его очистка заняла половину дня."
},
{
title: "Трещина в стене",
text:
"На стене появилась новая тонкая трещина. Пока она неопасна, но теперь за ней придётся следить каждый день."
},
{
title: "Ночная бессонница",
text:
"Почти никто не смог уснуть. Каждый небольшой звук казался началом новой беды."
},
{
title: "Старый календарь",
text:
"На стене висит календарь из прежней жизни. Даты давно потеряли значение, но его всё равно никто не снимает."
},
{
title: "Гул генератора",
text:
"Генератор работал неровно и несколько раз едва не заглох. После очистки топливной линии звук стал спокойнее."
},
{
title: "Пустой коридор",
text:
"Дверь ненадолго приоткрыли, чтобы проверить внешний коридор. Там было пусто, холодно и очень тихо."
},
{
title: "Сон о солнце",
text:
"Кому-то приснился яркий солнечный день. После пробуждения свет лампы казался особенно тусклым."
},
{
title: "Обломок вывески",
text:
"С прошлой вылазки сохранился обломок металлической вывески. Он напоминает, что город наверху когда-то был живым."
},
{
title: "Запертый шкаф",
text:
"Один из шкафов никак не удаётся открыть. Замок заржавел, а ломать дверцу пока никто не хочет."
},
{
title: "Слабый ветер",
text:
"Через вентиляцию прошёл прохладный поток воздуха. Это хороший знак: внешний канал пока не завален."
},
{
title: "Старые записи",
text:
"В ящике стола нашли инструкции прежних владельцев бункера. Половина текста выцвела, но несколько советов ещё можно прочитать."
},
{
title: "Мелкий ремонт",
text:
"Сегодня укрепили одну из полок и починили ножку стола. В бункере даже маленький ремонт становится важным событием."
},
{
title: "Далёкий удар",
text:
"Где-то далеко прогремел сильный удар. Пыль посыпалась с потолка, но стены бункера выдержали."
},
{
title: "Необычный свет",
text:
"Через смотровую щель на мгновение пробился странный оранжевый свет. Его источник остался неизвестен."
},
{
title: "Ржавый ключ",
text:
"На полу нашли маленький ржавый ключ. Ни к одному замку в бункере он не подошёл."
},
{
title: "Забытый рисунок",
text:
"На обратной стороне карты обнаружился детский рисунок дома. Его решили оставить на стене."
},
{
title: "Сбой часов",
text:
"Часы остановились среди ночи. После замены батарейки они снова пошли, но теперь никто не уверен в точном времени."
},
{
title: "Тяжёлый воздух",
text:
"Воздух сегодня казался особенно тяжёлым. Вентиляцию проверили дважды, однако явной неисправности не нашли."
},
{
title: "Звук самолёта",
text:
"Над бункером прошёл гул, похожий на далёкий самолёт. Он длился всего несколько секунд."
},
{
title: "След на двери",
text:
"На внешней стороне двери появилась длинная царапина. Вчера её точно не было."
},
{
title: "Экономия света",
text:
"Решили на несколько часов выключать часть ламп. Темнота неприятна, но ресурсы генератора не бесконечны."
},
{
title: "Старая мелодия",
text:
"Радио неожиданно поймало несколько секунд старой песни. После неё снова остался только шум."
},
{
title: "Подземный стук",
text:
"Из-под пола трижды донёсся глухой стук. Ответного сигнала никто подавать не стал."
},
{
title: "Спокойный день",
text:
"Сегодня не произошло ничего опасного. В нынешнем мире это уже можно считать хорошей новостью."
}
];


/* =========================================================
20 СЛУЧАЙНЫХ СОБЫТИЙ
========================================================== */

const DAILY_EVENTS = [
{
title: "Вода в резервуаре",
description:
"За технической панелью обнаружился небольшой резервуар с пригодной для питья водой.",
foodReward: [0, 0],
waterReward: [2, 5]
},
{
title: "Забытые консервы",
description:
"В дальнем углу склада нашлась коробка с несколькими целыми банками.",
foodReward: [2, 5],
waterReward: [0, 0]
},
{
title: "Посылка в вентиляции",
description:
"В вентиляционной шахте застрял плотно завёрнутый пакет с припасами.",
foodReward: [1, 3],
waterReward: [1, 3]
},
{
title: "Скрытая полка",
description:
"За старым шкафом обнаружилась узкая ниша, которую раньше никто не замечал.",
foodReward: [1, 4],
waterReward: [0, 2]
},
{
title: "Запас прежних жильцов",
description:
"Под металлическим столом находился небольшой аварийный запас.",
foodReward: [1, 3],
waterReward: [1, 3]
},
{
title: "Чистый конденсат",
description:
"На холодной трубе собралось достаточно чистого конденсата.",
foodReward: [0, 0],
waterReward: [1, 4]
},
{
title: "Сумка у двери",
description:
"За внешней дверью лежала старая сумка. Рядом никого не оказалось.",
foodReward: [1, 5],
waterReward: [0, 2]
},
{
title: "Сигнал со склада",
description:
"Радиосигнал указал координаты маленького тайника неподалёку.",
foodReward: [1, 4],
waterReward: [1, 4]
},
{
title: "Аварийный шкафчик",
description:
"Заклинивший аварийный шкаф наконец удалось открыть.",
foodReward: [2, 4],
waterReward: [1, 2]
},
{
title: "Старая фляга",
description:
"В ящике с инструментами нашлась герметичная фляга.",
foodReward: [0, 0],
waterReward: [1, 3]
},
{
title: "Тележка в коридоре",
description:
"В коридоре обнаружилась брошенная хозяйственная тележка.",
foodReward: [1, 3],
waterReward: [1, 3]
},
{
title: "Подземный тайник",
description:
"Под одной из плит пола скрывалось небольшое отделение.",
foodReward: [2, 5],
waterReward: [0, 1]
},
{
title: "Запечатанная коробка",
description:
"Старая коробка оказалась герметичной, а её содержимое сохранилось.",
foodReward: [1, 5],
waterReward: [0, 0]
},
{
title: "Рабочий фильтр",
description:
"Запасной фильтр позволил очистить немного технической воды.",
foodReward: [0, 0],
waterReward: [2, 5]
},
{
title: "Рюкзак разведчика",
description:
"В пустом переходе нашли рюкзак с несколькими полезными вещами.",
foodReward: [1, 4],
waterReward: [1, 4]
},
{
title: "Ниша за картой",
description:
"За большой настенной картой находился спрятанный отсек.",
foodReward: [1, 3],
waterReward: [1, 3]
},
{
title: "Сухой паёк",
description:
"Среди старого оборудования сохранился армейский сухой паёк.",
foodReward: [2, 5],
waterReward: [0, 0]
},
{
title: "Исправленный насос",
description:
"После долгого ремонта старый насос выдал немного чистой воды.",
foodReward: [0, 0],
waterReward: [2, 5]
},
{
title: "Соседний отсек",
description:
"Удалось открыть дверь в маленькое соседнее помещение.",
foodReward: [1, 4],
waterReward: [1, 4]
},
{
title: "Аварийная капсула",
description:
"В стене обнаружилась капсула с запасом на чрезвычайный случай.",
foodReward: [2, 5],
waterReward: [2, 5]
}
];


/* =========================================================
СОСТОЯНИЕ ИГРЫ
========================================================== */

function createInitialState() {
return {
phase: "menu",

day: 1,

food: 0,
water: 0,

totalCollectedFood: 0,
totalCollectedWater: 0,

characters: {
hero: createCharacter(
CHARACTER_DEFINITIONS.hero
)
},

eventLog: [
"Ты успел добраться до бункера."
],

journalReadToday: false,
dailyStories: [],
dailyEventRolled: false,
currentDailyEvent: null,
currentDailyEventResult: null,
journalStage: "story",

handledArrivals: {},
pendingNewcomer: null
};
}

let state = createInitialState();


/* =========================================================
КАРТА КВАРТИРЫ
========================================================== */

const apartmentRooms = [
{
x: 22,
y: 22,
width: 368,
height: 338,
color: "#7d6754"
},
{
x: 410,
y: 22,
width: 410,
height: 338,
color: "#6e6258"
},
{
x: 840,
y: 22,
width: 418,
height: 338,
color: "#746858"
},
{
x: 22,
y: 380,
width: 368,
height: 318,
color: "#665b54"
},
{
x: 410,
y: 380,
width: 410,
height: 318,
color: "#786b5d"
},
{
x: 840,
y: 380,
width: 418,
height: 318,
color: "#605953"
}
];

const apartmentWalls = [
{
x: 0,
y: 0,
width: CANVAS_WIDTH,
height: 22
},
{
x: 0,
y: CANVAS_HEIGHT - 22,
width: CANVAS_WIDTH,
height: 22
},
{
x: 0,
y: 0,
width: 22,
height: CANVAS_HEIGHT
},
{
x: CANVAS_WIDTH - 22,
y: 0,
width: 22,
height: CANVAS_HEIGHT
},

{
x: 390,
y: 22,
width: 20,
height: 190
},
{
x: 390,
y: 302,
width: 20,
height: 418
},

{
x: 820,
y: 22,
width: 20,
height: 235
},
{
x: 820,
y: 347,
width: 20,
height: 373
},

{
x: 22,
y: 360,
width: 180,
height: 20
},
{
x: 292,
y: 360,
width: 258,
height: 20
},
{
x: 650,
y: 360,
width: 330,
height: 20
},
{
x: 1070,
y: 360,
width: 188,
height: 20
}
];

const apartmentFurniture = [
{
x: 70,
y: 70,
width: 190,
height: 65,
type: "sofa"
},
{
x: 75,
y: 230,
width: 120,
height: 65,
type: "cabinet"
},
{
x: 255,
y: 105,
width: 70,
height: 115,
type: "table"
},

{
x: 480,
y: 70,
width: 230,
height: 70,
type: "bed"
},
{
x: 475,
y: 235,
width: 100,
height: 70,
type: "cabinet"
},
{
x: 670,
y: 215,
width: 90,
height: 80,
type: "table"
},

{
x: 900,
y: 75,
width: 125,
height: 90,
type: "table"
},
{
x: 1090,
y: 70,
width: 105,
height: 150,
type: "cabinet"
},
{
x: 920,
y: 245,
width: 205,
height: 65,
type: "sofa"
},

{
x: 75,
y: 445,
width: 200,
height: 70,
type: "bed"
},
{
x: 275,
y: 560,
width: 70,
height: 90,
type: "cabinet"
},

{
x: 485,
y: 455,
width: 120,
height: 90,
type: "table"
},
{
x: 670,
y: 485,
width: 95,
height: 145,
type: "cabinet"
},

{
x: 895,
y: 445,
width: 130,
height: 65,
type: "table"
}
];

const bunkerZone = {
x: 1100,
y: 540,
width: 118,
height: 118
};

const supplySpawnPoints = [
{ x: 42, y: 170 },
{ x: 220, y: 260 },
{ x: 320, y: 55 },
{ x: 305, y: 315 },

{ x: 435, y: 170 },
{ x: 590, y: 180 },
{ x: 735, y: 55 },
{ x: 750, y: 315 },

{ x: 860, y: 190 },
{ x: 1035, y: 190 },
{ x: 1190, y: 265 },
{ x: 860, y: 320 },

{ x: 45, y: 405 },
{ x: 305, y: 405 },
{ x: 45, y: 620 },
{ x: 170, y: 570 },

{ x: 435, y: 410 },
{ x: 610, y: 585 },
{ x: 770, y: 405 },
{ x: 460, y: 625 },

{ x: 860, y: 560 },
{ x: 1040, y: 410 },
{ x: 1050, y: 650 },
{ x: 1220, y: 410 },

{ x: 350, y: 245 },
{ x: 440, y: 325 },
{ x: 790, y: 285 },
{ x: 990, y: 335 },

{ x: 350, y: 650 },
{ x: 785, y: 660 },
{ x: 1000, y: 590 },
{ x: 1180, y: 490 }
];

let player = {
x: 300,
y: 250,
width: PLAYER_SIZE,
height: PLAYER_SIZE
};

let supplies = [];
let scavengingActive = false;
let playerInsideBunkerZone = false;

const pressedKeys = new Set();


/* =========================================================
СОЗДАНИЕ ПРИПАСОВ
========================================================== */

function createScavengingSupplies() {
const points = shuffleArray(supplySpawnPoints);

supplies = points.map((point, index) => {
return {
id: `supply-${index}`,
x: point.x,
y: point.y,
width: 22,
height: 22,
type: index % 2 === 0 ? "food" : "water",
collected: false
};
});
}


/* =========================================================
КОЛЛИЗИИ
========================================================== */

function getSolidObjects() {
return [
...apartmentWalls,
...apartmentFurniture
];
}

function collidesWithSolidObject(rectangle) {
return getSolidObjects().some((solidObject) => {
return rectanglesIntersect(rectangle, solidObject);
});
}

function movePlayer(deltaX, deltaY) {
if (deltaX !== 0) {
const nextHorizontalPosition = {
...player,
x: clamp(
player.x + deltaX,
0,
CANVAS_WIDTH - player.width
)
};

if (!collidesWithSolidObject(nextHorizontalPosition)) {
player.x = nextHorizontalPosition.x;
}
}

if (deltaY !== 0) {
const nextVerticalPosition = {
...player,
y: clamp(
player.y + deltaY,
0,
CANVAS_HEIGHT - player.height
)
};

if (!collidesWithSolidObject(nextVerticalPosition)) {
player.y = nextVerticalPosition.y;
}
}
}


/* =========================================================
УПРАВЛЕНИЕ ПЕРСОНАЖЕМ
========================================================== */

function updatePlayerMovement(deltaTime) {
let horizontalDirection = 0;
let verticalDirection = 0;

if (
pressedKeys.has("KeyA") ||
pressedKeys.has("ArrowLeft")
) {
horizontalDirection -= 1;
}

if (
pressedKeys.has("KeyD") ||
pressedKeys.has("ArrowRight")
) {
horizontalDirection += 1;
}

if (
pressedKeys.has("KeyW") ||
pressedKeys.has("ArrowUp")
) {
verticalDirection -= 1;
}

if (
pressedKeys.has("KeyS") ||
pressedKeys.has("ArrowDown")
) {
verticalDirection += 1;
}

if (
horizontalDirection !== 0 &&
verticalDirection !== 0
) {
const diagonalMultiplier = Math.SQRT1_2;

horizontalDirection *= diagonalMultiplier;
verticalDirection *= diagonalMultiplier;
}

movePlayer(
horizontalDirection * PLAYER_SPEED * deltaTime,
verticalDirection * PLAYER_SPEED * deltaTime
);
}


/* =========================================================
СБОР ПРИПАСОВ
========================================================== */

function collectSupplies() {
supplies.forEach((supply) => {
if (supply.collected) {
return;
}

if (!rectanglesIntersect(player, supply)) {
return;
}

supply.collected = true;

if (supply.type === "food") {
state.food += 1;
state.totalCollectedFood += 1;

showPickupMessage("+1 еда");
} else {
state.water += 1;
state.totalCollectedWater += 1;

showPickupMessage("+1 вода");
}

updateResourceCounters();
});
}


/* =========================================================
ПРОВЕРКА ЗОНЫ БУНКЕРА
========================================================== */

function updateBunkerZoneInteraction() {
playerInsideBunkerZone = rectanglesIntersect(
player,
bunkerZone
);

interactionHint.hidden = !playerInsideBunkerZone;
enterBunkerButton.hidden = !playerInsideBunkerZone;
}


/* =========================================================
РИСОВАНИЕ КАРТЫ
========================================================== */

function drawApartmentBackground() {
canvasContext.clearRect(
0,
0,
CANVAS_WIDTH,
CANVAS_HEIGHT
);

canvasContext.fillStyle = "#3c352f";
canvasContext.fillRect(
0,
0,
CANVAS_WIDTH,
CANVAS_HEIGHT
);

apartmentRooms.forEach((room) => {
canvasContext.fillStyle = room.color;

canvasContext.fillRect(
room.x,
room.y,
room.width,
room.height
);

canvasContext.strokeStyle = "rgba(0, 0, 0, 0.13)";
canvasContext.lineWidth = 1;

for (
let x = room.x;
x < room.x + room.width;
x += 42
) {
canvasContext.beginPath();
canvasContext.moveTo(x, room.y);
canvasContext.lineTo(x, room.y + room.height);
canvasContext.stroke();
}

for (
let y = room.y;
y < room.y + room.height;
y += 42
) {
canvasContext.beginPath();
canvasContext.moveTo(room.x, y);
canvasContext.lineTo(room.x + room.width, y);
canvasContext.stroke();
}
});
}

function drawWalls() {
apartmentWalls.forEach((wall) => {
canvasContext.fillStyle = "#241f1b";

canvasContext.fillRect(
wall.x,
wall.y,
wall.width,
wall.height
);

canvasContext.strokeStyle = "#51463e";
canvasContext.lineWidth = 3;

canvasContext.strokeRect(
wall.x,
wall.y,
wall.width,
wall.height
);
});
}

function drawFurnitureItem(item) {
const furnitureColors = {
sofa: "#3e5361",
cabinet: "#4e3428",
table: "#5c4434",
bed: "#4b5b52"
};

canvasContext.fillStyle =
furnitureColors[item.type] || "#4a4038";

canvasContext.fillRect(
item.x,
item.y,
item.width,
item.height
);

canvasContext.strokeStyle = "#1d1916";
canvasContext.lineWidth = 4;

canvasContext.strokeRect(
item.x,
item.y,
item.width,
item.height
);

canvasContext.strokeStyle = "rgba(255, 255, 255, 0.15)";
canvasContext.lineWidth = 2;

canvasContext.strokeRect(
item.x + 7,
item.y + 7,
Math.max(0, item.width - 14),
Math.max(0, item.height - 14)
);
}

function drawFurniture() {
apartmentFurniture.forEach(drawFurnitureItem);
}

function drawBunkerZone() {
canvasContext.save();

canvasContext.shadowColor = "rgba(255, 255, 255, 0.8)";
canvasContext.shadowBlur = playerInsideBunkerZone ? 30 : 15;

canvasContext.fillStyle = playerInsideBunkerZone
? "rgba(255, 255, 255, 0.95)"
: "rgba(255, 255, 255, 0.72)";

canvasContext.fillRect(
bunkerZone.x,
bunkerZone.y,
bunkerZone.width,
bunkerZone.height
);

canvasContext.restore();

canvasContext.strokeStyle = "#242424";
canvasContext.lineWidth = 7;

canvasContext.strokeRect(
bunkerZone.x,
bunkerZone.y,
bunkerZone.width,
bunkerZone.height
);

canvasContext.beginPath();
canvasContext.arc(
bunkerZone.x + bunkerZone.width / 2,
bunkerZone.y + bunkerZone.height / 2,
27,
0,
Math.PI * 2
);

canvasContext.strokeStyle = "#353535";
canvasContext.lineWidth = 6;
canvasContext.stroke();

canvasContext.beginPath();

canvasContext.moveTo(
bunkerZone.x + bunkerZone.width / 2 - 18,
bunkerZone.y + bunkerZone.height / 2
);

canvasContext.lineTo(
bunkerZone.x + bunkerZone.width / 2 + 18,
bunkerZone.y + bunkerZone.height / 2
);

canvasContext.stroke();

canvasContext.fillStyle = "#1d1d1d";
canvasContext.font = "bold 15px Arial";
canvasContext.textAlign = "center";

canvasContext.fillText(
"БУНКЕР",
bunkerZone.x + bunkerZone.width / 2,
bunkerZone.y + 20
);
}

function drawSupplies() {
supplies.forEach((supply) => {
if (supply.collected) {
return;
}

canvasContext.save();

canvasContext.shadowColor =
supply.type === "food"
? "rgba(255, 209, 26, 0.8)"
: "rgba(36, 124, 255, 0.8)";

canvasContext.shadowBlur = 12;

canvasContext.fillStyle =
supply.type === "food"
? FOOD_COLOR
: WATER_COLOR;

canvasContext.fillRect(
supply.x,
supply.y,
supply.width,
supply.height
);

canvasContext.restore();

canvasContext.strokeStyle = "#111111";
canvasContext.lineWidth = 3;

canvasContext.strokeRect(
supply.x,
supply.y,
supply.width,
supply.height
);
});
}

function drawPlayer() {
canvasContext.save();

canvasContext.shadowColor = "rgba(98, 216, 255, 0.9)";
canvasContext.shadowBlur = 16;

canvasContext.fillStyle = PLAYER_COLOR;

canvasContext.fillRect(
player.x,
player.y,
player.width,
player.height
);

canvasContext.restore();

canvasContext.strokeStyle = "#082b38";
canvasContext.lineWidth = 4;

canvasContext.strokeRect(
player.x,
player.y,
player.width,
player.height
);

canvasContext.fillStyle = "#082b38";

canvasContext.fillRect(
player.x + 6,
player.y + 8,
4,
4
);

canvasContext.fillRect(
player.x + player.width - 10,
player.y + 8,
4,
4
);
}

function drawScavengingScene() {
drawApartmentBackground();
drawBunkerZone();
drawFurniture();
drawWalls();
drawSupplies();
drawPlayer();
}


/* =========================================================
ИГРОВОЙ ЦИКЛ СБОРА
========================================================== */

function scavengingGameLoop(currentTime) {
if (!scavengingActive) {
return;
}

if (previousFrameTime === 0) {
previousFrameTime = currentTime;
}

const elapsedMilliseconds =
currentTime - previousFrameTime;

const deltaTime = Math.min(
elapsedMilliseconds / 1000,
0.05
);

previousFrameTime = currentTime;

const remainingMilliseconds =
scavengingEndTime - currentTime;

const remainingSeconds = Math.max(
0,
Math.ceil(remainingMilliseconds / 1000)
);

scavengingTimerElement.textContent =
String(remainingSeconds);

updatePlayerMovement(deltaTime);
collectSupplies();
updateBunkerZoneInteraction();
drawScavengingScene();

if (remainingMilliseconds <= 0) {
failScavengingStage();
return;
}

animationFrameId = requestAnimationFrame(
scavengingGameLoop
);
}


/* =========================================================
НАЧАЛО И КОНЕЦ СБОРА
========================================================== */

function beginScavengingStage() {
state.phase = "scavenging";
scavengingActive = true;

player = {
x: 300,
y: 250,
width: PLAYER_SIZE,
height: PLAYER_SIZE
};

pressedKeys.clear();

createScavengingSupplies();

previousFrameTime = 0;
scavengingEndTime =
performance.now() + SCAVENGING_DURATION * 1000;

scavengingTimerElement.textContent =
String(SCAVENGING_DURATION);

interactionHint.hidden = true;
enterBunkerButton.hidden = true;

updateResourceCounters();
showScreen("scavenging-screen");

safePlay(backgroundMusic);

cancelAnimationFrame(animationFrameId);

animationFrameId = requestAnimationFrame(
scavengingGameLoop
);
}

function failScavengingStage() {
scavengingActive = false;
cancelAnimationFrame(animationFrameId);

interactionHint.hidden = true;
enterBunkerButton.hidden = true;

endGame(
"Ты не успел войти в бункер за 60 секунд."
);
}

function enterBunker() {
if (
!scavengingActive ||
!playerInsideBunkerZone
) {
return;
}

scavengingActive = false;
cancelAnimationFrame(animationFrameId);
pressedKeys.clear();

state.phase = "bunker";
state.day = 1;
state.journalReadToday = false;
state.dailyStories = [];
state.dailyEventRolled = false;
state.currentDailyEvent = null;
state.currentDailyEventResult = null;

state.eventLog = [
`Ты успел попасть в бункер с запасами: еда — ${state.food}, вода — ${state.water}.`
];

showScreen("bunker-screen");
updateBunkerInterface();
}


/* =========================================================
СТАТУСЫ ПЕРСОНАЖЕЙ
========================================================== */

function characterHasHunger(character) {
return (
character.daysWithoutFood >=
character.hungerThreshold
);
}

function characterHasStarvation(character) {
return (
character.daysWithoutFood >=
character.hungerThreshold + 2
);
}

function characterHasThirst(character) {
return (
character.daysWithoutWater >=
character.thirstThreshold
);
}

function characterHasDehydration(character) {
return (
character.daysWithoutWater >=
character.thirstThreshold + 2
);
}

function characterShouldDieFromStarvation(character) {
return (
character.daysWithoutFood >=
character.hungerThreshold + 4
);
}

function characterShouldDieFromDehydration(character) {
return (
character.daysWithoutWater >=
character.thirstThreshold + 4
);
}

function characterHasSevereCondition(character) {
return (
characterHasStarvation(character) ||
characterHasDehydration(character)
);
}

function getCharacterImage(character) {
if (characterHasSevereCondition(character)) {
return character.badImage;
}

return character.goodImage;
}

function getCharacterStatuses(character) {
if (!character.alive) {
return [
`Мёртв: ${character.deathReason}`
];
}

const statuses = [];

if (!character.inBunker) {
statuses.push(
`На вылазке: осталось ${pluralizeDays(
character.expeditionDaysRemaining
)}`
);
}

if (characterHasStarvation(character)) {
statuses.push("Голодание");
} else if (characterHasHunger(character)) {
statuses.push("Голод");
}

if (characterHasDehydration(character)) {
statuses.push("Обезвоживание");
} else if (characterHasThirst(character)) {
statuses.push("Жажда");
}

if (character.tiredDays > 0) {
statuses.push(
`Усталость: ещё ${pluralizeDays(
character.tiredDays
)}`
);
}

if (statuses.length === 0) {
statuses.push("Всё хорошо");
}

return statuses;
}

function getLivingCharacters() {
return Object.values(state.characters).filter(
(character) => character.alive
);
}

function getCharactersInsideBunker() {
return getLivingCharacters().filter(
(character) => character.inBunker
);
}

function chooseDisplayedCharacter() {
const livingCharacters = getLivingCharacters();

if (livingCharacters.length === 0) {
return null;
}

const hero = state.characters.hero;

if (
hero &&
hero.alive &&
hero.inBunker
) {
return hero;
}

const presentCharacter = livingCharacters.find(
(character) => character.inBunker
);

return presentCharacter || livingCharacters[0];
}


/* =========================================================
ОБНОВЛЕНИЕ ИНТЕРФЕЙСА
========================================================== */

function updateResourceCounters() {
scavengingFoodCount.textContent = String(state.food);
scavengingWaterCount.textContent = String(state.water);

bunkerFoodCount.textContent = String(state.food);
bunkerWaterCount.textContent = String(state.water);
}

function updateNextDayButton() {
nextDayButton.disabled = !state.journalReadToday;

nextDayLockMessage.hidden =
state.journalReadToday;
}

function updateBunkerInterface() {
updateResourceCounters();

currentDayElement.textContent =
String(state.day);

survivorCount.textContent =
String(getLivingCharacters().length);

const displayedCharacter =
chooseDisplayedCharacter();

if (displayedCharacter) {
mainCharacterImage.src =
getCharacterImage(displayedCharacter);

mainCharacterImage.alt =
displayedCharacter.name;

mainCharacterName.textContent =
displayedCharacter.name;

mainCharacterCondition.textContent =
getCharacterStatuses(
displayedCharacter
).join(" · ");

mainCharacterAwayLabel.hidden =
displayedCharacter.inBunker;

if (!displayedCharacter.inBunker) {
mainCharacterAwayLabel.textContent =
`На вылазке: ${pluralizeDays(
displayedCharacter
.expeditionDaysRemaining
)}`;
}
}

const lastMessage =
state.eventLog[state.eventLog.length - 1];

bunkerMainMessage.textContent =
lastMessage ||
"Сегодня в бункере ничего не произошло.";

updateNextDayButton();
}


/* =========================================================
ЖУРНАЛ: ПЕРВАЯ СТРАНИЦА
========================================================== */

function prepareDailyStories() {
if (state.dailyStories.length >= 2) {
return;
}

state.dailyStories = chooseDistinctItems(
JOURNAL_STORIES,
2
);
}

function createStoryArticle(story, pageNumber) {
const container = document.createElement("div");
container.className = "journal-story";

const label = document.createElement("p");
label.className = "journal-section-label";
label.textContent = `День ${state.day} · Страница ${pageNumber}`;

const title = document.createElement("h2");
title.textContent = story.title;

const text = document.createElement("p");
text.textContent = story.text;

const resources = document.createElement("div");
resources.className = "journal-resource-summary";

resources.innerHTML = `
<p>Еда: <strong>${state.food}</strong></p>
<p>Вода: <strong>${state.water}</strong></p>
<p>Выживших: <strong>${getLivingCharacters().length}</strong></p>
`;

container.append(
label,
title,
text,
resources
);

return container;
}

function renderJournalStoryPages() {
state.journalStage = "story";

prepareDailyStories();

journalLeftContent.replaceChildren(
createStoryArticle(
state.dailyStories[0],
1
)
);

journalRightContent.replaceChildren(
createStoryArticle(
state.dailyStories[1],
2
)
);

journalNextPageButton.hidden = false;
closeJournalButton.hidden = true;
}


/* =========================================================
ЖУРНАЛ: СЛУЧАЙНОЕ СОБЫТИЕ
========================================================== */

function resolveDailyEvent(event) {
const foodReward =
event.foodReward[1] > 0
? randomInteger(
event.foodReward[0],
event.foodReward[1]
)
: 0;

const waterReward =
event.waterReward[1] > 0
? randomInteger(
event.waterReward[0],
event.waterReward[1]
)
: 0;

state.food += foodReward;
state.water += waterReward;

state.totalCollectedFood += foodReward;
state.totalCollectedWater += waterReward;

const rewardParts = [];

if (foodReward > 0) {
rewardParts.push(`еда +${foodReward}`);
}

if (waterReward > 0) {
rewardParts.push(`вода +${waterReward}`);
}

const resultText =
rewardParts.length > 0
? `Получено: ${rewardParts.join(", ")}.`
: "Полезных припасов найти не удалось.";

state.currentDailyEventResult = {
foodReward,
waterReward,
resultText
};

state.eventLog.push(
`${event.title}. ${resultText}`
);

updateResourceCounters();
}

function rollDailyEvent() {
if (state.dailyEventRolled) {
return Boolean(state.currentDailyEvent);
}

state.dailyEventRolled = true;

const eventAppeared = Math.random() < 0.25;

if (!eventAppeared) {
state.currentDailyEvent = null;
state.currentDailyEventResult = null;

return false;
}

state.currentDailyEvent = randomItem(
DAILY_EVENTS
);

resolveDailyEvent(state.currentDailyEvent);

return true;
}

function renderJournalEventPages() {
state.journalStage = "event";

const event = state.currentDailyEvent;
const result = state.currentDailyEventResult;

journalLeftContent.replaceChildren();
journalRightContent.replaceChildren();

const eventFragment =
journalEventTemplate.content.cloneNode(true);

eventFragment.querySelector(
".journal-event-title"
).textContent = event.title;

eventFragment.querySelector(
".journal-event-description"
).textContent = event.description;

eventFragment.querySelector(
".journal-event-result"
).textContent = "";

journalLeftContent.append(eventFragment);

const resultContainer =
document.createElement("div");

resultContainer.className =
"journal-event journal-event-result-page";

const label =
document.createElement("p");

label.className = "journal-section-label";
label.textContent = "Результат";

const title =
document.createElement("h2");

title.textContent = "Найденные припасы";

const text =
document.createElement("p");

text.textContent = result.resultText;

const currentResources =
document.createElement("div");

currentResources.className =
"journal-resource-summary";

currentResources.innerHTML = `
<p>Всего еды: <strong>${state.food}</strong></p>
<p>Всего воды: <strong>${state.water}</strong></p>
`;

resultContainer.append(
label,
title,
text,
currentResources
);

journalRightContent.append(resultContainer);

journalNextPageButton.hidden = false;
closeJournalButton.hidden = true;
}


/* =========================================================
ЖУРНАЛ: КАРТОЧКИ ПЕРСОНАЖЕЙ
========================================================== */

function createCharacterJournalCard(character) {
const fragment =
journalCharacterTemplate.content.cloneNode(true);

const card =
fragment.querySelector(
".journal-character-card"
);

const image =
card.querySelector(
".journal-character-image"
);

const name =
card.querySelector(
".journal-character-name"
);

const location =
card.querySelector(
".journal-character-location"
);

const statuses =
card.querySelector(
".journal-character-statuses"
);

const feedButton =
card.querySelector(".feed-button");

const drinkButton =
card.querySelector(".drink-button");

const expeditionButton =
card.querySelector(
".expedition-button"
);

const foodValue =
card.querySelector(
".character-food-value"
);

const waterValue =
card.querySelector(
".character-water-value"
);

image.src = getCharacterImage(character);
image.alt = character.name;

name.textContent = character.name;

location.textContent = character.inBunker
? "В бункере"
: `На вылазке: ${pluralizeDays(
character.expeditionDaysRemaining
)}`;

const statusList =
document.createElement("ul");

getCharacterStatuses(character).forEach(
(status) => {
const item =
document.createElement("li");

item.textContent = status;
statusList.append(item);
}
);

statuses.replaceChildren(statusList);

foodValue.textContent = String(state.food);
waterValue.textContent = String(state.water);

feedButton.disabled =
!character.inBunker ||
!character.alive ||
state.food <= 0;

drinkButton.disabled =
!character.inBunker ||
!character.alive ||
state.water <= 0;

const expeditionBlockedByCondition =
characterHasStarvation(character) ||
characterHasDehydration(character);

expeditionButton.disabled =
!character.inBunker ||
!character.alive ||
character.tiredDays > 0 ||
expeditionBlockedByCondition;

feedButton.addEventListener("click", () => {
feedCharacter(character.id);
});

drinkButton.addEventListener("click", () => {
giveWaterToCharacter(character.id);
});

expeditionButton.addEventListener(
"click",
() => {
sendCharacterOnExpedition(
character.id
);
}
);

return fragment;
}

function createCharacterPageHeading(text) {
const heading =
document.createElement("div");

heading.className =
"journal-character-page-heading";

const label =
document.createElement("p");

label.className =
"journal-section-label";

label.textContent = `День ${state.day}`;

const title =
document.createElement("h2");

title.textContent = text;

heading.append(label, title);

return heading;
}

function renderJournalCharacterPages() {
state.journalStage = "characters";
state.journalReadToday = true;

journalLeftContent.replaceChildren();
journalRightContent.replaceChildren();

const livingCharacters =
getLivingCharacters();

const leftCharacters =
livingCharacters.slice(0, 2);

const rightCharacters =
livingCharacters.slice(2, 4);

journalLeftContent.append(
createCharacterPageHeading(
"Обитатели бункера"
)
);

leftCharacters.forEach((character) => {
journalLeftContent.append(
createCharacterJournalCard(character)
);
});

journalRightContent.append(
createCharacterPageHeading(
livingCharacters.length > 2
? "Остальные выжившие"
: "Общие запасы"
)
);

if (rightCharacters.length > 0) {
rightCharacters.forEach((character) => {
journalRightContent.append(
createCharacterJournalCard(character)
);
});
} else {
const summary =
document.createElement("div");

summary.className =
"journal-resource-summary journal-large-summary";

summary.innerHTML = `
<p>Еда: <strong>${state.food}</strong></p>
<p>Вода: <strong>${state.water}</strong></p>
<p>День: <strong>${state.day}</strong></p>
<p>Выживших: <strong>${livingCharacters.length}</strong></p>
`;

journalRightContent.append(summary);
}

journalNextPageButton.hidden = true;
closeJournalButton.hidden = false;

updateNextDayButton();
}


/* =========================================================
ДЕЙСТВИЯ С ПЕРСОНАЖАМИ
========================================================== */

function feedCharacter(characterId) {
const character =
state.characters[characterId];

if (
!character ||
!character.alive ||
!character.inBunker
) {
return;
}

if (state.food <= 0) {
showInformationModal(
"Нет еды",
"В бункере не осталось еды."
);

return;
}

state.food -= 1;

character.daysWithoutFood = 0;
character.hungerThreshold =
randomInteger(3, 5);

state.eventLog.push(
`${character.name} получил порцию еды.`
);

updateBunkerInterface();
renderJournalCharacterPages();
}

function giveWaterToCharacter(characterId) {
const character =
state.characters[characterId];

if (
!character ||
!character.alive ||
!character.inBunker
) {
return;
}

if (state.water <= 0) {
showInformationModal(
"Нет воды",
"В бункере не осталось воды."
);

return;
}

state.water -= 1;

character.daysWithoutWater = 0;
character.thirstThreshold =
randomInteger(2, 4);

state.eventLog.push(
`${character.name} получил порцию воды.`
);

updateBunkerInterface();
renderJournalCharacterPages();
}

function sendCharacterOnExpedition(characterId) {
const character =
state.characters[characterId];

if (
!character ||
!character.alive ||
!character.inBunker
) {
return;
}

if (character.tiredDays > 0) {
showInformationModal(
"Персонаж устал",
`${character.name} сможет отправиться на вылазку после отдыха.`
);

return;
}

if (
characterHasStarvation(character) ||
characterHasDehydration(character)
) {
showInformationModal(
"Слишком плохое состояние",
`${character.name} сейчас не способен отправиться на вылазку.`
);

return;
}

const expeditionLength =
randomInteger(3, 6);

character.inBunker = false;

character.expeditionDaysRemaining =
expeditionLength;

character.expeditionTotalDays =
expeditionLength;

state.eventLog.push(
`${character.name} отправился на вылазку на ${pluralizeDays(
expeditionLength
)}.`
);

updateBunkerInterface();
renderJournalCharacterPages();

if (
getCharactersInsideBunker().length === 0
) {
closeJournal(true);

setTimeout(() => {
autoSkipEmptyBunkerDays();
}, 250);
}
}


/* =========================================================
ВЫЛАЗКИ
========================================================== */

function generateExpeditionLoot(character) {
const lootType =
randomItem(["food", "water", "both"]);

let foodFound = 0;
let waterFound = 0;

if (
lootType === "food" ||
lootType === "both"
) {
foodFound = randomInteger(1, 5);
}

if (
lootType === "water" ||
lootType === "both"
) {
waterFound = randomInteger(1, 5);
}

state.food += foodFound;
state.water += waterFound;

state.totalCollectedFood += foodFound;
state.totalCollectedWater += waterFound;

const lootDescription = [];

if (foodFound > 0) {
lootDescription.push(
`еда +${foodFound}`
);
}

if (waterFound > 0) {
lootDescription.push(
`вода +${waterFound}`
);
}

state.eventLog.push(
`${character.name} вернулся с вылазки. Найдено: ${lootDescription.join(
", "
)}.`
);
}

function processCharacterExpedition(character) {
if (
!character.alive ||
character.inBunker
) {
return;
}

character.expeditionDaysRemaining -= 1;

if (
character.expeditionDaysRemaining > 0
) {
return;
}

character.expeditionDaysRemaining = 0;
character.inBunker = true;
character.returnedToday = true;

generateExpeditionLoot(character);

character.tiredDays = 3;

character.daysWithoutFood =
character.hungerThreshold;

character.daysWithoutWater =
character.thirstThreshold;
}


/* =========================================================
СМЕРТЬ ПЕРСОНАЖЕЙ
========================================================== */

function killCharacter(character, reason) {
character.alive = false;
character.inBunker = false;
character.deathReason = reason;
character.expeditionDaysRemaining = 0;

state.eventLog.push(
`${character.name} погиб. Причина: ${reason}.`
);
}

function checkCharacterDeath(character) {
if (!character.alive) {
return;
}

if (
characterShouldDieFromDehydration(character)
) {
killCharacter(
character,
"длительное обезвоживание"
);

return;
}

if (
characterShouldDieFromStarvation(character)
) {
killCharacter(
character,
"длительное голодание"
);
}
}


/* =========================================================
ПЕРЕХОД ДНЯ
========================================================== */

function resetDailyJournalState() {
state.journalReadToday = false;
state.dailyStories = [];
state.dailyEventRolled = false;
state.currentDailyEvent = null;
state.currentDailyEventResult = null;
state.journalStage = "story";
}

function advanceOneDay({
automatic = false
} = {}) {
state.day += 1;

const livingCharacters =
getLivingCharacters();

livingCharacters.forEach((character) => {
character.returnedToday = false;
});

livingCharacters.forEach((character) => {
processCharacterExpedition(character);
});

getLivingCharacters().forEach((character) => {
if (!character.inBunker) {
return;
}

if (
character.tiredDays > 0 &&
!character.returnedToday
) {
character.tiredDays -= 1;
}

character.daysWithoutFood += 1;
character.daysWithoutWater += 1;

checkCharacterDeath(character);
});

resetDailyJournalState();

if (getLivingCharacters().length === 0) {
endGame(
"Все обитатели бункера погибли."
);

return false;
}

if (automatic) {
processMissedArrivalIfBunkerEmpty();
}

updateBunkerInterface();

return true;
}

function beginNextDay() {
if (
nextDayButton.disabled ||
changingDay
) {
return;
}

changingDay = true;
nextDayButton.disabled = true;

transitionDayNumber.textContent =
String(state.day + 1);

dayTransitionScreen.hidden = false;

setTimeout(() => {
dayTransitionScreen.hidden = true;

const gameContinues =
advanceOneDay();

changingDay = false;

if (!gameContinues) {
return;
}

showScreen("bunker-screen");
updateBunkerInterface();
checkScheduledNewcomer();
}, 900);
}


/* =========================================================
АВТОМАТИЧЕСКИЙ ПРОПУСК ПУСТОГО БУНКЕРА
========================================================== */

function processMissedArrivalIfBunkerEmpty() {
if (
getCharactersInsideBunker().length > 0
) {
return;
}

const scheduledArrival =
NEWCOMER_SCHEDULE.find(
(arrival) => {
return (
arrival.day === state.day &&
!state.handledArrivals[
arrival.characterId
]
);
}
);

if (!scheduledArrival) {
return;
}

const definition =
CHARACTER_DEFINITIONS[
scheduledArrival.characterId
];

state.handledArrivals[
scheduledArrival.characterId
] = true;

state.eventLog.push(
`${definition.name} приходил к бункеру, но внутри никого не было.`
);
}

function autoSkipEmptyBunkerDays() {
const startingDay = state.day;
let safetyCounter = 0;

while (
getLivingCharacters().length > 0 &&
getCharactersInsideBunker().length === 0 &&
safetyCounter < 20
) {
const gameContinues =
advanceOneDay({
automatic: true
});

safetyCounter += 1;

if (!gameContinues) {
return;
}
}

const skippedDays =
state.day - startingDay;

updateBunkerInterface();

showInformationModal(
"Бункер пустовал",
`Пока все были на вылазке, прошло ${pluralizeDays(
skippedDays
)}. Теперь журнал нового дня нужно прочитать заново.`,
() => {
checkScheduledNewcomer();
}
);
}


/* =========================================================
НОВЫЕ ПЕРСОНАЖИ
========================================================== */

function checkScheduledNewcomer() {
if (
getCharactersInsideBunker().length === 0
) {
processMissedArrivalIfBunkerEmpty();
return;
}

const scheduledArrival =
NEWCOMER_SCHEDULE.find(
(arrival) => {
return (
arrival.day === state.day &&
!state.handledArrivals[
arrival.characterId
]
);
}
);

if (!scheduledArrival) {
return;
}

const definition =
CHARACTER_DEFINITIONS[
scheduledArrival.characterId
];

state.pendingNewcomer = definition;

newcomerImage.src = definition.goodImage;
newcomerImage.alt = definition.name;
newcomerName.textContent = definition.name;
newcomerDescription.textContent =
definition.description;

newcomerModal.hidden = false;

arrivalSound.currentTime = 0;
safePlay(arrivalSound);
}

function acceptPendingNewcomer() {
const definition =
state.pendingNewcomer;

if (!definition) {
return;
}

state.characters[definition.id] =
createCharacter(definition);

state.handledArrivals[definition.id] = true;

state.eventLog.push(
`${definition.name} принят в бункер.`
);

state.pendingNewcomer = null;
newcomerModal.hidden = true;

updateBunkerInterface();

showInformationModal(
"Новый обитатель",
`${definition.name} теперь живёт в бункере.`
);
}

function rejectPendingNewcomer() {
const definition =
state.pendingNewcomer;

if (!definition) {
return;
}

state.handledArrivals[definition.id] = true;

state.eventLog.push(
`${definition.name} не был принят в бункер.`
);

state.pendingNewcomer = null;
newcomerModal.hidden = true;

updateBunkerInterface();
}


/* =========================================================
ОТКРЫТИЕ И ПЕРЕЛИСТЫВАНИЕ ЖУРНАЛА
========================================================== */

function openJournal() {
showScreen("journal-screen");
renderJournalStoryPages();
}

function goToNextJournalPage() {
if (state.journalStage === "story") {
const eventExists =
rollDailyEvent();

if (eventExists) {
renderJournalEventPages();
} else {
renderJournalCharacterPages();
}

return;
}

if (state.journalStage === "event") {
renderJournalCharacterPages();
}
}

function closeJournal(force = false) {
if (
!force &&
state.journalStage !== "characters"
) {
return;
}

showScreen("bunker-screen");
updateBunkerInterface();
}


/* =========================================================
ЗАВЕРШЕНИЕ И ПЕРЕЗАПУСК
========================================================== */

function endGame(reason) {
scavengingActive = false;
changingDay = false;

cancelAnimationFrame(animationFrameId);
pressedKeys.clear();

newcomerModal.hidden = true;
informationModal.hidden = true;
dayTransitionScreen.hidden = true;

state.phase = "game-over";

gameOverReason.textContent = reason;

finalDayValue.textContent =
String(
state.phase === "scavenging"
? 0
: state.day
);

finalFoodValue.textContent =
String(state.totalCollectedFood);

finalWaterValue.textContent =
String(state.totalCollectedWater);

showScreen("game-over-screen");
}

function resetWholeGame() {
scavengingActive = false;
changingDay = false;

cancelAnimationFrame(animationFrameId);
pressedKeys.clear();

state = createInitialState();

newcomerModal.hidden = true;
informationModal.hidden = true;
dayTransitionScreen.hidden = true;

interactionHint.hidden = true;
enterBunkerButton.hidden = true;

updateResourceCounters();
updateBunkerInterface();
}

function startNewGame() {
resetWholeGame();
beginScavengingStage();
}


/* =========================================================
КЛАВИАТУРА
========================================================== */

window.addEventListener("keydown", (event) => {
const movementKeys = [
"KeyW",
"KeyA",
"KeyS",
"KeyD",
"ArrowUp",
"ArrowDown",
"ArrowLeft",
"ArrowRight"
];

if (movementKeys.includes(event.code)) {
event.preventDefault();
pressedKeys.add(event.code);
}

if (
event.code === "KeyE" &&
scavengingActive &&
playerInsideBunkerZone
) {
event.preventDefault();
enterBunker();
}
});

window.addEventListener("keyup", (event) => {
pressedKeys.delete(event.code);
});

window.addEventListener("blur", () => {
pressedKeys.clear();
});


/* =========================================================
ОБРАБОТЧИКИ КНОПОК
========================================================== */

startGameButton.addEventListener(
"click",
startNewGame
);

restartGameButton.addEventListener(
"click",
startNewGame
);

enterBunkerButton.addEventListener(
"click",
enterBunker
);

scavengingSoundButton.addEventListener(
"click",
toggleSound
);

bunkerSoundButton.addEventListener(
"click",
toggleSound
);

openJournalButton.addEventListener(
"click",
openJournal
);

journalNextPageButton.addEventListener(
"click",
goToNextJournalPage
);

closeJournalButton.addEventListener(
"click",
() => closeJournal(false)
);

nextDayButton.addEventListener(
"click",
beginNextDay
);

acceptNewcomerButton.addEventListener(
"click",
acceptPendingNewcomer
);

rejectNewcomerButton.addEventListener(
"click",
rejectPendingNewcomer
);

informationModalButton.addEventListener(
"click",
closeInformationModal
);


/* =========================================================
ПЕРВИЧНАЯ НАСТРОЙКА
========================================================== */

updateResourceCounters();
updateBunkerInterface();
drawScavengingScene();
showScreen("start-screen");
});