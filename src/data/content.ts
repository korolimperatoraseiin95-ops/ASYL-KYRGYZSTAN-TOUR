import type {
  GalleryPhoto,
  InstagramVideoItem,
  LocalizedText,
  ReviewItem,
  SiteSettings,
} from '../types';
import {MEDIA} from './assets';
import {PLACEHOLDER_WHATSAPP} from './features';
import {l} from './translations';

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  phone: '+996 555 000 000',
  whatsappNumber: PLACEHOLDER_WHATSAPP,
  instagramHandle: '@asyl_tour_kg',
  instagramUrl: 'https://www.instagram.com/asyl_tour_kg/',
  email: 'info@asyltour.kg',
};

export interface CultureSection {
  id: string;
  number: string;
  title: LocalizedText;
  description: LocalizedText;
  fact: LocalizedText;
  image: string;
}

export const CULTURE_SECTIONS: CultureSection[] = [
  {
    id: 'nomadic-life',
    number: '01',
    title: l('Жизнь кочевников', 'Nomadic Life', 'Vida nómada', 'Vie nomade', 'Vida nômade'),
    description: l(
      'Веками кыргызские семьи переходили с зимних долин на летние высокогорные пастбища — жайлоо, живя в полном согласии с ритмом гор и природы.',
      'For centuries Kyrgyz families migrated between winter valleys and lush summer jailoo pastures, living in rhythm with the mountains.',
      'Durante siglos, las familias kirguisas han migrado entre valles y praderas de altura.',
      'Depuis des siècles, les familles migrent vers les alpages d’été en harmonie avec la montagne.',
      'Por séculos, famílias migram entre vales e pastagens altas seguindo o ritmo da natureza.',
    ),
    fact: l('Лето на жайлоо длится с июня по сентябрь на высоте 2 500–3 200 м.', 'Summer jailoo season runs June to September between 2,500 and 3,200 m.', 'La temporada jailoo va de junio a septiembre.', 'La saison d’alpage dure de juin à septembre.', 'A temporada de verão ocorre de junho a setembro.'),
    image: MEDIA.horses,
  },
  {
    id: 'yurt',
    number: '02',
    title: l('Кыргызская юрта', 'The Kyrgyz Yurt', 'La yurta kirguisa', 'La yourte kirghize', 'A iurta quirguiz'),
    description: l(
      'Боз-үй — сборный дом из дерева и натурального войлока. Верхний обод — тюндюк — стал символом страны и изображён на флаге Кыргызстана.',
      'Boz-uy is a crafted wooden and wool-felt home. Its crown ring — tunduk — symbolizes family unity and crowns the national flag.',
      'El boz-uy es una vivienda portátil de madera y fieltro; su anillo tunduk luce en la bandera.',
      'Le boz-uy en bois et feutre porte le tunduk, symbole d’unité figurant sur le drapeau.',
      'A iurta de madeira e feltro traz o tunduk no topo, símbolo presente na bandeira nacional.',
    ),
    fact: l('Опытные мастера собирают традиционную юрту всего за 1,5–2 часа.', 'Experienced families assemble a full yurt in under two hours.', 'Una yurta completa se arma en menos de dos horas.', 'Une yourte se monte en moins de deux heures.', 'Uma iurta pode ser montada em menos de duas horas.'),
    image: MEDIA.songKulYurts,
  },
  {
    id: 'cuisine',
    number: '03',
    title: l('Национальная кухня', 'National Cuisine', 'Gastronomía nacional', 'Cuisine nationale', 'Culinária nacional'),
    description: l(
      'Бешбармак, тянутый вручную лагман, паровые манты, золотистые боорсоки, ароматный куурдак и традиционный напиток кумыс — основа тёплого застолья.',
      'Beshbarmak, hand-pulled lagman, steamed manty, golden boorsok bread, kuurdak, and fermented mare’s milk kymyz anchor every gathering.',
      'Beshbarmak, lagman, manty, pan boorsok y kumis son la esencia de la mesa kirguisa.',
      'Beshbarmak, lagman, manty, boorsok dorés et koumis célèbrent le partage.',
      'Beshbarmak, lagman, manty, pão boorsok e kymyz reúnem famílias e hóspedes.',
    ),
    fact: l('Хлеб и чай всегда подают первыми — это знак уважения к гостю.', 'Tea and warm flatbread are always offered first as a gesture of honor.', 'El té y el pan siempre se ofrecen primero al invitado.', 'Le thé et le pain sont toujours servis en premier.', 'Chá e pão quente são sempre oferecidos primeiro ao visitante.'),
    image: MEDIA.beshbarmak,
  },
  {
    id: 'komuz',
    number: '04',
    title: l('Комуз', 'Komuz Instrument', 'El komuz', 'Le komuz', 'O komuz'),
    description: l(
      'Трёхструнный деревянный щипковый инструмент без ладов, вырезаемый из цельного куска абрикоса или ореха. Его мелодии рассказывают о ветре, горах и эпосах.',
      'A fretless three-stringed lute carved from apricot or walnut wood, carrying melodies of mountain winds and epic stories.',
      'Laúd tradicional de tres cuerdas tallado en madera de albaricoque o nogal.',
      'Luth traditionnel à trois cordes sculpté dans du bois d’abricotier ou de noyer.',
      'Alaúde de três cordas esculpido em madeira de damasco ou nogueira.',
    ),
    fact: l('Мастера комуза нередко играют, держа инструмент над головой или за спиной.', 'Virtuoso players often perform with expressive hand gestures and shifting postures.', 'Los músicos interpretan melodías con gestos muy expresivos.', 'Les virtuoses accompagnent souvent leur jeu de gestes théâtraux.', 'Os músicos tocam com grande expressividade e movimentos rítmicos.'),
    image: MEDIA.komuz,
  },
  {
    id: 'horses',
    number: '05',
    title: l('Конные традиции', 'Horse Traditions', 'Tradiciones ecuestres', 'Traditions équestres', 'Tradições equestres'),
    description: l(
      'Лошадь в Кыргызстане — верный спутник, символ свободы и гордости. Горные породы выносливы и уверенно чувствуют себя на крутых перевалах.',
      'In Kyrgyzstan the horse symbolizes freedom and partnership. Agile mountain breeds navigate steep alpine passes with grace.',
      'El caballo representa libertad y compañerismo en los altos pasos de montaña.',
      'Le cheval incarne la liberté et la maîtrise des sentiers de haute montagne.',
      'O cavalo simboliza liberdade e bravura nos passos íngremes de Tian Shan.',
    ),
    fact: l('Выносливые кыргызские кони способны преодолевать перевалы выше 3 500 м.', 'Local mountain horses comfortably cross passes above 3,500 meters.', 'Los caballos locales cruzan pasos por encima de los 3.500 m.', 'Les chevaux locaux franchissent des cols au-delà de 3 500 m.', 'Cavalos locais cruzam passos acima de 3.500 m com facilidade.'),
    image: MEDIA.altynArashan,
  },
  {
    id: 'games',
    number: '06',
    title: l('Национальные игры', 'National Games', 'Juegos nacionales', 'Jeux nationaux', 'Jogos nacionais'),
    description: l(
      'Кок-бору, кыз-куумай, ордо и эниш объединяют ловкость, смелость и командный дух. Эти состязания стали основой Всемирных игр кочевников.',
      'Kok-Boru, Kyz-Kuumai, Ordo, and Er-Enish celebrate agility and courage, anchoring the celebrated World Nomad Games.',
      'Kok-Boru, Kyz-Kuumai y Er-Enish protagonizan los Juegos Mundiales Nómadas.',
      'Kok-Borou, Kyz-Koumaï et Er-Enish animent les Jeux Mondiaux Nomades.',
      'Kok-Boru e Kyz-Kuumai são estrelas dos Jogos Mundiais Nômades.',
    ),
    fact: l('Первые Всемирные игры кочевников прошли на берегу Иссык-Куля в 2014 году.', 'The inaugural World Nomad Games were hosted on Issyk-Kul shore in 2014.', 'Los primeros Juegos Nómadas se celebraron en Issyk-Kul en 2014.', 'Les premiers Jeux Nomades ont eu lieu à Issyk-Koul en 2014.', 'Os primeiros Jogos Nômades ocorreram em Issyk-Kul em 2014.'),
    image: MEDIA.kokBoru,
  },
  {
    id: 'shyrdak',
    number: '07',
    title: l('Шырдаки и ремёсла', 'Shyrdak & Crafts', 'Shyrdak y artesanía', 'Shyrdak et artisanat', 'Shyrdak e artesanato'),
    description: l(
      'Войлочные ковры шырдак и ала-кийиз с орнаментами «кочкор муйуз» (бараний рог) создают вручную из овечьей шерсти. Это искусство включено в список ЮНЕСКО.',
      'Hand-stitched shyrdak felt rugs feature ram-horn motifs symbolizing abundance and protection, recognized on UNESCO’s heritage list.',
      'Las alfombras shyrdak hechas a mano son patrimonio cultural reconocido por la UNESCO.',
      'Les tapis shyrdak cousus main sont inscrits au patrimoine de l’UNESCO.',
      'Os tapetes de feltro shyrdak são reconhecidos como patrimônio pela UNESCO.',
    ),
    fact: l('На создание одного большого шырдака уходит до нескольких месяцев ручного труда.', 'A single heirloom shyrdak can take months of dedicated stitching.', 'Un solo shyrdak puede requerir meses de trabajo manual.', 'Un grand shyrdak demande parfois plusieurs mois de couture.', 'Um tapete shyrdak completo pode levar meses para ficar pronto.'),
    image: MEDIA.shyrdak,
  },
  {
    id: 'clothing',
    number: '08',
    title: l('Национальная одежда', 'Traditional Clothing', 'Vestimenta tradicional', 'Costumes traditionnels', 'Trajes tradicionais'),
    description: l(
      'Белый войлочный ак-калпак у мужчин, вышитые чапаны и элечек у женщин отражают горную природу и статус рода через изысканный орнамент.',
      'The white felt ak-kalpak hat, embroidered chapans, and graceful elechek headwear echo snow-capped peaks and ancestral symbolism.',
      'El gorro blanco ak-kalpak y los trajes bordados evocan las cumbres nevadas.',
      'Le chapeau blanc ak-kalpak et les chapan brodés rappellent les sommets enneigés.',
      'O chapéu branco ak-kalpak e os bordados evocam as montanhas nevadas.',
    ),
    fact: l('5 марта в Кыргызстане ежегодно отмечают День ак-калпака.', 'March 5 is celebrated annually across Kyrgyzstan as Ak-Kalpak Day.', 'El 5 de marzo se celebra el Día del Ak-Kalpak.', 'Le 5 mars est célébré comme la Journée de l’Ak-Kalpak.', 'O dia 5 de março é o Dia do Ak-Kalpak.'),
    image: MEDIA.akKalpak,
  },
  {
    id: 'hospitality',
    number: '09',
    title: l('Гостеприимство', 'Hospitality', 'Hospitalidad', 'Hospitalité', 'Hospitalidade'),
    description: l(
      'Фраза «Конок — үйдүн куту» означает «Гость — благословение дома». Путешественников всегда встречают тёплым чаем, свежей лепёшкой и искренней улыбкой.',
      '“Konok — uydun kutu” means a guest brings blessing to the home. Travelers are greeted with fresh tea, flatbread, and warm openness.',
      '“El huésped es la bendición del hogar”: siempre habrá té caliente y una sonrisa.',
      '« L’hôte est la bénédiction de la maison » : thé chaud et accueil sincère garantis.',
      '“O hóspede é a bênção do lar”: sempre há chá quente e boas-vindas sinceras.',
    ),
    fact: l('Самое почётное место в юрте — тёр — всегда уступают дорогому гостю.', 'The honored seat opposite the doorway (tor) is always reserved for guests.', 'El asiento de honor (tor) siempre se cede al visitante.', 'La place d’honneur (tor) est toujours offerte à l’invité.', 'O lugar de honra (tor) é sempre reservado ao visitante.'),
    image: MEDIA.yurtBreakfast,
  },
  {
    id: 'customs',
    number: '10',
    title: l('Традиции и обычаи', 'Traditions & Customs', 'Tradiciones y costumbres', 'Traditions et coutumes', 'Tradições e costumes'),
    description: l(
      'Уважение к старшим, бережное отношение к воде и хлебу, обряд «Бата» (доброе пожелание) и совместные праздники Нооруз объединяют поколения.',
      'Deep respect for elders, reverence for bread and water, the Bata blessing, and spring Nowruz gatherings weave generations together.',
      'Respeto a los mayores, bendición Bata y celebraciones de primavera Nowruz.',
      'Respect des aînés, bénédiction Bata et fêtes de printemps Nowrouz.',
      'Respeito aos mais velhos, bênção Bata e celebrações de primavera.',
    ),
    fact: l('Перед дальней дорогой принято просить благословение (Бата) у старейшин.', 'Before long journeys, families gather to offer a traditional Bata blessing.', 'Antes de un viaje largo se ofrece una bendición tradicional llamada Bata.', 'Avant un long voyage, on partage traditionnellement la bénédiction Bata.', 'Antes de longas viagens, oferece-se a bênção tradicional Bata.'),
    image: MEDIA.eagleHunters,
  },
];

export interface GuideTopic {
  id: string;
  title: LocalizedText;
  summary: LocalizedText;
  points: LocalizedText[];
}

export const GUIDE_TOPICS: GuideTopic[] = [
  {
    id: 'best-time',
    title: l('Когда лучше посещать Кыргызстан', 'Best Time to Visit', 'Cuándo visitar', 'Quand partir', 'Melhor época'),
    summary: l('Страна красива в любое время года, но выбор зависит от маршрута.', 'Each season reveals a different side of the Tian Shan.', 'Cada estación muestra un rostro distinto del país.', 'Chaque saison dévoile un visage unique du pays.', 'Cada estação revela uma face única do país.'),
    points: [
      l('Июнь – сентябрь: идеальное время для высокогорных озёр Сон-Куль, Кель-Суу и юртовых лагерей.', 'June–September: ideal for high alpine lakes like Song-Kul, Kel-Suu, and yurt camps.', 'Junio–septiembre: ideal para Song-Kul, Kel-Suu y yurtas.', 'Juin–septembre : idéal pour Song-Koul, Kel-Sou et yourtes.', 'Junho–setembro: ideal para Song-Kul, Kel-Suu e iurtas.'),
      l('Апрель – май и октябрь: мягкая погода, цветущие долины, золотые склоны Иссык-Куля и Ала-Арчи.', 'April–May & October: mild air, wildflowers, golden autumn slopes around Issyk-Kul.', 'Abril–mayo y octubre: valles floridos y tonos otoñales.', 'Avril–mai et octobre : floraisons et couleurs d’automne.', 'Abril–maio e outubro: vales floridos e cores de outono.'),
      l('Декабрь – март: горнолыжные склоны Каракола, заснеженный Бишкек и Ала-Арча.', 'December–March: skiing in Karakol and serene winter scenery in Ala-Archa.', 'Diciembre–marzo: nieve en Karakol y Ala-Archa.', 'Décembre–mars : ski à Karakol et paysages d’hiver.', 'Dezembro–março: neve em Karakol e Ala-Archa.'),
    ],
  },
  {
    id: 'top-places',
    title: l('Лучшие места для путешествий', 'Top Places to Explore', 'Mejores lugares', 'Lieux incontournables', 'Melhores lugares'),
    summary: l('Девять знаковых точек, с которых стоит начать знакомство со страной.', 'Nine signature destinations across Kyrgyzstan’s diverse regions.', 'Nueve destinos clave del país.', 'Neuf destinations phares à travers le pays.', 'Nove destinos marcantes do país.'),
    points: [
      l('Озёра: Иссык-Куль, Сон-Куль, Кель-Суу и Сары-Челек.', 'Lakes: Issyk-Kul, Song-Kul, Kel-Suu, and Sary-Chelek.', 'Lagos: Issyk-Kul, Song-Kul, Kel-Suu y Sary-Chelek.', 'Lacs : Issyk-Koul, Song-Koul, Kel-Sou et Sary-Chelek.', 'Lagos: Issyk-Kul, Song-Kul, Kel-Suu e Sary-Chelek.'),
      l('Горы и леса: Ала-Арча, Джети-Огуз и ореховый лес Арсланбоб.', 'Mountains & forests: Ala-Archa, Jeti-Oguz, and Arslanbob.', 'Montañas y bosques: Ala-Archa, Jeti-Oguz y Arslanbob.', 'Montagnes et forêts : Ala-Archa, Jeti-Oguz et Arslanbob.', 'Montanhas e florestas: Ala-Archa, Jeti-Oguz e Arslanbob.'),
      l('История и город: Бишкек и каменный караван-сарай Таш-Рабат.', 'History & city: Bishkek and Tash-Rabat caravanserai.', 'Historia y ciudad: Biskek y Tash-Rabat.', 'Histoire et ville : Bichkek et Tach-Rabat.', 'História e cidade: Bishkek e Tash-Rabat.'),
    ],
  },
  {
    id: 'packing',
    title: l('Что взять с собой', 'What to Pack', 'Qué llevar', 'Que mettre dans son sac', 'O que levar'),
    summary: l('Принцип многослойности — главный секрет комфорта в горах.', 'Layering is the secret to comfort across altitude shifts.', 'Vestirse por capas es clave en la montaña.', 'La superposition des couches est essentielle en altitude.', 'Usar camadas de roupa garante conforto nas montanhas.'),
    points: [
      l('Удобные трекинговые ботинки, ветровка/дождевик, тёплый флис или лёгкая пуховка даже летом.', 'Hiking shoes, rain/wind shell, and warm fleece or light down jacket even in summer.', 'Botas de montaña, cortavientos y abrigo incluso en verano.', 'Chaussures de rando, coupe-vent et polaire même l’été.', 'Botas de trilha, corta-vento e casaco quente até no verão.'),
      l('Солнцезащитные очки, крем SPF 50, головной убор и многоразовая бутылка для воды.', 'Sunglasses, SPF 50 sunscreen, sun hat, and reusable water bottle.', 'Gafas, protector solar SPF 50, gorra y botella.', 'Lunettes, crème SPF 50, chapeau et gourde.', 'Óculos, protetor solar SPF 50, boné e garrafa.'),
    ],
  },
  {
    id: 'transport',
    title: l('Транспорт по стране', 'Getting Around', 'Transporte', 'Transports', 'Transporte'),
    summary: l('Дороги между регионами проходят через живописные горные перевалы.', 'Intercity travel unfolds over memorable alpine passes.', 'Las carreteras cruzan impresionantes pasos de montaña.', 'Les trajets traversent des cols alpins spectaculaires.', 'As estradas cruzam belos passos de montanha.'),
    points: [
      l('Для отдалённых долин (Сон-Куль, Кель-Суу, Таш-Рабат) лучше всего подходят внедорожники 4×4 с опытным водителем.', '4×4 vehicles with experienced local drivers are recommended for Song-Kul, Kel-Suu, and Tash-Rabat.', 'Vehículos 4x4 ideales para valles remotos.', 'Les véhicules 4×4 sont idéaux pour les hautes vallées.', 'Veículos 4×4 são ideais para vales remotos.'),
      l('В Бишкеке и на северном берегу Иссык-Куля удобно передвигаться на комфортных минивэнах и седанах.', 'Sedans and minivans travel smoothly around Bishkek and Issyk-Kul.', 'Sedanes y minivans para Biskek e Issyk-Kul.', 'Berlines et minivans conviennent très bien à Bichkek et Issyk-Koul.', 'Sedans e vans atendem bem Bishkek e Issyk-Kul.'),
    ],
  },
  {
    id: 'climate',
    title: l('Климат и погода', 'Climate & Weather', 'Clima y tiempo', 'Climat et météo', 'Clima e tempo'),
    summary: l('Резко континентальный горный климат с большим количеством солнечных дней.', 'Sunny continental mountain weather with crisp alpine evenings.', 'Clima de montaña muy soleado con noches frescas.', 'Climat montagnard ensoleillé aux soirées fraîches.', 'Clima de montanha ensolarado com noites frescas.'),
    points: [
      l('Перепад температур между дневным Бишкеком и ночным жайлоо может превышать 20°C.', 'Temperature swings between daytime Bishkek and alpine nights can exceed 20°C.', 'La diferencia térmica entre el día y la noche puede superar 20°C.', 'L’écart thermique entre le jour et la nuit dépasse souvent 20°C.', 'A variação térmica entre dia e noite pode passar de 20°C.'),
    ],
  },
  {
    id: 'food-guide',
    title: l('Национальная кухня', 'Food & Dining', 'Gastronomía', 'Gastronomie', 'Culinária'),
    summary: l('Сытная, свежая и гостеприимная кухня с ярким кочевым характером.', 'Hearty, fresh, and deeply welcoming dishes across every region.', 'Cocina abundante, sabrosa y acogedora.', 'Une cuisine généreuse et authentique.', 'Culinária farta, autêntica e acolhedora.'),
    points: [
      l('Обязательно попробуйте бешбармак, лагман, манты, самсы из тандыра, боорсоки и свежий мёд.', 'Don’t miss beshbarmak, lagman, manty, tandoor samsa, boorsok, and mountain honey.', 'Prueba beshbarmak, lagman, manty, samsa y miel de montaña.', 'Goûtez beshbarmak, lagman, manty, samsa et miel alpin.', 'Prove beshbarmak, lagman, manty, samsa e mel das montanhas.'),
      l('Сообщите заранее о вегетарианских или халяльных предпочтениях — мы учтём их в маршруте.', 'Let us know dietary preferences (halal, vegetarian) ahead of time.', 'Avísanos sobre preferencias halal o vegetarianas.', 'Précisez vos préférences alimentaires (halal, végétarien).', 'Informe preferências alimentares com antecedência.'),
    ],
  },
  {
    id: 'tips',
    title: l('Полезные советы туристам', 'Practical Travel Tips', 'Consejos útiles', 'Conseils pratiques', 'Dicas práticas'),
    summary: l('Маленькие детали, которые сделают поездку особенно комфортной.', 'Simple habits that make every journey smoother.', 'Detalles sencillos para viajar mejor.', 'Quelques repères pour un séjour serein.', 'Dicas simples para uma viagem tranquila.'),
    points: [
      l('В отдалённых горах пригодятся наличные сомы (KGS), так как карты работают преимущественно в городах.', 'Carry Kyrgyz soms (KGS) cash for mountain guesthouses and bazaars; cards work best in cities.', 'Lleva efectivo en soms (KGS) fuera de la ciudad.', 'Prévoyez du liquide en soms (KGS) en montagne.', 'Leve dinheiro em soms (KGS) para vilarejos e bazares.'),
      l('Берегите природу: забирайте мусор с собой и уважайте тишину пастбищ и обычаи местных семей.', 'Leave no trace in nature and ask kindly before photographing elders or family homes.', 'Respeta la naturaleza y pide permiso antes de fotografiar a locales.', 'Respectez la nature et demandez avant de photographier.', 'Respeite a natureza e peça permissão para fotografar moradores.'),
    ],
  },
];

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-price',
    question: l('Почему на сайте не указаны фиксированные цены?', 'Why are fixed prices not listed on the website?', '¿Por qué no hay precios fijos?', 'Pourquoi les prix ne sont-ils pas affichés ?', 'Por que não há preços fixos?'),
    answer: l(
      'Стоимость зависит от сезона, количества туристов, категории проживания и транспорта. Менеджер ASYL TOUR рассчитывает точную смету индивидуально в WhatsApp.',
      'Pricing varies by season, group size, accommodation level, and transport type. Our team provides an exact transparent quote via WhatsApp.',
      'Cada ruta se cotiza según temporada, grupo y alojamiento por WhatsApp.',
      'Le tarif varie selon la saison, le groupe et l’hébergement. Devis clair via WhatsApp.',
      'Os valores variam conforme temporada e grupo. Orçamento exato via WhatsApp.',
    ),
  },
  {
    id: 'faq-altitude',
    question: l('Нужна ли специальная подготовка для Сон-Куля и Ала-Арчи?', 'Do I need special fitness for Song-Kul or Ala-Archa?', '¿Necesito experiencia previa para Song-Kul o Ala-Archa?', 'Faut-il une préparation physique pour Song-Koul ou Ala-Archa ?', 'Preciso de preparo físico para Song-Kul?'),
    answer: l(
      'Нет, базовые маршруты доступны большинству путешественников. Главное — неспешная акклиматизация, вода и тёплая одежда для высоты.',
      'No specialized training is needed for standard routes. Steady pacing, hydration, and warm layers help you adapt comfortably.',
      'No se requiere experiencia técnica; basta hidratación y ropa de abrigo.',
      'Non, les circuits classiques sont accessibles avec une bonne hydratation et des vêtements chauds.',
      'Não, os roteiros clássicos são acessíveis com hidratação e agasalhos.',
    ),
  },
  {
    id: 'faq-booking',
    question: l('Как происходит бронирование тура?', 'How does tour booking work?', '¿Cómo funciona la reserva?', 'Comment réserver un circuit ?', 'Como funciona a reserva?'),
    answer: l(
      'Выберите маршрут или соберите параметры в конструкторе, затем отправьте заявку в WhatsApp. Бронирование считается подтверждённым только после согласования деталей с командой.',
      'Select a tour or use the Trip Builder, then send your request via WhatsApp. Booking is confirmed only after our team replies with dates and terms.',
      'Envía tu solicitud por WhatsApp. La reserva se confirma tras acordar detalles con nuestro equipo.',
      'Envoyez votre demande via WhatsApp. La réservation est validée après confirmation de notre équipe.',
      'Envie pelo WhatsApp. A reserva é confirmada após retorno da nossa equipe.',
    ),
  },
  {
    id: 'faq-languages',
    question: l('На каких языках работает сайт и сопровождение?', 'Which languages are supported?', '¿Qué idiomas están disponibles?', 'Quelles langues sont disponibles ?', 'Quais idiomas são oferecidos?'),
    answer: l(
      'Сайт полностью переведён на русский, английский, испанский, французский, португальский, корейский, японский и китайский. Сопровождение гидов согласовывается заранее.',
      'The platform supports Russian, English, Spanish, French, Portuguese, Korean, Japanese, and Chinese. Guide languages are arranged individually when booking.',
      'La web está disponible en 8 idiomas; el idioma del guía se coordina al reservar.',
      'Le site est disponible en 8 langues ; la langue du guide est confirmée à la réservation.',
      'O site está em 8 idiomas e o idioma do guia é confirmado na reserva.',
    ),
  },
];

export const DISCOVER_CHAPTERS = [
  {
    id: 'mountains',
    title: l('Величественные горы', 'Majestic Mountains', 'Montañas majestuosas', 'Montagnes majestueuses', 'Montanhas majestosas'),
    subtitle: l('Более 90% территории Кыргызстана занимают хребты Тянь-Шаня и Памира.', 'Over 90% of Kyrgyzstan rises across the Tian Shan and Pamir ranges.', 'Más del 90% del país pertenece a las cordilleras de Tian Shan y Pamir.', 'Plus de 90 % du pays s’élève au cœur du Tian Shan et du Pamir.', 'Mais de 90% do território se eleva nas cordilheiras de Tian Shan.'),
    image: MEDIA.alaArcha,
  },
  {
    id: 'lakes',
    title: l('Голубые озёра', 'Turquoise Alpine Lakes', 'Lagos alpinos azules', 'Lacs alpins turquoise', 'Lagos alpinos turquesa'),
    subtitle: l('Зеркальные воды Иссык-Куля и Сон-Куля отражают чистое высокогорное небо.', 'Mirror waters of Issyk-Kul and Song-Kul reflect endless alpine skies.', 'Las aguas de Issyk-Kul y Song-Kul reflejan el cielo puro.', 'Les eaux miroir d’Issyk-Koul reflètent le ciel d’altitude.', 'As águas espelhadas de Issyk-Kul refletem o céu alpino.'),
    image: MEDIA.issykKul,
  },
  {
    id: 'yurts',
    title: l('Бескрайние жайлоо и юрты', 'Endless Jailoo & Yurts', 'Praderas jailoo y yurtas', 'Alpages infinis et yourtes', 'Pastagens sem fim e iurtas'),
    subtitle: l('Утренний туман, аромат трав и тепло войлочного очага вдалеке от городов.', 'Morning mist, alpine meadows, and warm felt yurts far from city noise.', 'Niebla matinal, hierba fresca y cálidas yurtas en la naturaleza.', 'Brume matinale, fleurs d’alpage et chaleur des yourtes.', 'Neblina matinal, campos verdes e acolhedoras iurtas.'),
    image: MEDIA.songKulYurts,
  },
  {
    id: 'horses',
    title: l('Лошади и свобода', 'Horses & Open Valleys', 'Caballos y libertad', 'Chevaux et liberté', 'Cavalos e liberdade'),
    subtitle: l('Верховые маршруты повторяют древние тропы кочевников через широкие долины.', 'Horseback routes follow ancient nomadic trails across sweeping valleys.', 'Rutas ecuestres que recorren antiguos caminos nómadas.', 'Des sentiers équestres hérités des nomades.', 'Rotas a cavalo pelos antigos caminhos nômades.'),
    image: MEDIA.horses,
  },
  {
    id: 'canyons',
    title: l('Красные каньоны', 'Red Sandstone Canyons', 'Cañones rojos', 'Canyons de grès rouge', 'Cânions vermelhos'),
    subtitle: l('Закаты на скалах Джети-Огуз превращают зелёные склоны в живую картину.', 'Golden light turns Jeti-Oguz cliffs into a living canvas.', 'El sol dorado transforma los acantilados de Jeti-Oguz.', 'La lumière dorée embrase les falaises de Jeti-Oguz.', 'O pôr do sol ilumina as falésias de Jeti-Oguz.'),
    image: MEDIA.jetiOguzCanyon,
  },
  {
    id: 'culture',
    title: l('Живые традиции и гостеприимство', 'Living Heritage & Hospitality', 'Tradiciones y hospitalidad', 'Traditions vivantes et hospitalité', 'Tradições e hospitalidade'),
    subtitle: l('Орнаменты шырдака, звучание комуза и искреннее тепло кыргызских семей.', 'Shyrdak artistry, komuz melodies, and the warmth of Kyrgyz families.', 'Alfombras shyrdak, música de komuz y familias acogedoras.', 'Art du shyrdak, komuz et accueil chaleureux des familles.', 'Arte shyrdak, komuz e o calor das famílias locais.'),
    image: MEDIA.yurtInterior,
  },
];

export const DEFAULT_GALLERY_PHOTOS: GalleryPhoto[] = [
  {id: 'g-1', title: l('Горы Ала-Арчи', 'Ala-Archa Mountains', 'Montañas de Ala-Archa', 'Montagnes d’Ala-Artcha', 'Montanhas de Ala-Archa'), category: 'mountains', location: l('Чуйская область', 'Chuy Region', 'Región de Chuy', 'Région de Tchouï', 'Região de Chuy'), src: MEDIA.alaArcha},
  {id: 'g-2', title: l('Озеро Иссык-Куль', 'Lake Issyk-Kul', 'Lago Issyk-Kul', 'Lac Issyk-Koul', 'Lago Issyk-Kul'), category: 'lakes', location: l('Иссык-Кульская область', 'Issyk-Kul Region', 'Región de Issyk-Kul', 'Région d’Issyk-Koul', 'Região de Issyk-Kul'), src: MEDIA.issykKul},
  {id: 'g-3', title: l('Юрты на Сон-Куле', 'Yurts at Song-Kul', 'Yurtas en Song-Kul', 'Yourtes à Song-Koul', 'Iurtas em Song-Kul'), category: 'yurts', location: l('Нарынская область', 'Naryn Region', 'Región de Naryn', 'Région de Naryn', 'Região de Naryn'), src: MEDIA.songKulYurts},
  {id: 'g-4', title: l('Табун у скал Джети-Огуз', 'Herd by the Jeti-Oguz Rocks', 'Caballos junto a Jeti-Oguz', 'Troupeau près de Jeti-Oguz', 'Cavalos junto a Jeti-Oguz'), category: 'horses', location: l('Иссык-Кульская область', 'Issyk-Kul Region', 'Región de Issyk-Kul', 'Région d’Issyk-Koul', 'Região de Issyk-Kul'), src: MEDIA.horses},
  {id: 'g-5', title: l('Скалы Джети-Огуз', 'Jeti-Oguz Rocks', 'Rocas de Jeti-Oguz', 'Rochers de Jeti-Oguz', 'Rochas de Jeti-Oguz'), category: 'routes', location: l('Иссык-Кульская область', 'Issyk-Kul Region', 'Región de Issyk-Kul', 'Région d’Issyk-Koul', 'Região de Issyk-Kul'), src: MEDIA.jetiOguz},
  {id: 'g-6', title: l('Кыргызский шырдак', 'Kyrgyz Shyrdak', 'Shyrdak kirguís', 'Shyrdak kirghize', 'Shyrdak quirguiz'), category: 'culture', location: l('Кыргызстан', 'Kyrgyzstan', 'Kirguistán', 'Kirghizistan', 'Quirguistão'), src: MEDIA.shyrdak},
  {id: 'g-7', title: l('Озеро Кель-Суу', 'Lake Kel-Suu', 'Lago Kel-Suu', 'Lac Kel-Suu', 'Lago Kel-Suu'), category: 'lakes', location: l('Нарынская область', 'Naryn Region', 'Región de Naryn', 'Région de Naryn', 'Região de Naryn'), src: MEDIA.kelSuu},
  {id: 'g-8', title: l('Караван-сарай Таш-Рабат', 'Tash-Rabat Caravanserai', 'Caravasar Tash-Rabat', 'Caravansérail de Tach-Rabat', 'Caravançarai Tash-Rabat'), category: 'routes', location: l('Нарынская область', 'Naryn Region', 'Región de Naryn', 'Région de Naryn', 'Região de Naryn'), src: MEDIA.tashRabat},
  {id: 'g-9', title: l('Озеро Сары-Челек', 'Lake Sary-Chelek', 'Lago Sary-Chelek', 'Lac Sary-Tchelek', 'Lago Sary-Chelek'), category: 'lakes', location: l('Джалал-Абадская область', 'Jalal-Abad Region', 'Región de Jalal-Abad', 'Région de Djalal-Abad', 'Região de Jalal-Abad'), src: MEDIA.saryChelek},
  {id: 'g-10', title: l('Горы Арсланбоба', 'Arslanbob Mountains', 'Montañas de Arslanbob', 'Montagnes d’Arslanbob', 'Montanhas de Arslanbob'), category: 'mountains', location: l('Джалал-Абадская область', 'Jalal-Abad Region', 'Región de Jalal-Abad', 'Région de Djalal-Abad', 'Região de Jalal-Abad'), src: MEDIA.arslanbob},
  {id: 'g-11', title: l('Лошади в Алтын-Арашане', 'Horses at Altyn-Arashan', 'Caballos en Altyn-Arashan', 'Chevaux à Altyn-Arachan', 'Cavalos em Altyn-Arashan'), category: 'horses', location: l('Иссык-Кульская область', 'Issyk-Kul Region', 'Región de Issyk-Kul', 'Région d’Issyk-Koul', 'Região de Issyk-Kul'), src: MEDIA.altynArashan},
  {id: 'g-12', title: l('Внутри кыргызской юрты', 'Inside a Kyrgyz Yurt', 'Interior de una yurta', 'Intérieur d’une yourte', 'Interior de uma iurta'), category: 'yurts', location: l('Кыргызстан', 'Kyrgyzstan', 'Kirguistán', 'Kirghizistan', 'Quirguistão'), src: MEDIA.yurtInterior},
  {id: 'g-13', title: l('Игра кок-бору', 'Kok-Boru Game', 'Juego de kok-boru', 'Jeu de kok-borou', 'Jogo de kok-boru'), category: 'culture', location: l('Кыргызстан', 'Kyrgyzstan', 'Kirguistán', 'Kirghizistan', 'Quirguistão'), src: MEDIA.kokBoru},
  {id: 'g-14', title: l('Беркутчи с ловчей птицей', 'Eagle Hunters', 'Cazadores con águila', 'Chasseurs à l’aigle', 'Caçadores com águia'), category: 'culture', location: l('Кыргызстан', 'Kyrgyzstan', 'Kirguistán', 'Kirghizistan', 'Quirguistão'), src: MEDIA.eagleHunters},
  {id: 'g-15', title: l('Площадь Ала-Тоо', 'Ala-Too Square', 'Plaza Ala-Too', 'Place Ala-Too', 'Praça Ala-Too'), category: 'routes', location: l('Бишкек', 'Bishkek', 'Biskek', 'Bichkek', 'Bishkek'), src: MEDIA.bishkek},
];

export const DEFAULT_DEMO_REVIEWS: ReviewItem[] = [
  {
    id: 'demo-rev-1',
    name: 'Elena Morales',
    country: l('Испания', 'Spain', 'España', 'Espagne', 'Espanha'),
    language: 'es',
    rating: 5,
    initials: 'EM',
    isDemo: true,
    tourSlug: 'song-kul-nomadic-escape',
    text: l(
      'Пример отзыва: рассвет над Сон-Кулем и чай в юрте с пастухами стали самым запоминающимся моментом года.',
      'Sample review: sunrise above Song-Kul and tea inside a felt yurt with local hosts felt unforgettable.',
      'Reseña de ejemplo: el amanecer en Song-Kul y el té en la yurta fueron inolvidables.',
      'Avis exemple : le lever du soleil sur Song-Koul et le thé en yourte étaient inoubliables.',
      'Avaliação exemplo: o nascer do sol em Song-Kul e o chá na iurta foram inesquecíveis.',
    ),
  },
  {
    id: 'demo-rev-2',
    name: 'Дмитрий Волков',
    country: l('Россия', 'Russia', 'Rusia', 'Russie', 'Rússia'),
    language: 'ru',
    rating: 5,
    initials: 'ДВ',
    isDemo: true,
    tourSlug: 'issyk-kul-jeti-oguz',
    text: l(
      'Пример отзыва: отличный баланс спокойного отдыха на Иссык-Куле и прогулок по красным скалам Джети-Огуз.',
      'Sample review: wonderful balance between calm days by Issyk-Kul and hikes past Jeti-Oguz cliffs.',
      'Reseña de ejemplo: equilibrio perfecto entre el lago Issyk-Kul y los acantilados rojos.',
      'Avis exemple : bel équilibre entre les rives d’Issyk-Koul et les falaises rouges.',
      'Avaliação exemplo: ótimo equilíbrio entre o lago Issyk-Kul e as falésias vermelhas.',
    ),
  },
  {
    id: 'demo-rev-4',
    name: 'Claire Laurent',
    country: l('Франция', 'France', 'Francia', 'France', 'França'),
    language: 'fr',
    rating: 5,
    initials: 'CL',
    isDemo: true,
    tourSlug: 'tash-rabat-silk-road',
    text: l(
      'Пример отзыва: атмосфера Шёлкового пути в Таш-Рабате и мастер-класс по войлоку произвели сильное впечатление.',
      'Sample review: the Silk Road atmosphere at Tash-Rabat and the felt craft workshop left a lasting impression.',
      'Reseña de ejemplo: la atmósfera de Tash-Rabat y el taller artesanal fueron fascinantes.',
      'Avis exemple : l’atmosphère de Tach-Rabat et l’atelier de feutre nous ont profondément marqués.',
      'Avaliação exemplo: a atmosfera de Tash-Rabat e o artesanato local foram marcantes.',
    ),
  },
];

export const DEFAULT_INSTAGRAM_VIDEOS: InstagramVideoItem[] = [
  {
    id: 'ig-1',
    title: l('Утро на Сон-Куле', 'Morning at Song-Kul', 'Mañana en Song-Kul', 'Matin à Song-Koul', 'Manhã em Song-Kul'),
    caption: l('Тишина высокогорных жайлоо и тёплый дым над юртами.', 'Quiet alpine jailoo meadows and morning mist.', 'Praderas alpinas y niebla matinal.', 'Alpages paisibles et brume matinale.', 'Prados alpinos e neblina.'),
    url: 'https://www.instagram.com/asyl_tour_kg/',
    thumbnail: MEDIA.songKulYurts,
    isDemo: true,
  },
  {
    id: 'ig-2',
    title: l('Джети-Огуз с высоты', 'Jeti-Oguz From Above', 'Jeti-Oguz desde lo alto', 'Jeti-Oguz vu d’en haut', 'Jeti-Oguz do alto'),
    caption: l('Красные скалы и еловые леса Тянь-Шаня.', 'Red cliffs and dense Tian Shan spruce.', 'Acantilados rojos y bosques.', 'Falaises rouges et sapins.', 'Falésias vermelhas e florestas.'),
    url: 'https://www.instagram.com/asyl_tour_kg/',
    thumbnail: MEDIA.jetiOguz,
    isDemo: true,
  },
  {
    id: 'ig-3',
    title: l('Дух кочевников', 'Nomadic Spirit', 'Espíritu nómada', 'Esprit nomade', 'Espírito nômade'),
    caption: l('Конные переходы по бескрайним долинам.', 'Horseback trails across open mountain valleys.', 'Rutas ecuestres por el valle.', 'Balades à cheval dans la vallée.', 'Cavalgadas pelos vales abertos.'),
    url: 'https://www.instagram.com/asyl_tour_kg/',
    thumbnail: MEDIA.horses,
    isDemo: true,
  },
];
