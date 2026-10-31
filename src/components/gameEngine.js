export function GenerateCondition({ level, game }) {
  console.log(level, game);
  switch (game){
    case "hr": {
      const colors = ["white", "gray", "black"];
      const experienceLevels = [1, 2, 3];
      const quotas = { "1": 2, "2": 20, "3": 25, "4": 30 };

      const conditionQuota = quotas[String(level)] || 2;
      const shuffledColors = [...colors].sort(() => Math.random() - 0.5);
      const selectedColors = shuffledColors.slice(0, 2);
      const translatedColors = selectedColors.map(color => {
        switch (color) {
          case 'white':
            return 'БЕЛАЯ';
          case 'gray':
            return 'СИНЯЯ';
          case 'black':
            return 'ЧЁРНАЯ';
          default:
            return color;
        }
      });

      const experience = experienceLevels[Math.floor(Math.random() * experienceLevels.length)];
      const conditionText = `Выбери всех сотрудников с опытом ${experience} и рубашка: ${translatedColors.join(" или ")}.`;

      let dialogue = [];

      if (level === 1) {
        dialogue = [
          "Ну что, новенький, пора за работу",
          "Наш HR ушел в отпуск, и тебе придется его заменить",
          "У нас перед офисом стоит очередь из желающих у нас работать.",
          "У всех сотрудников есть опыт работы, который указан на табличке.",
          "Но некоторые сотрудники могут врать насчет опыта.",
          "Нажми на табличку чтобы увидеть их реальный опыт.",
          "И еще у нас строгий дресс-код.",
          "Обращай внимание на одежду.",
          "Мы ценим людей которые соблюдают правила.",
          `Запоминай условие: опыт — от ${experience}.`,
          `Рубашка — ${translatedColors.join(" или ")}.`,
          "Принять сотрудника - свайп ВПРАВО.",
          "Выгнать - свайп ВЛЕВО.",
          "Тебе нужно управится к обеду! Следи за временем!"
        ];
      } else if (level === 2) {
        dialogue = [
          "Вижу, первый этап ты прошёл. Но не зазнавайся.",
          `Теперь условие посложнее: ищи тех, у кого опыт ${experience}.`,
          `И не забудь — цвет одежды ${translatedColors.join(" или ")}.`,
          "Ошибёшься — начнём заново. Так что будь внимательнее."
        ];
      } else if (level === 3) {
        dialogue = [
          "Третий раунд. Тут уже не для новичков.",
          `Ищи сотрудников с опытом ${experience} и в цветах ${translatedColors.join(" или ")}.`,
          "Думай быстро — времени мало.",
          "Покажи, что ты не зря ешь свой хлеб."
        ];
      } else {
        dialogue = [
          "Уровень неопознан, но задание то же самое.",
          `Опыт ${experience}, цвета ${translatedColors.join(" или ")}.`,
          "Не подведи, а то премии не будет."
        ];
      }

      return {
        condition: {
          experience,
          colors: selectedColors,
          text: conditionText,
          quota: conditionQuota
        },
        dialogue
      };
    }
    case "bubble": {
      const bubble_dialogue = [
        "Наш маркетолог ушел на больничный.",
        "Теперь отвечать на все отзывы придётся тебе.",
        "Упадёт рейтинг компании — премии не видать.",
        "Так что включай дипломатию и отвечай аккуратно.",
        "Тебя сменят через некоторое время",
        "Постарайся продержаться до этого момента",
        "Отталкивай свайпами красные отзывы, не дай им упасть!",
        "Попробуй!"
      ];

      return {
        condition: null,
        dialogue: bubble_dialogue
      };
    }
    case "tower": {
      const tower_dialogue = [
        "Наш программист уволился.",
        "Перед уходом он сломал код нашего приложения.",
        "Исправь все ошибки в коде.",
        "Ограничения по времени нет.",
        "Нажимай вовремя на экран чтобы поставить строчку кода.",
        "Избегай ошибок!",
        "Пропускай красные блоки за границы экрана.",
        "Готов?"
      ];

      return {
        condition: null,
        dialogue: tower_dialogue
      };
    }
    default:
      return {
        condition: null,
        dialogue: ["Ошибка: неизвестный режим игры"]
      };
  }
}

export function generateCharacters() {
  const sprites = [
    {
      path: "/sprites/manWhite.png",
      description: "white"
    },
    {
      path: "/sprites/manBlue.png",
      description: "gray"
    },
    {
      path: "/sprites/manBlack.png",
      description: "black"
    }
  ];

  const sprite = sprites[Math.floor(Math.random() * sprites.length)];
  const experience = Math.floor(Math.random() * 5);
  const is_lie = Math.random() < 0.5;
  const fake_exp = is_lie ? experience + (Math.random() < 0.5 ? 1 : 2) : experience;

  const character = {
    sprite: sprite,
    experience: experience,
    is_lie: is_lie,
    fake_exp: fake_exp
  };

  return character;
}

export function isCharacterValid(character, condition, dir) {
    // console.log(dir);
    // console.log(character.experience, condition.experience);
    // console.log(character.sprite.description, condition.colors);
    return (character.experience >= condition.experience && condition.colors.includes(character.sprite.description)&& dir === "right") || ((character.experience < condition.experience || !condition.colors.includes(character.sprite.description)) && dir === "left") ;
}

export function getNextIndex(currentIndex, dialogue) {
    if (currentIndex >= dialogue.length - 1) {
        return null;
    }
    return currentIndex + 1;
}
export const generateCircles = (
  containerHeight,
  total = 10,
  fallSpeed = 5
) => {
  const circles = [];

  for (let i = 0; i < total; i++) {
    const isRed = i < total / 2;
    const color = isRed ? "red" : "green";

    const rotation = Math.random() < 0.5 ? -5 : 5;

    const spriteIndex = Math.random() < 0.5 ? 1 : 2;
    const sprite = `/sprites/${color}${spriteIndex}.png`;

    const rise = Math.random() * 0.3 * containerHeight + 150;

    circles.push({
      id: Date.now() + Math.random() + i,
      color, 
      sprite,
      rotation,
      x: Math.random() * 0.8 + 0.1,
      riseHeight: rise,
      fallDuration: fallSpeed,
      size: 96,
    });
  }

  return circles.sort(() => Math.random() - 0.5);
};

export function calculateOverlap(current, previous) {
  const left = Math.max(current.x, previous.x);
  const right = Math.min(
    current.x + current.width,
    previous.x + previous.width
  );

  const overlap = right - left;

  if (overlap <= 0) return null;

  return {
    x: left,
    width: overlap,
  };
}