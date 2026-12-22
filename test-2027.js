'use strict';

const questions = [
  {
    title: 'Какой момент прошедшего года хочется повторить? ',
    options: [
      ['rest', 'Когда не нужно было никуда спешить.'],
      ['people', 'Когда получилось тепло поговорить с близкими.'],
      ['choice', 'Когда я выбрал(а) то, что было важно для меня.'],
      ['curiosity', 'Когда попробовал(а) что-то новое.']
    ]
  },
  {
    title: 'Представьте один свободный час. Как бы вы его провели?',
    options: [
      ['curiosity', 'Занялся бы чем-то интересным, на что редко хватает времени.'],
      ['rest', 'Отдохнул(а) бы в тишине, без планов и списка дел.'],
      ['people', 'Провёл(а) бы время с тем, с кем хорошо.'],
      ['choice', 'Решил(а) бы сам(а), что сегодня хочется сделать.']
    ]
  },
  {
    title: 'Какого ощущения в новом году хотелось бы чаще?',
    options: [
      ['choice', 'Свободы выбирать, что мне подходит.'],
      ['curiosity', 'Интереса к обычным дням и маленьким открытиям.'],
      ['rest', 'Спокойствия и пространства для передышки.'],
      ['people', 'Тепла, взаимности и присутствия рядом.']
    ]
  },
  {
    title: 'Какой подарок себе кажется самым уместным сейчас?',
    options: [
      ['people', 'Неспешная встреча или разговор с близким человеком.'],
      ['choice', 'Возможность отказаться от необязательного дела.'],
      ['curiosity', 'Маленькое приключение или новое увлечение.'],
      ['rest', 'Вечер, в котором можно просто побыть собой.']
    ]
  },
  {
    title: 'Какую фразу хочется оставить себе на 2027 год?',
    options: [
      ['rest', 'Мне можно делать паузы.'],
      ['curiosity', 'Мне можно пробовать и менять планы.'],
      ['choice', 'Мои желания имеют значение.'],
      ['people', 'Мне можно быть рядом с другими и принимать поддержку.']
    ]
  }
];

const results = {
  rest: {
    title: 'Больше пространства для отдыха',
    description: 'В ваших выборах чаще звучала тема спокойного темпа. Возможно, в 2027 году вам хочется оставить больше времени, которое не нужно ничем заполнять.',
    action: 'Выберите один день на ближайшей неделе и заранее оставьте в нём 15 минут без задач. Просто побудьте так, как вам удобно.'
  },
  people: {
    title: 'Больше тёплого общения',
    description: 'Ваши ответы чаще были связаны с близостью и простым человеческим теплом. Возможно, в новом году вам захочется уделить больше внимания людям, рядом с которыми можно быть собой.',
    action: 'Вспомните одного человека, с которым давно хотели увидеться. Если хочется, предложите короткий разговор или встречу без особого повода.'
  },
  choice: {
    title: 'Больше права выбирать',
    description: 'В ваших ответах повторялась тема собственных решений. Возможно, хорошим ориентиром на 2027 год станет внимание к тому, что подходит именно вам.',
    action: 'Найдите одно необязательное дело на неделю. Спросите себя, хотите ли вы делать его сейчас, позже или можете спокойно отложить.'
  },
  curiosity: {
    title: 'Больше интереса к жизни',
    description: 'В ваших выборах чаще появлялись любопытство и маленькие открытия. Возможно, в 2027 году вам захочется иногда отходить от привычного маршрута и замечать новое.',
    action: 'Выберите одно маленькое занятие, которое давно было интересно. Дайте себе 20 минут попробовать его просто ради удовольствия.'
  },
  mixed: {
    title: 'Место для разных желаний',
    description: 'В ваших ответах несколько тем оказались одинаково важными. Возможно, сейчас вам подходят разные ориентиры в зависимости от дня и обстоятельств.',
    action: 'Запишите два слова, которые хочется взять в 2027 год. На ближайшую неделю выберите один маленький шаг для любого из них.'
  }
};

const questionPanel = document.getElementById('question-panel');
const resultPanel = document.getElementById('result-panel');
const questionHeading = document.getElementById('question');
const options = document.getElementById('options');
const next = document.getElementById('next');
const back = document.getElementById('back');
const answers = new Array(questions.length).fill(null);
let step = 0;

function renderQuestion(focusHeading = false) {
  const question = questions[step];
  document.getElementById('step-label').textContent = `Вопрос ${step + 1} из ${questions.length}`;
  const count = answers.filter(Boolean).length;
  const percentage = Math.round(count / questions.length * 100);
  document.getElementById('step-fill').style.width = `${percentage}%`;
  document.getElementById('step-percent').textContent = `${percentage}%`;
  document.querySelector('[role="progressbar"]').setAttribute('aria-valuenow', count);
  questionHeading.textContent = question.title;
  options.replaceChildren();
  question.options.forEach(([key, title]) => {
    const label = document.createElement('label');
    label.className = 'quiz-option';
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'answer';
    input.value = key;
    input.checked = answers[step] === key;
    const span = document.createElement('span');
    span.textContent = title;
    label.append(input, span);
    options.append(label);
  });
  back.disabled = step === 0;
  next.disabled = !answers[step];
  next.textContent = step === questions.length - 1 ? 'Узнать результат →' : 'Далее →';
  if (focusHeading) {
    questionHeading.focus({preventScroll: true});
    questionHeading.scrollIntoView({block: 'nearest', behavior: 'instant'});
  }
}

options.addEventListener('change', event => {
  if (event.target.name !== 'answer') return;
  answers[step] = event.target.value;
  next.disabled = false;
  const count = answers.filter(Boolean).length;
  const percentage = Math.round(count / questions.length * 100);
  document.getElementById('step-fill').style.width = `${percentage}%`;
  document.getElementById('step-percent').textContent = `${percentage}%`;
  document.querySelector('[role="progressbar"]').setAttribute('aria-valuenow', count);
});

function showResult() {
  const counts = {rest: 0, people: 0, choice: 0, curiosity: 0};
  answers.forEach(key => { counts[key] += 1; });
  const highest = Math.max(...Object.values(counts));
  const winners = Object.keys(counts).filter(key => counts[key] === highest);
  const result = results[winners.length === 1 ? winners[0] : 'mixed'];
  document.getElementById('result-title').textContent = result.title;
  document.getElementById('result-description').textContent = result.description;
  document.getElementById('result-action').textContent = result.action;
  questionPanel.hidden = true;
  resultPanel.hidden = false;
  document.getElementById('result-title').focus({preventScroll: true});
  resultPanel.scrollIntoView({block: 'nearest', behavior: 'instant'});
}

next.addEventListener('click', () => {
  if (!answers[step]) return;
  if (step === questions.length - 1) {
    showResult();
    return;
  }
  step += 1;
  renderQuestion(true);
});

back.addEventListener('click', () => {
  if (step === 0) return;
  step -= 1;
  renderQuestion(true);
});

document.getElementById('restart').addEventListener('click', () => {
  answers.fill(null);
  step = 0;
  resultPanel.hidden = true;
  questionPanel.hidden = false;
  renderQuestion(true);
});

renderQuestion();
