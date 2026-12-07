/* ==========================================================================
   Second Brain v1.2 — Complete RU / EN Internationalization Dictionary
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'sb_pres_lang';

  const DICT = {
    ru: {
      'meta.title': 'Second Brain v1.2 — Личная база знаний без облака и выдумок',
      'meta.description': 'Second Brain v1.2 для Windows (Setup.exe, ~20 МБ): 7 дней бесплатно на пробу, интерфейс RU / EN, мгновенный поиск по Word, Excel, PowerPoint, PDF и заметкам за ~15 мс без облака и выдумок.',

      // HUD & Navigation
      'hud.motionOn': '✦ Анимация',
      'hud.motionOff': '✦ Пауза',
      'hud.motionTitle': 'Пауза или старт фоновой анимации (M)',
      'hud.themeLight': 'Светлая',
      'hud.themeDark': 'Тёмная',
      'hud.themeTitle': 'Переключить тему (T)',
      'hud.slides': 'Слайды',
      'hud.slidesTitle': 'Сетка слайдов (G)',
      'hud.langBtn': 'EN',
      'hud.langTitle': 'Switch to English (L)',
      'hud.langAria': 'Переключить язык на английский',
      'hud.buy': 'Приобрести',
      'hud.buyTitle': 'Приобрести Second Brain в Telegram @sillkiin',
      'nav.aria': 'Навигация по слайдам',
      'nav.prevAria': 'Предыдущий слайд',
      'nav.prevTitle': 'Назад (←)',
      'nav.nextAria': 'Следующий слайд',
      'nav.nextTitle': 'Вперёд (→)',
      'nav.dotsAria': 'Слайды',
      'nav.slideWord': 'Слайд',
      'lightbox.aria': 'Просмотр скриншота',
      'lightbox.close': 'Закрыть',
      'overview.aria': 'Обзор слайдов',
      'overview.title': 'Все слайды презентации Second Brain v1.2',
      'overview.close': 'Закрыть (Esc)',
      'common.zoomHint': 'Клик для увеличения',

      // Slide titles & sections
      slides: [
        { title: 'Second Brain v1.2', section: 'Обзор' },
        { title: 'Проблема и решение', section: 'Зачем это нужно' },
        { title: 'Как система находит точный ответ', section: 'Как это работает' },
        { title: 'Поиск по 9 форматам документов', section: 'Возможности' },
        { title: 'Карточки проверенных решений', section: 'Возможности' },
        { title: 'Работа с любой нейросетью на равных', section: 'Работа с ИИ' },
        { title: 'Сравнение: Second Brain vs Hermes и аналоги', section: 'Сравнение' },
        { title: 'Приватность, защита и резервные копии', section: 'Приватность' },
        { title: 'Родное приложение Windows и старт за 1 минуту', section: 'Интерфейс' },
        { title: 'Все функции Second Brain', section: 'Все функции' },
        { title: 'Почему стоит выбрать Second Brain', section: 'Итоги' }
      ],

      // Slide 1: Hero
      's1.iconAlt': 'Иконка Second Brain',
      's1.badgeName': 'Second Brain v1.2 · Личный Google для ваших файлов с ИИ',
      's1.badgeSub': 'Установщик Windows Setup.exe (~20 МБ) · 7 дней бесплатно · Интерфейс RU / EN',
      's1.h1': 'Думайте свободно.<br><span class="gradient-text keynote-mask">Система помнит всё.</span>',
      's1.lead': 'Это локальный поисковик с ИИ и база проверенных решений на вашем компьютере: находит нужную строку в Word, Excel, PowerPoint, PDF и заметках за доли секунды — как Google, только по вашим закрытым папкам и без отправки файлов в интернет.',
      's1.kpi1Label': 'форматов файлов: Word, Excel, PowerPoint, PDF, CSV, HTML, Markdown, TXT и логи',
      's1.kpi2Prefix': '~',
      's1.kpi2Suffix': ' мс',
      's1.kpi2Label': 'среднее время ответа — сразу с точной ссылкой на нужный файл и строку',
      's1.kpi3Suffix': '%',
      's1.kpi3Label': 'точность на 130 проверочных сценариях и 0 ложных срабатываний',
      's1.kpi4Prefix': '',
      's1.kpi4Suffix': ' ₽',
      's1.kpi4Label': '7 дней бесплатно на пробу → бессрочная лицензия без облака и обязательных подписок',
      's1.ctaStart': 'Смотреть презентацию →',
      's1.ctaTheme': 'Переключить тему (T)',
      's1.hint': '← / → слайды · G сетка · L язык · Клик по скриншотам — увеличение',

      // Slide 2: Pain & Solution
      's2.eyebrow': '<span class="eyebrow-dot"></span>По факту · Почему это нужно прямо сейчас',
      's2.h2': 'Порядок в документах вместо часов ручного поиска',
      's2.lead': 'Инструкции, прайсы, регламенты и прошлые решения уже есть на вашем диске — просто в нужный момент их невозможно быстро найти.',
      's2.painBadge': 'Знакомая боль',
      's2.painTitle': 'Что тормозит работу каждый день',
      's2.pain1': '<strong>Файлы разбросаны по десяткам папок:</strong> Word, Excel, PDF и заметки лежат в разных местах — поиск нужного абзаца съедает по 15–30 минут.',
      's2.pain2': '<strong>Обычные нейросети выдумывают:</strong> чат-боты не видят ваши локальные папки, а если загрузить документ вручную — могут нафантазировать детали.',
      's2.pain3': '<strong>Риск утечки данных:</strong> загружать договоры, прайсы, инструкции и клиентские разборы в чужое облако небезопасно и часто запрещено.',
      's2.pain4': '<strong>Опыт теряется:</strong> одно и то же решение приходится искать заново каждый месяц.',
      's2.solBadge': 'Решение Second Brain',
      's2.solTitle': 'Личная «вторая память» на вашем ПК',
      's2.sol1': '<strong>Указываете папку — готово:</strong> программа сама читает 9 форматов документов и автоматически подхватывает новые правки.',
      's2.sol2': '<strong>Ответ с точной цитатой:</strong> система показывает конкретный файл и номер строки — вы сразу видите источник, а не догадку.',
      's2.sol3': '<strong>Работает даже без интернета:</strong> все файлы и индекс остаются только на вашем диске.',
      's2.sol4': '<strong>Запоминает, что реально помогло:</strong> удачные решения сохраняются в карточки и сразу всплывают при похожем вопросе.',
      's2.use1Badge': 'Поддержка и сервис',
      's2.use1Title': 'Ответ клиенту за секунды',
      's2.use1Text': 'Вместо перебора инструкций — готовый проверенный шаг и ссылка на регламент за ~15 мс.',
      's2.use2Badge': 'Продажи, юристы, бухгалтерия',
      's2.use2Title': 'Прайсы и договоры без утечек',
      's2.use2Text': 'Поиск по Word, Excel и PDF на своём диске — без загрузки коммерческих файлов в облако.',
      's2.use3Badge': 'Инженеры и личная база',
      's2.use3Title': 'Свобода выбора нейросети',
      's2.use3Text': 'Работает без интернета или с любой моделью на равных — все прошлые решения всегда под рукой.',

      // Slide 3: How it works
      's3.eyebrow': '<span class="eyebrow-dot"></span>Точность без догадок',
      's3.h2': 'Система никогда не выдаёт догадку за проверенный факт',
      's3.lead': 'Каждый ответ проходит проверку по вашим документам и получает честный статус — вы всегда знаете, можно ли сразу действовать или стоит уточнить деталь.',
      's3.swipeHint': '← Проведите пальцем по схеме →',
      's3.svgAria': 'Как Second Brain находит ответ',
      's3.n1Title': '1. Ваш вопрос',
      's3.n1Sub1': 'Обычными словами,',
      's3.n1Sub2': 'кодом ошибки или темой',
      's3.n2Title': '2. Разбор смысла',
      's3.n2Sub1': 'Понимает опечатки,',
      's3.n2Sub2': 'отличает реальную проблему',
      's3.n2Sub3': 'от примеров и «вчера»',
      's3.n3Title': '3. Проверка файлов',
      's3.n3Sub1': 'Сверяет, не изменился ли',
      's3.n3Sub2': 'исходный документ',
      's3.n3Sub3': 'прямо перед ответом',
      's3.o1Title': 'Проверенный шаг',
      's3.o1Sub': 'Точное действие + ссылка на строку',
      's3.o2Title': 'Нужно уточнение',
      's3.o2Sub': '1 короткий вопрос и кнопки выбора',
      's3.o3Title': 'Цитата для сверки',
      's3.o3Sub': 'Найденный фрагмент в Word / PDF / Excel',
      's3.o4Title': 'Файл изменился / спор',
      's3.o4Sub': 'Не покажет устаревший совет вслепую',
      's3.detailDefault': '<strong>Нажмите на любой этап:</strong> вы пишете вопрос обычным языком — программа находит ответ локально за доли секунды, без интернета и без выдумок.',
      's3.tourBtn': '▶ Показать путь',
      's3.c1Badge': 'Проверенный шаг',
      's3.c1Text': '100% точность на 130 проверках. Устаревшие советы автоматически отсекаются.',
      's3.c2Badge': 'Уточнение',
      's3.c2Text': 'Если данных мало — задаст один понятный вопрос вместо того, чтобы угадывать.',
      's3.c3Badge': 'Цитата из файла',
      's3.c3Text': 'Открывает нужную страницу и подсвечивает конкретную строку в один клик.',
      's3.c4Badge': 'Контроль правок',
      's3.c4Text': 'Заметит любое изменение файла на диске и предупредит до того, как вы ошибётесь.',
      pipeDetails: {
        query: '<strong>1. Ваш вопрос:</strong> пишите своими словами, вставляйте код ошибки или тему. Поиск проходит на вашем компьютере за доли секунды — интернет не нужен.',
        understand: '<strong>2. Разбор смысла:</strong> система исправляет опечатки, выделяет коды ошибок и не путает текущую проблему с примерами, цитатами или тем, что было вчера.',
        verify: '<strong>3. Проверка актуальности:</strong> перед показом ответа программа сверяет исходные файлы на диске — если документ только что правили, вы не получите устаревший совет.',
        verified: '<strong>Проверенный шаг:</strong> найдено точное подтверждённое решение — вы сразу видите первое действие, имя файла, номер строки и дату последней проверки.',
        clarify: '<strong>Нужно уточнение:</strong> если в базе есть несколько похожих моделей или вариантов, система задаст один короткий вопрос с кнопками вместо того, чтобы угадывать.',
        source: '<strong>Цитата для сверки:</strong> найден подходящий фрагмент в Word, Excel, PDF или заметке. Вы видите точную строку и сразу понимаете, что это материал для сверки.',
        guard: '<strong>Файл изменился или есть спор:</strong> если исходный документ обновился или два правила противоречат друг другу, система честно предупредит и не даст ошибиться.'
      },

      // Slide 4: 9 Formats + Search
      's4.eyebrow': '<span class="eyebrow-dot"></span>Все рабочие файлы в одном окне',
      's4.h2': 'Читает Word, Excel, PowerPoint, PDF и заметки за ~15 мс',
      's4.formatsTitle': '9 форматов сразу из коробки',
      's4.f1': 'Word',
      's4.f2': 'Excel',
      's4.f3': 'Презентации',
      's4.f4': 'PDF',
      's4.f5': 'Таблицы',
      's4.f6': 'Веб-файлы',
      's4.f7': 'Markdown',
      's4.f8': 'Текст',
      's4.f9': 'Журналы',
      's4.dailyTitle': 'Удобно в повседневной работе',
      's4.daily1': '<strong>Быстрые фильтры и история:</strong> переключайте поиск между Карточками, Word, PDF, Excel и Заметками в 1 клик и возвращайтесь к последним запросам.',
      's4.daily2': '<strong>Автообновление папок:</strong> сохранили правку в Word или Excel — программа сама обновит поиск в фоне и покажет точную строку.',
      's4.daily3': '<strong>Никаких «левых» файлов:</strong> автоматически пропускает системный мусор и документы с паролями.',
      's4.tab1': 'Мгновенный поиск',
      's4.cap1': 'Мгновенный поиск: точный ответ, быстрые фильтры по форматам и кнопки фиксации результата',
      's4.tab2': 'Просмотр строки в Word',
      's4.cap2': 'Боковая панель источника: точная строка в файле Регламент.docx и копирование пути в один клик',
      's4.imgAlt': 'Поиск в Second Brain',

      // Slide 5: Verified Cards
      's5.eyebrow': '<span class="eyebrow-dot"></span>Живая память, которая учится на практике',
      's5.h2': 'Система запоминает, что реально сработало',
      's5.cardTitle': 'Порядок вместо забытых заметок',
      's5.f1': '<strong>Оценка в один клик:</strong> после применения совета нажмите «✓ Помогло», «✕ Не помогло» или «↗ Передано» — статистика копится автоматически.',
      's5.f2': '<strong>Умные предупреждения:</strong> если инструкция устарела или перестала помогать, она сама поднимается наверх списка, чтобы вы вовремя её обновили.',
      's5.f3': '<strong>Прозрачные правки:</strong> перед сохранением программа наглядно показывает, что было и что станет — случайно сломать карточку невозможно.',
      's5.f4': '<strong>Обычные текстовые файлы:</strong> карточки хранятся в понятном виде прямо в вашей папке — вы не привязаны к закрытой базе.',
      's5.tab1': 'Список решений',
      's5.cap1': 'Вкладка «Карточки»: статусы, счётчики «Помогло / Не помогло» и предупреждения об устаревших советах',
      's5.tab2': 'Наглядные правки',
      's5.cap2': 'Редактирование карточки: наглядное сравнение «было / стало» и запись заметки в историю',
      's5.imgAlt': 'Вкладка Карточки в Second Brain',

      // Slide 6: Any AI on Equal Terms
      's6.eyebrow': '<span class="eyebrow-dot"></span>Свобода выбора ИИ · Все модели на равных',
      's6.h2': 'Подключайте любую нейросеть — или работайте вообще без неё',
      's6.card1Title': 'ИИ отвечает строго по вашим документам',
      's6.f1': '<strong>Кликабельные ссылки [1], [2] и уточнение:</strong> каждое утверждение привязано к строке файла, а ответ можно сразу доуточнить кнопкой «Уточнить разбор».',
      's6.f2': '<strong>В базу решений за 1 клик:</strong> удачный разбор сразу превращается в новую проверенную карточку — только после вашего подтверждения.',
      's6.f3': '<strong>Общая память для ИИ-помощников без Python:</strong> всё встроено прямо в <code class="inline">SecondBrain.exe</code> — внешние ассистенты подключаются на равных условиях.',
      's6.card2Title': 'Любой провайдер или локальная модель на ПК',
      's6.ollama': 'Ollama (локально)',
      's6.card2Text': 'Никакой привязки к одному бренду: меняйте модель в любой момент или пользуйтесь быстрым поиском вообще без API-ключей.',
      's6.tab1': 'Разбор со ссылками',
      's6.cap1': 'Разбор с ИИ: ответ появляется в реальном времени со ссылками [1], [2] на конкретные строки документа',
      's6.tab2': 'В базу за 1 клик',
      's6.cap2': 'Сохранение разбора в карточку: предпросмотр изменений и обязательная галочка вашей проверки',
      's6.imgAlt': 'Разбор с ИИ в Second Brain',

      // Slide 7: Comparison
      's7.eyebrow': '<span class="eyebrow-dot"></span>Честное сравнение по факту',
      's7.h2': 'Почему Second Brain, а не Hermes, облачные ИИ или поиск Windows',
      's7.swipeHint': '← Проведите пальцем по таблице →',
      's7.th0': 'Критерий',
      's7.th1': 'Second Brain v1.2',
      's7.th2': 'Hermes (Nous Research)<br>и автономные агенты',
      's7.th3': 'Облачные ИИ и базы<br>(ChatGPT, Notion AI)',
      's7.th4': 'Обычный поиск<br>Windows / папки',
      's7.r1c0': 'Запуск и простота',
      's7.r1c1': '<span class="cmp-good">✓ Установщик Setup.exe (~20 МБ)</span><br>Установили как обычную программу — работает сразу (RU / EN)',
      's7.r1c2': '<span class="cmp-warn">Сложно для обычного ПК</span><br>Терминал, настройка окружения и конфигов',
      's7.r1c3': '<span class="cmp-good">Браузер</span><br>Но файлы нужно вручную загружать в облако',
      's7.r1c4': '<span class="cmp-good">Встроен</span><br>Но нет карточек решений и разбора вопросов',
      's7.r2c0': 'Без интернета и API-ключей',
      's7.r2c1': '<span class="cmp-good">✓ Да, полностью</span><br>Поиск по 9 форматам за ~15 мс без API и сети',
      's7.r2c2': '<span class="cmp-bad">✕ Нужна нейросеть</span><br>Зависит от API-бюджета или мощного ПК под LLM',
      's7.r2c3': '<span class="cmp-bad">✕ Только онлайн</span><br>Без интернета и аккаунта не работает',
      's7.r2c4': '<span class="cmp-good">✓ Локально</span><br>Но ищет только по именам и точным словам',
      's7.r3c0': 'Точность и контроль фактов',
      's7.r3c1': '<span class="cmp-good">✓ 100% опора на файл</span><br>Точная цитата и строка, 0 выдумок, контроль правок',
      's7.r3c2': '<span class="cmp-warn">Агент сам ведёт память</span><br>Дописывает MEMORY.md в фоне — может ошибиться',
      's7.r3c3': '<span class="cmp-bad">Риск галлюцинаций</span><br>Уверенно додумывает детали без строгой сверки',
      's7.r3c4': '<span class="cmp-warn">Много шума</span><br>Показывает список файлов без готового ответа',
      's7.r4c0': 'Безопасность файлов',
      's7.r4c1': '<span class="cmp-good">✓ 100% на вашем диске</span><br>Ничего не меняет без вас, скрывает пароли',
      's7.r4c2': '<span class="cmp-warn">Локально, но автономно</span><br>Агент сам правит заметки/навыки, если не ограничить',
      's7.r4c3': '<span class="cmp-bad">✕ Чужие серверы</span><br>Рабочие документы уходят в облако провайдера',
      's7.r4c4': '<span class="cmp-good">Локально</span><br>Но нет резервных копий базы знаний',
      's7.r5c0': 'Выбор ИИ и стоимость',
      's7.r5c1': '<span class="cmp-good">✓ 7 дней бесплатно → бессрочно</span><br>Любые нейросети на равных — без обязательной подписки',
      's7.r5c2': '<span class="cmp-warn">Оплата токенов</span><br>Фоновые ревью и диалоги расходуют API-баланс',
      's7.r5c3': '<span class="cmp-bad">Платная подписка</span><br>Ежемесячный платёж, лимиты загрузки и привязка',
      's7.r5c4': '<span class="cmp-bad">Нет ИИ</span><br>Нельзя разобрать сложный вопрос по документам',
      's7.note': '<strong>Итог сравнения:</strong> <strong>Hermes</strong> — отличный инструмент для разработчиков, готовых настраивать автономного агента в терминале и платить за его работу с моделью. <strong>Second Brain</strong> создан для реальной ежедневной работы на Windows: <strong>простота обычной программы + приватность локального диска + точность без выдумок + любая нейросеть на равных</strong>.',

      // Slide 8: Privacy & Reliability
      's8.eyebrow': '<span class="eyebrow-dot"></span>Безопасность по умолчанию',
      's8.h2': 'Ваши документы принадлежат только вам',
      's8.lead': 'Подходит для коммерческих прайсов, внутренних регламентов, клиентской поддержки и личных архивов.',
      's8.c1Badge': 'Локальный диск',
      's8.c1Title': 'Файлы не уходят в облако',
      's8.c1Text': 'Поиск, индекс и история работают на вашем компьютере. Вы сами решаете, подключать ли внешнюю нейросеть.',
      's8.c2Badge': 'Полный контроль',
      's8.c2Title': 'Никаких скрытых правок',
      's8.c2Text': 'Программа не редактирует ваши документы сама по себе — любое изменение происходит только с вашего согласия.',
      's8.c3Badge': 'Защита секретов',
      's8.c3Title': 'Фильтр паролей и шифрование',
      's8.c3Text': 'Файлы с паролями и токенами автоматически пропускаются, а ключи ИИ шифруются встроенной защитой Windows.',
      's8.c4Badge': 'Надёжность',
      's8.c4Title': 'Бэкап и восстановление в 1 клик',
      's8.c4Text': 'На вкладке «Обзор» можно сохранить целостную копию базы знаний и в любой момент восстановить её с проверкой целостности.',
      's8.imgAlt': 'Вкладка Обзор: резервная копия, восстановление и защита секретов',
      's8.imgCap': 'Вкладка «Обзор»: автоиндексация, бэкап и восстановление в 1 клик, автоматический пропуск файла с паролем',

      // Slide 9: Native Windows App + Quick Start
      's9.eyebrow': '<span class="eyebrow-dot"></span>Простота обычной программы',
      's9.h2': 'Запустили Setup.exe — и сразу работаете',
      's9.themeBtn': '◐ Примерить светлую / тёмную тему',
      's9.stepsTitle': 'Старт за 3 простых шага',
      's9.step1Title': 'Установите Setup.exe',
      's9.step1Text': 'Классический установщик ~20 МБ с интерфейсом RU / EN, без браузера и сложных настроек.',
      's9.step2Title': 'Выберите папку',
      's9.step2Text': 'Укажите каталог с Word, Excel, PowerPoint, PDF или заметками — можно добавить несколько.',
      's9.step3Title': 'Нажмите <span class="hotkey-pill">Ctrl+Alt+K</span>',
      's9.step3Text': 'Вызывайте окно из трея поверх любых программ и получайте ответ за ~15 мс.',
      's9.designTitle': 'Аккуратный дизайн для долгой работы',
      's9.d1': '<strong>Системный трей и глобальный хоткей:</strong> живёт в трее Windows и мгновенно всплывает по <code class="inline">Ctrl+Alt+K</code> поверх Word, Excel или браузера.',
      's9.d2': '<strong>Интерфейс RU / EN и две темы:</strong> переключение языка в 1 клик и спокойная светлая/тёмная палитра Liquid Glass.',
      's9.d3': '<strong>7 дней бесплатно на пробу:</strong> тестируйте все функции на своих файлах без ограничений, затем переходите на бессрочную лицензию.',
      's9.compactTitle': 'Компактное окно Windows рядом с работой',
      's9.compactSub': 'Удобно закрепить сбоку экрана — всё читаемо, ничего не обрезается и не мешает.',
      's9.compactAlt': 'Компактное окно Second Brain в Windows',

      // Slide 10: Full Feature Catalog
      's10.eyebrow': '<span class="eyebrow-dot"></span>Полный набор возможностей · Понятно без IT-опыта',
      's10.h2': 'Всё, что умеет Second Brain — для работы, учёбы и жизни',
      's10.lead': 'Создано не для программистов, а для всех, кто каждый день работает с документами, презентациями, таблицами и нейросетями.',
      's10.c1Badge': '1 · Поиск по файлам',
      's10.c1Title': 'Мгновенный поиск по 9 форматам',
      's10.c1Text': 'Читает Word, Excel, PowerPoint, PDF, таблицы, заметки, веб-страницы и журналы. Понимает опечатки, фильтрует по типу файла, помнит историю запросов и открывает точную строку.',
      's10.c2Badge': '2 · Работа с ИИ',
      's10.c2Title': 'Разбор с любой нейросетью',
      's10.c2Text': 'Подключайте Claude, Gemini, DeepSeek, Qwen, Kimi, GLM, OpenRouter, OpenAI или локальную модель. Ответ приходит со ссылками [1], [2] на ваши документы и доуточняется в 1 клик.',
      's10.c3Badge': '3 · База решений',
      's10.c3Title': 'Карточки проверенных ответов',
      's10.c3Text': 'Превращайте удачные ответы и инструкции в карточки за 1 клик. Оценки «Помогло / Не помогло», предупреждения об устаревших советах и наглядные правки «было / стало».',
      's10.c4Badge': '4 · Общая память',
      's10.c4Title': 'Не загружайте файлы заново',
      's10.c4Text': 'Один раз подключили рабочие папки — и ваши ИИ-помощники сами берут нужные факты из договоров, прайсов и презентаций, без ручной загрузки в каждый новый чат.',
      's10.c5Badge': '5 · Удобство Windows',
      's10.c5Title': 'Setup.exe (~20 МБ), RU / EN и Ctrl+Alt+K',
      's10.c5Text': 'Классическая программа для Windows с интерфейсом на русском и английском. Живёт в трее, всплывает по <code class="inline">Ctrl+Alt+K</code> и держит отдельные базы для разных проектов.',
      's10.c6Badge': '6 · Приватность и бэкапы',
      's10.c6Title': 'Полный контроль и 7 дней бесплатно',
      's10.c6Text': 'Работает без интернета, не отправляет файлы в облако, скрывает пароли, делает бэкап и восстановление в 1 клик. Пробуйте 7 дней бесплатно перед бессрочной лицензией.',
      's10.a1Title': 'Юристы и бухгалтеры',
      's10.a1Sub': 'договоры, законы, акты в Word и PDF',
      's10.a2Title': 'Менеджеры и продажи',
      's10.a2Sub': 'прайсы Excel, КП и презентации',
      's10.a3Title': 'Предприниматели и команды',
      's10.a3Sub': 'регламенты, инструкции, переписки',
      's10.a4Title': 'Авторы, учёба и личные дела',
      's10.a4Sub': 'конспекты, заметки, архивы и идеи',

      // Slide 11: Finale
      's11.eyebrow': '<span class="eyebrow-dot"></span>Second Brain v1.2 · 7 дней бесплатно на пробу',
      's11.h1': 'Ваш второй мозг<br><span class="gradient-text keynote-mask">уже включён.</span>',
      's11.lead': 'Один раз поставили Setup.exe — и все ваши инструкции, таблицы, договоры и прошлые решения всегда под рукой за доли секунды.',
      's11.k1Badge': 'Окупается с 1-го дня',
      's11.k1Val': '~15 мс',
      's11.k1Text': 'Экономит часы ручного поиска по Word, Excel, PowerPoint, PDF и заметкам каждую неделю.',
      's11.k2Badge': '100% приватность',
      's11.k2Val': '0 ₽ / облако',
      's11.k2Text': 'Файлы не покидают ваш компьютер. 7 дней бесплатно на пробу → бессрочная лицензия без абонентки.',
      's11.k3Badge': 'Точность без выдумок',
      's11.k3Val': '100% / 130',
      's11.k3Text': '100% точность на 130 проверках и 0 ложных срабатываний. Всегда ссылка на нужную строку.',
      's11.k4Badge': 'Просто и свободно',
      's11.k4Val': '~20 МБ',
      's11.k4Text': 'Классический установщик Setup.exe с интерфейсом RU / EN. Работает без сети или с любой нейросетью.',
      's11.offerLead': '<strong>Что вы получаете:</strong>',
      's11.offer1': '✓ 7 дней бесплатно на пробу → бессрочная лицензия без абонентки',
      's11.offer2': '✓ Классический установщик Setup.exe (~20 МБ) · без Python и интернета',
      's11.offer3': '✓ Интерфейс RU / EN + помощь с запуском в Telegram',
      's11.ctaBuy': 'Приобрести · Telegram @sillkiin',
      's11.ctaRestart': '↺ В начало',
      's11.ctaOverview': '⊞ Обзор всех 11 слайдов (G)'
    },

    en: {
      'meta.title': 'Second Brain v1.2 — Private Desktop Knowledge Base Without Cloud or Guesswork',
      'meta.description': 'Second Brain v1.2 for Windows (Setup.exe, ~20 MB): 7-day free trial, RU / EN interface, instant ~15 ms search across Word, Excel, PowerPoint, PDF, and notes with exact line citations and 100% local privacy.',

      // HUD & Navigation
      'hud.motionOn': '✦ Motion',
      'hud.motionOff': '✦ Paused',
      'hud.motionTitle': 'Pause or resume background motion (M)',
      'hud.themeLight': 'Light',
      'hud.themeDark': 'Dark',
      'hud.themeTitle': 'Switch light / dark theme (T)',
      'hud.slides': 'Slides',
      'hud.slidesTitle': 'Slide overview grid (G)',
      'hud.langBtn': 'RU',
      'hud.langTitle': 'Переключить на русский (L)',
      'hud.langAria': 'Switch language to Russian',
      'hud.buy': 'Buy',
      'hud.buyTitle': 'Get Second Brain on Telegram @sillkiin',
      'nav.aria': 'Slide navigation',
      'nav.prevAria': 'Previous slide',
      'nav.prevTitle': 'Back (←)',
      'nav.nextAria': 'Next slide',
      'nav.nextTitle': 'Next (→)',
      'nav.dotsAria': 'Slides',
      'nav.slideWord': 'Slide',
      'lightbox.aria': 'Screenshot preview',
      'lightbox.close': 'Close',
      'overview.aria': 'Slide overview',
      'overview.title': 'All slides — Second Brain v1.2',
      'overview.close': 'Close (Esc)',
      'common.zoomHint': 'Click to zoom',

      // Slide titles & sections
      slides: [
        { title: 'Second Brain v1.2', section: 'Overview' },
        { title: 'Problem & Solution', section: 'Why It Matters' },
        { title: 'How It Finds Verified Answers', section: 'How It Works' },
        { title: 'Instant Search Across 9 Formats', section: 'Features' },
        { title: 'Verified Solution Cards', section: 'Features' },
        { title: 'Works With Any AI on Equal Terms', section: 'AI Freedom' },
        { title: 'Comparison: Second Brain vs Hermes & Others', section: 'Comparison' },
        { title: 'Privacy, Security & 1-Click Backups', section: 'Privacy' },
        { title: 'Native Windows App & 1-Minute Setup', section: 'Experience' },
        { title: 'Everything Second Brain Can Do', section: 'All Features' },
        { title: 'Why Choose Second Brain', section: 'Get Started' }
      ],

      // Slide 1: Hero
      's1.iconAlt': 'Second Brain app icon',
      's1.badgeName': 'Second Brain v1.2 · Private AI Search for Your PC',
      's1.badgeSub': 'Windows Installer Setup.exe (~20 MB) · 7-day free trial · RU / EN interface',
      's1.h1': 'Think freely.<br><span class="gradient-text keynote-mask">Your system remembers everything.</span>',
      's1.lead': 'A local AI search engine and verified knowledge base on your PC: finds the exact line across Word, Excel, PowerPoint, PDF, and notes in milliseconds — like Google, strictly for your private folders with zero cloud uploads.',
      's1.kpi1Label': 'file formats out of the box: Word, Excel, PowerPoint, PDF, CSV, HTML, Markdown, TXT, and logs',
      's1.kpi2Prefix': '~',
      's1.kpi2Suffix': ' ms',
      's1.kpi2Label': 'average response time — complete with the exact file name and line reference',
      's1.kpi3Suffix': '%',
      's1.kpi3Label': 'accuracy across 130 verification checks with zero false positives',
      's1.kpi4Prefix': '$',
      's1.kpi4Suffix': '',
      's1.kpi4Label': '7-day free trial → lifetime license with no cloud fees or mandatory subscriptions',
      's1.ctaStart': 'Explore presentation →',
      's1.ctaTheme': 'Switch theme (T)',
      's1.hint': '← / → slides · G grid · L language · Click any screenshot to zoom',

      // Slide 2: Pain & Solution
      's2.eyebrow': '<span class="eyebrow-dot"></span>The Reality · Why You Need This Today',
      's2.h2': 'Instant clarity across your documents — not hours of digging',
      's2.lead': 'Your playbooks, price lists, policies, and past fixes are already on your drive — they are just impossible to find the moment you need them.',
      's2.painBadge': 'The daily friction',
      's2.painTitle': 'What slows your day down',
      's2.pain1': '<strong>Files scattered across dozens of folders:</strong> Word, Excel, PDFs, and notes live everywhere — hunting for one paragraph eats 15–30 minutes.',
      's2.pain2': '<strong>Standard chatbots make things up:</strong> they cannot see your local folders, and even when you upload a file manually, they still invent details.',
      's2.pain3': '<strong>Data-leak risk:</strong> uploading contracts, pricing sheets, SOPs, and client notes to someone else’s cloud is unsafe — and often forbidden.',
      's2.pain4': '<strong>Hard-won fixes get forgotten:</strong> you end up solving the exact same issue from scratch every month.',
      's2.solBadge': 'The Second Brain way',
      's2.solTitle': 'A private “second memory” right on your PC',
      's2.sol1': '<strong>Pick a folder — you’re set:</strong> the app reads 9 document formats automatically and stays in sync whenever you save an edit.',
      's2.sol2': '<strong>Answers backed by exact lines:</strong> every result shows the source file and line number so you see proof, not guesswork.',
      's2.sol3': '<strong>Works completely offline:</strong> your files and search index stay strictly on your own drive.',
      's2.sol4': '<strong>Remembers what actually worked:</strong> proven fixes turn into reusable cards that surface immediately next time.',
      's2.use1Badge': 'Support & Operations',
      's2.use1Title': 'Answer clients in seconds',
      's2.use1Text': 'Skip digging through manuals — get the verified next step and exact policy line in ~15 ms.',
      's2.use2Badge': 'Sales, Legal & Finance',
      's2.use2Title': 'Contracts & pricing with zero leaks',
      's2.use2Text': 'Search Word, Excel, and PDF files on your own PC without uploading sensitive files to the cloud.',
      's2.use3Badge': 'Specialists & Personal KB',
      's2.use3Title': 'Total AI freedom',
      's2.use3Text': 'Work offline or connect any AI model on equal terms — every past solution stays at your fingertips.',

      // Slide 3: How it works
      's3.eyebrow': '<span class="eyebrow-dot"></span>Accuracy Without Guesswork',
      's3.h2': 'Never mistakes a guess for a verified fact',
      's3.lead': 'Every answer is checked against your actual files and gets an honest status — so you always know when to act immediately and when to double-check.',
      's3.swipeHint': '← Swipe diagram horizontally →',
      's3.svgAria': 'How Second Brain finds a verified answer',
      's3.n1Title': '1. Your question',
      's3.n1Sub1': 'In plain words,',
      's3.n1Sub2': 'error code, or topic',
      's3.n2Title': '2. Intent analysis',
      's3.n2Sub1': 'Handles typos and',
      's3.n2Sub2': 'separates real issues',
      's3.n2Sub3': 'from examples or past notes',
      's3.n3Title': '3. File check',
      's3.n3Sub1': 'Verifies if the source',
      's3.n3Sub2': 'document changed',
      's3.n3Sub3': 'right before answering',
      's3.o1Title': 'Verified step',
      's3.o1Sub': 'Exact action + line reference',
      's3.o2Title': 'Needs clarification',
      's3.o2Sub': '1 short question with quick buttons',
      's3.o3Title': 'Source excerpt',
      's3.o3Sub': 'Exact match in Word / PDF / Excel',
      's3.o4Title': 'File changed / conflict',
      's3.o4Sub': 'Never shows stale advice blindly',
      's3.detailDefault': '<strong>Click any step:</strong> ask in everyday language — Second Brain finds the answer locally in milliseconds, offline and without guesswork.',
      's3.tourBtn': '▶ Walk through',
      's3.c1Badge': 'Verified step',
      's3.c1Text': '100% accuracy across 130 checks. Outdated instructions are automatically filtered out.',
      's3.c2Badge': 'Clarification',
      's3.c2Text': 'When details are missing, it asks one clear question instead of guessing.',
      's3.c3Badge': 'Source excerpt',
      's3.c3Text': 'Opens the exact document and highlights the matching line in a single click.',
      's3.c4Badge': 'Change guard',
      's3.c4Text': 'Detects any file edit on disk and alerts you before you follow outdated advice.',
      pipeDetails: {
        query: '<strong>1. Your question:</strong> type in your own words, paste an error code, or search a topic. Everything runs locally in milliseconds — no internet needed.',
        understand: '<strong>2. Intent analysis:</strong> fixes typos, spots error codes, and separates your current issue from examples, quotes, or yesterday’s notes.',
        verify: '<strong>3. File verification:</strong> before showing an answer, Second Brain checks your files on disk — if a document was just edited, you won’t get stale advice.',
        verified: '<strong>Verified step:</strong> a confirmed solution was found — you immediately see the first action, file name, line number, and last verified date.',
        clarify: '<strong>Needs clarification:</strong> if several models or variants match, the app asks one concise question with quick buttons instead of guessing.',
        source: '<strong>Source excerpt:</strong> a relevant passage was found in Word, Excel, PDF, or notes. You see the exact line and know it is reference material to verify.',
        guard: '<strong>File changed or conflict:</strong> if the source file was modified or two rules disagree, the app warns you honestly instead of leading you astray.'
      },

      // Slide 4: 9 Formats + Search
      's4.eyebrow': '<span class="eyebrow-dot"></span>All Your Working Files in One Place',
      's4.h2': 'Reads Word, Excel, PowerPoint, PDF, and notes in ~15 ms',
      's4.formatsTitle': '9 formats ready out of the box',
      's4.f1': 'Word',
      's4.f2': 'Excel',
      's4.f3': 'Slides',
      's4.f4': 'PDF',
      's4.f5': 'Tables',
      's4.f6': 'Web pages',
      's4.f7': 'Markdown',
      's4.f8': 'Plain text',
      's4.f9': 'Logs',
      's4.dailyTitle': 'Built for real everyday work',
      's4.daily1': '<strong>Quick filters & history:</strong> switch between Cards, Word, PDF, Excel, and Notes in 1 click and jump back to recent queries.',
      's4.daily2': '<strong>Live folder sync:</strong> save an edit in Word or Excel and Second Brain updates its index quietly in the background.',
      's4.daily3': '<strong>Zero clutter or leaks:</strong> automatically skips system junk and password-bearing files.',
      's4.tab1': 'Instant Search',
      's4.cap1': 'Instant search: verified answer, 1-click format filters, and quick outcome feedback buttons',
      's4.tab2': 'Word Line Preview',
      's4.cap2': 'Source preview drawer: exact highlighted line inside a Word document with 1-click path copy',
      's4.imgAlt': 'Search inside Second Brain',

      // Slide 5: Verified Cards
      's5.eyebrow': '<span class="eyebrow-dot"></span>Living Memory That Learns From Real Work',
      's5.h2': 'Remembers what actually solved the problem',
      's5.cardTitle': 'Clarity instead of forgotten notes',
      's5.f1': '<strong>One-click feedback:</strong> after trying a fix, tap “✓ Worked”, “✕ Didn’t help”, or “↗ Escalated” — reliability stats update automatically.',
      's5.f2': '<strong>Smart freshness alerts:</strong> if a guide gets outdated or stops helping, it rises to the top so you can refresh it in time.',
      's5.f3': '<strong>Clear before/after edits:</strong> before saving, you see a clean side-by-side preview of what changes — impossible to break a card by accident.',
      's5.f4': '<strong>Plain readable files:</strong> cards are stored as clean text files right in your folder — zero vendor lock-in.',
      's5.tab1': 'Solution Cards',
      's5.cap1': 'Cards tab: verification statuses, “Worked / Didn’t help” counters, and alerts for aging guides',
      's5.tab2': 'Visual Editing',
      's5.cap2': 'Card editor: clear before/after diff preview and built-in change history notes',
      's5.imgAlt': 'Cards tab in Second Brain',

      // Slide 6: Any AI on Equal Terms
      's6.eyebrow': '<span class="eyebrow-dot"></span>Total AI Freedom · Every Model on Equal Terms',
      's6.h2': 'Connect any AI model — or work completely without one',
      's6.card1Title': 'AI answers grounded strictly in your documents',
      's6.f1': '<strong>Clickable citations [1], [2] & follow-ups:</strong> every claim links straight to the source line, and you can refine any answer with a follow-up question.',
      's6.f2': '<strong>Save to your library in 1 click:</strong> turn a great AI breakdown into a verified card — only after your explicit approval.',
      's6.f3': '<strong>Shared memory for AI assistants, zero Python:</strong> everything is built right into <code class="inline">SecondBrain.exe</code> so external assistants connect on equal terms.',
      's6.card2Title': 'Any cloud provider or local model on your PC',
      's6.ollama': 'Ollama (local)',
      's6.card2Text': 'Zero lock-in to any single vendor: switch models anytime, or use instant local search with no API keys at all.',
      's6.tab1': 'Cited AI Answer',
      's6.cap1': 'AI breakdown: streams in real time with clickable [1], [2] citations pointing to exact document lines',
      's6.tab2': 'Save Card in 1 Click',
      's6.cap2': 'Save as solution card: full change preview plus your required verification check before saving',
      's6.imgAlt': 'AI breakdown in Second Brain',

      // Slide 7: Comparison
      's7.eyebrow': '<span class="eyebrow-dot"></span>Honest Side-by-Side Comparison',
      's7.h2': 'Why Second Brain instead of Hermes, cloud AI, or Windows Search',
      's7.swipeHint': '← Swipe table horizontally →',
      's7.th0': 'Criteria',
      's7.th1': 'Second Brain v1.2',
      's7.th2': 'Hermes (Nous Research)<br>& autonomous agents',
      's7.th3': 'Cloud AI & workspaces<br>(ChatGPT, Notion AI)',
      's7.th4': 'Built-in Windows<br>Search / folders',
      's7.r1c0': 'Setup & ease of use',
      's7.r1c1': '<span class="cmp-good">✓ Classic Setup.exe (~20 MB)</span><br>Installs like a standard Windows app — ready in seconds (RU / EN)',
      's7.r1c2': '<span class="cmp-warn">Complex for everyday PCs</span><br>Terminal setup, environments, and config files',
      's7.r1c3': '<span class="cmp-good">Browser-based</span><br>Requires manually uploading files to the cloud',
      's7.r1c4': '<span class="cmp-good">Built-in</span><br>No solution cards, verification, or Q&A flow',
      's7.r2c0': 'Offline & no API keys',
      's7.r2c1': '<span class="cmp-good">✓ 100% offline-ready</span><br>Searches 9 formats in ~15 ms with no API or internet',
      's7.r2c2': '<span class="cmp-bad">✕ Requires an LLM</span><br>Depends on API spend or heavy local GPU hardware',
      's7.r2c3': '<span class="cmp-bad">✕ Online only</span><br>Cannot work without internet and a cloud account',
      's7.r2c4': '<span class="cmp-good">✓ Local</span><br>Matches file names and exact keywords only',
      's7.r3c0': 'Accuracy & fact control',
      's7.r3c1': '<span class="cmp-good">✓ 100% grounded in files</span><br>Exact quote & line, zero guesswork, change detection',
      's7.r3c2': '<span class="cmp-warn">Agent edits memory itself</span><br>Rewrites MEMORY.md in the background — can drift',
      's7.r3c3': '<span class="cmp-bad">Hallucination risk</span><br>Confidently invents details without strict checks',
      's7.r3c4': '<span class="cmp-warn">Lots of noise</span><br>Returns a list of files instead of a clear answer',
      's7.r4c0': 'File privacy & safety',
      's7.r4c1': '<span class="cmp-good">✓ 100% on your drive</span><br>Never edits files silently; skips password files',
      's7.r4c2': '<span class="cmp-warn">Local, yet autonomous</span><br>Agent modifies notes/skills unless tightly restricted',
      's7.r4c3': '<span class="cmp-bad">✕ Third-party servers</span><br>Your working documents leave your PC for the cloud',
      's7.r4c4': '<span class="cmp-good">Local</span><br>No structured knowledge backups or restore',
      's7.r5c0': 'AI choice & pricing',
      's7.r5c1': '<span class="cmp-good">✓ 7-day free trial → lifetime</span><br>Use any AI model on equal terms — no mandatory subscription',
      's7.r5c2': '<span class="cmp-warn">Ongoing token costs</span><br>Background reviews and chats burn API credits',
      's7.r5c3': '<span class="cmp-bad">Monthly subscription</span><br>Recurring fees, upload limits, and vendor lock-in',
      's7.r5c4': '<span class="cmp-bad">No AI option</span><br>Cannot synthesize complex answers from documents',
      's7.note': '<strong>Bottom line:</strong> <strong>Hermes</strong> is great for developers happy to configure an autonomous terminal agent and pay for ongoing model calls. <strong>Second Brain</strong> is built for real everyday work on Windows: <strong>one-click desktop simplicity + local-disk privacy + verified accuracy + any AI model on equal terms</strong>.',

      // Slide 8: Privacy & Reliability
      's8.eyebrow': '<span class="eyebrow-dot"></span>Private & Safe by Default',
      's8.h2': 'Your documents stay yours — always',
      's8.lead': 'Safe for commercial price lists, internal policies, client support, legal archives, and personal notes.',
      's8.c1Badge': 'Local drive',
      's8.c1Title': 'Files never go to the cloud',
      's8.c1Text': 'Search, indexing, and history all run on your PC. You decide if and when to connect an external AI model.',
      's8.c2Badge': 'Full control',
      's8.c2Title': 'Zero silent edits',
      's8.c2Text': 'The app never modifies your documents behind your back — every update requires your explicit confirmation.',
      's8.c3Badge': 'Secret guard',
      's8.c3Title': 'Password filter & encryption',
      's8.c3Text': 'Files containing passwords or tokens are skipped automatically, and API keys are encrypted using Windows protection.',
      's8.c4Badge': 'Reliability',
      's8.c4Title': '1-click backup & restore',
      's8.c4Text': 'Save a complete snapshot of your knowledge base from the Overview tab and restore it anytime with integrity checks.',
      's8.imgAlt': 'Overview tab: 1-click backup, restore, and password file protection',
      's8.imgCap': 'Overview tab: live auto-indexing, 1-click backup & restore, and automatic skipping of password files',

      // Slide 9: Native Windows App + Quick Start
      's9.eyebrow': '<span class="eyebrow-dot"></span>Classic Desktop Simplicity',
      's9.h2': 'Run Setup.exe — and start working right away',
      's9.themeBtn': '◐ Try Light / Dark Theme',
      's9.stepsTitle': 'Up and running in 3 simple steps',
      's9.step1Title': 'Run Setup.exe',
      's9.step1Text': 'Classic ~20 MB Windows installer with RU / EN interface — no browser, no complex setup.',
      's9.step2Title': 'Pick your folder',
      's9.step2Text': 'Point it to your Word, Excel, PowerPoint, PDF, or notes folder — add as many as you like.',
      's9.step3Title': 'Press <span class="hotkey-pill">Ctrl+Alt+K</span>',
      's9.step3Text': 'Summon the app from your system tray over any window and get answers in ~15 ms.',
      's9.designTitle': 'Calm, focused design for all-day use',
      's9.d1': '<strong>System tray & global shortcut:</strong> sits quietly in the Windows tray and pops up via <code class="inline">Ctrl+Alt+K</code> over Word, Excel, or your browser.',
      's9.d2': '<strong>RU / EN interface & two themes:</strong> switch languages in 1 click and enjoy a calm Light / Dark Liquid Glass palette.',
      's9.d3': '<strong>7-day free trial:</strong> test every feature on your own files with zero limits before moving to a lifetime license.',
      's9.compactTitle': 'Compact Windows sidebar right next to your work',
      's9.compactSub': 'Snap it to the side of your screen — crisp, readable, and never gets in the way.',
      's9.compactAlt': 'Compact Second Brain window on Windows',

      // Slide 10: Full Feature Catalog
      's10.eyebrow': '<span class="eyebrow-dot"></span>Complete Feature Set · Zero Tech Jargon Required',
      's10.h2': 'Everything Second Brain does — for work, study, and daily life',
      's10.lead': 'Designed not just for engineers, but for anyone who works with documents, spreadsheets, slides, and AI every day.',
      's10.c1Badge': '1 · File Search',
      's10.c1Title': 'Instant search across 9 formats',
      's10.c1Text': 'Reads Word, Excel, PowerPoint, PDF, CSV, HTML, Markdown, TXT, and logs. Handles typos, filters by type, remembers query history, and jumps straight to the exact line.',
      's10.c2Badge': '2 · AI Breakdown',
      's10.c2Title': 'Works with any AI model',
      's10.c2Text': 'Connect Claude, Gemini, DeepSeek, Qwen, Kimi, GLM, OpenRouter, OpenAI, or a local model. Every answer cites [1], [2] lines from your files and supports instant follow-ups.',
      's10.c3Badge': '3 · Solution Library',
      's10.c3Title': 'Verified answer cards',
      's10.c3Text': 'Turn proven answers and guides into cards in 1 click. Track “Worked / Didn’t help” stats, catch aging instructions early, and review clear before/after edits.',
      's10.c4Badge': '4 · Shared Memory',
      's10.c4Title': 'Stop re-uploading the same files',
      's10.c4Text': 'Connect your folders once and let your AI assistants pull exact facts from contracts, price lists, and slide decks — no manual uploads into every new chat.',
      's10.c5Badge': '5 · Native Windows',
      's10.c5Title': 'Setup.exe (~20 MB), RU / EN & Ctrl+Alt+K',
      's10.c5Text': 'Classic Windows desktop app with built-in Russian & English UI. Lives in the tray, opens via <code class="inline">Ctrl+Alt+K</code>, and keeps separate spaces for different projects.',
      's10.c6Badge': '6 · Privacy & Backups',
      's10.c6Title': 'Full control & 7-day free trial',
      's10.c6Text': 'Works offline, never uploads files to the cloud, filters out password files, and backs up or restores in 1 click. Try everything free for 7 days before a lifetime license.',
      's10.a1Title': 'Legal & Finance',
      's10.a1Sub': 'contracts, regulations, Word & PDF records',
      's10.a2Title': 'Sales & Managers',
      's10.a2Sub': 'Excel price lists, proposals & slide decks',
      's10.a3Title': 'Founders & Teams',
      's10.a3Sub': 'SOPs, playbooks, onboarding & notes',
      's10.a4Title': 'Writers, Study & Personal',
      's10.a4Sub': 'research notes, archives, drafts & ideas',

      // Slide 11: Finale
      's11.eyebrow': '<span class="eyebrow-dot"></span>Second Brain v1.2 · 7-day free trial',
      's11.h1': 'Your second brain<br><span class="gradient-text keynote-mask">is ready now.</span>',
      's11.lead': 'Install Setup.exe once — and keep every guide, spreadsheet, contract, and proven fix milliseconds away.',
      's11.k1Badge': 'Pays off on day 1',
      's11.k1Val': '~15 ms',
      's11.k1Text': 'Saves hours of manual digging across Word, Excel, PowerPoint, PDF, and notes every single week.',
      's11.k2Badge': '100% private',
      's11.k2Val': '$0 / cloud',
      's11.k2Text': 'Your files never leave your PC. 7-day free trial → lifetime license with zero recurring fees.',
      's11.k3Badge': 'Zero guesswork',
      's11.k3Val': '100% / 130',
      's11.k3Text': '100% accuracy across 130 checks and 0 false positives. Always backed by the exact source line.',
      's11.k4Badge': 'Simple & open',
      's11.k4Val': '~20 MB',
      's11.k4Text': 'Classic Windows Setup.exe with RU / EN interface. Works offline or with any AI model on equal terms.',
      's11.offerLead': '<strong>What you get:</strong>',
      's11.offer1': '✓ 7-day free trial → lifetime license, no recurring fees',
      's11.offer2': '✓ Classic Windows Setup.exe (~20 MB) · no Python or internet required',
      's11.offer3': '✓ RU / EN interface + personal setup help in Telegram',
      's11.ctaBuy': 'Get Second Brain · Telegram @sillkiin',
      's11.ctaRestart': '↺ Back to start',
      's11.ctaOverview': '⊞ View all 11 slides (G)'
    }
  };

  let currentLang = 'ru';

  function normalizeLang(val) {
    if (!val) return null;
    const v = String(val).trim().toLowerCase();
    if (v === 'en' || v.startsWith('en-')) return 'en';
    if (v === 'ru' || v.startsWith('ru-')) return 'ru';
    return null;
  }

  function getInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const fromUrl = normalizeLang(params.get('lang'));
      if (fromUrl) return fromUrl;
    } catch (_) {}
    try {
      const saved = normalizeLang(localStorage.getItem(STORAGE_KEY));
      if (saved) return saved;
    } catch (_) {}
    try {
      const navLang = String(navigator.language || (navigator.languages && navigator.languages[0]) || '').trim().toLowerCase();
      if (navLang.startsWith('ru') || navLang.startsWith('be') || navLang.startsWith('kk')) {
        return 'ru';
      }
      if (navLang) return 'en';
    } catch (_) {}
    return 'en';
  }

  function t(key, lang = currentLang) {
    const pack = DICT[lang] || DICT.ru;
    return pack[key] !== undefined ? pack[key] : (DICT.ru[key] !== undefined ? DICT.ru[key] : '');
  }

  function localizeScreenshotPath(src, lang = currentLang) {
    if (!src) return src;
    const match = String(src).match(/^(.*assets\/screenshots\/)(?:en\/)?([^/?#]+\.png)(.*)$/i);
    if (!match) return src;
    const [, prefix, file, suffix] = match;
    return lang === 'en' ? `${prefix}en/${file}${suffix}` : `${prefix}${file}${suffix}`;
  }

  function applyLang(lang, options = {}) {
    const next = normalizeLang(lang) || 'ru';
    currentLang = next;
    const pack = DICT[next];

    document.documentElement.lang = next;
    document.documentElement.setAttribute('data-lang', next);
    document.title = pack['meta.title'];

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', pack['meta.description']);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (pack[key] !== undefined) el.textContent = pack[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (pack[key] !== undefined) el.innerHTML = pack[key];
    });

    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const key = el.getAttribute('data-i18n-title');
      if (pack[key] !== undefined) el.setAttribute('title', pack[key]);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (pack[key] !== undefined) el.setAttribute('aria-label', pack[key]);
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const key = el.getAttribute('data-i18n-alt');
      if (pack[key] !== undefined) el.setAttribute('alt', pack[key]);
    });

    document.querySelectorAll('[data-i18n-cap]').forEach((el) => {
      const key = el.getAttribute('data-i18n-cap');
      if (pack[key] !== undefined) el.dataset.cap = pack[key];
    });

    // Update KPI prefixes/suffixes & displayed values
    document.querySelectorAll('.kpi-value[data-count]').forEach((el) => {
      const pKey = el.getAttribute('data-i18n-prefix');
      const sKey = el.getAttribute('data-i18n-suffix');
      if (pKey && pack[pKey] !== undefined) el.dataset.prefix = pack[pKey];
      if (sKey && pack[sKey] !== undefined) el.dataset.suffix = pack[sKey];
      const count = el.dataset.count || '0';
      const prefix = el.dataset.prefix || '';
      const suffix = el.dataset.suffix || '';
      el.textContent = `${prefix}${count}${suffix}`;
    });

    // Localize all gallery tab data-img paths and all screenshot <img> elements
    document.querySelectorAll('.seg-tab[data-img]').forEach((btn) => {
      btn.dataset.img = localizeScreenshotPath(btn.dataset.img, next);
    });

    document.querySelectorAll('img[src]').forEach((img) => {
      const rawSrc = img.getAttribute('src') || '';
      if (rawSrc.includes('assets/screenshots/')) {
        const nextSrc = localizeScreenshotPath(rawSrc, next);
        if (nextSrc !== rawSrc) img.setAttribute('src', nextSrc);
      }
    });

    // Sync active gallery images & captions with updated button data-img / data-cap
    document.querySelectorAll('.seg-tabs[data-gallery]').forEach((group) => {
      const key = group.dataset.gallery;
      const activeBtn = group.querySelector('.seg-tab.active');
      const imgEl = document.getElementById(`img-${key}`);
      const capEl = document.getElementById(`cap-${key}`);
      if (activeBtn) {
        if (imgEl && activeBtn.dataset.img) {
          imgEl.setAttribute('src', activeBtn.dataset.img);
        }
        if (capEl) {
          capEl.textContent = activeBtn.dataset.cap || '';
        }
      }
    });

    // Update slide metadata (data-title & data-section)
    const slideEls = document.querySelectorAll('.slide');
    slideEls.forEach((slide, idx) => {
      const meta = pack.slides[idx];
      if (meta) {
        slide.dataset.title = meta.title;
        slide.dataset.section = meta.section;
      }
    });

    // Persist preference
    if (options.persist !== false) {
      try { localStorage.setItem(STORAGE_KEY, next); } catch (_) {}
    }

    // Keep URL ?lang=... in sync when user toggles explicitly
    if (options.updateUrl) {
      try {
        const url = new URL(window.location.href);
        url.searchParams.set('lang', next);
        window.history.replaceState(null, '', url.toString());
      } catch (_) {}
    }

    window.dispatchEvent(new CustomEvent('sb:langchange', { detail: { lang: next } }));
    return next;
  }

  window.SB_I18N = {
    DICT,
    getLang: () => currentLang,
    getInitialLang,
    t,
    localizeScreenshotPath,
    getPipeDetails: () => (DICT[currentLang] || DICT.ru).pipeDetails,
    applyLang
  };
})();
