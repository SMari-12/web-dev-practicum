/* Исходные данные галереи: справочник категорий и массив фотографий.
   Каждая фотография — объект с id, адресом изображения, названием,
   описанием, категорией, страной и датой съёмки. */

const CATEGORIES = [
  { id: 'mountains', name: 'Горы', color: '#4F6BD8' },
  { id: 'lakes', name: 'Озёра', color: '#1E9AA8' },
  { id: 'coast', name: 'Побережье', color: '#E0843A' },
  { id: 'cities', name: 'Города', color: '#8A5CD1' },
  { id: 'culture', name: 'Культура', color: '#C2457A' },
  { id: 'nature', name: 'Природа', color: '#3D9A5F' },
  { id: 'winter', name: 'Зима', color: '#6C8CA8' }   // пока без снимков: проверка пустой категории
];

const PHOTOS = [
  { id: 'p01', src: 'images/moraine-lake.jpg', title: 'Озеро Морейн', country: 'Канада', category: 'lakes', date: '2024-06-12',
    description: 'Ледниковое озеро в долине Десяти пиков. Бирюзовый цвет воде дают частицы горной породы, которые приносит талая вода.' },
  { id: 'p02', src: 'images/santorini.jpg', title: 'Санторини', country: 'Греция', category: 'coast', date: '2024-05-03',
    description: 'Белые дома и синие купола Ии на краю кальдеры. Закат здесь собирает толпы, поэтому место лучше занимать за час.' },
  { id: 'p03', src: 'images/kinkaku-ji.jpg', title: 'Золотой павильон', country: 'Япония', category: 'culture', date: '2024-04-21',
    description: 'Кинкаку-дзи в Киото: два верхних этажа покрыты сусальным золотом и отражаются в пруду Кёко-ти.' },
  { id: 'p04', src: 'images/venice.jpg', title: 'Венецианские каналы', country: 'Италия', category: 'cities', date: '2024-04-10',
    description: 'Гондолы и разноцветные фасады вдоль канала. Утром, до прихода круизных лайнеров, город почти пустой.' },
  { id: 'p05', src: 'images/bora-bora.jpg', title: 'Остров Бора-Бора', country: 'Французская Полинезия', category: 'coast', date: '2024-03-25',
    description: 'Бунгало над лагуной и гора Отеману на фоне. Вода у берега тёплая круглый год.' },
  { id: 'p06', src: 'images/aurora-norway.jpg', title: 'Северное сияние', country: 'Норвегия', category: 'nature', date: '2024-02-15',
    description: 'Сияние над фьордом под Тромсё. Лучшее время для охоты за ним — с октября по март, в ясные ночи.' },
  { id: 'p07', src: 'images/paris.jpg', title: 'Эйфелева башня', country: 'Франция', category: 'cities', date: '2023-12-02',
    description: 'Вид с набережной Сены на закате. Каждый час после захода солнца башня пять минут мерцает огнями.' },
  { id: 'p08', src: 'images/tulips.jpg', title: 'Тюльпановые поля', country: 'Нидерланды', category: 'nature', date: '2023-04-18',
    description: 'Поля луковичных цветов у Лиссе. Цветение длится всего две-три недели в апреле.' },
  { id: 'p09', src: 'images/baikal.jpg', title: 'Байкальский лёд', country: 'Россия', category: 'lakes', date: '2024-03-02',
    description: 'Прозрачный лёд с трещинами у острова Ольхон. Толщина зимой достигает метра, по нему ездят машины.' },
  { id: 'p10', src: 'images/kamchatka.jpg', title: 'Корякская сопка', country: 'Россия', category: 'mountains', date: '2023-08-20',
    description: 'Действующий вулкан высотой 3456 метров виден прямо из Петропавловска-Камчатского.' },
  { id: 'p11', src: 'images/altai.jpg', title: 'Курайская степь', country: 'Россия', category: 'mountains', date: '2023-07-14',
    description: 'Степь на Чуйском тракте, за которой стоят снежные вершины Северо-Чуйского хребта.' },
  { id: 'p12', src: 'images/teriberka.jpg', title: 'Териберка', country: 'Россия', category: 'coast', date: '2023-09-05',
    description: 'Пляж «драконьих яиц» на Баренцевом море: круглые валуны, отшлифованные волнами за тысячи лет.' },
  { id: 'p13', src: 'images/dolomites.jpg', title: 'Доломитовые Альпы', country: 'Италия', category: 'mountains', date: '2023-07-01',
    description: 'Долина Валь-ди-Фунес и зубцы хребта Одле. Церковь Санта-Маддалена стоит прямо на лугу.' },
  { id: 'p14', src: 'images/iceland.jpg', title: 'Водопад Сельяландсфосс', country: 'Исландия', category: 'nature', date: '2023-06-23',
    description: 'Водопад высотой 60 метров, за который можно зайти по тропе. Без дождевика вымокнете за минуту.' },
  { id: 'p15', src: 'images/istanbul.jpg', title: 'Галатская башня', country: 'Турция', category: 'cities', date: '2023-05-11',
    description: 'Средневековая башня над кварталом Бейоглу. С её галереи видны Босфор и Золотой Рог.' },
  { id: 'p16', src: 'images/dubrovnik.jpg', title: 'Старый город Дубровника', country: 'Хорватия', category: 'coast', date: '2023-06-08',
    description: 'Крепостные стены длиной почти два километра можно обойти по верху целиком за полтора часа.' },
  { id: 'p17', src: 'images/machu-picchu.jpg', title: 'Мачу-Пикчу', country: 'Перу', category: 'culture', date: '2022-10-16',
    description: 'Город инков на высоте 2430 метров. В день сюда пускают ограниченное число туристов, билеты нужны заранее.' },
  { id: 'p18', src: 'images/sahara.jpg', title: 'Дюны Сахары', country: 'Марокко', category: 'nature', date: '2022-11-03',
    description: 'Барханы Эрг-Шебби у Мерзуги. На рассвете песок становится оранжевым, а днём почти белым.' }
];
