"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const byId = (id) => {
        const element = document.getElementById(id);
        if (!element) throw new Error(`Не найден элемент #${id}`);
        return element;
    };

    const screens = [...document.querySelectorAll(".screen")];

    const startGameButton = byId("start-game-button");
    const restartGameButton = byId("restart-game-button");

    const scavengingCanvas = byId("scavenging-canvas");
    const ctx = scavengingCanvas.getContext("2d");
    const scavengingTimerElement = byId("scavenging-timer");
    const scavengingFoodCount = byId("scavenging-food-count");
    const scavengingWaterCount = byId("scavenging-water-count");
    const scavengingSoundButton = byId("scavenging-sound-button");
    const interactionHint = byId("interaction-hint");
    const enterBunkerButton = byId("enter-bunker-button");
    const pickupNotification = byId("pickup-notification");

    const bunkerScreen = byId("bunker-screen");
    const bunkerBackground = bunkerScreen.querySelector(".bunker-background");
    const currentDayElement = byId("current-day");
    const bunkerFoodCount = byId("bunker-food-count");
    const bunkerWaterCount = byId("bunker-water-count");
    const bunkerSeedCount = byId("bunker-seed-count");
    const survivorCount = byId("survivor-count");
    const bunkerSoundButton = byId("bunker-sound-button");
    const mainCharacterImage = byId("main-character-image");
    const mainCharacterName = byId("main-character-name");
    const mainCharacterCondition = byId("main-character-condition");
    const mainCharacterAwayLabel = byId("main-character-away-label");
    const bunkerMainMessage = byId("bunker-main-message");
    const openJournalButton = byId("open-journal-button");
    const nextDayButton = byId("next-day-button");
    const nextDayLockMessage = byId("next-day-lock-message");
    const bunkerActions = byId("bunker-actions");

    let manualExpeditionButton = document.getElementById("manual-expedition-button");

    if (!manualExpeditionButton) {
        manualExpeditionButton = document.createElement("button");
        manualExpeditionButton.id = "manual-expedition-button";
        manualExpeditionButton.className = "game-button";
        manualExpeditionButton.type = "button";
        manualExpeditionButton.textContent = "Ручная вылазка";
        bunkerActions.insertBefore(manualExpeditionButton, nextDayButton);
    }

    const miniMapCanvas = byId("bunker-mini-map");
    const miniMapCtx = miniMapCanvas.getContext("2d");
    const bunkerRoomActors = byId("bunker-room-scene-actors");
    const roomHeroActor = byId("room-hero-actor");
    const roomHeroImage = byId("room-hero-image");
    const roomGuestActor = byId("room-guest-actor");
    const roomGuestImage = byId("room-guest-image");
    const roomGuestName = byId("room-guest-name");
    const roomSecondGuestActor = byId("room-second-guest-actor");
    const roomSecondGuestImage = byId("room-second-guest-image");
    const roomSecondGuestName = byId("room-second-guest-name");
    const roomTalkHint = byId("room-talk-hint");

    const roomMapCanvas = byId("room-map-canvas");
    const roomMapCtx = roomMapCanvas.getContext("2d");
    const roomMapEnterHint = byId("room-map-enter-hint");

    const questCanvas = byId("quest-canvas");
    const questCtx = questCanvas.getContext("2d");
    const questTitleElement = byId("quest-title");
    const questFoodCount = byId("quest-food-count");
    const questWaterCount = byId("quest-water-count");
    const questSoundButton = byId("quest-sound-button");
    const questGoalHint = byId("quest-goal-hint");
    const questPickupNotification = byId("quest-pickup-notification");

    const outsideCanvas = byId("outside-expedition-canvas");
    const outsideCtx = outsideCanvas.getContext("2d");
    const outsideTimerElement = byId("outside-expedition-timer");
    const outsideFoodCount = byId("outside-expedition-food-count");
    const outsideWaterCount = byId("outside-expedition-water-count");
    const outsideSeedCount = byId("outside-expedition-seed-count");
    const outsideSoundButton = byId("outside-expedition-sound-button");
    const outsideObjective = byId("outside-expedition-objective");
    const outsideInteractionHint = byId("outside-expedition-interaction-hint");
    const outsideReturnButton = byId("outside-expedition-return-button");
    const outsidePickupNotification = byId("outside-expedition-pickup-notification");

    const journalLeftContent = byId("journal-left-content");
    const journalRightContent = byId("journal-right-content");
    const journalNextPageButton = byId("journal-next-page-button");
    const closeJournalButton = byId("close-journal-button");
    const journalEventTemplate = byId("journal-event-template");
    const journalCharacterTemplate = byId("journal-character-template");

    const newcomerModal = byId("newcomer-modal");
    const newcomerImage = byId("newcomer-image");
    const newcomerName = byId("newcomer-name");
    const newcomerDescription = byId("newcomer-description");
    const acceptNewcomerButton = byId("accept-newcomer-button");
    const rejectNewcomerButton = byId("reject-newcomer-button");

    const questOfferModal = byId("quest-offer-modal");
    const questOfferTitle = byId("quest-offer-title");
    const questOfferDescription = byId("quest-offer-description");
    const acceptQuestButton = byId("accept-quest-button");
    const rejectQuestButton = byId("reject-quest-button");

    const informationModal = byId("information-modal");
    const informationModalTitle = byId("information-modal-title");
    const informationModalText = byId("information-modal-text");
    const informationModalButton = byId("information-modal-button");

    const outsideRecruitModal = byId("outside-recruit-modal");
    const outsideRecruitImage = byId("outside-recruit-image");
    const outsideRecruitName = byId("outside-recruit-name");
    const outsideRecruitDialogue = byId("outside-recruit-dialogue");
    const outsideRecruitDescription = byId("outside-recruit-description");
    const acceptOutsideRecruitButton = byId("accept-outside-recruit-button");
    const rejectOutsideRecruitButton = byId("reject-outside-recruit-button");

    const outsideReturnConfirmationModal = byId("outside-return-confirmation-modal");
    const confirmOutsideReturnButton = byId("confirm-outside-return-button");
    const cancelOutsideReturnButton = byId("cancel-outside-return-button");

    const gameOverReason = byId("game-over-reason");
    const finalDayValue = byId("final-day-value");
    const finalFoodValue = byId("final-food-value");
    const finalWaterValue = byId("final-water-value");
    const finalSeedValue = byId("final-seed-value");
    const dayTransitionScreen = byId("day-transition-screen");
    const transitionDayNumber = byId("transition-day-number");

    const backgroundMusic = byId("background-music");
    const arrivalSound = byId("arrival-sound");

    const CANVAS_WIDTH = scavengingCanvas.width;
    const CANVAS_HEIGHT = scavengingCanvas.height;
    const PLAYER_SIZE = 28;
    const PLAYER_SPEED = 260;
    const PLAYER_START = { x: 300, y: 250 };
    const SCAVENGING_DURATION = 60;

    const QUEST_CELL = 60;
    const QUEST_COLS = 15;
    const QUEST_ROWS = 9;
    const QUEST_OFFSET = 30;
    const QUEST_WALL = 8;
    const QUEST_PLAYER_SIZE = 26;
    const QUEST_PLAYER_SPEED = 235;

    const ROOM_PLAYER_SIZE = 26;
    const ROOM_PLAYER_SPEED = 230;

    const OUTSIDE_DURATION = 300;
    const OUTSIDE_CELL = 72;
    const OUTSIDE_COLS = 58;
    const OUTSIDE_ROWS = 40;
    const OUTSIDE_WALL = 10;
    const OUTSIDE_PLAYER_SIZE = 30;
    const OUTSIDE_PLAYER_SPEED = 285;
    const OUTSIDE_WORLD_WIDTH = OUTSIDE_COLS * OUTSIDE_CELL;
    const OUTSIDE_WORLD_HEIGHT = OUTSIDE_ROWS * OUTSIDE_CELL;
    const OUTSIDE_FOOD_COUNT = 42;
    const OUTSIDE_WATER_COUNT = 42;
    const OUTSIDE_SEED_COUNT = 8;

    const FOOD_COLOR = "#ffd11a";
    const WATER_COLOR = "#247cff";
    const PLAYER_COLOR = "#62d8ff";

    backgroundMusic.volume = 0.35;
    arrivalSound.volume = 0.8;

    const pressedKeys = new Set();
    let soundEnabled = true;
    let infoCallback = null;
    let changingDay = false;

    let scavengingActive = false;
    let scavengingFrame = null;
    let scavengingEndTime = 0;
    let scavengingPreviousTime = 0;
    let playerInBunkerZone = false;
    let pickupTimer = null;

    let roomMapActive = false;
    let roomMapFrame = null;
    let roomMapPreviousTime = 0;

    let questActive = false;
    let questFrame = null;
    let questPreviousTime = 0;
    let questPickupTimer = null;

    let outsideActive = false;
    let outsidePaused = false;
    let outsideFrame = null;
    let outsidePreviousTime = 0;
    let outsideEndTime = 0;
    let outsidePauseStarted = 0;
    let outsidePickupTimer = null;
    let outsideObjectiveTimer = null;
    let journalCharacterPageIndex = 0;

    const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
    const pick = (array) => array[rand(0, array.length - 1)];
    const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

    function shuffle(array) {
        const copy = [...array];
        for (let i = copy.length - 1; i > 0; i -= 1) {
            const j = rand(0, i);
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    }

    function intersects(a, b) {
        return a.x < b.x + b.width &&
            a.x + a.width > b.x &&
            a.y < b.y + b.height &&
            a.y + a.height > b.y;
    }

    function pointInRect(x, y, rect) {
        return x >= rect.x && x <= rect.x + rect.width &&
            y >= rect.y && y <= rect.y + rect.height;
    }

    function daysText(value) {
        const d100 = value % 100;
        const d10 = value % 10;
        if (d100 >= 11 && d100 <= 14) return `${value} дней`;
        if (d10 === 1) return `${value} день`;
        if (d10 >= 2 && d10 <= 4) return `${value} дня`;
        return `${value} дней`;
    }

    function showScreen(id) {
        screens.forEach((screen) => screen.classList.remove("screen-active"));
        byId(id).classList.add("screen-active");
    }

    function safePlay(audio) {
        if (!soundEnabled) return;
        const promise = audio.play();
        if (promise instanceof Promise) promise.catch(() => {});
    }

    function setSound(enabled) {
        soundEnabled = enabled;
        const icon = enabled ? "🔊" : "🔇";
        scavengingSoundButton.textContent = icon;
        bunkerSoundButton.textContent = icon;
        questSoundButton.textContent = icon;
        outsideSoundButton.textContent = icon;
        if (enabled) safePlay(backgroundMusic);
        else {
            backgroundMusic.pause();
            arrivalSound.pause();
        }
    }

    function showInfo(title, text, callback = null) {
        informationModalTitle.textContent = title;
        informationModalText.textContent = text;
        infoCallback = callback;
        informationModal.hidden = false;
    }

    function closeInfo() {
        informationModal.hidden = true;
        const callback = infoCallback;
        infoCallback = null;
        if (typeof callback === "function") callback();
    }

    function modalOpen() {
        return !informationModal.hidden ||
            !newcomerModal.hidden ||
            !questOfferModal.hidden ||
            !outsideRecruitModal.hidden ||
            !outsideReturnConfirmationModal.hidden;
    }

    function createCharacter(definition) {
        return {
            ...definition,
            alive: true,
            inBunker: true,
            daysWithoutFood: 0,
            daysWithoutWater: 0,
            hungerThreshold: rand(3, 5),
            thirstThreshold: rand(2, 4),
            tiredDays: 0,
            expeditionDaysRemaining: 0,
            expeditionTotalDays: 0,
            returnedToday: false,
            travellingWithHero: false,
            manualExpedition: false,
            deathReason: ""
        };
    }

    const CHARACTER_DEFINITIONS = {
        hero: {
            id: "hero",
            name: "Главный герой",
            description: "Первый обитатель бункера.",
            goodImage: "assets/hero-good.jpg",
            badImage: "assets/hero-bad.jpg",
            joinedDay: 1
        },
        vozduhan: {
            id: "vozduhan",
            name: "Воздухан",
            description: "Незнакомец утверждает, что знает безопасные пути по городу.",
            goodImage: "assets/vozduhan-good.jpg",
            badImage: "assets/vozduhan-bad.jpg",
            joinedDay: 5
        },
        nn1: {
            id: "nn1",
            name: "Нн1",
            description: "Она добралась до бункера одна и просит дать ей место.",
            goodImage: "assets/nn1-good.jpg",
            badImage: "assets/nn1-bad.jpg",
            joinedDay: 7
        },
        nn2: {
            id: "nn2",
            name: "Нн2",
            description: "Она говорит, что знает несколько заброшенных складов.",
            goodImage: "assets/nn2-good.jpg",
            badImage: "assets/nn2-bad.jpg",
            joinedDay: 10
        },
        obrygashka: {
            id: "obrygashka",
            name: "Обрыгашка",
            description: "Странная незнакомка, встреченная в глубине подземного комплекса. После принятия живёт в комнате Нн2.",
            goodImage: "assets/obrygashka-good.jpg",
            badImage: "assets/obrygashka-bad.jpg",
            joinedDay: null
        },
        frik: {
            id: "frik",
            name: "Фрик",
            description: "Незнакомка в необычной одежде, найденная на вылазке. После принятия живёт в комнате Нн1.",
            goodImage: "assets/frik-good.jpg",
            badImage: "assets/frik-bad.jpg",
            joinedDay: null
        }
    };

    const NEWCOMERS = [
        { day: 5, id: "vozduhan" },
        { day: 7, id: "nn1" },
        { day: 10, id: "nn2" }
    ];

    const ROOM_DEFINITIONS = {
        main: {
            id: "main",
            name: "Главная комната",
            background: "assets/bunker.jpg",
            guestIds: [],
            dialogues: {}
        },
        top: {
            id: "top",
            name: "Верхняя комната",
            background: "assets/bunker-room-top.jpg",
            guestIds: ["vozduhan"],
            dialogues: {
                vozduhan: "Привет. Коленьке было лень думать, поэтому изволь додумать, что происходило в этом разговоре сам."
            }
        },
        bottom: {
            id: "bottom",
            name: "Нижняя комната",
            background: "assets/bunker-room-bottom.jpg",
            guestIds: ["nn1", "frik"],
            dialogues: {
                nn1: "Воздухан же уже сказал, что Коле было лень придумывать фразы для разговора.",
                frik: "Ну привет. Я всё ещё не понимаю, почему это место выглядит уютнее поверхности."
            }
        },
        right: {
            id: "right",
            name: "Правая комната",
            background: "assets/bunker-room-right.jpg",
            guestIds: ["nn2", "obrygashka"],
            dialogues: {
                nn2: "Коле было лень думать.",
                obrygashka: "Спасибо, что не оставили меня там. Я постараюсь не занимать слишком много места."
            }
        }
    };

    const ROOM_AREAS = [
        { id: "main", label: "ГЛАВНАЯ", x: 55, y: 210, width: 260, height: 180, color: "#747474" },
        { id: null, label: "ПРОХОД", x: 290, y: 195, width: 390, height: 210, color: "#696969" },
        { id: "top", label: "ВЕРХ", x: 370, y: 40, width: 230, height: 180, color: "#797979" },
        { id: "bottom", label: "НИЗ", x: 370, y: 380, width: 230, height: 180, color: "#797979" },
        { id: "right", label: "ПРАВО", x: 655, y: 210, width: 250, height: 180, color: "#747474" }
    ];

    const ROOM_OBSTACLES = [
        { x: 95, y: 245, width: 72, height: 42, type: "crate" },
        { x: 210, y: 315, width: 62, height: 38, type: "table" },
        { x: 322, y: 225, width: 48, height: 50, type: "crate" },
        { x: 594, y: 325, width: 50, height: 46, type: "crate" },
        { x: 407, y: 82, width: 64, height: 38, type: "bench" },
        { x: 508, y: 145, width: 56, height: 42, type: "crate" },
        { x: 405, y: 425, width: 62, height: 42, type: "bed" },
        { x: 515, y: 490, width: 45, height: 38, type: "crate" },
        { x: 705, y: 245, width: 70, height: 42, type: "bed" },
        { x: 820, y: 315, width: 45, height: 42, type: "crate" }
    ];

    const ROOM_SPAWNS = {
        main: { x: 180, y: 285 },
        top: { x: 485, y: 170 },
        bottom: { x: 485, y: 405 },
        right: { x: 690, y: 290 }
    };

    const STORY_DATA = [
        ["Тишина над головой", "Сегодня наверху почти ничего не было слышно. Только один раз по потолку прошла слабая дрожь, будто где-то далеко обрушилась стена."],
        ["Старая карта", "На столе нашли старую карту района. Некоторые улицы уже не существуют, но несколько отмеченных складов могут пригодиться."],
        ["Шум в вентиляции", "Ночью по вентиляционной трубе что-то скреблось. Утром звук исчез, но открывать решётку никто не решился."],
        ["Сломанная лампа", "Одна из ламп несколько раз мигнула и погасла. Пришлось менять провод среди старых коробок."],
        ["Следы пыли", "Возле двери появились странные следы. Они были слишком маленькими для взрослого человека и слишком ровными для крысы."],
        ["Холодная ночь", "Температура в бункере неожиданно упала. Все старались держаться ближе к лампе."],
        ["Запах дыма", "Через вентиляцию ненадолго потянуло дымом. Возможно, на поверхности всё ещё продолжается пожар."],
        ["Старое радио", "Радиоприёмник поймал обрывок чужого голоса. Разобрать удалось только слова о дороге и красном знаке."],
        ["Шорох за дверью", "Кто-то долго ходил по коридору снаружи. Стук не последовал, а шаги постепенно стихли."],
        ["Пыльный ящик", "Под нижней полкой обнаружился ящик со старыми инструментами и проводами."],
        ["Разговор о прошлом", "Сегодня все вспоминали обычную жизнь до катастрофы. Простые вещи теперь кажутся невероятными."],
        ["Капли на трубе", "На одной из труб выступили капли. Заметной течи пока нет."],
        ["Неизвестный сигнал", "Радио несколько минут передавало повторяющийся короткий сигнал, а затем снова замолчало."],
        ["Потерянная фотография", "Между страницами справочника нашли чужую фотографию. Никто не знает изображённых на ней людей."],
        ["Скрип двери", "Главная дверь начала скрипеть сильнее обычного. Петли смазали и проверили замки."],
        ["Слабая надежда", "Вдалеке несколько раз прозвучал гудок. Возможно, где-то ещё работает генератор."],
        ["Грязный фильтр", "Воздушный фильтр оказался почти полностью забит пылью. Его очистка заняла половину дня."],
        ["Трещина в стене", "На стене появилась новая тонкая трещина. Пока она неопасна, но за ней придётся следить."],
        ["Ночная бессонница", "Почти никто не смог уснуть. Каждый небольшой звук казался началом новой беды."],
        ["Старый календарь", "На стене висит календарь из прежней жизни. Даты давно потеряли значение, но его никто не снимает."],
        ["Гул генератора", "Генератор работал неровно и несколько раз едва не заглох. После ремонта звук стал спокойнее."],
        ["Пустой коридор", "Дверь ненадолго приоткрыли. Снаружи было пусто, холодно и очень тихо."],
        ["Сон о солнце", "Кому-то приснился яркий солнечный день. После пробуждения свет лампы казался особенно тусклым."],
        ["Обломок вывески", "С прошлой вылазки сохранился обломок вывески. Он напоминает, что город когда-то был живым."],
        ["Запертый шкаф", "Один из шкафов никак не удаётся открыть. Замок заржавел, а ломать дверцу пока не хотят."],
        ["Слабый ветер", "Через вентиляцию прошёл прохладный поток воздуха. Внешний канал пока не завален."],
        ["Старые записи", "В ящике нашли инструкции прежних владельцев бункера. Несколько советов ещё можно прочитать."],
        ["Мелкий ремонт", "Сегодня укрепили полку и починили ножку стола. Даже маленький ремонт стал важным событием."],
        ["Далёкий удар", "Где-то далеко прогремел сильный удар. Пыль посыпалась с потолка, но стены выдержали."],
        ["Необычный свет", "Через смотровую щель на мгновение пробился странный оранжевый свет."],
        ["Ржавый ключ", "На полу нашли маленький ржавый ключ. Ни к одному замку он не подошёл."],
        ["Забытый рисунок", "На обратной стороне карты обнаружился детский рисунок дома. Его оставили на стене."],
        ["Сбой часов", "Часы остановились среди ночи. После замены батарейки они снова пошли."],
        ["Тяжёлый воздух", "Воздух казался особенно тяжёлым. Вентиляцию проверили дважды, но неисправности не нашли."],
        ["Звук самолёта", "Над бункером прошёл гул, похожий на далёкий самолёт."],
        ["След на двери", "На внешней стороне двери появилась длинная царапина. Вчера её точно не было."],
        ["Экономия света", "Решили на несколько часов выключать часть ламп. Ресурсы генератора не бесконечны."],
        ["Старая мелодия", "Радио неожиданно поймало несколько секунд старой песни, а потом снова остался шум."],
        ["Подземный стук", "Из-под пола трижды донёсся глухой стук. Ответного сигнала никто не подал."],
        ["Спокойный день", "Сегодня не произошло ничего опасного. Теперь это уже считается хорошей новостью."]
    ];

    const JOURNAL_STORIES = STORY_DATA.map(([title, text]) => ({ title, text }));

    const DAILY_EVENTS = [
        ["Вода в резервуаре", "За технической панелью обнаружился резервуар с питьевой водой.", [0, 0], [2, 5]],
        ["Забытые консервы", "В дальнем углу нашлась коробка с целыми банками.", [2, 5], [0, 0]],
        ["Посылка в вентиляции", "В шахте застрял плотно завёрнутый пакет.", [1, 3], [1, 3]],
        ["Скрытая полка", "За шкафом обнаружилась узкая ниша.", [1, 4], [0, 2]],
        ["Запас прежних жильцов", "Под столом находился аварийный запас.", [1, 3], [1, 3]],
        ["Чистый конденсат", "На холодной трубе собралось достаточно чистого конденсата.", [0, 0], [1, 4]],
        ["Сумка у двери", "За внешней дверью лежала старая сумка.", [1, 5], [0, 2]],
        ["Сигнал со склада", "Радиосигнал указал координаты маленького тайника.", [1, 4], [1, 4]],
        ["Аварийный шкафчик", "Заклинивший шкаф удалось открыть.", [2, 4], [1, 2]],
        ["Старая фляга", "В ящике с инструментами нашлась герметичная фляга.", [0, 0], [1, 3]],
        ["Тележка в коридоре", "В коридоре обнаружилась брошенная тележка.", [1, 3], [1, 3]],
        ["Подземный тайник", "Под одной из плит скрывалось небольшое отделение.", [2, 5], [0, 1]],
        ["Запечатанная коробка", "Старая коробка оказалась герметичной.", [1, 5], [0, 0]],
        ["Рабочий фильтр", "Запасной фильтр позволил очистить техническую воду.", [0, 0], [2, 5]],
        ["Рюкзак разведчика", "В пустом переходе нашли рюкзак с полезными вещами.", [1, 4], [1, 4]],
        ["Ниша за картой", "За настенной картой находился спрятанный отсек.", [1, 3], [1, 3]],
        ["Сухой паёк", "Среди оборудования сохранился армейский сухой паёк.", [2, 5], [0, 0]],
        ["Исправленный насос", "После ремонта насос выдал немного чистой воды.", [0, 0], [2, 5]],
        ["Соседний отсек", "Удалось открыть дверь в маленькое соседнее помещение.", [1, 4], [1, 4]],
        ["Аварийная капсула", "В стене обнаружилась аварийная капсула.", [2, 5], [2, 5]]
    ].map(([title, description, foodReward, waterReward]) => ({ title, description, foodReward, waterReward }));

    const BUNKER_QUESTS = [
        ["old-door", "Старая металлическая дверь", "За шкафом обнаружилась тяжёлая дверь. Стоит ли проверить, что или кто находится внутри?", "За дверью оказался старый технический коридор.", "Коридор привёл к складу прежних владельцев.", [2, 5], [1, 4], 5],
        ["ventilation", "Шахта вентиляции", "Решётка упала, открыв проход размером с человека. Стоит ли залезть внутрь?", "Вентиляционная система оказалась огромной и запутанной.", "В конце шахты нашёлся аварийный ящик.", [1, 4], [2, 5], 6],
        ["flooded", "Затопленный тоннель", "Под плитой слышна текущая вода. Возможно, там работает водоснабжение.", "Под бункером находился частично затопленный тоннель.", "Удалось найти резервуар с чистой водой.", [0, 2], [4, 8], 5],
        ["generator", "Запасная генераторная", "На старом плане отмечена вторая генераторная комната.", "Техническая секция состояла из узких коридоров.", "Внутри сохранились аварийные пайки.", [3, 6], [1, 3], 4],
        ["infirmary", "Медицинский отсек", "На стене удалось разобрать надпись «Медицинский блок».", "Путь проходил через служебные помещения.", "В шкафах сохранилась вода и немного еды.", [2, 4], [2, 5], 5],
        ["archive", "Подземный архив", "В документах упоминается архив под бункером.", "Архивные коридоры были заставлены шкафами.", "Среди документов нашлась карта тайника.", [3, 7], [2, 5], 6],
        ["metro", "Проход к метро", "За стеной слышен гул подземного тоннеля.", "Проход вывел к старой линии метро.", "Возле платформы нашлась сумка с припасами.", [2, 6], [2, 6], 7],
        ["pantry", "Забытая кладовая", "При простукивании стены обнаружилась пустота.", "За стеной находилась сеть складских коридоров.", "В дальней кладовой сохранились коробки.", [5, 9], [0, 3], 5],
        ["hatch", "Ремонтный люк", "В полу найден люк для технического персонала.", "Люк вёл в тесный ремонтный лабиринт.", "В ремонтной зоне нашёлся аварийный комплект.", [1, 5], [1, 5], 6],
        ["radio", "Радиоцентр", "Приёмник поймал сигнал из другой части комплекса.", "Путь к радиоцентру оказался запутанным.", "Рядом с передатчиком лежал запас оператора.", [2, 5], [2, 5], 4],
        ["cleaning", "Отсек очистки", "За герметичной дверью находится старый отсек очистки.", "Отсек был разделён множеством проходов.", "В шкафах обнаружилась чистая вода и пайки.", [2, 5], [4, 7], 5],
        ["shelter", "Соседнее убежище", "За дальней стеной обнаружен проход в другое убежище.", "Два убежища соединяла сеть коридоров.", "Соседнее убежище оказалось пустым, но запасы сохранились.", [4, 8], [4, 8], 8],
        ["pump", "Насосная станция", "Под полом периодически включается старый насос.", "Насосная находилась в глубине комплекса.", "Один из резервуаров содержал чистую воду.", [0, 3], [6, 10], 6],
        ["collapse", "Коридор за обвалом", "За осыпавшейся стеной появился неизвестный проход.", "За обвалом начинались жилые помещения.", "Следы привели к старому запасу продовольствия.", [5, 9], [1, 4], 5],
        ["cold", "Холодильный склад", "Одна из труб остаётся неожиданно холодной.", "Труба привела к холодильному блоку.", "Некоторые герметичные запасы были пригодны.", [6, 10], [2, 5], 7]
    ].map(([id, title, description, mazeDescription, completionText, foodReward, waterReward, supplyCount]) => ({
        id, title, description, mazeDescription, completionText, foodReward, waterReward, supplyCount
    }));

    function initialState() {
        return {
            phase: "menu",
            day: 1,
            food: 0,
            water: 0,
            totalCollectedFood: 0,
            totalCollectedWater: 0,
            characters: { hero: createCharacter(CHARACTER_DEFINITIONS.hero) },
            eventLog: ["Ты успел добраться до бункера."],
            journalReadToday: false,
            dailyStories: [],
            dailyEventRolled: false,
            currentDailyEvent: null,
            currentDailyEventResult: null,
            journalStage: "story",
            handledArrivals: {},
            pendingNewcomer: null,
            handledQuestDays: {},
            usedQuestIds: [],
            pendingQuestId: null,
            activeQuestId: null,
            currentBunkerRoom: "main",
            tomatoSeeds: 0,
            totalCollectedSeeds: 0,
            nextTomatoHarvestDay: null,
            tomatoSeedBatches: [],
            dailyNotices: [],
            outsideExpeditionCount: 0,
            outsideRecruitStatus: {
                obrygashka: "available",
                frik: "available"
            },
            pendingOutsideRecruitId: null
        };
    }

    let state = initialState();

    const apartmentRooms = [
        { x: 22, y: 22, width: 368, height: 338, color: "#7d6754" },
        { x: 410, y: 22, width: 410, height: 338, color: "#6e6258" },
        { x: 840, y: 22, width: 418, height: 338, color: "#746858" },
        { x: 22, y: 380, width: 368, height: 318, color: "#665b54" },
        { x: 410, y: 380, width: 410, height: 318, color: "#786b5d" },
        { x: 840, y: 380, width: 418, height: 318, color: "#605953" }
    ];

    const apartmentWalls = [
        { x: 0, y: 0, width: CANVAS_WIDTH, height: 22 },
        { x: 0, y: CANVAS_HEIGHT - 22, width: CANVAS_WIDTH, height: 22 },
        { x: 0, y: 0, width: 22, height: CANVAS_HEIGHT },
        { x: CANVAS_WIDTH - 22, y: 0, width: 22, height: CANVAS_HEIGHT },
        { x: 390, y: 22, width: 20, height: 190 },
        { x: 390, y: 302, width: 20, height: 418 },
        { x: 820, y: 22, width: 20, height: 235 },
        { x: 820, y: 347, width: 20, height: 373 },
        { x: 22, y: 360, width: 180, height: 20 },
        { x: 292, y: 360, width: 258, height: 20 },
        { x: 650, y: 360, width: 330, height: 20 },
        { x: 1070, y: 360, width: 188, height: 20 }
    ];

    const apartmentFurniture = [
        { x: 70, y: 70, width: 190, height: 65, type: "sofa" },
        { x: 75, y: 230, width: 120, height: 65, type: "cabinet" },
        { x: 255, y: 105, width: 70, height: 115, type: "table" },
        { x: 480, y: 70, width: 230, height: 70, type: "bed" },
        { x: 475, y: 235, width: 100, height: 70, type: "cabinet" },
        { x: 670, y: 215, width: 90, height: 80, type: "table" },
        { x: 900, y: 75, width: 125, height: 90, type: "table" },
        { x: 1090, y: 70, width: 105, height: 150, type: "cabinet" },
        { x: 920, y: 245, width: 205, height: 65, type: "sofa" },
        { x: 75, y: 445, width: 200, height: 70, type: "bed" },
        { x: 275, y: 560, width: 70, height: 90, type: "cabinet" },
        { x: 485, y: 455, width: 120, height: 90, type: "table" },
        { x: 670, y: 485, width: 95, height: 145, type: "cabinet" },
        { x: 895, y: 445, width: 130, height: 65, type: "table" }
    ];

    const bunkerZone = { x: 1100, y: 540, width: 118, height: 118 };
    const supplyPoints = [
        [42,170],[220,260],[320,55],[305,315],[435,170],[590,180],[735,55],[750,315],
        [860,190],[1035,190],[1190,265],[860,320],[45,405],[305,405],[45,620],[170,570],
        [435,410],[610,585],[770,405],[460,625],[860,560],[1040,410],[1050,650],[1220,410],
        [350,245],[440,325],[790,285],[990,335],[350,650],[785,660],[1000,590],[1180,490]
    ].map(([x, y]) => ({ x, y }));

    let player = { x: PLAYER_START.x, y: PLAYER_START.y, width: PLAYER_SIZE, height: PLAYER_SIZE };
    let supplies = [];

    let roomMapPlayer = { x: ROOM_SPAWNS.main.x, y: ROOM_SPAWNS.main.y, width: ROOM_PLAYER_SIZE, height: ROOM_PLAYER_SIZE };

    let questCells = [];
    let questWalls = [];
    let questSupplies = [];
    let questTemporaryFood = 0;
    let questTemporaryWater = 0;
    let questPlayer = { x: 47, y: 47, width: QUEST_PLAYER_SIZE, height: QUEST_PLAYER_SIZE };
    let questExit = { x: 0, y: 0, width: 34, height: 34 };

    let outsideCells = [];
    let outsideWalls = [];
    let outsideSupplies = [];
    let outsideNpcs = [];
    let outsideBigWater = null;
    let outsideReturnZone = { x: 18, y: 18, width: 42, height: 42 };
    let outsidePlayer = {
        x: OUTSIDE_CELL / 2 - OUTSIDE_PLAYER_SIZE / 2,
        y: OUTSIDE_CELL / 2 - OUTSIDE_PLAYER_SIZE / 2,
        width: OUTSIDE_PLAYER_SIZE,
        height: OUTSIDE_PLAYER_SIZE
    };
    let outsideCamera = { x: 0, y: 0 };
    let outsideTemporaryFood = 0;
    let outsideTemporaryWater = 0;
    let outsideTemporarySeeds = 0;
    let outsideFirstSeedHintShown = false;
    let outsideMinuteWarningShown = false;

    function updateResources() {
        scavengingFoodCount.textContent = String(state.food);
        scavengingWaterCount.textContent = String(state.water);
        bunkerFoodCount.textContent = String(state.food);
        bunkerWaterCount.textContent = String(state.water);
        bunkerSeedCount.textContent = String(state.tomatoSeeds);
    }

    function showPickup(text) {
        pickupNotification.textContent = text;
        pickupNotification.classList.add("pickup-notification-visible");
        clearTimeout(pickupTimer);
        pickupTimer = setTimeout(() => pickupNotification.classList.remove("pickup-notification-visible"), 900);
    }

    function createSupplies() {
        supplies = shuffle(supplyPoints).map((point, index) => ({
            id: `supply-${index}`,
            x: point.x,
            y: point.y,
            width: 22,
            height: 22,
            type: index % 2 === 0 ? "food" : "water",
            collected: false
        }));
    }

    function apartmentCollision(rectangle) {
        return [...apartmentWalls, ...apartmentFurniture].some((object) => intersects(rectangle, object));
    }

    function moveApartmentPlayer(dx, dy) {
        if (dx !== 0) {
            const next = { ...player, x: clamp(player.x + dx, 0, CANVAS_WIDTH - player.width) };
            if (!apartmentCollision(next)) player.x = next.x;
        }
        if (dy !== 0) {
            const next = { ...player, y: clamp(player.y + dy, 0, CANVAS_HEIGHT - player.height) };
            if (!apartmentCollision(next)) player.y = next.y;
        }
    }

    function movementDirection() {
        let x = 0;
        let y = 0;
        if (pressedKeys.has("KeyA") || pressedKeys.has("ArrowLeft")) x -= 1;
        if (pressedKeys.has("KeyD") || pressedKeys.has("ArrowRight")) x += 1;
        if (pressedKeys.has("KeyW") || pressedKeys.has("ArrowUp")) y -= 1;
        if (pressedKeys.has("KeyS") || pressedKeys.has("ArrowDown")) y += 1;
        if (x && y) {
            x *= Math.SQRT1_2;
            y *= Math.SQRT1_2;
        }
        return { x, y };
    }

    function collectApartmentSupplies() {
        supplies.forEach((supply) => {
            if (supply.collected || !intersects(player, supply)) return;
            supply.collected = true;
            if (supply.type === "food") {
                state.food += 1;
                state.totalCollectedFood += 1;
                showPickup("+1 еда");
            } else {
                state.water += 1;
                state.totalCollectedWater += 1;
                showPickup("+1 вода");
            }
            updateResources();
        });
    }

    function drawApartment() {
        ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
        ctx.fillStyle = "#3c352f";
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        apartmentRooms.forEach((room) => {
            ctx.fillStyle = room.color;
            ctx.fillRect(room.x, room.y, room.width, room.height);
            ctx.strokeStyle = "rgba(0,0,0,.13)";
            ctx.lineWidth = 1;
            for (let x = room.x; x < room.x + room.width; x += 42) {
                ctx.beginPath(); ctx.moveTo(x, room.y); ctx.lineTo(x, room.y + room.height); ctx.stroke();
            }
            for (let y = room.y; y < room.y + room.height; y += 42) {
                ctx.beginPath(); ctx.moveTo(room.x, y); ctx.lineTo(room.x + room.width, y); ctx.stroke();
            }
        });

        ctx.save();
        ctx.shadowColor = "rgba(255,255,255,.8)";
        ctx.shadowBlur = playerInBunkerZone ? 30 : 15;
        ctx.fillStyle = playerInBunkerZone ? "rgba(255,255,255,.95)" : "rgba(255,255,255,.72)";
        ctx.fillRect(bunkerZone.x, bunkerZone.y, bunkerZone.width, bunkerZone.height);
        ctx.restore();
        ctx.strokeStyle = "#242424";
        ctx.lineWidth = 7;
        ctx.strokeRect(bunkerZone.x, bunkerZone.y, bunkerZone.width, bunkerZone.height);
        ctx.beginPath();
        ctx.arc(bunkerZone.x + bunkerZone.width / 2, bunkerZone.y + bunkerZone.height / 2, 27, 0, Math.PI * 2);
        ctx.strokeStyle = "#353535";
        ctx.lineWidth = 6;
        ctx.stroke();
        ctx.fillStyle = "#1d1d1d";
        ctx.font = "bold 15px Arial";
        ctx.textAlign = "center";
        ctx.fillText("БУНКЕР", bunkerZone.x + bunkerZone.width / 2, bunkerZone.y + 20);

        const furnitureColors = { sofa: "#3e5361", cabinet: "#4e3428", table: "#5c4434", bed: "#4b5b52" };
        apartmentFurniture.forEach((item) => {
            ctx.fillStyle = furnitureColors[item.type] || "#4a4038";
            ctx.fillRect(item.x, item.y, item.width, item.height);
            ctx.strokeStyle = "#1d1916";
            ctx.lineWidth = 4;
            ctx.strokeRect(item.x, item.y, item.width, item.height);
            ctx.strokeStyle = "rgba(255,255,255,.15)";
            ctx.lineWidth = 2;
            ctx.strokeRect(item.x + 7, item.y + 7, Math.max(1, item.width - 14), Math.max(1, item.height - 14));
        });

        apartmentWalls.forEach((wall) => {
            ctx.fillStyle = "#241f1b";
            ctx.fillRect(wall.x, wall.y, wall.width, wall.height);
            ctx.strokeStyle = "#51463e";
            ctx.lineWidth = 3;
            ctx.strokeRect(wall.x, wall.y, wall.width, wall.height);
        });

        supplies.forEach((supply) => {
            if (supply.collected) return;
            ctx.save();
            ctx.shadowColor = supply.type === "food" ? "rgba(255,209,26,.8)" : "rgba(36,124,255,.8)";
            ctx.shadowBlur = 12;
            ctx.fillStyle = supply.type === "food" ? FOOD_COLOR : WATER_COLOR;
            ctx.fillRect(supply.x, supply.y, supply.width, supply.height);
            ctx.restore();
            ctx.strokeStyle = "#111";
            ctx.lineWidth = 3;
            ctx.strokeRect(supply.x, supply.y, supply.width, supply.height);
        });

        ctx.save();
        ctx.shadowColor = "rgba(98,216,255,.9)";
        ctx.shadowBlur = 16;
        ctx.fillStyle = PLAYER_COLOR;
        ctx.fillRect(player.x, player.y, player.width, player.height);
        ctx.restore();
        ctx.strokeStyle = "#082b38";
        ctx.lineWidth = 4;
        ctx.strokeRect(player.x, player.y, player.width, player.height);
    }

    function scavengingLoop(time) {
        if (!scavengingActive) return;
        if (!scavengingPreviousTime) scavengingPreviousTime = time;
        const dt = Math.min((time - scavengingPreviousTime) / 1000, 0.05);
        scavengingPreviousTime = time;
        const remaining = scavengingEndTime - time;
        scavengingTimerElement.textContent = String(Math.max(0, Math.ceil(remaining / 1000)));

        const direction = movementDirection();
        moveApartmentPlayer(direction.x * PLAYER_SPEED * dt, direction.y * PLAYER_SPEED * dt);
        collectApartmentSupplies();
        playerInBunkerZone = intersects(player, bunkerZone);
        interactionHint.hidden = !playerInBunkerZone;
        enterBunkerButton.hidden = !playerInBunkerZone;
        drawApartment();

        if (remaining <= 0) {
            scavengingActive = false;
            endGame("Ты не успел войти в бункер за 60 секунд.");
            return;
        }
        scavengingFrame = requestAnimationFrame(scavengingLoop);
    }

    function beginScavenging() {
        state.phase = "scavenging";
        scavengingActive = true;
        player = { x: PLAYER_START.x, y: PLAYER_START.y, width: PLAYER_SIZE, height: PLAYER_SIZE };
        pressedKeys.clear();
        createSupplies();
        scavengingPreviousTime = 0;
        scavengingEndTime = performance.now() + SCAVENGING_DURATION * 1000;
        scavengingTimerElement.textContent = String(SCAVENGING_DURATION);
        interactionHint.hidden = true;
        enterBunkerButton.hidden = true;
        updateResources();
        showScreen("scavenging-screen");
        safePlay(backgroundMusic);
        cancelAnimationFrame(scavengingFrame);
        scavengingFrame = requestAnimationFrame(scavengingLoop);
    }

    function enterBunker() {
        if (!scavengingActive || !playerInBunkerZone) return;
        scavengingActive = false;
        cancelAnimationFrame(scavengingFrame);
        pressedKeys.clear();
        state.phase = "bunker";
        state.day = 1;
        state.currentBunkerRoom = "main";
        state.journalReadToday = false;
        state.eventLog = [`Ты успел попасть в бункер. Еда: ${state.food}, вода: ${state.water}.`];
        showScreen("bunker-screen");
        updateBunkerInterface();
    }

    function hunger(character) { return character.daysWithoutFood >= character.hungerThreshold; }
    function starvation(character) { return character.daysWithoutFood >= character.hungerThreshold + 2; }
    function thirst(character) { return character.daysWithoutWater >= character.thirstThreshold; }
    function dehydration(character) { return character.daysWithoutWater >= character.thirstThreshold + 2; }
    function severe(character) { return starvation(character) || dehydration(character); }
    function characterImage(character) { return severe(character) ? character.badImage : character.goodImage; }
    function characterById(id) { return state.characters[id] || null; }
    function livingCharacters() { return Object.values(state.characters).filter((character) => character.alive); }
    function insideCharacters() { return livingCharacters().filter((character) => character.inBunker); }

    function statuses(character) {
        if (!character.alive) return [`Мёртв: ${character.deathReason}`];
        const result = [];
        if (!character.inBunker) result.push(`На вылазке: осталось ${daysText(character.expeditionDaysRemaining)}`);
        if (starvation(character)) result.push("Голодание");
        else if (hunger(character)) result.push("Голод");
        if (dehydration(character)) result.push("Обезвоживание");
        else if (thirst(character)) result.push("Жажда");
        if (character.tiredDays > 0) result.push(`Усталость: ещё ${daysText(character.tiredDays)}`);
        if (!result.length) result.push("Всё хорошо");
        return result;
    }

    function displayedCharacter() {
        const hero = characterById("hero");
        if (hero?.alive && hero.inBunker) return hero;
        return insideCharacters()[0] || livingCharacters()[0] || null;
    }

    function currentRoom() {
        return ROOM_DEFINITIONS[state.currentBunkerRoom] || ROOM_DEFINITIONS.main;
    }

    function roomGuests(roomId) {
        const definition = ROOM_DEFINITIONS[roomId];
        if (!definition?.guestIds?.length) return [];
        return definition.guestIds
            .map((id) => characterById(id))
            .filter((character) => character?.alive && character.inBunker);
    }

    function roomArea(id) {
        return ROOM_AREAS.find((area) => area.id === id) || ROOM_AREAS[0];
    }

    function drawMiniMap() {
        miniMapCtx.clearRect(0, 0, miniMapCanvas.width, miniMapCanvas.height);
        miniMapCtx.fillStyle = "#5c0707";
        miniMapCtx.fillRect(0, 0, miniMapCanvas.width, miniMapCanvas.height);
        const scale = 0.24;
        const ox = -3;
        const oy = 10;
        ROOM_AREAS.forEach((area) => {
            const x = area.x * scale + ox;
            const y = area.y * scale + oy;
            const width = area.width * scale;
            const height = area.height * scale;
            miniMapCtx.fillStyle = area.color;
            miniMapCtx.fillRect(x, y, width, height);
            miniMapCtx.strokeStyle = "#171717";
            miniMapCtx.lineWidth = 2;
            miniMapCtx.strokeRect(x, y, width, height);
            miniMapCtx.strokeStyle = "rgba(255,255,255,.07)";
            miniMapCtx.lineWidth = 1;
            for (let gx = x; gx < x + width; gx += 12) {
                miniMapCtx.beginPath(); miniMapCtx.moveTo(gx, y); miniMapCtx.lineTo(gx, y + height); miniMapCtx.stroke();
            }
            for (let gy = y; gy < y + height; gy += 12) {
                miniMapCtx.beginPath(); miniMapCtx.moveTo(x, gy); miniMapCtx.lineTo(x + width, gy); miniMapCtx.stroke();
            }
        });
        const area = roomArea(state.currentBunkerRoom);
        const markerX = (area.x + area.width / 2) * scale + ox - 7;
        const markerY = (area.y + area.height / 2) * scale + oy - 7;
        miniMapCtx.save();
        miniMapCtx.shadowColor = "rgba(88,200,255,.95)";
        miniMapCtx.shadowBlur = 10;
        miniMapCtx.fillStyle = "#58c8ff";
        miniMapCtx.fillRect(markerX, markerY, 14, 14);
        miniMapCtx.restore();
        miniMapCtx.strokeStyle = "#103247";
        miniMapCtx.lineWidth = 2;
        miniMapCtx.strokeRect(markerX, markerY, 14, 14);
    }

    function applyRoomScene() {
        const room = currentRoom();
        bunkerScreen.classList.remove("bunker-room-top", "bunker-room-bottom", "bunker-room-right", "room-variant");
        bunkerBackground.style.backgroundImage = `linear-gradient(90deg,rgba(5,6,6,.72),rgba(5,6,6,.12) 42%,rgba(5,6,6,.36)),linear-gradient(180deg,rgba(0,0,0,.24),rgba(0,0,0,.38)),url("${room.background}")`;
        drawMiniMap();

        roomGuestActor.hidden = true;
        roomSecondGuestActor.hidden = true;
        roomTalkHint.hidden = true;

        if (state.currentBunkerRoom === "main") {
            bunkerRoomActors.hidden = true;
            return;
        }

        bunkerScreen.classList.add("room-variant", `bunker-room-${state.currentBunkerRoom}`);
        bunkerRoomActors.hidden = false;

        const hero = characterById("hero");
        roomHeroActor.hidden = !(hero?.alive && hero.inBunker);
        if (!roomHeroActor.hidden) {
            roomHeroImage.src = characterImage(hero);
            roomHeroImage.alt = hero.name;
        }

        const guests = roomGuests(state.currentBunkerRoom);
        const firstGuest = guests[0] || null;
        const secondGuest = guests[1] || null;

        if (firstGuest) {
            roomGuestActor.hidden = false;
            roomGuestImage.src = characterImage(firstGuest);
            roomGuestImage.alt = firstGuest.name;
            roomGuestName.textContent = firstGuest.name;
        }

        if (secondGuest) {
            roomSecondGuestActor.hidden = false;
            roomSecondGuestImage.src = characterImage(secondGuest);
            roomSecondGuestImage.alt = secondGuest.name;
            roomSecondGuestName.textContent = secondGuest.name;
        }

        roomTalkHint.hidden = guests.length === 0;
    }

    function updateNextDayButton() {
        nextDayButton.disabled = !state.journalReadToday;
        nextDayLockMessage.hidden = state.journalReadToday;
    }

    function updateBunkerInterface() {
        updateResources();
        currentDayElement.textContent = String(state.day);
        survivorCount.textContent = String(livingCharacters().length);
        const character = displayedCharacter();
        if (character) {
            mainCharacterImage.src = characterImage(character);
            mainCharacterImage.alt = character.name;
            mainCharacterName.textContent = character.name;
            mainCharacterCondition.textContent = statuses(character).join(" · ");
            mainCharacterAwayLabel.hidden = character.inBunker;
            if (!character.inBunker) mainCharacterAwayLabel.textContent = `На вылазке: ${daysText(character.expeditionDaysRemaining)}`;
        }
        const hero = characterById("hero");
        manualExpeditionButton.disabled =
            state.phase !== "bunker" ||
            !hero?.alive ||
            !hero.inBunker ||
            modalOpen();

        bunkerMainMessage.textContent =
            state.eventLog[state.eventLog.length - 1] ||
            "Сегодня ничего не произошло.";

        updateNextDayButton();
        applyRoomScene();
        if (state.currentBunkerRoom !== "main") {
            const guests = roomGuests(state.currentBunkerRoom);
            const names = guests.map((character) => character.name).join(" и ");
            bunkerMainMessage.textContent = guests.length
                ? `${currentRoom().name}. Здесь ${guests.length === 1 ? "находится" : "находятся"} ${names}. Нажми R, чтобы поговорить, или E, чтобы открыть карту.`
                : `${currentRoom().name}. Сейчас эта комната пуста. Нажми E, чтобы открыть карту.`;
        }
    }

    function talkInRoom() {
        if (state.phase !== "bunker" || state.currentBunkerRoom === "main") return;
        const guests = roomGuests(state.currentBunkerRoom);
        if (!guests.length) {
            showInfo("Комната пуста", "Сейчас здесь не с кем разговаривать.");
            return;
        }
        const room = currentRoom();
        const text = guests
            .map((guest) => `${guest.name}: ${room.dialogues[guest.id] || "Сегодня мне нечего добавить."}`)
            .join("\n\n");
        showInfo(room.name, text);
    }

    function roomMapCenter(rectangle = roomMapPlayer) {
        return { x: rectangle.x + rectangle.width / 2, y: rectangle.y + rectangle.height / 2 };
    }

    function roomMapAllowed(rectangle) {
        const center = roomMapCenter(rectangle);
        const onFloor = ROOM_AREAS.some((area) => pointInRect(center.x, center.y, area));
        const hitsObstacle = ROOM_OBSTACLES.some((obstacle) => intersects(rectangle, obstacle));
        return onFloor && !hitsObstacle;
    }

    function moveRoomMap(dx, dy) {
        if (dx) {
            const next = { ...roomMapPlayer, x: clamp(roomMapPlayer.x + dx, 0, roomMapCanvas.width - roomMapPlayer.width) };
            if (roomMapAllowed(next)) roomMapPlayer.x = next.x;
        }
        if (dy) {
            const next = { ...roomMapPlayer, y: clamp(roomMapPlayer.y + dy, 0, roomMapCanvas.height - roomMapPlayer.height) };
            if (roomMapAllowed(next)) roomMapPlayer.y = next.y;
        }
    }

    function roomUnderPlayer() {
        const center = roomMapCenter();
        const area = ROOM_AREAS.find((item) => item.id && pointInRect(center.x, center.y, item));
        return area?.id || null;
    }

    function drawRoomMap() {
        roomMapCtx.clearRect(0, 0, roomMapCanvas.width, roomMapCanvas.height);
        roomMapCtx.fillStyle = "#6f0000";
        roomMapCtx.fillRect(0, 0, roomMapCanvas.width, roomMapCanvas.height);
        ROOM_AREAS.forEach((area) => {
            roomMapCtx.fillStyle = area.color;
            roomMapCtx.fillRect(area.x, area.y, area.width, area.height);
            roomMapCtx.strokeStyle = "#242424";
            roomMapCtx.lineWidth = 5;
            roomMapCtx.strokeRect(area.x, area.y, area.width, area.height);
            roomMapCtx.strokeStyle = "rgba(255,255,255,.06)";
            roomMapCtx.lineWidth = 1;
            for (let x = area.x; x < area.x + area.width; x += 24) {
                roomMapCtx.beginPath(); roomMapCtx.moveTo(x, area.y); roomMapCtx.lineTo(x, area.y + area.height); roomMapCtx.stroke();
            }
            for (let y = area.y; y < area.y + area.height; y += 24) {
                roomMapCtx.beginPath(); roomMapCtx.moveTo(area.x, y); roomMapCtx.lineTo(area.x + area.width, y); roomMapCtx.stroke();
            }
            roomMapCtx.fillStyle = "rgba(0,0,0,.48)";
            roomMapCtx.font = "bold 18px Arial";
            roomMapCtx.textAlign = "center";
            roomMapCtx.fillText(area.label, area.x + area.width / 2, area.y + area.height / 2 + 6);
        });
        const colors = { crate: "#4f3a2b", table: "#5c4434", bench: "#3f4c4b", bed: "#425153" };
        ROOM_OBSTACLES.forEach((obstacle) => {
            roomMapCtx.fillStyle = colors[obstacle.type] || "#4a4038";
            roomMapCtx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
            roomMapCtx.strokeStyle = "#1d1916";
            roomMapCtx.lineWidth = 3;
            roomMapCtx.strokeRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
        });
        roomMapCtx.save();
        roomMapCtx.shadowColor = "rgba(84,186,255,.95)";
        roomMapCtx.shadowBlur = 16;
        roomMapCtx.fillStyle = "#54baff";
        roomMapCtx.fillRect(roomMapPlayer.x, roomMapPlayer.y, roomMapPlayer.width, roomMapPlayer.height);
        roomMapCtx.restore();
        roomMapCtx.strokeStyle = "#12384b";
        roomMapCtx.lineWidth = 3;
        roomMapCtx.strokeRect(roomMapPlayer.x, roomMapPlayer.y, roomMapPlayer.width, roomMapPlayer.height);
        const roomId = roomUnderPlayer();
        roomMapEnterHint.hidden = !roomId;
        if (roomId) roomMapEnterHint.innerHTML = `Нажми <strong>E</strong>, чтобы войти: ${ROOM_DEFINITIONS[roomId].name}`;
    }

    function roomMapLoop(time) {
        if (!roomMapActive) return;
        if (!roomMapPreviousTime) roomMapPreviousTime = time;
        const dt = Math.min((time - roomMapPreviousTime) / 1000, 0.05);
        roomMapPreviousTime = time;
        const direction = movementDirection();
        moveRoomMap(direction.x * ROOM_PLAYER_SPEED * dt, direction.y * ROOM_PLAYER_SPEED * dt);
        drawRoomMap();
        roomMapFrame = requestAnimationFrame(roomMapLoop);
    }

    function openRoomMap() {
        if (state.phase !== "bunker" || modalOpen()) return;
        state.phase = "room-map";
        roomMapActive = true;
        roomMapPreviousTime = 0;
        const spawn = ROOM_SPAWNS[state.currentBunkerRoom] || ROOM_SPAWNS.main;
        roomMapPlayer = { x: spawn.x, y: spawn.y, width: ROOM_PLAYER_SIZE, height: ROOM_PLAYER_SIZE };
        pressedKeys.clear();
        showScreen("room-map-screen");
        drawRoomMap();
        cancelAnimationFrame(roomMapFrame);
        roomMapFrame = requestAnimationFrame(roomMapLoop);
    }

    function closeRoomMap() {
        roomMapActive = false;
        cancelAnimationFrame(roomMapFrame);
        pressedKeys.clear();
        state.phase = "bunker";
        showScreen("bunker-screen");
        updateBunkerInterface();
    }

    function enterRoomFromMap() {
        const roomId = roomUnderPlayer();
        if (!roomId) return;
        state.currentBunkerRoom = roomId;
        closeRoomMap();
    }

    function prepareStories() {
        if (state.dailyStories.length < 2) state.dailyStories = shuffle(JOURNAL_STORIES).slice(0, 2);
    }

    function storyPage(story, page) {
        const container = document.createElement("div");
        container.className = "journal-story";
        container.innerHTML = `
            <p class="journal-section-label">День ${state.day} · Страница ${page}</p>
            <h2></h2>
            <p class="journal-story-text"></p>
            <div class="journal-daily-notices"></div>
            <div class="journal-resource-summary">
                <p>Еда: <strong>${state.food}</strong></p>
                <p>Вода: <strong>${state.water}</strong></p>
                <p>Семена: <strong>${state.tomatoSeeds}</strong></p>
                <p>Выживших: <strong>${livingCharacters().length}</strong></p>
            </div>`;
        container.querySelector("h2").textContent = story.title;
        container.querySelector(".journal-story-text").textContent = story.text;

        const notices = container.querySelector(".journal-daily-notices");
        if (page === 1 && state.dailyNotices.length) {
            const heading = document.createElement("h3");
            heading.textContent = "Записи за сегодняшний день";
            notices.append(heading);
            const list = document.createElement("ul");
            state.dailyNotices.forEach((notice) => {
                const item = document.createElement("li");
                item.textContent = notice;
                list.append(item);
            });
            notices.append(list);
        } else {
            notices.remove();
        }

        return container;
    }

    function renderStoryPages() {
        state.journalStage = "story";
        prepareStories();
        journalLeftContent.replaceChildren(storyPage(state.dailyStories[0], 1));
        journalRightContent.replaceChildren(storyPage(state.dailyStories[1], 2));
        journalNextPageButton.hidden = false;
        closeJournalButton.hidden = true;
    }

    function resolveDailyEvent(event) {
        const food = event.foodReward[1] ? rand(event.foodReward[0], event.foodReward[1]) : 0;
        const water = event.waterReward[1] ? rand(event.waterReward[0], event.waterReward[1]) : 0;
        state.food += food;
        state.water += water;
        state.totalCollectedFood += food;
        state.totalCollectedWater += water;
        const rewards = [];
        if (food) rewards.push(`еда +${food}`);
        if (water) rewards.push(`вода +${water}`);
        const resultText = rewards.length ? `Получено: ${rewards.join(", ")}.` : "Полезных припасов найти не удалось.";
        state.currentDailyEventResult = { food, water, resultText };
        state.eventLog.push(`${event.title}. ${resultText}`);
        updateResources();
    }

    function rollDailyEvent() {
        if (state.dailyEventRolled) return Boolean(state.currentDailyEvent);
        state.dailyEventRolled = true;
        if (Math.random() >= 0.25) return false;
        state.currentDailyEvent = pick(DAILY_EVENTS);
        resolveDailyEvent(state.currentDailyEvent);
        return true;
    }

    function renderEventPages() {
        state.journalStage = "event";
        journalLeftContent.replaceChildren();
        journalRightContent.replaceChildren();
        const fragment = journalEventTemplate.content.cloneNode(true);
        fragment.querySelector(".journal-event-title").textContent = state.currentDailyEvent.title;
        fragment.querySelector(".journal-event-description").textContent = state.currentDailyEvent.description;
        journalLeftContent.append(fragment);
        const result = document.createElement("div");
        result.className = "journal-event journal-event-result-page";
        result.innerHTML = `
            <p class="journal-section-label">Результат</p>
            <h2>Найденные припасы</h2>
            <p></p>
            <div class="journal-resource-summary">
                <p>Всего еды: <strong>${state.food}</strong></p>
                <p>Всего воды: <strong>${state.water}</strong></p>
            </div>`;
        result.querySelector("p:not(.journal-section-label)").textContent = state.currentDailyEventResult.resultText;
        journalRightContent.append(result);
        journalNextPageButton.hidden = false;
        closeJournalButton.hidden = true;
    }

    function characterCard(character) {
        const fragment = journalCharacterTemplate.content.cloneNode(true);
        const card = fragment.querySelector(".journal-character-card");
        card.querySelector(".journal-character-image").src = characterImage(character);
        card.querySelector(".journal-character-image").alt = character.name;
        card.querySelector(".journal-character-name").textContent = character.name;
        card.querySelector(".journal-character-location").textContent = character.inBunker
            ? "В бункере"
            : `На вылазке: ${daysText(character.expeditionDaysRemaining)}`;

        const statusList = document.createElement("ul");
        statuses(character).forEach((status) => {
            const li = document.createElement("li");
            li.textContent = status;
            statusList.append(li);
        });
        card.querySelector(".journal-character-statuses").replaceChildren(statusList);
        card.querySelector(".character-food-value").textContent = String(state.food);
        card.querySelector(".character-water-value").textContent = String(state.water);

        const feed = card.querySelector(".feed-button");
        const drink = card.querySelector(".drink-button");
        const expedition = card.querySelector(".expedition-button");
        const expeditionHint = card.querySelector(".expedition-hint");

        feed.disabled = !character.inBunker || state.food <= 0;
        drink.disabled = !character.inBunker || state.water <= 0;
        expedition.disabled = character.id === "hero"
            ? !character.alive || !character.inBunker
            : !character.alive ||
                !character.inBunker ||
                character.tiredDays > 0 ||
                severe(character);

        expeditionHint.textContent = character.id === "hero"
            ? "Ручная вылазка: до 5 минут"
            : "Обычная вылазка: 3–6 дней";

        feed.addEventListener("click", () => feedCharacter(character.id));
        drink.addEventListener("click", () => waterCharacter(character.id));
        expedition.addEventListener("click", () => sendExpedition(character.id));
        return fragment;
    }

    function pageHeading(text) {
        const div = document.createElement("div");
        div.className = "journal-character-page-heading";
        div.innerHTML = `<p class="journal-section-label">День ${state.day}</p><h2></h2>`;
        div.querySelector("h2").textContent = text;
        return div;
    }

    function renderCharacterPages(pageIndex = 0) {
        state.journalStage = "characters";
        state.journalReadToday = true;

        const characters = livingCharacters();
        const pageSize = 4;
        const pageCount = Math.max(1, Math.ceil(characters.length / pageSize));
        journalCharacterPageIndex = clamp(pageIndex, 0, pageCount - 1);
        const startIndex = journalCharacterPageIndex * pageSize;
        const visibleCharacters = characters.slice(startIndex, startIndex + pageSize);

        journalLeftContent.replaceChildren(pageHeading(
            journalCharacterPageIndex === 0
                ? "Обитатели бункера"
                : `Обитатели бункера · ${journalCharacterPageIndex + 1}`
        ));
        journalRightContent.replaceChildren(pageHeading(
            pageCount > 1
                ? `Страница ${journalCharacterPageIndex + 1} из ${pageCount}`
                : "Общие запасы"
        ));

        visibleCharacters.slice(0, 2).forEach((character) => {
            journalLeftContent.append(characterCard(character));
        });
        visibleCharacters.slice(2, 4).forEach((character) => {
            journalRightContent.append(characterCard(character));
        });

        if (visibleCharacters.length <= 2) {
            const summary = document.createElement("div");
            summary.className = "journal-resource-summary journal-large-summary";
            summary.innerHTML = `
                <p>Еда: <strong>${state.food}</strong></p>
                <p>Вода: <strong>${state.water}</strong></p>
                <p>Семена: <strong>${state.tomatoSeeds}</strong></p>
                <p>День: <strong>${state.day}</strong></p>
                <p>Выживших: <strong>${characters.length}</strong></p>`;
            journalRightContent.append(summary);
        }

        const hasNextRosterPage = journalCharacterPageIndex < pageCount - 1;
        journalNextPageButton.hidden = !hasNextRosterPage;
        closeJournalButton.hidden = hasNextRosterPage;
        updateNextDayButton();
    }

    function openJournal() {
        if (state.phase !== "bunker" || modalOpen()) return;
        state.phase = "journal";
        journalCharacterPageIndex = 0;
        showScreen("journal-screen");
        renderStoryPages();
    }

    function nextJournalPage() {
        if (state.journalStage === "story") {
            if (rollDailyEvent()) renderEventPages();
            else renderCharacterPages(0);
        } else if (state.journalStage === "event") {
            renderCharacterPages(0);
        } else if (state.journalStage === "characters") {
            renderCharacterPages(journalCharacterPageIndex + 1);
        }
    }

    function closeJournal(force = false) {
        if (!force && state.journalStage !== "characters") return;
        state.phase = "bunker";
        showScreen("bunker-screen");
        updateBunkerInterface();
    }

    function feedCharacter(id) {
        const character = characterById(id);
        if (!character?.alive || !character.inBunker) return;
        if (state.food <= 0) return showInfo("Нет еды", "В бункере не осталось еды.");
        state.food -= 1;
        character.daysWithoutFood = 0;
        character.hungerThreshold = rand(3, 5);
        state.eventLog.push(`${character.name} получил порцию еды.`);
        updateBunkerInterface();
        renderCharacterPages();
    }

    function waterCharacter(id) {
        const character = characterById(id);
        if (!character?.alive || !character.inBunker) return;
        if (state.water <= 0) return showInfo("Нет воды", "В бункере не осталось воды.");
        state.water -= 1;
        character.daysWithoutWater = 0;
        character.thirstThreshold = rand(2, 4);
        state.eventLog.push(`${character.name} получил порцию воды.`);
        updateBunkerInterface();
        renderCharacterPages();
    }

    function sendExpedition(id) {
        const character = characterById(id);

        if (!character?.alive || !character.inBunker) {
            showInfo(
                "Вылазка недоступна",
                "Главный герой сейчас не находится в бункере."
            );
            return;
        }

        if (character.id === "hero") {
            startOutsideExpedition();
            return;
        }

        if (character.tiredDays > 0) {
            showInfo("Персонаж устал", `${character.name} должен отдохнуть.`);
            return;
        }

        if (severe(character)) {
            showInfo("Плохое состояние", `${character.name} не способен отправиться на вылазку.`);
            return;
        }

        const length = rand(3, 6);
        character.inBunker = false;
        character.expeditionDaysRemaining = length;
        character.expeditionTotalDays = length;
        state.eventLog.push(`${character.name} отправился на вылазку на ${daysText(length)}.`);
        updateBunkerInterface();
        renderCharacterPages(journalCharacterPageIndex);

        if (!insideCharacters().length) {
            closeJournal(true);
            setTimeout(autoSkipEmptyBunkerDays, 250);
        }
    }

    function expeditionLoot(character) {
        const type = pick(["food", "water", "both"]);
        const food = type !== "water" ? rand(1, 5) : 0;
        const water = type !== "food" ? rand(1, 5) : 0;
        state.food += food;
        state.water += water;
        state.totalCollectedFood += food;
        state.totalCollectedWater += water;
        state.eventLog.push(`${character.name} вернулся с вылазки. Найдено: еда +${food}, вода +${water}.`);
    }

    function processExpedition(character) {
        if (!character.alive || character.inBunker) return;
        character.expeditionDaysRemaining -= 1;
        if (character.expeditionDaysRemaining > 0) return;
        character.expeditionDaysRemaining = 0;
        character.inBunker = true;
        character.returnedToday = true;
        expeditionLoot(character);
        character.tiredDays = 3;
        character.daysWithoutFood = character.hungerThreshold;
        character.daysWithoutWater = character.thirstThreshold;
    }

    function killCharacter(character, reason) {
        character.alive = false;
        character.inBunker = false;
        character.deathReason = reason;
        character.expeditionDaysRemaining = 0;
        state.eventLog.push(`${character.name} погиб. Причина: ${reason}.`);
    }

    function checkDeath(character) {
        if (!character.alive) return;
        if (character.daysWithoutWater >= character.thirstThreshold + 4) killCharacter(character, "длительное обезвоживание");
        else if (character.daysWithoutFood >= character.hungerThreshold + 4) killCharacter(character, "длительное голодание");
    }

    function resetDailyJournal() {
        state.journalReadToday = false;
        state.dailyStories = [];
        state.dailyEventRolled = false;
        state.currentDailyEvent = null;
        state.currentDailyEventResult = null;
        state.journalStage = "story";
        state.dailyNotices = [];
        journalCharacterPageIndex = 0;
    }

    function processTomatoHarvest() {
        if (!state.tomatoSeedBatches.length) return;

        let harvest = 0;
        state.tomatoSeedBatches.forEach((batch) => {
            while (state.day >= batch.nextHarvestDay) {
                harvest += batch.count;
                batch.nextHarvestDay += 3;
            }
        });

        state.nextTomatoHarvestDay = Math.min(
            ...state.tomatoSeedBatches.map((batch) => batch.nextHarvestDay)
        );

        if (harvest <= 0) return;
        state.food += harvest;
        state.totalCollectedFood += harvest;
        const message = `Созрел урожай помидоров: получено ${harvest} ед. еды.`;
        state.eventLog.push(message);
        state.dailyNotices.push(message);
    }

    function advanceDay({ automatic = false } = {}) {
        state.day += 1;
        state.currentBunkerRoom = "main";
        resetDailyJournal();

        livingCharacters().forEach((character) => character.returnedToday = false);
        livingCharacters().forEach(processExpedition);
        livingCharacters().forEach((character) => {
            if (!character.inBunker) return;
            if (character.tiredDays > 0 && !character.returnedToday) character.tiredDays -= 1;
            character.daysWithoutFood += 1;
            character.daysWithoutWater += 1;
            checkDeath(character);
        });

        processTomatoHarvest();

        if (!livingCharacters().length) {
            endGame("Все обитатели бункера погибли.");
            return false;
        }
        if (automatic) {
            missNewcomerIfEmpty();
            missQuestIfEmpty();
        }
        updateBunkerInterface();
        return true;
    }

    function beginNextDay() {
        if (nextDayButton.disabled || changingDay || state.phase !== "bunker") return;
        state.currentBunkerRoom = "main";
        changingDay = true;
        nextDayButton.disabled = true;
        transitionDayNumber.textContent = String(state.day + 1);
        dayTransitionScreen.hidden = false;
        setTimeout(() => {
            dayTransitionScreen.hidden = true;
            const continues = advanceDay();
            changingDay = false;
            if (!continues) return;
            showScreen("bunker-screen");
            updateBunkerInterface();
            checkSpecialEvents();
        }, 900);
    }

    function missNewcomerIfEmpty() {
        if (insideCharacters().length) return;
        const arrival = NEWCOMERS.find((item) => item.day === state.day && !state.handledArrivals[item.id]);
        if (!arrival) return;
        state.handledArrivals[arrival.id] = true;
        state.eventLog.push(`${CHARACTER_DEFINITIONS[arrival.id].name} приходил к бункеру, но внутри никого не было.`);
    }

    function autoSkipEmptyBunkerDays() {
        const start = state.day;
        let guard = 0;
        while (livingCharacters().length && !insideCharacters().length && guard < 20) {
            if (!advanceDay({ automatic: true })) return;
            guard += 1;
        }
        const skipped = state.day - start;
        updateBunkerInterface();
        showInfo("Бункер пустовал", `Пока все были на вылазке, прошло ${daysText(skipped)}.`, checkSpecialEvents);
    }

    function checkNewcomer() {
        if (!insideCharacters().length) {
            missNewcomerIfEmpty();
            return false;
        }
        const arrival = NEWCOMERS.find((item) => item.day === state.day && !state.handledArrivals[item.id]);
        if (!arrival) return false;
        const definition = CHARACTER_DEFINITIONS[arrival.id];
        state.pendingNewcomer = definition;
        newcomerImage.src = definition.goodImage;
        newcomerImage.alt = definition.name;
        newcomerName.textContent = definition.name;
        newcomerDescription.textContent = definition.description;
        newcomerModal.hidden = false;
        arrivalSound.currentTime = 0;
        safePlay(arrivalSound);
        return true;
    }

    function acceptNewcomer() {
        const definition = state.pendingNewcomer;
        if (!definition) return;
        state.characters[definition.id] = createCharacter(definition);
        state.handledArrivals[definition.id] = true;
        state.eventLog.push(`${definition.name} принят в бункер.`);
        state.pendingNewcomer = null;
        newcomerModal.hidden = true;
        updateBunkerInterface();
        showInfo("Новый обитатель", `${definition.name} теперь живёт в бункере.`, checkQuest);
    }

    function rejectNewcomer() {
        const definition = state.pendingNewcomer;
        if (!definition) return;
        state.handledArrivals[definition.id] = true;
        state.eventLog.push(`${definition.name} не был принят в бункер.`);
        state.pendingNewcomer = null;
        newcomerModal.hidden = true;
        updateBunkerInterface();
        checkQuest();
    }

    function questById(id) {
        return BUNKER_QUESTS.find((quest) => quest.id === id) || null;
    }

    function chooseQuest() {
        let available = BUNKER_QUESTS.filter((quest) => !state.usedQuestIds.includes(quest.id));
        if (!available.length) {
            state.usedQuestIds = [];
            available = [...BUNKER_QUESTS];
        }
        return pick(available);
    }

    function markQuestHandled(quest) {
        state.handledQuestDays[state.day] = true;
        if (!state.usedQuestIds.includes(quest.id)) state.usedQuestIds.push(quest.id);
        state.pendingQuestId = null;
        state.activeQuestId = null;
    }

    function missQuestIfEmpty() {
        if (state.day % 10 !== 0 || state.handledQuestDays[state.day] || insideCharacters().length) return;
        state.handledQuestDays[state.day] = true;
        state.eventLog.push(`На ${state.day}-й день обнаружилось неизвестное помещение, но исследовать его было некому.`);
    }

    function checkQuest() {
        if (state.day % 10 !== 0 || state.handledQuestDays[state.day]) return false;
        if (!insideCharacters().length) {
            missQuestIfEmpty();
            return false;
        }
        const quest = chooseQuest();
        state.pendingQuestId = quest.id;
        questOfferTitle.textContent = quest.title;
        questOfferDescription.textContent = quest.description;
        questOfferModal.hidden = false;
        return true;
    }

    function acceptQuest() {
        const quest = questById(state.pendingQuestId);
        if (!quest) {
            questOfferModal.hidden = true;
            return;
        }
        questOfferModal.hidden = true;
        startQuest(quest);
    }

    function rejectQuest() {
        const quest = questById(state.pendingQuestId);
        if (!quest) return;
        markQuestHandled(quest);
        state.eventLog.push(`Исследование «${quest.title}» было отменено.`);
        questOfferModal.hidden = true;
        updateBunkerInterface();
        showInfo("Исследование отменено", "Неизвестная часть бункера пока останется закрытой.");
    }

    function checkSpecialEvents() {
        if (!checkNewcomer()) checkQuest();
    }

    function createMazeCell(column, row) {
        return {
            column,
            row,
            visited: false,
            walls: { top: true, right: true, bottom: true, left: true }
        };
    }

    function mazeCell(cells, column, row) {
        if (column < 0 || column >= QUEST_COLS || row < 0 || row >= QUEST_ROWS) return null;
        return cells[row * QUEST_COLS + column];
    }

    function removeMazeWalls(a, b) {
        const dx = b.column - a.column;
        const dy = b.row - a.row;
        if (dx === 1) { a.walls.right = false; b.walls.left = false; }
        if (dx === -1) { a.walls.left = false; b.walls.right = false; }
        if (dy === 1) { a.walls.bottom = false; b.walls.top = false; }
        if (dy === -1) { a.walls.top = false; b.walls.bottom = false; }
    }

    function generateMaze() {
        const cells = [];
        for (let row = 0; row < QUEST_ROWS; row += 1) {
            for (let column = 0; column < QUEST_COLS; column += 1) cells.push(createMazeCell(column, row));
        }
        const first = cells[0];
        const stack = [first];
        first.visited = true;
        while (stack.length) {
            const current = stack[stack.length - 1];
            const neighbours = [
                mazeCell(cells, current.column, current.row - 1),
                mazeCell(cells, current.column + 1, current.row),
                mazeCell(cells, current.column, current.row + 1),
                mazeCell(cells, current.column - 1, current.row)
            ].filter((cell) => cell && !cell.visited);
            if (!neighbours.length) {
                stack.pop();
                continue;
            }
            const next = pick(neighbours);
            removeMazeWalls(current, next);
            next.visited = true;
            stack.push(next);
        }
        return cells;
    }

    function buildMazeWalls(cells) {
        const walls = [];
        cells.forEach((cell) => {
            const x = QUEST_OFFSET + cell.column * QUEST_CELL;
            const y = QUEST_OFFSET + cell.row * QUEST_CELL;
            if (cell.walls.top) walls.push({ x, y, width: QUEST_CELL, height: QUEST_WALL });
            if (cell.walls.left) walls.push({ x, y, width: QUEST_WALL, height: QUEST_CELL });
            if (cell.column === QUEST_COLS - 1 && cell.walls.right) walls.push({ x: x + QUEST_CELL - QUEST_WALL, y, width: QUEST_WALL, height: QUEST_CELL });
            if (cell.row === QUEST_ROWS - 1 && cell.walls.bottom) walls.push({ x, y: y + QUEST_CELL - QUEST_WALL, width: QUEST_CELL, height: QUEST_WALL });
        });
        return walls;
    }

    function createQuestSupplies(count) {
        const cells = shuffle(questCells.filter((cell) => !(cell.column === 0 && cell.row === 0) && !(cell.column === QUEST_COLS - 1 && cell.row === QUEST_ROWS - 1))).slice(0, count);
        return cells.map((cell, index) => ({
            x: QUEST_OFFSET + cell.column * QUEST_CELL + QUEST_CELL / 2 - 10,
            y: QUEST_OFFSET + cell.row * QUEST_CELL + QUEST_CELL / 2 - 10,
            width: 20,
            height: 20,
            type: index % 2 === 0 ? "food" : "water",
            collected: false
        }));
    }

    function questCollision(rectangle) {
        return questWalls.some((wall) => intersects(rectangle, wall));
    }

    function moveQuestPlayer(dx, dy) {
        if (dx) {
            const next = { ...questPlayer, x: clamp(questPlayer.x + dx, 0, questCanvas.width - questPlayer.width) };
            if (!questCollision(next)) questPlayer.x = next.x;
        }
        if (dy) {
            const next = { ...questPlayer, y: clamp(questPlayer.y + dy, 0, questCanvas.height - questPlayer.height) };
            if (!questCollision(next)) questPlayer.y = next.y;
        }
    }

    function showQuestPickup(text) {
        questPickupNotification.textContent = text;
        questPickupNotification.classList.add("pickup-notification-visible");
        clearTimeout(questPickupTimer);
        questPickupTimer = setTimeout(() => questPickupNotification.classList.remove("pickup-notification-visible"), 900);
    }

    function collectQuestSupplies() {
        questSupplies.forEach((supply) => {
            if (supply.collected || !intersects(questPlayer, supply)) return;
            supply.collected = true;
            if (supply.type === "food") {
                questTemporaryFood += 1;
                showQuestPickup("+1 еда");
            } else {
                questTemporaryWater += 1;
                showQuestPickup("+1 вода");
            }
            questFoodCount.textContent = String(questTemporaryFood);
            questWaterCount.textContent = String(questTemporaryWater);
        });
    }

    function drawQuest() {
        questCtx.clearRect(0, 0, questCanvas.width, questCanvas.height);
        questCtx.fillStyle = "#292723";
        questCtx.fillRect(0, 0, questCanvas.width, questCanvas.height);
        questCells.forEach((cell) => {
            const x = QUEST_OFFSET + cell.column * QUEST_CELL;
            const y = QUEST_OFFSET + cell.row * QUEST_CELL;
            questCtx.fillStyle = (cell.column + cell.row) % 2 ? "#6c6256" : "#766b5d";
            questCtx.fillRect(x, y, QUEST_CELL, QUEST_CELL);
            questCtx.strokeStyle = "rgba(0,0,0,.12)";
            questCtx.strokeRect(x, y, QUEST_CELL, QUEST_CELL);
        });
        questSupplies.forEach((supply) => {
            if (supply.collected) return;
            questCtx.save();
            questCtx.shadowColor = supply.type === "food" ? "rgba(255,209,26,.9)" : "rgba(36,124,255,.9)";
            questCtx.shadowBlur = 13;
            questCtx.fillStyle = supply.type === "food" ? FOOD_COLOR : WATER_COLOR;
            questCtx.fillRect(supply.x, supply.y, supply.width, supply.height);
            questCtx.restore();
            questCtx.strokeStyle = "#111";
            questCtx.lineWidth = 3;
            questCtx.strokeRect(supply.x, supply.y, supply.width, supply.height);
        });
        questCtx.save();
        questCtx.shadowColor = "rgba(255,255,255,.95)";
        questCtx.shadowBlur = 22;
        questCtx.fillStyle = "#fff";
        questCtx.fillRect(questExit.x, questExit.y, questExit.width, questExit.height);
        questCtx.restore();
        questCtx.strokeStyle = "#242424";
        questCtx.lineWidth = 4;
        questCtx.strokeRect(questExit.x, questExit.y, questExit.width, questExit.height);
        questWalls.forEach((wall) => {
            questCtx.fillStyle = "#211e1b";
            questCtx.fillRect(wall.x, wall.y, wall.width, wall.height);
            questCtx.strokeStyle = "#514a43";
            questCtx.lineWidth = 2;
            questCtx.strokeRect(wall.x, wall.y, wall.width, wall.height);
        });
        questCtx.save();
        questCtx.shadowColor = "rgba(98,216,255,.95)";
        questCtx.shadowBlur = 14;
        questCtx.fillStyle = PLAYER_COLOR;
        questCtx.fillRect(questPlayer.x, questPlayer.y, questPlayer.width, questPlayer.height);
        questCtx.restore();
        questCtx.strokeStyle = "#082b38";
        questCtx.lineWidth = 4;
        questCtx.strokeRect(questPlayer.x, questPlayer.y, questPlayer.width, questPlayer.height);
    }

    function questLoop(time) {
        if (!questActive) return;
        if (!questPreviousTime) questPreviousTime = time;
        const dt = Math.min((time - questPreviousTime) / 1000, 0.05);
        questPreviousTime = time;
        const direction = movementDirection();
        moveQuestPlayer(direction.x * QUEST_PLAYER_SPEED * dt, direction.y * QUEST_PLAYER_SPEED * dt);
        collectQuestSupplies();
        drawQuest();
        if (intersects(questPlayer, questExit)) {
            completeQuest();
            return;
        }
        questFrame = requestAnimationFrame(questLoop);
    }

    function startQuest(quest) {
        state.phase = "quest";
        state.activeQuestId = quest.id;
        questActive = true;
        questPreviousTime = 0;
        questTemporaryFood = 0;
        questTemporaryWater = 0;
        questCells = generateMaze();
        questWalls = buildMazeWalls(questCells);
        questSupplies = createQuestSupplies(quest.supplyCount);
        questPlayer = { x: 47, y: 47, width: QUEST_PLAYER_SIZE, height: QUEST_PLAYER_SIZE };
        questExit = {
            x: QUEST_OFFSET + (QUEST_COLS - 1) * QUEST_CELL + QUEST_CELL / 2 - 17,
            y: QUEST_OFFSET + (QUEST_ROWS - 1) * QUEST_CELL + QUEST_CELL / 2 - 17,
            width: 34,
            height: 34
        };
        questTitleElement.textContent = quest.title;
        questGoalHint.textContent = quest.mazeDescription;
        questFoodCount.textContent = "0";
        questWaterCount.textContent = "0";
        pressedKeys.clear();
        drawQuest();
        showScreen("quest-screen");
        safePlay(backgroundMusic);
        cancelAnimationFrame(questFrame);
        questFrame = requestAnimationFrame(questLoop);
    }

    function completeQuest() {
        if (!questActive) return;
        questActive = false;
        cancelAnimationFrame(questFrame);
        pressedKeys.clear();
        const quest = questById(state.activeQuestId);
        if (!quest) {
            state.phase = "bunker";
            showScreen("bunker-screen");
            updateBunkerInterface();
            return;
        }
        const food = rand(quest.foodReward[0], quest.foodReward[1]) + questTemporaryFood;
        const water = rand(quest.waterReward[0], quest.waterReward[1]) + questTemporaryWater;
        state.food += food;
        state.water += water;
        state.totalCollectedFood += food;
        state.totalCollectedWater += water;
        markQuestHandled(quest);
        state.phase = "bunker";
        state.eventLog.push(`${quest.completionText} Получено: еда +${food}, вода +${water}.`);
        showScreen("bunker-screen");
        updateBunkerInterface();
        showInfo("Исследование завершено", `${quest.completionText}\n\nПолучено еды: ${food}.\nПолучено воды: ${water}.`);
    }

    function outsideCellAt(cells, column, row) {
        if (column < 0 || column >= OUTSIDE_COLS || row < 0 || row >= OUTSIDE_ROWS) return null;
        return cells[row * OUTSIDE_COLS + column];
    }

    function generateOutsideMaze() {
        const cells = [];
        for (let row = 0; row < OUTSIDE_ROWS; row += 1) {
            for (let column = 0; column < OUTSIDE_COLS; column += 1) {
                cells.push(createMazeCell(column, row));
            }
        }

        const first = cells[0];
        const stack = [first];
        first.visited = true;

        while (stack.length) {
            const current = stack[stack.length - 1];
            const neighbours = [
                outsideCellAt(cells, current.column, current.row - 1),
                outsideCellAt(cells, current.column + 1, current.row),
                outsideCellAt(cells, current.column, current.row + 1),
                outsideCellAt(cells, current.column - 1, current.row)
            ].filter((cell) => cell && !cell.visited);

            if (!neighbours.length) {
                stack.pop();
                continue;
            }

            const next = pick(neighbours);
            removeMazeWalls(current, next);
            next.visited = true;
            stack.push(next);
        }

        // Несколько дополнительных проходов делают огромный лабиринт
        // менее линейным и дают игроку альтернативные маршруты.
        for (let index = 0; index < Math.floor(cells.length * 0.09); index += 1) {
            const current = pick(cells);
            const possible = [
                outsideCellAt(cells, current.column + 1, current.row),
                outsideCellAt(cells, current.column, current.row + 1)
            ].filter(Boolean);
            if (possible.length) removeMazeWalls(current, pick(possible));
        }

        return cells;
    }

    function buildOutsideWalls(cells) {
        const walls = [];
        cells.forEach((cell) => {
            const x = cell.column * OUTSIDE_CELL;
            const y = cell.row * OUTSIDE_CELL;

            if (cell.walls.top) {
                walls.push({ x, y, width: OUTSIDE_CELL, height: OUTSIDE_WALL });
            }
            if (cell.walls.left) {
                walls.push({ x, y, width: OUTSIDE_WALL, height: OUTSIDE_CELL });
            }
            if (cell.column === OUTSIDE_COLS - 1 && cell.walls.right) {
                walls.push({
                    x: x + OUTSIDE_CELL - OUTSIDE_WALL,
                    y,
                    width: OUTSIDE_WALL,
                    height: OUTSIDE_CELL
                });
            }
            if (cell.row === OUTSIDE_ROWS - 1 && cell.walls.bottom) {
                walls.push({
                    x,
                    y: y + OUTSIDE_CELL - OUTSIDE_WALL,
                    width: OUTSIDE_CELL,
                    height: OUTSIDE_WALL
                });
            }
        });
        return walls;
    }

    function outsideCellKey(cell) {
        return `${cell.column},${cell.row}`;
    }

    function outsideCellCenter(cell, size) {
        return {
            x: cell.column * OUTSIDE_CELL + OUTSIDE_CELL / 2 - size / 2,
            y: cell.row * OUTSIDE_CELL + OUTSIDE_CELL / 2 - size / 2
        };
    }

    function prepareOutsideEntities() {
        const reserved = new Set(["0,0"]);
        const allCells = outsideCells.filter((cell) => {
            const distanceFromStart = cell.column + cell.row;
            return distanceFromStart >= 4;
        });

        function takeCell(minimumDistance = 4) {
            const candidates = shuffle(allCells).filter((cell) => {
                const key = outsideCellKey(cell);
                const distance = cell.column + cell.row;
                return !reserved.has(key) && distance >= minimumDistance;
            });
            const cell = candidates[0] || allCells.find((candidate) => !reserved.has(outsideCellKey(candidate)));
            if (!cell) throw new Error("Не удалось разместить объект на карте вылазки.");
            reserved.add(outsideCellKey(cell));
            return cell;
        }

        outsideSupplies = [];

        for (let index = 0; index < OUTSIDE_FOOD_COUNT; index += 1) {
            const cell = takeCell(5);
            const position = outsideCellCenter(cell, 22);
            outsideSupplies.push({
                ...position,
                width: 22,
                height: 22,
                type: "food",
                collected: false
            });
        }

        for (let index = 0; index < OUTSIDE_WATER_COUNT; index += 1) {
            const cell = takeCell(5);
            const position = outsideCellCenter(cell, 22);
            outsideSupplies.push({
                ...position,
                width: 22,
                height: 22,
                type: "water",
                collected: false
            });
        }

        for (let index = 0; index < OUTSIDE_SEED_COUNT; index += 1) {
            const cell = takeCell(7);
            const position = outsideCellCenter(cell, 25);
            outsideSupplies.push({
                ...position,
                width: 25,
                height: 25,
                type: "seed",
                collected: false
            });
        }

        const bigWaterCell = takeCell(28);
        const bigWaterPosition = outsideCellCenter(bigWaterCell, 52);
        outsideBigWater = {
            ...bigWaterPosition,
            width: 52,
            height: 52,
            collected: false
        };

        outsideNpcs = [];
        ["obrygashka", "frik"].forEach((id) => {
            if (state.outsideRecruitStatus[id] !== "available") return;
            const cell = takeCell(18);
            const position = outsideCellCenter(cell, 36);
            outsideNpcs.push({
                id,
                ...position,
                width: 36,
                height: 36,
                removed: false
            });
        });
    }

    function outsideCollision(rectangle) {
        return outsideWalls.some((wall) => intersects(rectangle, wall));
    }

    function moveOutsidePlayer(dx, dy) {
        if (dx) {
            const next = {
                ...outsidePlayer,
                x: clamp(outsidePlayer.x + dx, 0, OUTSIDE_WORLD_WIDTH - outsidePlayer.width)
            };
            if (!outsideCollision(next)) outsidePlayer.x = next.x;
        }
        if (dy) {
            const next = {
                ...outsidePlayer,
                y: clamp(outsidePlayer.y + dy, 0, OUTSIDE_WORLD_HEIGHT - outsidePlayer.height)
            };
            if (!outsideCollision(next)) outsidePlayer.y = next.y;
        }
    }

    function updateOutsideCamera() {
        outsideCamera.x = clamp(
            outsidePlayer.x + outsidePlayer.width / 2 - outsideCanvas.width / 2,
            0,
            Math.max(0, OUTSIDE_WORLD_WIDTH - outsideCanvas.width)
        );
        outsideCamera.y = clamp(
            outsidePlayer.y + outsidePlayer.height / 2 - outsideCanvas.height / 2,
            0,
            Math.max(0, OUTSIDE_WORLD_HEIGHT - outsideCanvas.height)
        );
    }

    function outsideObjectVisible(object, margin = 90) {
        return object.x + object.width >= outsideCamera.x - margin &&
            object.x <= outsideCamera.x + outsideCanvas.width + margin &&
            object.y + object.height >= outsideCamera.y - margin &&
            object.y <= outsideCamera.y + outsideCanvas.height + margin;
    }

    function drawOutsideExpedition() {
        updateOutsideCamera();

        outsideCtx.clearRect(0, 0, outsideCanvas.width, outsideCanvas.height);
        outsideCtx.fillStyle = "#171918";
        outsideCtx.fillRect(0, 0, outsideCanvas.width, outsideCanvas.height);

        outsideCtx.save();
        outsideCtx.translate(-outsideCamera.x, -outsideCamera.y);

        const firstColumn = clamp(Math.floor(outsideCamera.x / OUTSIDE_CELL) - 1, 0, OUTSIDE_COLS - 1);
        const lastColumn = clamp(Math.ceil((outsideCamera.x + outsideCanvas.width) / OUTSIDE_CELL) + 1, 0, OUTSIDE_COLS - 1);
        const firstRow = clamp(Math.floor(outsideCamera.y / OUTSIDE_CELL) - 1, 0, OUTSIDE_ROWS - 1);
        const lastRow = clamp(Math.ceil((outsideCamera.y + outsideCanvas.height) / OUTSIDE_CELL) + 1, 0, OUTSIDE_ROWS - 1);

        for (let row = firstRow; row <= lastRow; row += 1) {
            for (let column = firstColumn; column <= lastColumn; column += 1) {
                const x = column * OUTSIDE_CELL;
                const y = row * OUTSIDE_CELL;
                outsideCtx.fillStyle = (column + row) % 2 ? "#5b564d" : "#625c52";
                outsideCtx.fillRect(x, y, OUTSIDE_CELL, OUTSIDE_CELL);
                outsideCtx.strokeStyle = "rgba(0,0,0,.13)";
                outsideCtx.lineWidth = 1;
                outsideCtx.strokeRect(x, y, OUTSIDE_CELL, OUTSIDE_CELL);

                outsideCtx.strokeStyle = "rgba(255,255,255,.025)";
                outsideCtx.beginPath();
                outsideCtx.moveTo(x + OUTSIDE_CELL / 2, y);
                outsideCtx.lineTo(x + OUTSIDE_CELL / 2, y + OUTSIDE_CELL);
                outsideCtx.moveTo(x, y + OUTSIDE_CELL / 2);
                outsideCtx.lineTo(x + OUTSIDE_CELL, y + OUTSIDE_CELL / 2);
                outsideCtx.stroke();
            }
        }

        outsideCtx.save();
        outsideCtx.shadowColor = "rgba(255,255,255,.95)";
        outsideCtx.shadowBlur = 22;
        outsideCtx.fillStyle = "#f4f2e8";
        outsideCtx.fillRect(
            outsideReturnZone.x,
            outsideReturnZone.y,
            outsideReturnZone.width,
            outsideReturnZone.height
        );
        outsideCtx.restore();
        outsideCtx.strokeStyle = "#222";
        outsideCtx.lineWidth = 4;
        outsideCtx.strokeRect(
            outsideReturnZone.x,
            outsideReturnZone.y,
            outsideReturnZone.width,
            outsideReturnZone.height
        );

        outsideSupplies.forEach((supply) => {
            if (supply.collected || !outsideObjectVisible(supply)) return;
            const isFood = supply.type === "food";
            const isSeed = supply.type === "seed";
            const color = isFood ? FOOD_COLOR : isSeed ? "#52d95e" : WATER_COLOR;
            const glow = isFood
                ? "rgba(255,209,26,.9)"
                : isSeed
                    ? "rgba(82,217,94,.95)"
                    : "rgba(36,124,255,.9)";

            outsideCtx.save();
            outsideCtx.shadowColor = glow;
            outsideCtx.shadowBlur = isSeed ? 18 : 13;
            outsideCtx.fillStyle = color;
            outsideCtx.fillRect(supply.x, supply.y, supply.width, supply.height);
            outsideCtx.restore();
            outsideCtx.strokeStyle = "#101210";
            outsideCtx.lineWidth = 3;
            outsideCtx.strokeRect(supply.x, supply.y, supply.width, supply.height);
        });

        if (outsideBigWater && !outsideBigWater.collected && outsideObjectVisible(outsideBigWater)) {
            outsideCtx.save();
            outsideCtx.shadowColor = "rgba(49,224,255,1)";
            outsideCtx.shadowBlur = 32;
            outsideCtx.fillStyle = "#28d8ff";
            outsideCtx.fillRect(
                outsideBigWater.x,
                outsideBigWater.y,
                outsideBigWater.width,
                outsideBigWater.height
            );
            outsideCtx.restore();
            outsideCtx.strokeStyle = "#075468";
            outsideCtx.lineWidth = 5;
            outsideCtx.strokeRect(
                outsideBigWater.x,
                outsideBigWater.y,
                outsideBigWater.width,
                outsideBigWater.height
            );
            outsideCtx.fillStyle = "#053946";
            outsideCtx.font = "bold 18px Arial";
            outsideCtx.textAlign = "center";
            outsideCtx.fillText(
                "+8",
                outsideBigWater.x + outsideBigWater.width / 2,
                outsideBigWater.y + outsideBigWater.height / 2 + 6
            );
        }

        outsideNpcs.forEach((npc) => {
            if (npc.removed || !outsideObjectVisible(npc)) return;
            const isObrygashka = npc.id === "obrygashka";
            outsideCtx.save();
            outsideCtx.shadowColor = isObrygashka
                ? "rgba(255,46,46,.9)"
                : "rgba(224,198,151,.9)";
            outsideCtx.shadowBlur = 17;
            outsideCtx.fillStyle = isObrygashka ? "#d92525" : "#d7bd8e";
            outsideCtx.fillRect(npc.x, npc.y, npc.width, npc.height);
            outsideCtx.restore();
            outsideCtx.strokeStyle = "#231d18";
            outsideCtx.lineWidth = 4;
            outsideCtx.strokeRect(npc.x, npc.y, npc.width, npc.height);
        });

        outsideWalls.forEach((wall) => {
            if (!outsideObjectVisible(wall, 30)) return;
            outsideCtx.fillStyle = "#1e211f";
            outsideCtx.fillRect(wall.x, wall.y, wall.width, wall.height);
            outsideCtx.strokeStyle = "#4c504b";
            outsideCtx.lineWidth = 2;
            outsideCtx.strokeRect(wall.x, wall.y, wall.width, wall.height);
        });

        outsideCtx.save();
        outsideCtx.shadowColor = "rgba(98,216,255,.95)";
        outsideCtx.shadowBlur = 17;
        outsideCtx.fillStyle = PLAYER_COLOR;
        outsideCtx.fillRect(
            outsidePlayer.x,
            outsidePlayer.y,
            outsidePlayer.width,
            outsidePlayer.height
        );
        outsideCtx.restore();
        outsideCtx.strokeStyle = "#082b38";
        outsideCtx.lineWidth = 4;
        outsideCtx.strokeRect(
            outsidePlayer.x,
            outsidePlayer.y,
            outsidePlayer.width,
            outsidePlayer.height
        );

        outsideCtx.restore();

        // Затемнение краёв экрана создаёт ощущение ограниченного света.
        const gradient = outsideCtx.createRadialGradient(
            outsideCanvas.width / 2,
            outsideCanvas.height / 2,
            outsideCanvas.height * 0.18,
            outsideCanvas.width / 2,
            outsideCanvas.height / 2,
            outsideCanvas.width * 0.66
        );
        gradient.addColorStop(0, "rgba(0,0,0,0)");
        gradient.addColorStop(1, "rgba(0,0,0,.58)");
        outsideCtx.fillStyle = gradient;
        outsideCtx.fillRect(0, 0, outsideCanvas.width, outsideCanvas.height);
    }

    function showOutsidePickup(text) {
        outsidePickupNotification.textContent = text;
        outsidePickupNotification.classList.add("pickup-notification-visible");
        clearTimeout(outsidePickupTimer);
        outsidePickupTimer = setTimeout(() => {
            outsidePickupNotification.classList.remove("pickup-notification-visible");
        }, 1100);
    }

    function restoreOutsideObjective() {
        if (!outsideActive) return;
        outsideObjective.textContent = "Собирай припасы. Белая зона у начала карты возвращает в бункер.";
    }

    function showOutsideObjective(text, duration = 5500) {
        outsideObjective.textContent = text;
        clearTimeout(outsideObjectiveTimer);
        if (duration > 0) {
            outsideObjectiveTimer = setTimeout(restoreOutsideObjective, duration);
        }
    }

    function updateOutsideCounters() {
        outsideFoodCount.textContent = String(outsideTemporaryFood);
        outsideWaterCount.textContent = String(outsideTemporaryWater);
        outsideSeedCount.textContent = String(outsideTemporarySeeds);
    }

    function collectOutsideSupplies() {
        outsideSupplies.forEach((supply) => {
            if (supply.collected || !intersects(outsidePlayer, supply)) return;
            supply.collected = true;

            if (supply.type === "food") {
                outsideTemporaryFood += 1;
                showOutsidePickup("+1 еда");
            } else if (supply.type === "water") {
                outsideTemporaryWater += 1;
                showOutsidePickup("+1 вода");
            } else {
                outsideTemporarySeeds += 1;
                showOutsidePickup("+1 семена помидоров");
                if (!outsideFirstSeedHintShown) {
                    outsideFirstSeedHintShown = true;
                    showOutsideObjective(
                        "Это семена помидоров. Каждое найденное семя приносит 1 еду раз в 3 игровых дня.",
                        8500
                    );
                }
            }

            updateOutsideCounters();
        });

        if (outsideBigWater && !outsideBigWater.collected && intersects(outsidePlayer, outsideBigWater)) {
            outsideBigWater.collected = true;
            outsideTemporaryWater += 8;
            updateOutsideCounters();
            showOutsidePickup("Большой запас: +8 воды");
            showOutsideObjective("Найден большой запас чистой воды: +8.", 5000);
        }
    }

    function outsidePlayerCenter() {
        return {
            x: outsidePlayer.x + outsidePlayer.width / 2,
            y: outsidePlayer.y + outsidePlayer.height / 2
        };
    }

    function nearestOutsideNpc(maximumDistance = 72) {
        const playerCenter = outsidePlayerCenter();
        let nearest = null;
        let nearestDistance = maximumDistance;

        outsideNpcs.forEach((npc) => {
            if (npc.removed) return;
            const dx = npc.x + npc.width / 2 - playerCenter.x;
            const dy = npc.y + npc.height / 2 - playerCenter.y;
            const distance = Math.hypot(dx, dy);
            if (distance <= nearestDistance) {
                nearest = npc;
                nearestDistance = distance;
            }
        });

        return nearest;
    }

    function outsidePlayerInReturnZone() {
        return intersects(outsidePlayer, outsideReturnZone);
    }

    function updateOutsideInteractionHint() {
        const npc = nearestOutsideNpc();
        if (npc) {
            outsideInteractionHint.innerHTML = `Нажми <strong>E</strong>, чтобы поговорить: ${CHARACTER_DEFINITIONS[npc.id].name}`;
            outsideInteractionHint.hidden = false;
            return;
        }
        if (outsidePlayerInReturnZone()) {
            outsideInteractionHint.innerHTML = "Нажми <strong>E</strong>, чтобы вернуться в бункер";
            outsideInteractionHint.hidden = false;
            return;
        }
        outsideInteractionHint.hidden = true;
    }

    function pauseOutsideExpedition() {
        if (!outsideActive || outsidePaused) return;
        outsidePaused = true;
        outsidePauseStarted = performance.now();
        pressedKeys.clear();
    }

    function resumeOutsideExpedition() {
        if (!outsideActive || !outsidePaused) return;
        outsideEndTime += performance.now() - outsidePauseStarted;
        outsidePaused = false;
        outsidePauseStarted = 0;
        outsidePreviousTime = performance.now();
    }

    function openOutsideRecruit(id) {
        if (!outsideActive || outsidePaused) return;
        if (state.outsideRecruitStatus[id] !== "available") return;
        const definition = CHARACTER_DEFINITIONS[id];
        if (!definition) return;

        state.pendingOutsideRecruitId = id;
        outsideRecruitImage.src = definition.goodImage;
        outsideRecruitImage.alt = definition.name;
        outsideRecruitName.textContent = definition.name;
        outsideRecruitDescription.textContent = definition.description;
        outsideRecruitDialogue.textContent = id === "obrygashka"
            ? "Эй… не уходи. У вас там есть место? Я могу быть полезной. Наверное."
            : "Ты из убежища? Я не хочу оставаться здесь одна. Возьмёшь меня с собой?";
        outsideRecruitModal.hidden = false;
        pauseOutsideExpedition();
    }

    function removeOutsideNpc(id) {
        const npc = outsideNpcs.find((item) => item.id === id);
        if (npc) npc.removed = true;
    }

    function acceptOutsideRecruit() {
        const id = state.pendingOutsideRecruitId;
        const definition = CHARACTER_DEFINITIONS[id];
        if (!id || !definition) return;

        if (!state.characters[id]) {
            const character = createCharacter(definition);
            character.inBunker = false;
            character.travellingWithHero = true;
            state.characters[id] = character;
        }

        state.outsideRecruitStatus[id] = "accepted";
        state.pendingOutsideRecruitId = null;
        removeOutsideNpc(id);
        outsideRecruitModal.hidden = true;
        state.eventLog.push(`${definition.name} согласилась отправиться в бункер вместе с главным героем.`);
        showOutsideObjective(`${definition.name} присоединится к бункеру после возвращения.`, 6000);
        resumeOutsideExpedition();
    }

    function rejectOutsideRecruit() {
        const id = state.pendingOutsideRecruitId;
        const definition = CHARACTER_DEFINITIONS[id];
        if (!id || !definition) return;

        state.outsideRecruitStatus[id] = "rejected";
        state.pendingOutsideRecruitId = null;
        removeOutsideNpc(id);
        outsideRecruitModal.hidden = true;
        state.eventLog.push(`${definition.name} не была приглашена в бункер и больше не появится.`);
        showOutsideObjective(`${definition.name} осталась в лабиринте и больше не появится.`, 6000);
        resumeOutsideExpedition();
    }

    function openOutsideReturnConfirmation() {
        if (!outsideActive || outsidePaused) return;
        outsideReturnConfirmationModal.hidden = false;
        pauseOutsideExpedition();
    }

    function cancelOutsideReturn() {
        outsideReturnConfirmationModal.hidden = true;
        resumeOutsideExpedition();
    }

    function formatOutsideTime(milliseconds) {
        const totalSeconds = Math.max(0, Math.ceil(milliseconds / 1000));
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    }

    function interactOutside() {
        if (!outsideActive || outsidePaused) return;
        const npc = nearestOutsideNpc();
        if (npc) {
            openOutsideRecruit(npc.id);
            return;
        }
        if (outsidePlayerInReturnZone()) openOutsideReturnConfirmation();
    }

    function outsideLoop(time) {
        if (!outsideActive) return;

        if (!outsidePreviousTime) outsidePreviousTime = time;
        const dt = Math.min((time - outsidePreviousTime) / 1000, 0.05);
        outsidePreviousTime = time;

        const timerReference = outsidePaused ? outsidePauseStarted : time;
        const remaining = outsideEndTime - timerReference;
        outsideTimerElement.textContent = formatOutsideTime(remaining);

        if (!outsidePaused) {
            const direction = movementDirection();
            moveOutsidePlayer(
                direction.x * OUTSIDE_PLAYER_SPEED * dt,
                direction.y * OUTSIDE_PLAYER_SPEED * dt
            );
            collectOutsideSupplies();
            updateOutsideInteractionHint();

            // Встреча запускается автоматически, когда герой подходит вплотную.
            const nearbyNpc = nearestOutsideNpc(48);
            if (nearbyNpc) openOutsideRecruit(nearbyNpc.id);
        }

        drawOutsideExpedition();

        if (!outsidePaused && remaining <= 0) {
            finishOutsideExpedition("timeout");
            return;
        }

        if (!outsidePaused && remaining <= 60000 && !outsideMinuteWarningShown) {
            outsideMinuteWarningShown = true;
            showOutsideObjective("Осталась последняя минута. Можно возвращаться в бункер!", 5000);
        }

        outsideFrame = requestAnimationFrame(outsideLoop);
    }

    function startOutsideExpedition() {
        const hero = characterById("hero");

        if (!hero?.alive || !hero.inBunker) {
            showInfo(
                "Ручная вылазка недоступна",
                "Главный герой должен быть жив и находиться в бункере."
            );
            return;
        }

        if (outsideActive) return;

        outsideActive = true;
        outsidePaused = false;
        outsidePreviousTime = 0;
        outsideTemporaryFood = 0;
        outsideTemporaryWater = 0;
        outsideTemporarySeeds = 0;
        outsideFirstSeedHintShown = false;
        outsideMinuteWarningShown = false;
        state.outsideExpeditionCount += 1;
        state.pendingOutsideRecruitId = null;

        hero.inBunker = false;
        hero.manualExpedition = true;
        hero.expeditionDaysRemaining = 0;
        hero.expeditionTotalDays = 0;

        try {
            outsideCells = generateOutsideMaze();
            outsideWalls = buildOutsideWalls(outsideCells);
            prepareOutsideEntities();
        } catch (error) {
            console.error("Ошибка запуска ручной вылазки:", error);

            outsideActive = false;
            outsidePaused = false;
            hero.inBunker = true;
            hero.manualExpedition = false;
            state.phase = "bunker";

            showScreen("bunker-screen");
            updateBunkerInterface();

            showInfo(
                "Не удалось создать карту",
                "Произошла ошибка при создании большого лабиринта. " +
                "Обнови страницу через Ctrl + F5 и попробуй ещё раз."
            );
            return;
        }

        outsidePlayer = {
            x: OUTSIDE_CELL / 2 - OUTSIDE_PLAYER_SIZE / 2,
            y: OUTSIDE_CELL / 2 - OUTSIDE_PLAYER_SIZE / 2,
            width: OUTSIDE_PLAYER_SIZE,
            height: OUTSIDE_PLAYER_SIZE
        };
        outsideReturnZone = {
            x: OUTSIDE_CELL / 2 - 25,
            y: OUTSIDE_CELL / 2 - 25,
            width: 50,
            height: 50
        };
        outsideCamera = { x: 0, y: 0 };
        outsideEndTime = performance.now() + OUTSIDE_DURATION * 1000;
        outsideTimerElement.textContent = "05:00";
        outsideInteractionHint.hidden = false;
        outsideRecruitModal.hidden = true;
        outsideReturnConfirmationModal.hidden = true;
        updateOutsideCounters();
        showOutsideObjective(
            "У тебя 5 минут. Собирай припасы, ищи семена и возвращайся в белую зону или нажми кнопку возврата.",
            8500
        );

        state.phase = "outside-expedition";
        state.eventLog.push("Главный герой отправился на большую вылазку в подземный комплекс.");
        pressedKeys.clear();
        showScreen("outside-expedition-screen");
        safePlay(backgroundMusic);
        drawOutsideExpedition();
        cancelAnimationFrame(outsideFrame);
        outsideFrame = requestAnimationFrame(outsideLoop);
    }

    function finishOutsideExpedition(reason = "early") {
        if (!outsideActive) return;

        outsideActive = false;
        outsidePaused = false;
        cancelAnimationFrame(outsideFrame);
        clearTimeout(outsideObjectiveTimer);
        pressedKeys.clear();
        outsideRecruitModal.hidden = true;
        outsideReturnConfirmationModal.hidden = true;
        outsideInteractionHint.hidden = true;
        state.pendingOutsideRecruitId = null;

        const hero = characterById("hero");
        if (hero?.alive) {
            hero.inBunker = true;
            hero.manualExpedition = false;
            hero.returnedToday = true;
            hero.tiredDays = Math.max(hero.tiredDays, 3);
        }

        Object.values(state.characters).forEach((character) => {
            if (!character.travellingWithHero) return;
            character.travellingWithHero = false;
            character.inBunker = true;
            character.returnedToday = true;
            character.tiredDays = Math.max(character.tiredDays, 1);
        });

        state.food += outsideTemporaryFood;
        state.water += outsideTemporaryWater;
        state.tomatoSeeds += outsideTemporarySeeds;
        state.totalCollectedFood += outsideTemporaryFood;
        state.totalCollectedWater += outsideTemporaryWater;
        state.totalCollectedSeeds += outsideTemporarySeeds;

        let newSeedHarvestDay = null;
        if (outsideTemporarySeeds > 0) {
            newSeedHarvestDay = state.day + 3;
            state.tomatoSeedBatches.push({
                count: outsideTemporarySeeds,
                nextHarvestDay: newSeedHarvestDay
            });
            state.nextTomatoHarvestDay = Math.min(
                ...state.tomatoSeedBatches.map((batch) => batch.nextHarvestDay)
            );
        }

        const reasonText = reason === "timeout"
            ? "Время закончилось, и герой автоматически вернулся."
            : "Герой вернулся в бункер досрочно.";
        const summary = `${reasonText} Найдено: еда +${outsideTemporaryFood}, вода +${outsideTemporaryWater}, семена +${outsideTemporarySeeds}.`;
        state.eventLog.push(summary);
        if (outsideTemporarySeeds > 0) {
            state.dailyNotices.push(
                `Найдено семян помидоров: ${outsideTemporarySeeds}. Урожай от них ожидается на ${newSeedHarvestDay}-й день.`
            );
        }

        state.phase = "bunker";
        state.currentBunkerRoom = "main";
        showScreen("bunker-screen");
        updateBunkerInterface();
        showInfo(
            "Вылазка завершена",
            `${reasonText}\n\nЕда: +${outsideTemporaryFood}\nВода: +${outsideTemporaryWater}\nСемена: +${outsideTemporarySeeds}`
        );
    }


    function endGame(reason) {
        const finalDay = state.phase === "scavenging" ? 0 : state.day;
        scavengingActive = false;
        roomMapActive = false;
        questActive = false;
        outsideActive = false;
        outsidePaused = false;
        changingDay = false;
        cancelAnimationFrame(scavengingFrame);
        cancelAnimationFrame(roomMapFrame);
        cancelAnimationFrame(questFrame);
        cancelAnimationFrame(outsideFrame);
        clearTimeout(outsideObjectiveTimer);
        pressedKeys.clear();
        newcomerModal.hidden = true;
        questOfferModal.hidden = true;
        outsideRecruitModal.hidden = true;
        outsideReturnConfirmationModal.hidden = true;
        informationModal.hidden = true;
        dayTransitionScreen.hidden = true;
        state.phase = "game-over";
        gameOverReason.textContent = reason;
        finalDayValue.textContent = String(finalDay);
        finalFoodValue.textContent = String(state.totalCollectedFood);
        finalWaterValue.textContent = String(state.totalCollectedWater);
        finalSeedValue.textContent = String(state.totalCollectedSeeds);
        showScreen("game-over-screen");
    }

    function resetGame() {
        scavengingActive = false;
        roomMapActive = false;
        questActive = false;
        outsideActive = false;
        outsidePaused = false;
        changingDay = false;
        cancelAnimationFrame(scavengingFrame);
        cancelAnimationFrame(roomMapFrame);
        cancelAnimationFrame(questFrame);
        cancelAnimationFrame(outsideFrame);
        clearTimeout(outsideObjectiveTimer);
        clearTimeout(outsidePickupTimer);
        pressedKeys.clear();
        state = initialState();
        newcomerModal.hidden = true;
        questOfferModal.hidden = true;
        outsideRecruitModal.hidden = true;
        outsideReturnConfirmationModal.hidden = true;
        informationModal.hidden = true;
        dayTransitionScreen.hidden = true;
        interactionHint.hidden = true;
        enterBunkerButton.hidden = true;
        roomMapEnterHint.hidden = true;
        outsideInteractionHint.hidden = true;
        outsidePickupNotification.classList.remove("pickup-notification-visible");
        outsideTimerElement.textContent = "05:00";
        outsideTemporaryFood = 0;
        outsideTemporaryWater = 0;
        outsideTemporarySeeds = 0;
        updateOutsideCounters();
        updateResources();
        updateBunkerInterface();
    }

    function startNewGame() {
        resetGame();
        beginScavenging();
    }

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
            if (!modalOpen()) pressedKeys.add(event.code);
        }

        if (event.repeat) return;

        if (event.code === "KeyE" && state.phase === "scavenging" && playerInBunkerZone) {
            event.preventDefault();
            enterBunker();
            return;
        }

        if (event.code === "KeyE" && state.phase === "bunker" && !modalOpen()) {
            event.preventDefault();
            openRoomMap();
            return;
        }

        if (event.code === "KeyR" && state.phase === "bunker" && !modalOpen()) {
            event.preventDefault();
            talkInRoom();
            return;
        }

        if (event.code === "KeyE" && state.phase === "room-map") {
            event.preventDefault();
            enterRoomFromMap();
            return;
        }

        if (event.code === "Escape" && state.phase === "room-map") {
            event.preventDefault();
            closeRoomMap();
            return;
        }

        if (event.code === "KeyE" && state.phase === "outside-expedition" && !modalOpen()) {
            event.preventDefault();
            interactOutside();
        }
    });

    window.addEventListener("keyup", (event) => pressedKeys.delete(event.code));
    window.addEventListener("blur", () => pressedKeys.clear());

    startGameButton.addEventListener("click", startNewGame);
    restartGameButton.addEventListener("click", startNewGame);
    enterBunkerButton.addEventListener("click", enterBunker);

    scavengingSoundButton.addEventListener("click", () => setSound(!soundEnabled));
    bunkerSoundButton.addEventListener("click", () => setSound(!soundEnabled));
    questSoundButton.addEventListener("click", () => setSound(!soundEnabled));
    outsideSoundButton.addEventListener("click", () => setSound(!soundEnabled));

    openJournalButton.addEventListener("click", openJournal);
    manualExpeditionButton.addEventListener("click", () => {
        if (state.phase !== "bunker" || modalOpen()) return;
        startOutsideExpedition();
    });
    journalNextPageButton.addEventListener("click", nextJournalPage);
    closeJournalButton.addEventListener("click", () => closeJournal(false));
    nextDayButton.addEventListener("click", beginNextDay);

    acceptNewcomerButton.addEventListener("click", acceptNewcomer);
    rejectNewcomerButton.addEventListener("click", rejectNewcomer);
    acceptQuestButton.addEventListener("click", acceptQuest);
    rejectQuestButton.addEventListener("click", rejectQuest);
    informationModalButton.addEventListener("click", closeInfo);

    outsideReturnButton.addEventListener("click", openOutsideReturnConfirmation);
    acceptOutsideRecruitButton.addEventListener("click", acceptOutsideRecruit);
    rejectOutsideRecruitButton.addEventListener("click", rejectOutsideRecruit);
    confirmOutsideReturnButton.addEventListener("click", () => {
        outsideReturnConfirmationModal.hidden = true;
        finishOutsideExpedition("early");
    });
    cancelOutsideReturnButton.addEventListener("click", cancelOutsideReturn);

    updateResources();
    updateBunkerInterface();
    createSupplies();
    drawApartment();
    drawRoomMap();
    showScreen("start-screen");
});
