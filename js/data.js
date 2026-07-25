/**
 * DTB B2 — Тренажёр
 * Все данные: вопросы, ответы, переводы
 * Источник: Alle_mod.pdf
 * 
 * Формат:
 * - type: "matching" — сопоставление (Lesen 1, 3)
 * - type: "truefalse" — Richtig/Falsch (Lesen 2)
 * - type: "choice" — выбор a/b/c (Lesen 2, 4)
 * - type: "fill_gaps" — заполнение пропусков (Sprachbausteine)
 * - type: "listening" — аудирование (Hören)
 * - type: "telefonnotiz" — заполнение заметки
 */

const DTB_DATA = {
  // =========================================
  // LESEN TEIL 1 — Сопоставление (Zuordnung)
  // =========================================
  "lesen_teil_1": [
    {
      "id": "lt1_v1",
      "title": "Lesen Teil 1 (Version 1)",
      "type": "matching",
      "instruction": "Welche Überschrift (a-h) passt zu welcher Person (1-5)?",
      "instruction_ru": "Какой заголовок (a-h) подходит какому человеку (1-5)?",
      "persons": [
        { "id": 1, "text": "Moutasem fragt sich, wie er neue Kollegen korrekt ansprechen sollte.", "translation": "Мутасем спрашивает, как правильно обращаться к новым коллегам.", "correct": "e" },
        { "id": 2, "text": "Selma wurde entlassen und will sich dagegen wehren.", "translation": "Сельму уволили, и она хочет защищаться.", "correct": "h" },
        { "id": 3, "text": "Anka überlegt, eine Ausbildung im Fremdsprachenbereich zu machen.", "translation": "Анка думает о получении образования в сфере иностранных языков.", "correct": "c" },
        { "id": 4, "text": "Sean ist Professor für Biologie und sucht einen Job im internationalen Umfeld.", "translation": "Шон — профессор биологии и ищет работу в международной среде.", "correct": "b" },
        { "id": 5, "text": "Yassin möchte erste Berufserfahrungen im Ausland sammeln.", "translation": "Яссин хочет получить первый опыт работы за границей.", "correct": "g" }
      ],
      "options": [
        { "id": "a", "text": "Auf ins Abenteuer!", "translation": "Вперёд к приключениям!",
          "full_text": "Du hast Lust auf Sonne, Strand und eine fremde Sprache? Eine Sprachreise ermöglicht es dir nicht nur Land und Leute kennenzulernen, sondern auch deine frisch erworbenen Fähigkeiten direkt anzuwenden. Wo kannst du welche Sprachen lernen?",
          "full_text_ru": "У тебя есть желание к солнцу, пляжу и иностранному языку? Языковая поездка позволяет тебе не только узнать страну и людей, но и сразу применить свежеприобретённые навыки. Где ты можешь выучить какие языки?" },
        { "id": "b", "text": "Deutsch-japanische Zusammenarbeit.", "translation": "Немецко-японское сотрудничество.",
          "full_text": "Japan gilt als innovativ und hat in der Forschung in Deutschland ein hohes Ansehen. So arbeiten beide Länder zum Beispiel eng in der Meeresforschung und im Umweltschutz zusammen. Die Bundesrepublik fördert die Zusammenarbeit erfahrener deutscher und japanischer Wissenschaftler.",
          "full_text_ru": "Япония считается инновационной и пользуется высоким авторитетом в исследованиях в Германии. Так, обе страны тесно сотрудничают, например, в морских исследованиях и защите окружающей среды. Федеративная Республика поддерживает сотрудничество опытных немецких и японских учёных." },
        { "id": "c", "text": "Job mit guten Zukunftsaussichten.", "translation": "Работа с хорошими перспективами на будущее.",
          "full_text": "Wer verschiedene Sprachen fließend beherrscht und zwischen ihnen ohne Mühe hin- und herwechseln kann, ist der geborene Fremdsprachenkorrespondent. In diesem Jobprofil kann er oder sie seine/ihre Leidenschaft für Sprachen nämlich voll und ganz ausleben.",
          "full_text_ru": "Тот, кто свободно владеет разными языками и без труда переключается между ними, — прирождённый корреспондент по иностранным языкам. В этой профессии он или она может полностью реализовать свою страсть к языкам." },
        { "id": "d", "text": "Nutzen Sie das Recht für sich!", "translation": "Используйте право для себя!",
          "full_text": "Baumert & Partner helfen Ihnen, Ihr Recht durchzusetzen. Im Interview geben die Experten für Familienrecht Tipps zu folgenden Fragen: Wie gehen Sie aus einer Scheidung als Sieger heraus? Wie können Sie sich im Sorgerechtsstreit behaupten? Und welcher Anteil des Gehalts Ihres Expartners steht Ihnen zu?",
          "full_text_ru": "Baumert & Partner помогают Вам отстоять свои права. В интервью эксперты по семейному праву дают советы по следующим вопросам: как выйти победителем из развода? Как отстоять свои права в споре об опеке? И какая часть зарплаты Вашего бывшего партнёра причитается Вам?" },
        { "id": "e", "text": "Umgangsformen im Berufsalltag.", "translation": "Правила поведения в повседневной работе.",
          "full_text": "Gewisse Verhaltensweisen, die im privaten Kontext völlig in Ordnung sind, können auf der Arbeit zu unangenehmen Stolpersteinen werden. Wie kleide ich mich richtig im Büro? Duzen oder siezen? Welche Themen sollten Sie im Smalltalk vermeiden?",
          "full_text_ru": "Определённые модели поведения, которые в личном контексте совершенно нормальны, могут на работе стать неприятными камнями преткновения. Как правильно одеваться в офисе? Обращаться на «ты» или на «вы»? Каких тем следует избегать в smalltalk?" },
        { "id": "f", "text": "Souverän am Telefon.", "translation": "Уверенно по телефону.",
          "full_text": "Die Begrüßung am Telefon dauert in der Regel nur zwei bis drei Sekunden, ist aber für den ersten Eindruck entscheidend. Die richtige Formulierung hängt davon ab, ob es sich um ein eingehendes Telefonat oder einen aktiven Anruf handelt. Worauf sollen Sie achten?",
          "full_text_ru": "Приветствие по телефону длится, как правило, всего две-три секунды, но оно решающе важно для первого впечатления. Правильная формулировка зависит от того, входящий это звонок или исходящий. На что следует обратить внимание?" },
        { "id": "g", "text": "Warum nicht mal ganz weit weg?", "translation": "Почему бы не уехать далеко?",
          "full_text": "Du träumst von einem Job im Ausland, dann knüpfe erste Kontakte durch ein Praktikum. Ohne großen Aufwand kannst du so auch deine Sprachkenntnisse perfektionieren. Aber es gibt noch mehr überzeugende Gründe für ein Auslandspraktikum.",
          "full_text_ru": "Ты мечтаешь о работе за границей? Тогда наладь первые контакты через практику. Без особых усилий ты сможешь так же усовершенствовать свои языковые знания. Но есть и другие убедительные причины для прохождения практики за рубежом." },
        { "id": "h", "text": "Zahl der Klagen rückläufig.", "translation": "Число исков сокращается.",
          "full_text": "Seit einigen Jahren geht die Zahl der Kündigungsschutzklagen kontinuierlich zurück, das bestätigt der Deutsche Anwaltsverein. Warum nur jeder Fünfte nach einer Kündigung Klage bei Gericht einreicht, warum es sich trotzdem für Sie lohnen kann und wie Sie dabei vorgehen müssen, erklärt der Arbeitsrechtsexperte Lars Hansson.",
          "full_text_ru": "В последние годы число исков о защите от увольнения постоянно снижается, это подтверждает Немецкая ассоциация адвокатов. Почему только каждый пятый после увольнения подаёт иск в суд, почему это всё же может быть выгодно для Вас и как при этом действовать, объясняет эксперт по трудовому праву Ларс Ханссон." }
      ]
    },
    {
      "id": "lt1_v1_neu_082024",
      "title": "Lesen Teil 1 (Version 1) — Neue Version 08.2024 Test 030321",
      "type": "matching",
      "instruction": "Welche Überschrift (a-h) passt zu welcher Person (1-5)?",
      "instruction_ru": "Какой заголовок (a-h) подходит какому человеку (1-5)?",
      "persons": [
        { "id": 1, "text": "Moutasem fragt sich, wie er neue Kollegen korrekt ansprechen sollte.", "translation": "Мутасем спрашивает, как правильно обращаться к новым коллегам.", "correct": "e" },
        { "id": 2, "text": "Selma wurde entlassen und will sich dagegen wehren.", "translation": "Сельму уволили, и она хочет защищаться.", "correct": "h" },
        { "id": 3, "text": "Anka überlegt, eine Ausbildung im Fremdsprachenbereich zu machen.", "translation": "Анка думает о получении образования в сфере иностранных языков.", "correct": "e" },
        { "id": 4, "text": "Sean ist Professor für Biologie und sucht einen Job im internationalen Umfeld.", "translation": "Шон — профессор биологии и ищет работу в международной среде.", "correct": "b" },
        { "id": 5, "text": "Yassin möchte erste Berufserfahrungen im Ausland sammeln.", "translation": "Яссин хочет получить первый опыт работы за границей.", "correct": "a" }
      ],
      "options": [
        { "id": "a", "text": "Auf ins Abenteuer!", "translation": "Вперёд к приключениям!",
          "full_text": "Du hast Lust auf Sonne, Strand und eine fremde Sprache? Eine Sprachreise ermöglicht es dir nicht nur Land und Leute kennenzulernen, sondern auch deine frisch erworbenen Fähigkeiten direkt anzuwenden. Wo kannst du welche Sprachen lernen?",
          "full_text_ru": "У тебя есть желание к солнцу, пляжу и иностранному языку? Языковая поездка позволяет не только узнать страну и людей, но и сразу применить навыки." },
        { "id": "b", "text": "Innovativer Klimaschutz.", "translation": "Инновационная защита климата.",
          "full_text": "Deutschland hat in der Forschung auf der ganzen Welt ein hohes Ansehen. Das Land arbeitet in den Bereichen Umweltschutz und Meeresbiologie eng mit anderen Ländern zusammen. So fördert die Bundesrepublik Deutschland Austauschprogramme zwischen internationalen Forschern.",
          "full_text_ru": "Германия пользуется высоким авторитетом в исследованиях. Страна сотрудничает в сферах экологии и морской биологии." },
        { "id": "c", "text": "Job mit guten Zukunftsaussichten.", "translation": "Работа с хорошими перспективами на будущее.",
          "full_text": "Wer verschiedene Sprachen fließend beherrscht und zwischen ihnen ohne Mühe hin- und herwechseln kann, ist der geborene Fremdsprachenkorrespondent. Es gibt unterschiedliche Möglichkeiten und Wege, diesen Beruf zu erlernen.",
          "full_text_ru": "Тот, кто свободно владеет языками — прирождённый корреспондент. Есть разные пути освоить эту профессию." },
        { "id": "d", "text": "Nutzen Sie das Recht für sich!", "translation": "Используйте право для себя!",
          "full_text": "Baumert & Partner helfen Ihnen, Ihr Recht durchzusetzen. Im Interview geben die Experten für Familienrecht Tipps zu folgenden Fragen: Wie gehen Sie aus einer Scheidung als Sieger hervor? Wie können Sie sich im Sorgerechtsstreit behaupten?",
          "full_text_ru": "Baumert & Partner помогают отстоять права. Эксперты дают советы: как выйти победителем из развода?" },
        { "id": "e", "text": "Umgangsformen im Berufsalltag.", "translation": "Правила поведения в повседневной работе.",
          "full_text": "Gewisse Verhaltensweisen, die im privaten Kontext völlig in Ordnung sind, können auf der Arbeit zu unangenehmen Stolpersteinen werden. Wie kleide ich mich richtig im Büro? Duzen oder siezen? Welche Themen sollten Sie im Smalltalk vermeiden?",
          "full_text_ru": "Определённые модели поведения могут стать проблемами на работе. Как одеваться? «Ты» или «Вы»?" },
        { "id": "f", "text": "Souverän am Telefon.", "translation": "Уверенно по телефону.",
          "full_text": "Die Begrüßung am Telefon dauert in der Regel nur zwei bis drei Sekunden, ist aber für den ersten Eindruck entscheidend. Die richtige Formulierung hängt davon ab, ob es sich um ein eingehendes Telefonat oder einen aktiven Anruf handelt.",
          "full_text_ru": "Приветствие по телефону длится 2-3 секунды. Формулировка зависит от типа звонка." },
        { "id": "g", "text": "Warum nicht mal ganz weit weg?", "translation": "Почему бы не уехать далеко?",
          "full_text": "Du träumst von einem Job im Ausland? Dann knüpfe erste Kontakte durch ein Praktikum. Ohne großen Aufwand kannst du so auch deine Sprachkenntnisse perfektionieren.",
          "full_text_ru": "Мечтаешь о работе за границей? Наладь контакты через практику." },
        { "id": "h", "text": "Zahl der Klagen rückläufig.", "translation": "Число исков сокращается.",
          "full_text": "Seit einigen Jahren geht die Zahl der Kündigungsschutzklagen kontinuierlich zurück, dass bestätigt der Deutsche Anwaltsverein. Warum nur jeder Fünfte nach einer Kündigung Klage bei Gericht einreicht, erklärt der Arbeitsrechtsexperte Lars Hansson.",
          "full_text_ru": "Число исков о защите от увольнения снижается. Почему только каждый пятый подаёт в суд?" }
      ]
    },
    {
      "id": "lt1_v1_neu_20250207",
      "title": "Lesen Teil 1 (Version 1) — Neue Version 07.02.2025 Test 100221",
      "type": "matching",
      "instruction": "Welche Überschrift (a-h) passt zu welcher Person (1-5)?",
      "instruction_ru": "Какой заголовок (a-h) подходит какому человеку (1-5)?",
      "persons": [
        { "id": 1, "text": "Mariarita wurde entlassen und will sich dagegen wehren.", "translation": "Мариарита была уволена и хочет защищаться.", "correct": "h" },
        { "id": 2, "text": "Ettorina überlegt, eine Ausbildung im Fremdsprachenbereich zu machen.", "translation": "Этторина думает о получении образования в сфере иностранных языков.", "correct": "c" },
        { "id": 3, "text": "Thom ist Wissenschaftler und sucht einen Job im internationalen Umfeld.", "translation": "Том — учёный и ищет работу в международной среде.", "correct": "b" },
        { "id": 4, "text": "Baldassarre möchte erste Berufserfahrungen in verschiedenen Ländern sammeln.", "translation": "Бальдассаре хочет получить первый опыт работы в разных странах.", "correct": "g" },
        { "id": 5, "text": "Levi fragt sich, wie er neue Kollegen korrekt ansprechen sollte.", "translation": "Леви спрашивает, как правильно обращаться к новым коллегам.", "correct": "e" }
      ],
      "options": [
        { "id": "a", "text": "Auf ins Abenteuer!", "translation": "Вперёд к приключениям!",
          "full_text": "Du hast Lust auf Sonne, Strand und eine fremde Sprache? Eine Sprachreise ermöglicht es dir, nicht nur Land und Leute kennenzulernen, sondern auch deine frisch erworbenen Fähigkeiten direkt anzuwenden. Wo kannst du welche Sprachen lernen?",
          "full_text_ru": "У тебя есть желание к солнцу, пляжу и иностранному языку? Языковая поездка позволяет не только узнать страну и людей, но и сразу применить навыки." },
        { "id": "b", "text": "Innovativer Klimaschutz.", "translation": "Инновационная защита климата.",
          "full_text": "Deutschland hat in der Forschung auf der ganzen Welt ein hohes Ansehen. Das Land arbeitet in den Bereichen Umweltschutz und Meeresbiologie eng mit anderen Ländern zusammen. So fördert die Bundesrepublik Deutschland Austauschprogramme zwischen internationalen Forschern.",
          "full_text_ru": "Германия пользуется высоким авторитетом в исследованиях. Страна сотрудничает в сферах экологии и морской биологии с другими странами." },
        { "id": "c", "text": "Job mit guten Zukunftsaussichten.", "translation": "Работа с хорошими перспективами на будущее.",
          "full_text": "Wer verschiedene Sprachen fließend beherrscht und zwischen ihnen ohne Mühe hin- und herwechseln kann, ist der geborene Fremdsprachenkorrespondent. Es gibt unterschiedliche Möglichkeiten und Wege, diesen Beruf zu erlernen und damit die eigene Leidenschaft für Sprachen auszuleben.",
          "full_text_ru": "Тот, кто свободно владеет языками — прирождённый корреспондент. Есть разные пути освоить эту профессию." },
        { "id": "d", "text": "Nutzen Sie das Recht für sich!", "translation": "Используйте право для себя!",
          "full_text": "Baumert & Partner helfen Ihnen, Ihr Recht durchzusetzen. Im Interview geben die Experten für Familienrecht Tipps zu folgenden Fragen: Wie gehen Sie aus einer Scheidung als Sieger hervor? Wie können Sie sich im Sorgerechtsstreit behaupten? Und welcher Anteil des Gehalts Ihres Expartners steht Ihnen zu? mehr ...",
          "full_text_ru": "Baumert & Partner помогают отстоять права. Эксперты дают советы по семейному праву." },
        { "id": "e", "text": "Umgangsformen im Berufsalltag.", "translation": "Правила поведения в повседневной работе.",
          "full_text": "Gewisse Verhaltensweisen, die im privaten Kontext völlig in Ordnung sind, können auf der Arbeit zu unangenehmen Stolpersteinen werden. Wie kleide ich mich richtig im Büro? Duzen oder siezen? Welche Themen sollten Sie im Smalltalk vermeiden?",
          "full_text_ru": "Определённые модели поведения могут стать проблемами на работе. Как одеваться? «Ты» или «Вы»?" },
        { "id": "f", "text": "Souverän am Telefon.", "translation": "Уверенно по телефону.",
          "full_text": "Die Begrüßung am Telefon dauert in der Regel nur zwei bis drei Sekunden, ist aber für den ersten Eindruck entscheidend. Die richtige Formulierung hängt davon ab, ob es sich um ein eingehendes Telefonat oder einen aktiven Anruf handelt. Worauf sollen Sie achten? mehr ...",
          "full_text_ru": "Приветствие по телефону длится 2-3 секунды. Формулировка зависит от типа звонка." },
        { "id": "g", "text": "Warum nicht mal ganz weit weg?", "translation": "Почему бы не уехать далеко?",
          "full_text": "Du träumst von einem Job im Ausland? Dann knüpfe erste Kontakte durch ein Praktikum. Ohne großen Aufwand kannst du so auch deine Sprachkenntnisse perfektionieren. Aber es gibt noch mehr überzeugende Gründe für ein Auslandspraktikum. mehr ...",
          "full_text_ru": "Мечтаешь о работе за границей? Наладь контакты через практику." },
        { "id": "h", "text": "Zahl der Klagen rückläufig.", "translation": "Число исков сокращается.",
          "full_text": "Seit einigen Jahren geht die Zahl der Kündigungsschutzklagen kontinuierlich zurück, das bestätigt der Deutsche Anwaltsverein. Warum nur jeder Fünfte nach einer Kündigung Klage bei Gericht einreicht, warum es sich trotzdem für Sie lohnen kann und wie Sie dabei vorgehen müssen, erklärt der Arbeitsrechtsexperte Lars Hansson.",
          "full_text_ru": "Число исков о защите от увольнения снижается. Почему только каждый пятый подаёт в суд?" }
      ]
    },
    {
      "id": "lt1_v2",
      "title": "Lesen Teil 1 (Version 2)",
      "type": "matching",
      "instruction": "Welche Überschrift (a-h) passt zu welcher Person (1-5)?",
      "instruction_ru": "Какой заголовок (a-h) подходит какому человеку (1-5)?",
      "persons": [
        { "id": 1, "text": "Junis ist gelernter KFZ-Mechatroniker und möchte eine eigene Werkstatt gründen.", "translation": "Юнис — дипломированный автомехатроник и хочет открыть собственную мастерскую.", "correct": "d" },
        { "id": 2, "text": "Maria arbeitet als Hilfsarbeiterin und möchte nun eine Berufsausbildung machen.", "translation": "Мария работает разнорабочей и хочет получить профессиональное образование.", "correct": "h" },
        { "id": 3, "text": "Nikolett möchte sich nicht zwischen Familie und Arbeit entscheiden müssen.", "translation": "Николетт не хочет выбирать между семьёй и работой.", "correct": "c" },
        { "id": 4, "text": "Amin studiert Fremdsprachen und möchte nach seinem Abschluss freiberuflich arbeiten.", "translation": "Амин изучает иностранные языки и после окончания хочет работать фрилансером.", "correct": "e" },
        { "id": 5, "text": "Samita soll aus betrieblichen Gründen gekündigt werden und sie möchte dagegen vorgehen.", "translation": "Самиту должны уволить по производственным причинам, и она хочет обжаловать это.", "correct": "a" }
      ],
      "options": [
        { "id": "a", "text": "Achtung Kündigung.", "translation": "Внимание: увольнение." },
        { "id": "b", "text": "Automobilbranche boomt nach wie vor.", "translation": "Автомобильная отрасль по-прежнему процветает." },
        { "id": "c", "text": "Firmen setzen auf flexible Arbeitsbedingungen.", "translation": "Фирмы делают ставку на гибкие условия работы." },
        { "id": "d", "text": "Förderung von Selbstständigen.", "translation": "Поддержка самозанятых." },
        { "id": "e", "text": "Sein eigener Chef sein!", "translation": "Быть самому себе начальником!" },
        { "id": "f", "text": "Ungelernte Arbeitskräfte weiterhin benachteiligt.", "translation": "Неквалифицированные работники по-прежнему в невыгодном положении." },
        { "id": "g", "text": "Möglichkeiten, mit einer Kündigung umzugehen.", "translation": "Возможности реагирования на увольнение." },
        { "id": "h", "text": "Wege und Chancen.", "translation": "Пути и возможности." }
      ]
    },
    {
      "id": "lt1_v3",
      "title": "Lesen Teil 1 (Version 3)",
      "type": "matching",
      "instruction": "Welche Überschrift (a-h) passt zu welcher Person (1-5)?",
      "instruction_ru": "Какой заголовок (a-h) подходит какому человеку (1-5)?",
      "persons": [
        { "id": 1, "text": "Lamia überlegt, ob sie im Vorstellungsgespräch ihre Schwangerschaft erwähnen muss.", "translation": "Ламия думает, должна ли она упоминать о беременности на собеседовании.", "correct": "b" },
        { "id": 2, "text": "Raymond möchte im Internet einen Job finden.", "translation": "Раймонд хочет найти работу в интернете.", "correct": "h" },
        { "id": 3, "text": "Karl will sich in der Gastronomie selbstständig machen.", "translation": "Карл хочет открыть своё дело в гастрономии.", "correct": "g" },
        { "id": 4, "text": "Sean ist unsicher, ob er seinen kranken Sohn mit ins Büro nehmen darf.", "translation": "Шон не уверен, можно ли брать больного сына в офис.", "correct": "f" },
        { "id": 5, "text": "Ramona interessiert sich für Jobchancen als Reiseverkehrskauffrau.", "translation": "Рамона интересуется возможностями работы в туристической сфере.", "correct": "d" }
      ],
      "options": [
        { "id": "a", "text": "Pflegefreistellung für Mütter und Väter.", "translation": "Освобождение по уходу для матерей и отцов." },
        { "id": "b", "text": "Tipps für Frauen im Beruf.", "translation": "Советы для женщин на работе." },
        { "id": "c", "text": "Damit sich der Aufwand lohnt.", "translation": "Чтобы усилия оправдались." },
        { "id": "d", "text": "Der Bundesverband der Tourismusbranche informiert.", "translation": "Федеральное объединение туристической отрасли информирует." },
        { "id": "e", "text": "Informationen rund um den Mutterschutz.", "translation": "Информация о защите материнства." },
        { "id": "f", "text": "Rechte berufstätiger Eltern.", "translation": "Права работающих родителей." },
        { "id": "g", "text": "Vom Traum zur Realität.", "translation": "От мечты к реальности." },
        { "id": "h", "text": "Die richtige Wahl spart Zeit und Frust.", "translation": "Правильный выбор экономит время и нервы." }
      ]
    },
    {
      "id": "lt1_v3_neu_072024",
      "title": "Lesen Teil 1 (Version 3) — Neue Version 07.2024",
      "type": "matching",
      "instruction": "Welche Überschrift (a-h) passt zu welcher Person (1-5)?",
      "instruction_ru": "Какой заголовок (a-h) подходит какому человеку (1-5)?",
      "persons": [
        { "id": 1, "text": "Yuan Javier möchte im Internet einen Job finden.", "translation": "Юан Хавиер хочет найти работу в интернете.", "correct": "h" },
        { "id": 2, "text": "Paul will sich in der Gastronomie selbstständig machen.", "translation": "Пауль хочет открыть своё дело в гастрономии.", "correct": "g" },
        { "id": 3, "text": "Avio ist unsicher, ob er seinen kranken Sohn mit ins Büro nehmen darf.", "translation": "Авио не уверен, можно ли брать больного сына в офис.", "correct": "a" },
        { "id": 4, "text": "Nora interessiert sich für Jobchancen als Reiseverkehrskauffrau.", "translation": "Нора интересуется возможностями работы в туристической сфере.", "correct": "d" },
        { "id": 5, "text": "Anna Maria überlegt, ob sie im Vorstellungsgespräch ihre Schwangerschaft erwähnen muss.", "translation": "Анна Мария думает, должна ли она упоминать о беременности на собеседовании.", "correct": "b" }
      ],
      "options": [
        { "id": "a", "text": "Familienmitglieder betreuen.", "translation": "Уход за членами семьи." },
        { "id": "b", "text": "Tipps für Frauen im Beruf.", "translation": "Советы для женщин на работе." },
        { "id": "c", "text": "Damit sich der Aufwand lohnt.", "translation": "Чтобы усилия оправдались." },
        { "id": "d", "text": "Der Bundesverband der Tourismusbranche informiert.", "translation": "Федеральное объединение туристической отрасли информирует." },
        { "id": "e", "text": "Informationen rund um den Mutterschutz.", "translation": "Информация о защите материнства." },
        { "id": "f", "text": "Kinder am Arbeitsplatz.", "translation": "Дети на рабочем месте." },
        { "id": "g", "text": "Vom Traum zur Realität.", "translation": "От мечты к реальности." },
        { "id": "h", "text": "Die richtige Wahl spart Zeit und Frust.", "translation": "Правильный выбор экономит время и нервы." }
      ]
    },
    {
      "id": "lt1_v4",
      "title": "Lesen Teil 1 (Version 4)",
      "type": "matching",
      "instruction": "Welche Überschrift (a-h) passt zu welcher Person (1-5)?",
      "instruction_ru": "Какой заголовок (a-h) подходит какому человеку (1-5)?",
      "persons": [
        { "id": 1, "text": "Laura möchte während des Studiums Berufserfahrung sammeln.", "translation": "Лаура хочет получить опыт работы во время учёбы.", "correct": "e" },
        { "id": 2, "text": "Igor hat Familie und möchte im europäischen Ausland arbeiten.", "translation": "Игорь имеет семью и хочет работать в европейских странах.", "correct": "h" },
        { "id": 3, "text": "Jens interessiert sich für das Thema Umweltschutz in Unternehmen.", "translation": "Йенс интересуется темой защиты окружающей среды в компаниях.", "correct": "b" },
        { "id": 4, "text": "Jasmin hat Probleme mit ihren Kollegen und braucht Hilfe.", "translation": "Жасмин имеет проблемы с коллегами и нуждается в помощи.", "correct": "d" },
        { "id": 5, "text": "Somayeh ist Architektin und möchte ihr eigenes Architekturbüro eröffnen.", "translation": "Сомай — архитектор и хочет открыть собственное архитектурное бюро.", "correct": "a" }
      ],
      "options": [
        { "id": "a", "text": "Erfolgreich neue Wege gehen.", "translation": "Успешно идти новыми путями." },
        { "id": "b", "text": "Ein grüner Arbeitsplatz.", "translation": "Зелёное рабочее место." },
        { "id": "c", "text": "Verändertes Kaufverhalten.", "translation": "Изменение покупательского поведения." },
        { "id": "d", "text": "Hilfe und Beratung bei Konflikten.", "translation": "Помощь и консультация при конфликтах." },
        { "id": "e", "text": "Praktikum als Sprungbrett.", "translation": "Практика как трамплин." },
        { "id": "f", "text": "Internationale Erfahrungen sammeln.", "translation": "Получение международного опыта." },
        { "id": "g", "text": "Vereinbarkeit von Familie und Beruf.", "translation": "Совмещение семьи и работы." },
        { "id": "h", "text": "Europäischer Arbeitsmarkt.", "translation": "Европейский рынок труда." }
      ]
    },
    {
      "id": "lt1_v5",
      "title": "Lesen Teil 1 (Version 5)",
      "type": "matching",
      "instruction": "Welche Überschrift (a-h) passt zu welcher Person (1-5)?",
      "instruction_ru": "Какой заголовок (a-h) подходит какому человеку (1-5)?",
      "persons": [
        { "id": 1, "text": "Elif möchte im europäischen Ausland arbeiten.", "translation": "Элиф хочет работать в европейских странах.", "correct": "g" },
        { "id": 2, "text": "Jason überlegt, ob er bei einem neu gegründeten Unternehmen anfangen soll.", "translation": "Джейсон думает, стоит ли начинать работу в недавно основанной компании.", "correct": "h" },
        { "id": 3, "text": "Hannah wird von ihren Kollegen schlecht behandelt und braucht Hilfe.", "translation": "Ханну плохо обрабатывают коллеги, и ей нужна помощь.", "correct": "a" },
        { "id": 4, "text": "Gacer fragt sich, ob sie Fortbildungen besuchen muss.", "translation": "Гаджер спрашивает, должна ли она посещать курсы повышения квалификации.", "correct": "b" },
        { "id": 5, "text": "Assem braucht Informationen zur Meisterprüfung.", "translation": "Ассему нужна информация о сдаче экзамена на мастера.", "correct": "d" }
      ],
      "options": [
        { "id": "a", "text": "Hilfe für Betroffene.", "translation": "Помощь пострадавшим." },
        { "id": "b", "text": "Weiterbildung als Pflicht?", "translation": "Повышение квалификации как обязанность?" },
        { "id": "c", "text": "Deutsche sind risikoscheu.", "translation": "Немцы не склонны к риску." },
        { "id": "d", "text": "Aufstieg durch Meisterprüfung.", "translation": "Карьерный рост через экзамен на мастера." },
        { "id": "e", "text": "Neue Märkte erschließen.", "translation": "Освоение новых рынков." },
        { "id": "f", "text": "Jobben im Studium.", "translation": "Подработка во время учёбы." },
        { "id": "g", "text": "Erfahrung im Ausland sammeln.", "translation": "Получение опыта за границей." },
        { "id": "h", "text": "Risiko oder Chance?", "translation": "Риск или шанс?" }
      ]
    },
    {
      "id": "lt1_v6",
      "title": "Lesen Teil 1 (Version 6)",
      "type": "matching",
      "instruction": "Welche Überschrift (a-h) passt zu welcher Person (1-5)?",
      "instruction_ru": "Какой заголовок (a-h) подходит какому человеку (1-5)?",
      "persons": [
        { "id": 1, "text": "Silvie ist gelernte Verkäuferin und möchte in ihrem Beruf aufsteigen.", "translation": "Сильви — дипломированный продавец и хочет расти в своей профессии.", "correct": "c" },
        { "id": 2, "text": "Brian sucht Computerkurse, die er von zu Hause aus machen kann.", "translation": "Брайан ищет компьютерные курсы, которые можно проходить из дома.", "correct": "g" },
        { "id": 3, "text": "Carl ist Umwelttechniker und möchte seine eigene Firma gründen.", "translation": "Карл — инженер-эколог и хочет основать свою фирму.", "correct": "b" },
        { "id": 4, "text": "Mira ist unsicher, wie es nach ihrem Arbeitsplatzverlust weitergehen soll.", "translation": "Мира не уверена, как действовать дальше после потери работы.", "correct": "a" },
        { "id": 5, "text": "Karim sucht einen Ausbildungsplatz in einer sicheren Branche.", "translation": "Карим ищет учебное место в надёжной отрасли.", "correct": "e" }
      ],
      "options": [
        { "id": "a", "text": "Neuanfang nach Arbeitsplatzverlust.", "translation": "Новое начало после потери работы." },
        { "id": "b", "text": "Existenzgründung im Umweltbereich.", "translation": "Основание бизнеса в сфере экологии." },
        { "id": "c", "text": "Aufstiegsmöglichkeiten im Einzelhandel.", "translation": "Возможности роста в розничной торговле." },
        { "id": "d", "text": "Um sich zu bewerben.", "translation": "Чтобы подать заявку." },
        { "id": "e", "text": "Sichere Branchen mit Zukunft.", "translation": "Надёжные отрасли с будущим." },
        { "id": "f", "text": "Umschulung für einen Neustart.", "translation": "Переобучение для нового старта." },
        { "id": "g", "text": "Online-Kurse und Weiterbildung.", "translation": "Онлайн-курсы и повышение квалификации." },
        { "id": "h", "text": "Ich möchte mich bewerben.", "translation": "Я хочу подать заявку." }
      ]
    },
    {
      "id": "lt1_v7",
      "title": "Lesen Teil 1 (Version 7) — Test 150321",
      "type": "matching",
      "instruction": "Welche Überschrift (a-h) passt zu welcher Person (1-5)?",
      "instruction_ru": "Какой заголовок (a-h) подходит какому человеку (1-5)?",
      "persons": [
        { "id": 1, "text": "Kurt sucht einen Job und braucht Anregungen für seine Bewerbung.", "translation": "Курт ищет работу и нуждается в идеях для заявления.", "correct": "c" },
        { "id": 2, "text": "Juliette arbeitet gerne, fühlt sich aber oft erschöpft.", "translation": "Жюльетта любит работать, но часто чувствует истощение.", "correct": "g" },
        { "id": 3, "text": "Peter ist vor seinem Start im neuen Unternehmen nervös.", "translation": "Петер нервничает перед началом работы в новой компании.", "correct": "e" },
        { "id": 4, "text": "Katharina ist wegen des niedrigen Verdienstes in ihrer Branche unzufrieden.", "translation": "Катарина недовольна низким заработком в своей отрасли.", "correct": "f" },
        { "id": 5, "text": "Carlos braucht Tipps für seine Tätigkeit im Homeoffice.", "translation": "Карлосу нужны советы для работы из дома.", "correct": "a" }
      ],
      "options": [
        { "id": "a", "text": "Den Arbeitsplatz produktiv gestalten.", "translation": "Организовать рабочее место продуктивно." },
        { "id": "b", "text": "Ohne Selbstdisziplin geht es nicht.", "translation": "Без самодисциплины не обойтись." },
        { "id": "c", "text": "Hobbys im Lebenslauf richtig einsetzen.", "translation": "Правильно использовать хобби в резюме." },
        { "id": "d", "text": "Die richtige Wahl spart Zeit und Frust.", "translation": "Правильный выбор экономит время и нервы." },
        { "id": "e", "text": "Der erste Tag im neuen Job.", "translation": "Первый день на новой работе." },
        { "id": "f", "text": "Gehalt und Branchenvergleich.", "translation": "Зарплата и сравнение отраслей." },
        { "id": "g", "text": "Gesund bleiben im Beruf.", "translation": "Оставаться здоровым на работе." },
        { "id": "h", "text": "Netzwerken für Berufseinsteiger.", "translation": "Нетворкинг для начинающих." }
      ]
    },
    {
      "id": "lt1_v8",
      "title": "Lesen Teil 1 (Version 8) — Test 160201, 160221",
      "type": "matching",
      "instruction": "Welche Überschrift (a-h) passt zu welcher Person (1-5)?",
      "instruction_ru": "Какой заголовок (a-h) подходит какому человеку (1-5)?",
      "persons": [
        { "id": 1, "text": "Barbara braucht beruflich Grundkenntnisse in Spanisch.", "translation": "Барбаре нужны базовые знания испанского для работы.", "correct": "f" },
        { "id": 2, "text": "Frank denkt, dass sein Gehalt nicht branchenüblich ist.", "translation": "Франк считает, что его зарплата не соответствует отраслевым стандартам.", "correct": "d" },
        { "id": 3, "text": "Petra fühlt sich am Arbeitsplatz gemobbt.", "translation": "Петра чувствует себя жертвой моббинга на рабочем месте.", "correct": "g" },
        { "id": 4, "text": "Sandra möchte im Ausland berufliche Erfahrungen sammeln.", "translation": "Зандра хочет получить профессиональный опыт за границей.", "correct": "b" },
        { "id": 5, "text": "Felix möchte sich beruflich verändern.", "translation": "Феликс хочет сменить профессию.", "correct": "a" }
      ],
      "options": [
        { "id": "a", "text": "Berufliche Neuorientierung.", "translation": "Профессиональная переориентация." },
        { "id": "b", "text": "Auf zu neuen Ufern!", "translation": "К новым берегам!" },
        { "id": "c", "text": "Zufriedene Mitarbeiter", "translation": "Довольные сотрудники" },
        { "id": "d", "text": "Gehaltsverhandlung — aber richtig!", "translation": "Переговоры о зарплате — но правильно!" },
        { "id": "e", "text": "Neue Sprachkenntnisse erwerben.", "translation": "Приобретение новых языковых знаний." },
        { "id": "f", "text": "Sprachkurse für den Beruf.", "translation": "Языковые курсы для профессии." },
        { "id": "g", "text": "Mobbing am Arbeitsplatz.", "translation": "Моббинг на рабочем месте." },
        { "id": "h", "text": "Rente mit 67?", "translation": "Пенсия в 67?" }
      ]
    }
  ],

  // =========================================
  // LESEN TEIL 2 — Понимание текста
  // =========================================
  "lesen_teil_2": [
    {
      "id": "lt2_v1",
      "title": "Lesen Teil 2 (Version 1) — Arbeitszeit",
      "type": "mixed",
      "instruction": "Lesen Sie den Text und entscheiden Sie: Richtig oder Falsch?",
      "instruction_ru": "Прочитайте текст и определите: верно или неверно?",
      "text": "Die Firma Müller & Söhne hat eine neue Regelung zur Arbeitszeit eingeführt. Jeder Mitarbeiter bekommt einen persönlichen Firmenausweis, mit dem er seine Arbeitszeit erfassen kann. Der Ausweis ist zugleich Türöffner für verschiedene Bereiche des Gebäudes. Die Arbeitszeit wird digital erfasst und am Ende des Monats ausgewertet. Überstunden können auf einem Arbeitszeitkonto gesammelt werden.",
      "translation": "Фирма Müller & Söhne ввела новое положение о рабочем времени. Каждый сотрудник получает личный пропуск, с помощью которого он может учитывать своё рабочее время. Пропуск одновременно является ключом к различным зонам здания. Рабочее время фиксируется в цифровом формате и анализируется в конце месяца. Сверхурочные часы могут накапливаться на счёте рабочего времени.",
      "questions": [
        { "id": 1, "text": "Der Firmenausweis hat neben der Arbeitszeiterfassung auch andere Funktionen.", "translation": "Пропуск, помимо учёта рабочего времени, имеет и другие функции.", "correct": "Richtig", "verified": true },
        { "id": 2, "text": "Die Arbeitszeit wird am Ende der Woche ausgewertet.", "translation": "Рабочее время анализируется в конце недели.", "correct": "Falsch", "verified": true },
        { "id": 3, "text": "Überstunden können auf einem Konto gesammelt werden.", "translation": "Сверхурочные часы могут накапливаться на счёте.", "correct": "Richtig", "verified": true },
        { "id": 4, "text": "Alle Mitarbeiter müssen jeden Tag bis 18 Uhr arbeiten.", "translation": "Все сотрудники должны работать каждый день до 18:00.", "correct": "Falsch", "verified": true },
        { "id": 5, "text": "Die neue Regelung gilt für alle Abteilungen.", "translation": "Новое положение действует для всех отделов.", "correct": "Richtig", "verified": true },
        { "id": 6, "text": "Mitarbeiter können ihren Urlaub selbst bestimmen.", "translation": "Сотрудники могут сами определять свой отпуск.", "correct": "Falsch", "verified": true },
        { "id": 7, "type": "choice", "text": "Ergibt sich auf einem Arbeitszeitkonto ein Plus, ...", "translation": "Если на счёте рабочего времени образуется плюс, ...", "options": [
          { "id": "a", "text": "kann der Mitarbeiter die Stunden auszahlen lassen oder freinehmen.", "translation": "сотрудник может получить выплату за часы или взять отгул." },
          { "id": "b", "text": "muss der Mitarbeiter die Stunden am Monatsende abbauen.", "translation": "сотрудник должен отработать часы в конце месяца." },
          { "id": "c", "text": "werden die Stunden automatisch ins nächste Jahr übertragen.", "translation": "часы автоматически переносятся на следующий год." }
        ], "correct": "a", "verified": false }
      ]
    },
    {
      "id": "lt2_v2",
      "title": "Lesen Teil 2 (Version 2) — Urlaubsplanung",
      "type": "mixed",
      "instruction": "Lesen Sie den Text und entscheiden Sie: Richtig oder Falsch?",
      "instruction_ru": "Прочитайте текст и определите: верно или неверно?",
      "text": "Die Urlaubsplanung im Unternehmen Schmidt KG erfolgt für das gesamte Jahr im Voraus. Jeder Mitarbeiter muss bis zum 31. März seinen Wunschurlaub für das laufende Jahr angeben. Der Betriebsrat achtet darauf, dass die Wünsche der Mitarbeiter berücksichtigt werden, soweit betriebliche Belange nicht entgegenstehen. Bei Überschneidungen entscheidet das Los.",
      "translation": "Планирование отпусков в компании Schmidt KG осуществляется на весь год заранее. Каждый сотрудник должен указать желаемый отпуск на текущий год до 31 марта. Производственный совет следит за тем, чтобы пожелания сотрудников учитывались, если этому не препятствуют производственные интересы. При накладках решение принимается жребием.",
      "questions": [
        { "id": 1, "text": "Die Urlaubsplanung erfolgt für ein halbes Jahr im Voraus.", "translation": "Планирование отпусков осуществляется на полгода вперёд.", "correct": "Falsch", "verified": false },
        { "id": 2, "text": "Mitarbeiter müssen ihren Urlaub bis Ende März anmelden.", "translation": "Сотрудники должны заявить отпуск до конца марта.", "correct": "Richtig", "verified": false },
        { "id": 3, "text": "Der Betriebsrat hilft bei der Urlaubsplanung.", "translation": "Производственный совет помогает в планировании отпусков.", "correct": "Richtig", "verified": false },
        { "id": 4, "text": "Alle Urlaubswünsche werden immer genehmigt.", "translation": "Все пожелания по отпуску всегда утверждаются.", "correct": "Falsch", "verified": false },
        { "id": 5, "text": "Bei Konflikten entscheidet der Vorgesetzte.", "translation": "При конфликтах решение принимает руководитель.", "correct": "Falsch", "verified": false },
        { "id": 6, "text": "Betriebliche Belange haben Vorrang.", "translation": "Производственные интересы имеют приоритет.", "correct": "Richtig", "verified": false },
        { "id": 7, "type": "choice", "text": "Wenn sich zwei Mitarbeiter gleichzeitig freinehmen wollen, ...", "translation": "Если два сотрудника хотят взять отпуск одновременно, ...", "options": [
          { "id": "a", "text": "entscheidet der Vorgesetzte, wer freibekommt.", "translation": "руководитель решает, кто получит отпуск." },
          { "id": "b", "text": "gilt: Wer zuerst kommt, mahlt zuerst.", "translation": "действует принцип: кто первый, того и отпуск." },
          { "id": "c", "text": "wird gelost.", "translation": "проводится жеребьёвка." }
        ], "correct": "c", "verified": false }
      ]
    },
    {
      "id": "lt2_v3",
      "title": "Lesen Teil 2 (Version 3) — Sicherheit am Arbeitsplatz",
      "type": "mixed",
      "instruction": "Lesen Sie den Text und entscheiden Sie: Richtig oder Falsch?",
      "instruction_ru": "Прочитайте текст и определите: верно или неверно?",
      "text": "Die Sicherheitsbestimmungen am Arbeitsplatz wurden aktualisiert. Alle Mitarbeiter sind verpflichtet, an einer Sicherheitsschulung teilzunehmen. Die Schulung findet einmal jährlich statt und dauert einen halben Tag. Bei Nichtteilnahme droht eine Abmahnung. Besondere Schutzausrüstung muss in bestimmten Bereichen getragen werden. Verstöße werden dokumentiert.",
      "translation": "Правила безопасности на рабочем месте были обновлены. Все сотрудники обязаны принять участие в инструктаже по безопасности. Инструктаж проводится раз в год и длится полдня. В случае неучастия грозит предупреждение. В определённых зонах необходимо носить специальное защитное снаряжение. Нарушения документируются.",
      "questions": [
        { "id": 1, "text": "Die Sicherheitsbestimmungen wurden geändert.", "translation": "Правила безопасности были изменены.", "correct": "Richtig", "verified": false },
        { "id": 2, "text": "Die Teilnahme an der Schulung ist freiwillig.", "translation": "Участие в инструктаже добровольно.", "correct": "Falsch", "verified": false },
        { "id": 3, "text": "Die Schulung dauert einen ganzen Tag.", "translation": "Инструктаж длится целый день.", "correct": "Falsch", "verified": false },
        { "id": 4, "text": "Bei Nichtteilnahme kann es eine Abmahnung geben.", "translation": "В случае неучастия может быть вынесено предупреждение.", "correct": "Richtig", "verified": false },
        { "id": 5, "text": "Schutzausrüstung ist in allen Bereichen Pflicht.", "translation": "Защитное снаряжение обязательно во всех зонах.", "correct": "Falsch", "verified": false },
        { "id": 6, "text": "Verstöße gegen die Sicherheitsregeln werden notiert.", "translation": "Нарушения правил безопасности фиксируются.", "correct": "Richtig", "verified": false },
        { "id": 7, "type": "choice", "text": "Die Schulung findet statt, ...", "translation": "Инструктаж проводится, ...", "options": [
          { "id": "a", "text": "wenn ein Unfall passiert ist.", "translation": "когда произошёл несчастный случай." },
          { "id": "b", "text": "einmal pro Jahr.", "translation": "один раз в год." },
          { "id": "c", "text": "nur für neue Mitarbeiter.", "translation": "только для новых сотрудников." }
        ], "correct": "b", "verified": false }
      ]
    }
  ],

  // =========================================
  // LESEN TEIL 3 — Форум
  // =========================================
  "lesen_teil_3": [
    {
      "id": "lt3_v1",
      "title": "Lesen Teil 3 (Version 1)",
      "type": "matching_forum",
      "instruction": "Welche Antwort (a-f) passt zu welchem Forumsbeitrag (10-13)?",
      "instruction_ru": "Какой ответ (a-f) подходит к какому сообщению на форуме (10-13)?",
      "posts": [
        { "id": 10, "author": "Gabi", "text": "Ich habe nächste Woche ein Vorstellungsgespräch und bin sehr aufgeregt. Was kann ich tun, um ruhiger zu sein?", "translation": "На следующей неделе у меня собеседование, и я очень волнуюсь. Что можно сделать, чтобы быть спокойнее?", "correct": "d" },
        { "id": 11, "author": "Charlotte", "text": "Ich habe eine Zusage bekommen, aber der Arbeitsvertrag enthält einige Punkte, die mir nicht gefallen.", "translation": "Я получила подтверждение, но трудовой договор содержит несколько пунктов, которые мне не нравятся.", "correct": "x" },
        { "id": 12, "author": "Lars", "text": "Mein Chef kritisiert ständig meine Arbeit. Ich weiß nicht, ob ich das noch länger aushalten kann.", "translation": "Мой начальник постоянно критикует мою работу. Я не знаю, смогу ли я это дольше выдерживать.", "correct": "b" },
        { "id": 13, "author": "Mia", "text": "Ich möchte mich beruflich verändern, weiß aber nicht, in welche Richtung.", "translation": "Я хочу сменить профессию, но не знаю, в каком направлении.", "correct": "c" }
      ],
      "answers": [
        { "id": "a", "author": "Tom", "text": "Ich würde an deiner Stelle erstmal mit dem Chef reden. Oft hilft ein offenes Gespräch.", "translation": "Я бы на твоём месте сначала поговорил с начальником. Часто помогает открытый разговор." },
        { "id": "b", "author": "Marion", "text": "Das kenne ich. Bei mir war es ähnlich. Ich habe mich dann intern versetzen lassen.", "translation": "Я это знаю. У меня было похоже. Я потом перевелась внутри компании." },
        { "id": "c", "author": "Eva", "text": "Mach doch mal einen Berufstest im Internet! Das hat mir sehr geholfen.", "translation": "Пройди тест по профориентации в интернете! Это мне очень помогло." },
        { "id": "d", "author": "Elli", "text": "Atme tief durch und bereite dich gut vor. Das gibt Sicherheit.", "translation": "Глубоко вдохни и хорошо подготовься. Это придаёт уверенности." },
        { "id": "e", "author": "Ben", "text": "Lass dich nicht unterkriegen! Such dir jemanden zum Aussprechen.", "translation": "Не позволяй себя сломить! Найди кого-нибудь для разговора." },
        { "id": "f", "author": "Klara", "text": "Vielleicht kannst du den Vertrag noch ändern lassen. Sprich mit der Personalabteilung.", "translation": "Возможно, ты ещё можешь изменить договор. Поговори с отделом кадров." }
      ]
    },
    {
      "id": "lt3_v2",
      "title": "Lesen Teil 3 (Version 2)",
      "type": "matching_forum",
      "instruction": "Welche Antwort (a-f) passt zu welchem Forumsbeitrag (10-13)?",
      "instruction_ru": "Какой ответ (a-f) подходит к какому сообщению на форуме (10-13)?",
      "posts": [
        { "id": 10, "author": "Max", "text": "Ich habe Probleme mit meinem neuen Computerprogramm.", "translation": "У меня проблемы с новой компьютерной программой.", "correct": "a" },
        { "id": 11, "author": "Julia", "text": "Nächstes Jahr möchte ich eine Weiterbildung machen.", "translation": "В следующем году я хочу пройти повышение квалификации.", "correct": "d" },
        { "id": 12, "author": "Tom", "text": "Ich finde keine passende Stelle im Internet.", "translation": "Я не нахожу подходящих вакансий в интернете.", "correct": "x" },
        { "id": 13, "author": "Susi", "text": "Ich habe Angst, meinen Job zu verlieren.", "translation": "Я боюсь потерять свою работу.", "correct": "c" }
      ],
      "answers": [
        { "id": "a", "author": "Nina", "text": "Frag doch mal in der IT-Abteilung nach Hilfe.", "translation": "Спроси помощи в IT-отделе." },
        { "id": "b", "author": "Hans", "text": "Sei nicht zu pessimistisch. Es gibt immer Möglichkeiten.", "translation": "Не будь слишком пессимистичным. Всегда есть возможности." },
        { "id": "c", "author": "Gabi", "text": "Geh doch mal zur Berufsberatung!", "translation": "Сходи на консультацию по профориентации!" },
        { "id": "d", "author": "Franz", "text": "Das ist eine gute Idee! Informiere dich frühzeitig.", "translation": "Это хорошая идея! Узнавай информацию заранее." },
        { "id": "e", "author": "Lena", "text": "Ich drücke dir die Daumen!", "translation": "Я держу за тебя кулаки!" },
        { "id": "f", "author": "Olaf", "text": "Versuch es mal mit anderen Suchbegriffen.", "translation": "Попробуй другие поисковые запросы." }
      ]
    }
  ],

  // =========================================
  // SPRACHBAUSTEINE TEIL 1
  // =========================================
  "sprachbausteine_1": [
    {
      "id": "sb1_v1",
      "title": "Sprachbausteine Teil 1 (Version 1) — Bewerbung um ein Praktikum",
      "type": "fill_gaps",
      "instruction": "Wählen Sie das passende Wort für jede Lücke (46-51).",
      "instruction_ru": "Выберите подходящее слово для каждого пропуска (46-51).",
      "letter_text": "Sehr geehrte Damen und Herren,\n\nzunächst bedanke ich mich für das freundliche, informative Telefonat. Wie besprochen übersende ich Ihnen meine Bewerbungsunterlagen. Auf Ihrer Homepage habe ich mich bereits über das Ausbildungskonzept Ihrer Hotelkette informiert und bin sicher, (46) in Ihrem Haus vielfältige Einblicke in die Arbeit eines Hotelkaufmannes erhalten zu können.\n\nIch arbeite sehr gerne mit Menschen zusammen. Teamfähigkeit und Flexibilität bringe ich als Voraussetzung mit und interessiere mich (47) die Abläufe in der Hotelverwaltung. Ein Praktikum in der Hotelbranche möchte ich deshalb absolvieren, (48) ich nicht nur im Umgang mit Menschen, (49) auch im Planen und Organisieren meine großen Stärken sehe.\n\nIch erwarte von diesem Praktikum, mein theoretisches Wissen durch praktische Erfahrung weiter vertiefen zu können, (50) mir dann mit meiner Berufswahl endgültig sicher zu sein. (51) überzeuge ich Sie in einem persönlichen Gespräch.\n\nÜber eine Einladung würde ich mich sehr freuen.\n\nMit freundlichen Grüßen\nAlexander Thiel",
      "letter_translation": "Уважаемые дамы и господа,\n\nпрежде всего благодарю за приятный, информативный телефонный разговор. Как и обсуждалось, высылаю Вам свои документы о приёме. На Вашем сайте я уже ознакомился с концепцией обучения Вашей гостиничной сети и уверен, (46) получить в Вашем доме разностороннее представление о работе менеджера гостиницы.\n\nЯ очень люблю работать с людьми. Командная работа и гибкость — мои качества, и я интересуюсь (47) процессами в управлении гостиницей. Поэтому я хочу пройти практику в гостиничной сфере, (48) я вижу свои сильные стороны не только в общении с людьми, (49) и в планировании и организации.\n\nЯ ожидаю от этой практики, что смогу углубить свои теоретические знания через практический опыт, (50) чтобы окончательно определиться с выбором профессии. (51) я убежу Вас в личном разговоре.\n\nБуду рад приглашению.\n\nС уважением,\nАлександр Тиль",
      "gaps": [
        { "number": 46, "correct": "e", "context": "...(46) in Ihrem Haus..." },
        { "number": 47, "correct": "d", "context": "...interessiere mich (47) die Abläufe..." },
        { "number": 48, "correct": "b", "context": "...absolvieren, (48) ich nicht nur..." },
        { "number": 49, "correct": "f", "context": "...Menschen, (49) auch im Planen..." },
        { "number": 50, "correct": "g", "context": "...zu können, (50) mir dann..." },
        { "number": 51, "correct": "a", "context": "...zu sein. (51) überzeuge ich Sie..." }
      ],
      "options": {
        "a": "Bestimmt", "b": "Da", "c": "Damit", "d": "Für",
        "e": "Sicher", "f": "Sondern", "g": "Um", "h": "Über",
        "i": "Wegen", "j": "Wie"
      },
      "answer_map": { "46": "e", "47": "d", "48": "b", "49": "f", "50": "g", "51": "a" }
    },
    {
      "id": "sb1_v1_neu_082024",
      "title": "Sprachbausteine Teil 1 (Version 1) — Neue Version 08.2024",
      "type": "fill_gaps",
      "instruction": "Wählen Sie das passende Wort für jede Lücke (46-51).",
      "instruction_ru": "Выберите подходящее слово для каждого пропуска (46-51).",
      "letter_text": "Sehr geehrte Damen und Herren,\n\nzunächst bedanke ich mich für das freundliche, informative Telefonat. (46) besprochen übersende ich Ihnen meine Bewerbungsunterlagen. Auf Ihrer Homepage habe ich mich (47) über das Ausbildungskonzept Ihrer Hotelkette informiert und bin sicher, in Ihrem Haus vielfältige Einblicke in die Arbeit eines Hotelkaufmannes erhalten zu können.\n\nIch arbeite sehr gerne mit Menschen zusammen. Teamfähigkeit und Flexibilität bringe ich als Voraussetzung mit und interessiere mich (48) die Abläufe in der Hotelverwaltung. Ein Praktikum in der Hotelbranche möchte ich deshalb absolvieren, (49) ich nicht nur im Umgang mit Menschen, sondern auch im Planen und Organisieren meine großen Stärken sehe.\n\nIch erwarte von diesem Praktikum, mein theoretisches Wissen durch praktische Erfahrung weiter vertiefen zu können, (50) mir dann mit meiner Berufswahl endgültig sicher zu sein. (51) überzeuge ich Sie in einem persönlichen Gespräch.\n\nÜber eine Einladung würde ich mich sehr freuen.\n\nMit freundlichen Grüßen\nAlexander Thiel",
      "letter_translation": "Уважаемые дамы и господа,\n\nпрежде всего благодарю за приятный, информативный телефонный разговор. (46) обсуждалось, высылаю Вам свои документы... На Вашем сайте я (47) ознакомился с концепцией обучения... и интересуюсь (48) процессами... хочу пройти практику, (49) я вижу свои сильные стороны... чтобы (50) окончательно определиться... (51) я убежу Вас в личном разговоре.",
      "gaps": [
        { "number": 46, "correct": "h", "context": "(46) besprochen übersende ich..." },
        { "number": 47, "correct": "i", "context": "...habe ich mich (47) über..." },
        { "number": 48, "correct": "d", "context": "...interessiere mich (48) die Abläufe..." },
        { "number": 49, "correct": "b", "context": "...absolvieren, (49) ich nicht nur..." },
        { "number": 50, "correct": "g", "context": "...zu können, (50) mir dann..." },
        { "number": 51, "correct": "a", "context": "...zu sein. (51) überzeuge ich Sie..." }
      ],
      "options": {
        "a": "Gerne", "b": "Da", "c": "Damit", "d": "Für",
        "e": "Um", "f": "Über", "g": "Wegen", "h": "Wie",
        "i": "Bereits", "j": "Noch"
      },
      "answer_map": { "46": "h", "47": "i", "48": "d", "49": "b", "50": "g", "51": "a" }
    },
    {
      "id": "sb1_v2",
      "title": "Sprachbausteine Teil 1 (Version 2) — Arbeitsvertrag",
      "type": "fill_gaps",
      "instruction": "Wählen Sie das passende Wort für jede Lücke (46-51).",
      "instruction_ru": "Выберите подходящее слово для каждого пропуска (46-51).",
      "letter_text": "Sehr geehrter Herr Salzmann,\n\nmeinen Arbeitsvertrag habe ich heute mit der Post erhalten und möchte mich hiermit herzlich bedanken. Ich habe ihn ausführlich geprüft und (46) haben sich noch einige Fragen ergeben.\n\nBei meinem Vorstellungsgespräch hatte Frau Ott mir mündlich ein Jobticket zugesagt, das im Vertrag nicht erwähnt wird. Kann ich (47) fest mit dieser Zusatzleistung rechnen?\n\nMeine zweite Frage bezieht sich auf den Arbeitsort. Im Vertrag steht, (48) Mitarbeiter bei Bedarf auch an einem anderen Ort in Deutschland eingesetzt werden können. Gilt das auch für meine Stelle? Das war mir nicht bewusst und wäre (49) meiner familiären Situation momentan schwierig. (50) ich, wie Sie wissen, zwei schulpflichtige Kinder habe, wäre ein Umzug für meine Familie nicht möglich.\n\nIch freue mich auf Ihre Rückmeldung und schicke Ihnen den Vertrag unverzüglich unterschrieben zurück, (51) diese Punkte geklärt sind.\n\nIch freue mich auf meinen Arbeitsbeginn am 1. Juli.\n\nMit freundlichen Grüßen\nIrina Lopez",
      "letter_translation": "Уважаемый господин Зальцманн,\n\nсегодня я получил(а) по почте свой трудовой договор и хочу сердечно поблагодарить за это. Я внимательно его проверил(а), и (46) возникло ещё несколько вопросов.\n\nНа собеседовании госпожа Отт устно обещала мне проездной билет, который в договоре не упоминается. Могу ли я (47) рассчитывать на этот дополнительный бонус?\n\nМой второй вопрос касается места работы. В договоре указано, (48) сотрудники при необходимости могут быть задействованы и в другом месте в Германии. Касается ли это и моей должности? Это было для меня неожиданно и было бы (49) моей семейной ситуации сейчас сложно. (50) у меня, как Вы знаете, двое детей школьного возраста, переезд для моей семьи был бы невозможен.\n\nБуду рад(а) Вашему ответу и отправлю подписанный договор незамедлительно, (51) эти вопросы будут урегулированы.",
      "gaps": [
        { "number": 46, "correct": "c", "context": "...geprüft und (46) haben sich..." },
        { "number": 47, "correct": "f", "context": "Kann ich (47) fest mit..." },
        { "number": 48, "correct": "e", "context": "Im Vertrag steht, (48) Mitarbeiter..." },
        { "number": 49, "correct": "a", "context": "...wäre (49) meiner familiären Situation..." },
        { "number": 50, "correct": "b", "context": "(50) ich, wie Sie wissen, zwei Kinder habe..." },
        { "number": 51, "correct": "j", "context": "...zurück, (51) diese Punkte geklärt sind." }
      ],
      "options": {
        "a": "Aufgrund", "b": "Da", "c": "Dabei", "d": "Damit",
        "e": "Dass", "f": "Dennoch", "g": "Indem", "h": "Ob",
        "i": "Obwohl", "j": "Sobald"
      },
      "answer_map": { "46": "c", "47": "f", "48": "e", "49": "a", "50": "b", "51": "j" }
    }
  ],

  // =========================================
  // SPRACHBAUSTEINE TEIL 2
  // =========================================
  "sprachbausteine_2": [
    {
      "id": "sb2_v1",
      "title": "Sprachbausteine Teil 2 (Version 1)",
      "type": "fill_gaps",
      "instruction": "Wählen Sie die passende Lösung für jede Lücke (52-57).",
      "instruction_ru": "Выберите подходящее решение для каждого пропуска (52-57).",
      "letter_text": "Sehr geehrte Damen und Herren,\n\nvielen Dank für Ihre schnelle Bearbeitung (52) . Wir haben die Ware heute erhalten und (53) . Leider müssen wir Ihnen mitteilen, dass die Lieferung (54) . Die Möbel weisen mehrere Kratzer und Dellen auf. Wir bitten Sie, sich umgehend mit uns in Verbindung zu setzen, um (55) .\n\nFür die Rücksendung benötigen wir (56) . Bitte teilen Sie uns mit, (57) Sie die Ware abholen lassen oder ob wir sie zurückschicken sollen.\n\nMit freundlichen Grüßen\nMarta Schulz",
      "letter_translation": "Уважаемые дамы и господа,\n\nбольшое спасибо за быструю обработку (52) . Мы получили товар сегодня и (53) . К сожалению, должны сообщить Вам, что поставка (54) . Мебель имеет несколько царапин и вмятин. Просим Вас незамедлительно связаться с нами, чтобы (55) .\n\nДля возврата нам нужен (56) . Сообщите нам, (57) Вы хотите забрать товар или нам отправить его обратно.",
      "gaps": [
        { "number": 52, "correct": "a", "context": "(52) unserer Anfrage" },
        { "number": 53, "correct": "b", "context": "...(53) geprüft." },
        { "number": 54, "correct": "a", "context": "...dass die Lieferung (54) ist." },
        { "number": 55, "correct": "b", "context": "...um (55)." },
        { "number": 56, "correct": "a", "context": "benötigen wir (56)." },
        { "number": 57, "correct": "b", "context": "...(57) Sie..." }
      ],
      "options": {
        "52": { "a": "unserer Anfrage", "b": "Ihrer Anfrage", "c": "ihrer Anfrage" },
        "53": { "a": "überprüft", "b": "geprüft", "c": "nachgeprüft" },
        "54": { "a": "mangelhaft", "b": "fehlerhaft", "c": "mangelnd" },
        "55": { "a": "eine Lösung zu finden", "b": "den Schaden zu melden", "c": "die Ware umzutauschen" },
        "56": { "a": "die Auftragsnummer", "b": "die Rechnungsnummer", "c": "die Kundennummer" },
        "57": { "a": "ob", "b": "dass", "c": "wenn" }
      },
      "verified": false
    },
    {
      "id": "sb2_v2",
      "title": "Sprachbausteine Teil 2 (Version 2)",
      "type": "fill_gaps",
      "instruction": "Wählen Sie die passende Lösung für jede Lücke (52-57).",
      "instruction_ru": "Выберите подходящее решение для каждого пропуска (52-57).",
      "letter_text": "Sehr geehrte Damen und Herren,\n\nbezugnehmend auf Ihre Anzeige bewerbe ich mich (52) die Stelle als Bürokauffrau. Ich habe meine Ausbildung im kaufmännischen Bereich bereits (53) und arbeite seit drei Jahren in einem mittelständischen Unternehmen.\n\n(54) meiner beruflichen Erfahrung möchte ich mich nun neuen Herausforderungen stellen. (55) habe ich im Bereich der Kundenbetreuung und Terminplanung.\n\nÜber die Möglichkeit eines persönlichen Vorstellungsgesprächs würde ich mich (56) freuen. (57) Fragen Sie mich gern jederzeit.\n\nMit freundlichen Grüßen\nSabine Meier",
      "letter_translation": "Уважаемые дамы и господа,\n\nссылаясь на Ваше объявление, я претендую (52) на должность офисного сотрудника. Я уже (53) своё образование в коммерческой сфере и работаю в среднем предприятии три года.\n\n(54) моего профессионального опыта я хочу столкнуться с новыми вызовами. (55) у меня есть в сфере обслуживания клиентов и планирования встреч.\n\nО возможности личного собеседования я бы (56) обрадовалась. (57) вопросы задавайте мне в любое время.",
      "gaps": [
        { "number": 52, "correct": "b", "context": "...bewerbe mich (52) die Stelle..." },
        { "number": 53, "correct": "a", "context": "...bereits (53) und arbeite..." },
        { "number": 54, "correct": "a", "context": "(54) meiner beruflichen Erfahrung..." },
        { "number": 55, "correct": "c", "context": "(55) habe ich im Bereich..." },
        { "number": 56, "correct": "a", "context": "...würde mich (56) freuen." },
        { "number": 57, "correct": "b", "context": "(57) Fragen Sie mich..." }
      ],
      "options": {
        "52": { "a": "zu", "b": "auf", "c": "für" },
        "53": { "a": "abgeschlossen", "b": "abgebrochen", "c": "begonnen" },
        "54": { "a": "Aufgrund", "b": "Trotz", "c": "Statt" },
        "55": { "a": "Schwierigkeiten", "b": "Probleme", "c": "Erfahrungen" },
        "56": { "a": "sehr", "b": "viel", "c": "groß" },
        "57": { "a": "Weitere", "b": "Bei", "c": "Ihre" }
      },
      "verified": false
    }
  ],

  // =========================================
  // HÖREN TEIL 1 — Аудирование
  // =========================================
  "horen_teil_1": [
    {
      "id": "ht1_v1",
      "title": "Hören Teil 1 (Version 1)",
      "type": "listening",
      "instruction": "Hören Sie und wählen Sie die richtige Antwort.",
      "instruction_ru": "Прослушайте и выберите правильный ответ.",
      "audio_src": "",
      "transcript": "Transkript folgt aus PDF",
      "questions": [
        { "id": 1, "text": "Frage 1", "options": [{"id":"a","text":"Antwort A"},{"id":"b","text":"Antwort B"},{"id":"c","text":"Antwort C"}], "correct": "a", "verified": false },
        { "id": 2, "text": "Frage 2", "options": [{"id":"a","text":"Antwort A"},{"id":"b","text":"Antwort B"},{"id":"c","text":"Antwort C"}], "correct": "b", "verified": false }
      ]
    }
  ],

  // =========================================
  // TELEFONNOTIZ
  // =========================================
  "telefonnotiz": [
    {
      "id": "tn_v1",
      "title": "Telefonnotiz (Version 1) Alte Version",
      "type": "telefonnotiz",
      "instruction": "Hören Sie die Telefonnotiz und ergänzen Sie die Informationen.",
      "instruction_ru": "Прослушайте голосовое сообщение и заполните заметку.",
      "audio_src": "",
      "transcript": "",
      "fields": [
        { "name": "Name", "label": "Name des Anrufers", "correct": "", "verified": false },
        { "name": "Tel", "label": "Telefonnummer", "correct": "", "verified": false },
        { "name": "Grund", "label": "Grund des Anrufs", "correct": "", "verified": false },
        { "name": "Rückruf", "label": "Rückruf gewünscht", "correct": "", "verified": false }
      ]
    }
  ]
};

// =========================================
// Category metadata for menu display
// =========================================
const DTB_CATEGORIES = {
  "lesen_teil_1": { "icon": "📖", "name": "Lesen Teil 1", "name_ru": "Чтение — Сопоставление", "color": "#4A90D9" },
  "lesen_teil_2": { "icon": "📖", "name": "Lesen Teil 2", "name_ru": "Чтение — Понимание текста", "color": "#5BA0E9" },
  "lesen_teil_3": { "icon": "📖", "name": "Lesen Teil 3", "name_ru": "Чтение — Форум", "color": "#6BB0F9" },
  "lesen_teil_4": { "icon": "📖", "name": "Lesen Teil 4", "name_ru": "Чтение — Планирование", "color": "#7BC0FF" },
  "sprachbausteine_1": { "icon": "✏️", "name": "Sprachbausteine Teil 1", "name_ru": "Языковые компоненты — Часть 1", "color": "#E8A040" },
  "sprachbausteine_2": { "icon": "✏️", "name": "Sprachbausteine Teil 2", "name_ru": "Языковые компоненты — Часть 2", "color": "#F0B050" },
  "horen_teil_1": { "icon": "🎧", "name": "Hören Teil 1-4", "name_ru": "Аудирование", "color": "#50C878" },
  "telefonnotiz": { "icon": "📞", "name": "Telefonnotiz", "name_ru": "Телефонная заметка", "color": "#E06060" }
};
