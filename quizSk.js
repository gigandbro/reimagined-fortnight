const testSk=[
{q:'Ktorá konštrukcia prenáša zaťaženie budovy do základovej pôdy?',o:['Priečka','Základ','Parapet','Rímsa'],e:'Základ prenáša zaťaženie budovy do základovej pôdy na dostatočnú plochu.'},
{q:'Ktorá konštrukcia zvyčajne neprenáša zaťaženie od iných konštrukcií?',o:['Nosná stena','Stĺp','Priečka','Preklad'],e:'Priečka rozdeľuje miestnosti a patrí medzi nenosné konštrukcie.'},
{q:'Čo zobrazuje pôdorys budovy?',o:['Vonkajšiu fasádu','Vodorovný rez','Iba strechu','Iba základy'],e:'Pôdorys je priemet po myslenom vodorovnom reze budovou.'},
{q:'Úsečka s dĺžkou 20 mm v mierke 1 : 50 zodpovedá v skutočnosti…',o:['100 mm','500 mm','1 000 mm','10 000 mm'],e:'20 × 50 = 1 000 mm.'},
{q:'Ako sa zvyčajne zobrazuje zakrytá hrana?',o:['Plnou hrubou čiarou','Čiarkovanou čiarou','Vlnovkou','Iba farbou'],e:'Čiarkovaná čiara označuje zakrytý obrys alebo hranu.'},
{q:'Aká je hodnota základného modulu M?',o:['10 mm','50 mm','100 mm','1 000 mm'],e:'V prednáške je základný modul M stanovený na 100 mm.'},
{q:'Ako sa nazýva pohyblivá časť okna?',o:['Ostenie','Krídlo','Preklad','Parapet'],e:'Krídlo je pohyblivá časť okenného bloku zavesená na ráme.'},
{q:'Čo znamená slovo zárubňa?',o:['Parapet','Dverová zárubňa','Preklad','Prah'],e:'Zárubňa je pevný rám upevnený v dverovom otvore.'},
{q:'Ako sa zhotovuje monolitický železobetónový strop?',o:['Iba z drevených trámov','Betónovaním na mieste do debnenia s výstužou','Vždy je nenosný','Bez podpier'],e:'Monolitický železobetón sa zhotovuje na stavbe do debnenia s uloženou výstužou.'},
{q:'Aké je správne poradie vrstiev montážnej škáry okna?',o:['Zvnútra parotesná ochrana, v strede tepelná izolácia, zvonka ochrana pred počasím umožňujúca vysychanie von','Zvnútra otvorená pena, zvonka parotesná fólia','Iba cementová malta','Najprv vonkajšia omietka a potom prázdna škára'],e:'Vnútorná vrstva obmedzuje vlhký vzduch, stredná izoluje a vonkajšia chráni pred dažďom a umožňuje vysychanie smerom von.'},
{q:'Ktorý prvok prenáša zaťaženie nad okenným otvorom?',o:['Parapetná doska','Preklad','Krídlo','Prah'],e:'Preklad preklenuje otvor a prenáša zaťaženie do podpier.'},
{q:'Čo zobrazuje pohľad na fasádu?',o:['Vonkajší vzhľad budovy z určitého smeru','Vodorovný rez','Skladbu podlahy','Iba skryté časti'],e:'Pohľad zobrazuje viditeľnú vonkajšiu stranu budovy.'},
{q:'Prečo klenba alebo oblúk potrebuje stabilné podpery?',o:['Prenáša do podpier šikmé sily a vodorovný tlak','Neprenáša zaťaženie','Pracuje iba na ťah','Pretože nemá vlastnú tiaž'],e:'Zakrivený tvar vytvára šikmé reakcie a vodorovný tlak.'},
{q:'Dĺžka 7,2 m v mierke 1 : 100 bude na výkrese…',o:['7,2 mm','72 mm','720 mm','7 200 mm'],e:'7 200 mm ÷ 100 = 72 mm.'},
{q:'Prečo sa môže zalamovať rovina rezu?',o:['Aby prešla cez potrebné otvory a prvky','Aby sa zmenila mierka','Aby sa skryli rozmery','Iba kvôli symetrii'],e:'Rovina rezu sa zalamuje, aby vznikol súvislý obraz potrebných konštrukcií.'},
{q:'Ktorý prvok odvádza vodu z okenného profilu smerom von?',o:['Ostenie','Odvodňovací otvor','Preklad','Záves'],e:'Odvodňovacie otvory odvádzajú vodu z profilu.'},
{q:'Ako sa nazýva priestor pod šikmou strechou využívaný ako miestnosť?',o:['Loggia','Podkrovie','Parapet','Základ'],e:'Podkrovie je priestor pod šikmou strechou.'},
{q:'Ktorá skupina obsahuje iba vodorovné nosné konštrukcie?',o:['Stĺpy, steny, piliere','Stropy, preklady, nosníky','Okná, dvere, priečky','Základ, zemina, ostenie'],e:'Stropy, preklady a nosníky patria medzi vodorovné nosné prvky.'},
{q:'Na čo slúži odkvapnica okna?',o:['Na vetranie podkrovia','Zabraňuje vtekaniu vody do škáry','Na upevnenie izolačného skla','Na prenos zaťaženia do základu'],e:'Odkvapnica odvádza kvapky a bráni prenikaniu vody do škáry.'},
{q:'Plocha okna je 2 m² a podlahy 16 m². Aký je pomer okna k podlahe?',o:['1 : 4','1 : 6','1 : 8','1 : 12'],e:'2 : 16 sa skráti na 1 : 8 — orientačný pomer uvedený v prednáške pre obytnú miestnosť.'},
{q:'Ktorý typ stropu tvorí sústava monolitických rebier a sklenených tvárnic?',o:['Sklobetónový','Drevený trámový','Montovaný panelový','Keramický'],e:'Sklobetónový strop obsahuje železobetónové rebrá a sklenené tvárnice.'}
];

const drawSk=[
{q:'Určte druh čiary A.',o:['Plná hrubá čiara – viditeľný obrys','Čiarkovaná čiara – zakrytý obrys','Osová čiara','Čiara úrovne terénu'],e:'Na schéme A je súvislá hrubá čiara, ktorá sa používa na viditeľný obrys.'},
{q:'Čo najčastejšie znázorňuje čiara B?',o:['Viditeľnú hranu','Zakrytú hranu alebo obrys','Hranicu pozemku','Os súmernosti'],e:'Čiarkovaná čiara B schematicky označuje zakrytý prvok.'},
{q:'Na čo sa v pôdoryse používa oblúk pri dverách?',o:['Na znázornenie smeru otvárania krídla','Na označenie nosnej steny','Na zobrazenie výškového rozdielu','Na označenie okna'],e:'Oblúk znázorňuje dráhu a smer otvárania dverného krídla.'},
{q:'Ktoré číslo označuje preklad nad oknom?',o:['1','2','4','5'],e:'Na schéme 3 je preklad nad otvorom označený číslom 4.'},
{q:'Ktoré číslo označuje parapetnú časť?',o:['1','3','4','5'],e:'Spodná časť otvoru pod oknom je označená číslom 5.'},
{q:'Vyberte správnu cestu zaťaženia.',o:['Zemina → okno → strop → základ','Strop → stena alebo stĺp → základ → zemina','Strecha → priečka → okno → zemina','Základ → strop → zemina'],e:'Zaťaženie sa prenáša zo stropu cez nosné prvky do základu a následne do zeminy.'},
{q:'Prečo sa zosilňuje alebo osobitne kontroluje styk dosky so stĺpom?',o:['Pre riziko miestneho pretlačenia a veľkých síl','Kvôli farbe povrchovej úpravy','Aby sa stĺp stal nenosným','Iba kvôli umiestneniu okna'],e:'V oblasti uloženia dosky na stĺp môžu vznikať veľké miestne sily vrátane pretlačenia.'},
{q:'Pri mierke 1 : 50 je dĺžka prvku na výkrese 36 mm. Aká je skutočná dĺžka?',o:['180 mm','720 mm','1 800 mm','3 600 mm'],e:'36 × 50 = 1 800 mm.'},
{q:'Na reze je vonkajší pás izolácie umiestnený z vonkajšej strany steny. Aký je jeho význam?',o:['Zníženie tepelných strát a tepelného mosta','Znázornenie smeru otvárania','Nahradenie základu','Označenie zakrytého obrysu dverí'],e:'Vonkajšia tepelná izolácia znižuje prestup tepla a pomáha obmedziť tepelný most.'},
{q:'Čo označuje P1–P4 na axonometrickom obrázku z fotografií?',o:['Smery pravouhlých pohľadov','Druhy tehál','Výškové kóty podlaží','Skladbu hydroizolácie'],e:'P1–P4 označujú smery, z ktorých sa vytvárajú pohľady na ten istý priestorový objekt.'}
];

const uiSk={
'Карточки':'Kartičky','Тест':'Test','Чертежи':'Výkresy','Все термины':'Všetky pojmy','Все темы':'Všetky témy','Основы':'Základy','Проекции':'Priemety','Размерная координация':'Rozmerová koordinácia','Материалы':'Materiály','Конструкции':'Konštrukcie','Перекрытия':'Stropy','Окна':'Okná','Двери':'Dvere','Перегородки':'Priečky','По фотографиям':'Podľa fotografií','Масштаб':'Mierka','Русский':'Ruština',
'Тренировочный тест':'Cvičný test','Вариант ответа можно выбрать один раз. Ключ не показывается заранее.':'Každú odpoveď možno vybrať iba raz. Správne odpovede sa zobrazia na konci.','Начать заново':'Začať znova','Вопрос':'Otázka','из':'z','Верно:':'Správne:','Ответы будут в конце':'Odpovede sa zobrazia na konci','Следующий вопрос':'Ďalšia otázka','Чертёжный практикум':'Praktické úlohy z výkresov','Рассмотрите схему, выберите обозначение или объяснение.':'Prezrite si schému a vyberte označenie alebo vysvetlenie.','Задание':'Úloha','Следующее задание':'Ďalšia úloha','Поиск по терминам…':'Hľadať pojmy…','Ответ':'Odpoveď','Тест завершён':'Test je dokončený','Отличная работа!':'Výborná práca!','Хорошее начало!':'Dobrý začiatok!','Продолжайте тренировку':'Pokračujte v precvičovaní','Правильных ответов:':'Správne odpovede:','Ошибок:':'Chyby:','Ваш ответ:':'Vaša odpoveď:','Правильно:':'Správne:','Пройти ещё раз':'Zopakovať test','К карточкам':'Ku kartičkám','Знаю':'Viem','Повторить позже':'Zopakovať neskôr','Перемешать':'Premiešať','Карточка':'Kartička','Термин / вопрос':'Pojem / otázka','Нажмите, чтобы увидеть ответ · пробел':'Kliknite pre zobrazenie odpovede · medzerník','Нажмите, чтобы перевернуть обратно':'Kliknite pre otočenie späť','Показать вопрос':'Zobraziť otázku','Перевернуть карточку':'Otočiť kartičku'
};

Object.assign(uiSk,{
'Верно!':'Správne!','Пока неверно.':'Zatiaľ nesprávne.','Неправильно':'Nesprávne',
'Вопрос':'Otázka','из':'z','Верно:':'Správne:','Задание':'Úloha',
'Тест завершён':'Test je dokončený','Ответы будут в конце':'Odpovede sa zobrazia na konci',
'Вариант ответа можно выбрать один раз. Ключ не показывается заранее.':'Každú odpoveď možno vybrať iba raz. Správne odpovede sa zobrazia na konci.',
'Рассмотрите схему, выберите обозначение или объяснение.':'Prezrite si schému a vyberte označenie alebo vysvetlenie.',
'Следующее задание':'Ďalšia úloha','Следующий вопрос':'Ďalšia otázka',
'Правильно:':'Správne:','Правильных ответов:':'Správne odpovede:',
'Ошибок:':'Chyby:','Ваш ответ:':'Vaša odpoveď:',
'Поиск по терминам…':'Hľadať pojmy…','Найдено':'Nájdené'
});

const diagramSk={
'Сплошная толстая':'Plná hrubá čiara','Штриховая':'Čiarkovaná čiara','Штрихпунктирная':'Čiarkovaná bodkočiarkovaná čiara','С двумя точками':'Čiara s dvoma bodkami',
'Окно':'Okno','Помещение 1':'Miestnosť 1','Помещение 2':'Miestnosť 2','Дуга показывает открывание двери':'Oblúk znázorňuje otváranie dverí',
'Перемычка':'Preklad','Стена':'Stena','Подоконная часть':'Časť pod parapetom','Наружная теплоизоляция':'Vonkajšia tepelná izolácia','Оконная рама и створка':'Okenný rám a krídlo','Схема условная; материал проверяют по легенде.':'Schéma je zjednodušená; materiál overte podľa legendy.',
'Перекрытие':'Strop','Стена / колонна':'Stena / stĺp','Фундамент':'Základ','Грунт':'Zemina','Плита':'Doska','Узел опирания':'Uloženie dosky','Колонна':'Stĺp',
'На чертеже 36 мм':'Na výkrese 36 mm','М 1:50 → ? мм в натуре':'M 1 : 50 → ? mm v skutočnosti','Направления проекций объекта':'Smery priemetov objektu',
'Схема упрощена для учебного задания, не является рабочим чертежом.':'Schéma je zjednodušená na výučbu a nie je realizačným výkresom.'
};
