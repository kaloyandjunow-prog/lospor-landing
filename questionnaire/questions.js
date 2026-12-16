// Generated from the patient questionnaire draft (16.12.2026). Moves to Core
// (one module for the page, the API and the app) before release.
// The order of ADULT and CHILD, follow-ups included, is part of the answer code:
// bump VERSION whenever a question is added, and only ever append.
export const VERSION = 1;
export const LANGS = ["bg","en","uk","ru","de","tr"];
export const ADULT = [
 {
  "key": "BASE_ALLERGIES",
  "text": {
   "bg": "Имате ли алергия към лекарство, храна или друго вещество?",
   "en": "Are you allergic to any medicine, food or other substance?",
   "uk": "Чи є у вас алергія на ліки, їжу чи іншу речовину?",
   "ru": "Есть ли у вас аллергия на лекарства, еду или другое вещество?",
   "de": "Sind Sie allergisch gegen ein Medikament, ein Lebensmittel oder einen anderen Stoff?",
   "tr": "Herhangi bir ilaca, yiyeceğe veya başka bir maddeye alerjiniz var mı?"
  },
  "follow": [
   {
    "key": "BASE_ALLERGIES_DETAIL",
    "text": {
     "bg": "Към какво и как се проявява?",
     "en": "To what, and what happens?",
     "uk": "На що і як вона проявляється?",
     "ru": "На что и как она проявляется?",
     "de": "Wogegen, und wie äußert sich das?",
     "tr": "Neye ve nasıl bir tepki oluyor?"
    },
    "type": "text",
    "follow": []
   }
  ],
  "def": true
 },
 {
  "key": "BASE_LATEX_ALLERGY",
  "text": {
   "bg": "Имате ли алергия към латекс (гумени ръкавици, балони, презервативи)?",
   "en": "Are you allergic to latex (rubber gloves, balloons, condoms)?",
   "uk": "Чи є у вас алергія на латекс (гумові рукавички, повітряні кульки, презервативи)?",
   "ru": "Есть ли у вас аллергия на латекс (резиновые перчатки, воздушные шарики, презервативы)?",
   "de": "Sind Sie allergisch gegen Latex (Gummihandschuhe, Luftballons, Kondome)?",
   "tr": "Lateks alerjiniz var mı (lastik eldiven, balon, prezervatif)?"
  },
  "follow": [],
  "def": true
 },
 {
  "key": "BASE_UNEXPLAINED_ANAESTHESIA_COMPLICATIONS",
  "text": {
   "bg": "Имали ли сте някога неочакван проблем по време на упойка или след нея?",
   "en": "Have you ever had an unexpected problem during or after an anaesthetic?",
   "uk": "Чи була у вас колись несподівана проблема під час наркозу або після нього?",
   "ru": "Была ли у вас когда-нибудь неожиданная проблема во время наркоза или после него?",
   "de": "Hatten Sie jemals ein unerwartetes Problem während oder nach einer Narkose?",
   "tr": "Daha önce narkoz sırasında veya sonrasında beklenmedik bir sorun yaşadınız mı?"
  },
  "follow": [
   {
    "key": "A6_POST_ANAESTHESIA_CONFUSION",
    "text": {
     "bg": "Били ли сте объркани или с проблеми с паметта след упойка?",
     "en": "Were you confused, or did you have memory problems, after an anaesthetic?",
     "uk": "Чи була у вас сплутаність свідомості або проблеми з пам'яттю після наркозу?",
     "ru": "Были ли у вас спутанность сознания или проблемы с памятью после наркоза?",
     "de": "Waren Sie nach einer Narkose verwirrt oder hatten Gedächtnisprobleme?",
     "tr": "Narkozdan sonra kafa karışıklığı veya hafıza sorunu yaşadınız mı?"
    },
    "follow": []
   }
  ],
  "def": true
 },
 {
  "key": "BASE_MALIGNANT_HYPERTHERMIA_HISTORY",
  "text": {
   "bg": "Казвали ли са Ви, че при упойка сте имали опасно висока температура и скованост на мускулите (малигнена хипертермия)?",
   "en": "Have you been told that during an anaesthetic you had a dangerously high temperature and stiff muscles (malignant hyperthermia)?",
   "uk": "Чи казали вам, що під час наркозу у вас була небезпечно висока температура і скутість м'язів (злоякісна гіпертермія)?",
   "ru": "Говорили ли вам, что во время наркоза у вас была опасно высокая температура и скованность мышц (злокачественная гипертермия)?",
   "de": "Wurde Ihnen gesagt, dass Sie während einer Narkose gefährlich hohes Fieber und steife Muskeln hatten (maligne Hyperthermie)?",
   "tr": "Narkoz sırasında tehlikeli derecede yüksek ateş ve kas sertliği (malign hipertermi) yaşadığınız size söylendi mi?"
  },
  "follow": [],
  "def": true
 },
 {
  "key": "BASE_FAMILY_ANAESTHESIA_PROBLEMS",
  "text": {
   "bg": "Имал ли е някой от кръвните Ви роднини сериозен проблем при упойка или заболяване на мускулите?",
   "en": "Has any blood relative had a serious problem with an anaesthetic, or a muscle disease?",
   "uk": "Чи мав хтось із ваших кровних родичів серйозну проблему з наркозом або захворювання м'язів?",
   "ru": "Была ли у кого-то из ваших кровных родственников серьёзная проблема с наркозом или заболевание мышц?",
   "de": "Hatte ein Blutsverwandter ein ernstes Problem mit einer Narkose oder eine Muskelerkrankung?",
   "tr": "Kan bağı olan bir akrabanızın narkozla ciddi bir sorunu veya bir kas hastalığı oldu mu?"
  },
  "follow": [
   {
    "key": "S5_FAMILY_MALIGNANT_HYPERTHERMIA",
    "text": {
     "bg": "Опасно висока температура и скованост на мускулите при упойка?",
     "en": "A dangerously high temperature and stiff muscles during an anaesthetic?",
     "uk": "Небезпечно висока температура і скутість м'язів під час наркозу?",
     "ru": "Опасно высокая температура и скованность мышц во время наркоза?",
     "de": "Gefährlich hohes Fieber und steife Muskeln während einer Narkose?",
     "tr": "Narkoz sırasında tehlikeli derecede yüksek ateş ve kas sertliği?"
    },
    "follow": []
   },
   {
    "key": "S5_FAMILY_SUXAMETHONIUM_APNOEA",
    "text": {
     "bg": "Много дълго събуждане или дълго спиране на дишането след упойка?",
     "en": "Very slow waking, or breathing stopped for a long time, after an anaesthetic?",
     "uk": "Дуже повільне пробудження або тривала зупинка дихання після наркозу?",
     "ru": "Очень медленное пробуждение или долгая остановка дыхания после наркоза?",
     "de": "Sehr langsames Aufwachen oder lange Atemlähmung nach einer Narkose?",
     "tr": "Narkozdan sonra çok yavaş uyanma veya uzun süre nefesin durması?"
    },
    "follow": []
   },
   {
    "key": "S5_FAMILY_MUSCULAR_DYSTROPHY",
    "text": {
     "bg": "Мускулна дистрофия?",
     "en": "Muscular dystrophy?",
     "uk": "М'язова дистрофія?",
     "ru": "Мышечная дистрофия?",
     "de": "Muskeldystrophie?",
     "tr": "Kas distrofisi?"
    },
    "follow": []
   },
   {
    "key": "S5_FAMILY_MYASTHENIA",
    "text": {
     "bg": "Миастения?",
     "en": "Myasthenia?",
     "uk": "Міастенія?",
     "ru": "Миастения?",
     "de": "Myasthenie?",
     "tr": "Miyasteni?"
    },
    "follow": []
   }
  ],
  "def": true
 },
 {
  "key": "S3_DARK_URINE",
  "text": {
   "bg": "Ставала ли е урината Ви тъмна (като кафе или кола) след физическо натоварване или без видима причина?",
   "en": "Has your urine ever turned dark (like coffee or cola) after exercise or for no clear reason?",
   "uk": "Чи темніла у вас сеча (як кава або кола) після фізичного навантаження або без видимої причини?",
   "ru": "Темнела ли у вас моча (как кофе или кола) после физической нагрузки или без видимой причины?",
   "de": "War Ihr Urin jemals dunkel (wie Kaffee oder Cola) nach körperlicher Anstrengung oder ohne erkennbaren Grund?",
   "tr": "Fiziksel efordan sonra veya belirgin bir neden olmadan idrarınız hiç koyulaştı mı (kahve veya kola gibi)?"
  },
  "follow": [],
  "def": false
 },
 {
  "key": "S4_HEAT_STROKE",
  "text": {
   "bg": "Прекарвали ли сте топлинен удар?",
   "en": "Have you ever had heat stroke?",
   "uk": "Чи був у вас колись тепловий удар?",
   "ru": "Был ли у вас когда-нибудь тепловой удар?",
   "de": "Hatten Sie jemals einen Hitzschlag?",
   "tr": "Hiç sıcak çarpması geçirdiniz mi?"
  },
  "follow": [],
  "def": false
 },
 {
  "key": "BASE_DENTAL_PROSTHETICS",
  "text": {
   "bg": "Носите ли зъбна протеза, мост или коронки?",
   "en": "Do you have dentures, a bridge or crowns?",
   "uk": "Чи маєте ви зубний протез, міст або коронки?",
   "ru": "Есть ли у вас зубной протез, мост или коронки?",
   "de": "Haben Sie eine Zahnprothese, eine Brücke oder Kronen?",
   "tr": "Takma dişiniz, köprünüz veya kuronunuz var mı?"
  },
  "follow": [],
  "def": true
 },
 {
  "key": "BASE_LOOSE_TEETH",
  "text": {
   "bg": "Имате ли клатещи се зъби?",
   "en": "Do you have any loose teeth?",
   "uk": "Чи є у вас зуби, що хитаються?",
   "ru": "Есть ли у вас шатающиеся зубы?",
   "de": "Haben Sie lockere Zähne?",
   "tr": "Sallanan dişiniz var mı?"
  },
  "follow": [],
  "def": true
 },
 {
  "key": "BASE_RCRI_ISCHEMIC_HEART",
  "text": {
   "bg": "Прекарвали ли сте инфаркт, имате ли болка в гърдите при усилие, или имате ли поставен стент или байпас?",
   "en": "Have you had a heart attack, do you get chest pain on exertion, or do you have a stent or bypass?",
   "uk": "Чи був у вас інфаркт, чи болить у грудях під час навантаження, чи маєте ви стент або шунт?",
   "ru": "Был ли у вас инфаркт, болит ли в груди при нагрузке, есть ли у вас стент или шунт?",
   "de": "Hatten Sie einen Herzinfarkt, haben Sie Brustschmerzen bei Belastung, oder haben Sie einen Stent oder Bypass?",
   "tr": "Kalp krizi geçirdiniz mi, eforla göğüs ağrınız oluyor mu, ya da stent veya bypass var mı?"
  },
  "follow": [],
  "def": true
 },
 {
  "key": "BASE_RCRI_CHF",
  "text": {
   "bg": "Казвали ли са Ви, че имате сърдечна недостатъчност (задух, когато лежите, отоци на краката)?",
   "en": "Have you been told you have heart failure (breathless when lying flat, swollen ankles)?",
   "uk": "Чи казали вам, що у вас серцева недостатність (задишка в положенні лежачи, набряки ніг)?",
   "ru": "Говорили ли вам, что у вас сердечная недостаточность (одышка в положении лёжа, отёки ног)?",
   "de": "Wurde Ihnen gesagt, dass Sie eine Herzschwäche haben (Atemnot im Liegen, geschwollene Knöchel)?",
   "tr": "Kalp yetmezliğiniz olduğu söylendi mi (yatınca nefes darlığı, ayaklarda şişlik)?"
  },
  "follow": [],
  "def": true
 },
 {
  "key": "BASE_HEART_ARRHYTHMIA",
  "text": {
   "bg": "Имате ли ритъмно нарушение на сърцето (неравномерен или много ускорен пулс, предсърдно мъждене)?",
   "en": "Do you have a heart rhythm problem (irregular or very fast pulse, atrial fibrillation)?",
   "uk": "Чи є у вас порушення ритму серця (нерівний або дуже частий пульс, фібриляція передсердь)?",
   "ru": "Есть ли у вас нарушение ритма сердца (неровный или очень частый пульс, фибрилляция предсердий)?",
   "de": "Haben Sie eine Herzrhythmusstörung (unregelmäßiger oder sehr schneller Puls, Vorhofflimmern)?",
   "tr": "Kalp ritim bozukluğunuz var mı (düzensiz veya çok hızlı nabız, atriyal fibrilasyon)?"
  },
  "follow": [],
  "def": true
 },
 {
  "key": "A12_PACEMAKER_ICD",
  "text": {
   "bg": "Имате ли пейсмейкър или вграден дефибрилатор?",
   "en": "Do you have a pacemaker or an implanted defibrillator?",
   "uk": "Чи маєте ви кардіостимулятор або вбудований дефібрилятор?",
   "ru": "Есть ли у вас кардиостимулятор или вживлённый дефибриллятор?",
   "de": "Haben Sie einen Herzschrittmacher oder einen implantierten Defibrillator?",
   "tr": "Kalp pili veya takılı bir defibrilatörünüz var mı?"
  },
  "follow": [],
  "def": false
 },
 {
  "key": "BASE_STOPBANG_BP",
  "text": {
   "bg": "Лекувате ли се от високо кръвно налягане?",
   "en": "Are you treated for high blood pressure?",
   "uk": "Чи лікуєтеся ви від високого артеріального тиску?",
   "ru": "Лечитесь ли вы от высокого давления?",
   "de": "Werden Sie wegen Bluthochdruck behandelt?",
   "tr": "Yüksek tansiyon için tedavi görüyor musunuz?"
  },
  "follow": [],
  "def": true
 },
 {
  "key": "BASE_RCRI_CVD",
  "text": {
   "bg": "Прекарвали ли сте инсулт или временна слабост, изтръпване или нарушен говор?",
   "en": "Have you had a stroke, or a short spell of weakness, numbness or trouble speaking?",
   "uk": "Чи був у вас інсульт або короткочасна слабкість, оніміння чи порушення мови?",
   "ru": "Был ли у вас инсульт или кратковременная слабость, онемение или нарушение речи?",
   "de": "Hatten Sie einen Schlaganfall, oder kurzzeitig Schwäche, Taubheit oder Sprachstörungen?",
   "tr": "İnme geçirdiniz mi, ya da kısa süreli güçsüzlük, uyuşma veya konuşma bozukluğu yaşadınız mı?"
  },
  "follow": [],
  "def": true
 },
 {
  "key": "A7_VTE_HISTORY",
  "text": {
   "bg": "Имали ли сте съсирек (тромб) във вена?",
   "en": "Have you ever had a blood clot in a vein?",
   "uk": "Чи був у вас колись тромб у вені?",
   "ru": "Был ли у вас когда-нибудь тромб в вене?",
   "de": "Hatten Sie jemals ein Blutgerinnsel in einer Vene?",
   "tr": "Hiç toplardamarda pıhtı oldu mu?"
  },
  "follow": [
   {
    "key": "A7_DVT",
    "text": {
     "bg": "В крака?",
     "en": "In the leg?",
     "uk": "У нозі?",
     "ru": "В ноге?",
     "de": "Im Bein?",
     "tr": "Bacakta mı?"
    },
    "follow": []
   },
   {
    "key": "A7_PE",
    "text": {
     "bg": "В белия дроб?",
     "en": "In the lung?",
     "uk": "У легенях?",
     "ru": "В лёгких?",
     "de": "In der Lunge?",
     "tr": "Akciğerde mi?"
    },
    "follow": []
   }
  ],
  "def": false
 },
 {
  "key": "BASE_STOPBANG_SNORING",
  "text": {
   "bg": "Хъркате ли силно (да се чува през затворена врата)?",
   "en": "Do you snore loudly (heard through a closed door)?",
   "uk": "Чи хропете ви голосно (чути крізь зачинені двері)?",
   "ru": "Храпите ли вы громко (слышно через закрытую дверь)?",
   "de": "Schnarchen Sie laut (durch eine geschlossene Tür hörbar)?",
   "tr": "Yüksek sesle horluyor musunuz (kapalı kapının arkasından duyulacak kadar)?"
  },
  "follow": [],
  "def": true
 },
 {
  "key": "BASE_STOPBANG_TIRED",
  "text": {
   "bg": "Чувствате ли се често уморени или сънливи през деня?",
   "en": "Do you often feel tired or sleepy during the day?",
   "uk": "Чи часто ви відчуваєте втому або сонливість удень?",
   "ru": "Часто ли вы чувствуете усталость или сонливость днём?",
   "de": "Fühlen Sie sich tagsüber oft müde oder schläfrig?",
   "tr": "Gün içinde sık sık yorgun veya uykulu hisseder misiniz?"
  },
  "follow": [],
  "def": true
 },
 {
  "key": "BASE_STOPBANG_OBSERVED",
  "text": {
   "bg": "Казвал ли Ви е някой, че спирате да дишате насън?",
   "en": "Has anyone seen you stop breathing in your sleep?",
   "uk": "Чи помічав хтось, що ви перестаєте дихати уві сні?",
   "ru": "Замечал ли кто-нибудь, что вы перестаёте дышать во сне?",
   "de": "Hat jemand bemerkt, dass Sie im Schlaf aufhören zu atmen?",
   "tr": "Uykuda nefesinizin durduğunu fark eden oldu mu?"
  },
  "follow": [],
  "def": true
 },
 {
  "key": "A1_RECENT_INFECTION",
  "text": {
   "bg": "Имали ли сте наскоро температура, настинка или кашлица?",
   "en": "Have you recently had a fever, a cold or a cough?",
   "uk": "Чи була у вас нещодавно температура, застуда або кашель?",
   "ru": "Была ли у вас недавно температура, простуда или кашель?",
   "de": "Hatten Sie kürzlich Fieber, eine Erkältung oder Husten?",
   "tr": "Son zamanlarda ateşiniz, soğuk algınlığınız veya öksürüğünüz oldu mu?"
  },
  "follow": [
   {
    "key": "A1_RECENT_INFECTION_TWO_WEEKS",
    "text": {
     "bg": "През последните две седмици?",
     "en": "In the past two weeks?",
     "uk": "Протягом останніх двох тижнів?",
     "ru": "В последние две недели?",
     "de": "In den letzten zwei Wochen?",
     "tr": "Son iki hafta içinde mi?"
    },
    "follow": []
   }
  ],
  "def": false
 },
 {
  "key": "BASE_RCRI_INSULIN_DM",
  "text": {
   "bg": "Имате ли диабет, който се лекува с инсулин?",
   "en": "Do you have diabetes treated with insulin?",
   "uk": "Чи маєте ви діабет, який лікують інсуліном?",
   "ru": "Есть ли у вас диабет, который лечат инсулином?",
   "de": "Haben Sie Diabetes, der mit Insulin behandelt wird?",
   "tr": "İnsülinle tedavi edilen şeker hastalığınız var mı?"
  },
  "follow": [],
  "def": true
 },
 {
  "key": "A8_ABNORMAL_BLEEDING",
  "text": {
   "bg": "Кървите ли повече от обичайното (лесно получавате синини, дълго кървите от порязване)?",
   "en": "Do you bleed more than usual (bruise easily, cuts bleed for a long time)?",
   "uk": "Чи кровоточите ви більше, ніж зазвичай (легко з'являються синці, порізи довго кровоточать)?",
   "ru": "Кровоточите ли вы больше обычного (легко появляются синяки, порезы долго кровоточат)?",
   "de": "Bluten Sie stärker als üblich (schnell blaue Flecken, Schnitte bluten lange)?",
   "tr": "Normalden fazla kanar mısınız (kolay morarma, kesiklerin uzun süre kanaması)?"
  },
  "follow": [
   {
    "key": "A8_BLEEDING_AFTER_PROCEDURE",
    "text": {
     "bg": "След операция или вадене на зъб?",
     "en": "After an operation or a tooth extraction?",
     "uk": "Після операції або видалення зуба?",
     "ru": "После операции или удаления зуба?",
     "de": "Nach einer Operation oder einer Zahnentfernung?",
     "tr": "Ameliyattan veya diş çekiminden sonra mı?"
    },
    "follow": []
   },
   {
    "key": "A8_FAMILY_BLEEDING",
    "text": {
     "bg": "Има ли някой в семейството Ви с такова кървене?",
     "en": "Does anyone in your family bleed like this?",
     "uk": "Чи є у вашій родині хтось із такою кровотечею?",
     "ru": "Есть ли в вашей семье кто-то с такой кровоточивостью?",
     "de": "Blutet jemand in Ihrer Familie ebenso?",
     "tr": "Ailenizde böyle kanayan biri var mı?"
    },
    "follow": []
   }
  ],
  "def": false
 },
 {
  "key": "A9_TRANSFUSION_HISTORY",
  "text": {
   "bg": "Преливана ли Ви е кръв някога?",
   "en": "Have you ever had a blood transfusion?",
   "uk": "Чи переливали вам колись кров?",
   "ru": "Переливали ли вам когда-нибудь кровь?",
   "de": "Haben Sie jemals eine Bluttransfusion bekommen?",
   "tr": "Size hiç kan nakli yapıldı mı?"
  },
  "follow": [
   {
    "key": "A9_TRANSFUSION_REACTION",
    "text": {
     "bg": "Имали ли сте реакция при кръвопреливане?",
     "en": "Did you have a reaction to a transfusion?",
     "uk": "Чи була у вас реакція на переливання?",
     "ru": "Была ли у вас реакция на переливание?",
     "de": "Hatten Sie eine Reaktion auf eine Transfusion?",
     "tr": "Kan nakline tepki gösterdiniz mi?"
    },
    "follow": []
   },
   {
    "key": "A9_BLOOD_ANTIBODIES",
    "text": {
     "bg": "Казвали ли са Ви, че имате антитела или че трудно Ви намират подходяща кръв?",
     "en": "Have you been told you have blood antibodies, or that matching blood for you is difficult?",
     "uk": "Чи казали вам, що у вас є антитіла в крові або що вам важко підібрати кров?",
     "ru": "Говорили ли вам, что у вас есть антитела в крови или что вам трудно подобрать кровь?",
     "de": "Wurde Ihnen gesagt, dass Sie Blutantikörper haben oder dass passendes Blut für Sie schwer zu finden ist?",
     "tr": "Kanınızda antikor olduğu veya size uygun kan bulmanın zor olduğu söylendi mi?"
    },
    "follow": []
   }
  ],
  "def": false
 },
 {
  "key": "A11_DYSPHAGIA_ASPIRATION",
  "text": {
   "bg": "Трудно ли Ви е да преглъщате или често ли се задавяте?",
   "en": "Do you find it hard to swallow, or do you often choke?",
   "uk": "Чи важко вам ковтати, або ви часто вдавлюєтеся?",
   "ru": "Трудно ли вам глотать, или вы часто поперхиваетесь?",
   "de": "Fällt Ihnen das Schlucken schwer, oder verschlucken Sie sich oft?",
   "tr": "Yutmakta zorlanıyor musunuz veya sık sık boğulur gibi oluyor musunuz?"
  },
  "follow": [
   {
    "key": "A11_SOLID_FOOD",
    "text": {
     "bg": "С твърда храна?",
     "en": "With solid food?",
     "uk": "Твердою їжею?",
     "ru": "Твёрдой пищей?",
     "de": "Bei fester Nahrung?",
     "tr": "Katı yiyeceklerle mi?"
    },
    "follow": []
   },
   {
    "key": "A11_LIQUIDS",
    "text": {
     "bg": "С течности?",
     "en": "With liquids?",
     "uk": "Рідиною?",
     "ru": "Жидкостью?",
     "de": "Bei Flüssigkeiten?",
     "tr": "Sıvılarla mı?"
    },
    "follow": []
   },
   {
    "key": "A11_PREVIOUS_ASPIRATION",
    "text": {
     "bg": "Влизала ли е храна или течност в белия Ви дроб (например пневмония след задавяне)?",
     "en": "Has food or liquid ever gone into your lungs (for example pneumonia after choking)?",
     "uk": "Чи потрапляла колись їжа або рідина у ваші легені (наприклад, пневмонія після вдавлювання)?",
     "ru": "Попадала ли когда-нибудь пища или жидкость в ваши лёгкие (например, пневмония после поперхивания)?",
     "de": "Ist jemals Nahrung oder Flüssigkeit in Ihre Lunge gelangt (z. B. Lungenentzündung nach Verschlucken)?",
     "tr": "Hiç yiyecek veya sıvı akciğerinize kaçtı mı (örneğin boğulmadan sonra zatürre)?"
    },
    "follow": []
   }
  ],
  "def": false
 },
 {
  "key": "S1_PREVIOUS_ICU_ADMISSION",
  "text": {
   "bg": "Лежали ли сте някога в интензивно отделение (реанимация)?",
   "en": "Have you ever been in intensive care?",
   "uk": "Чи лежали ви колись у реанімації (відділенні інтенсивної терапії)?",
   "ru": "Лежали ли вы когда-нибудь в реанимации (отделении интенсивной терапии)?",
   "de": "Waren Sie jemals auf einer Intensivstation?",
   "tr": "Hiç yoğun bakımda yattınız mı?"
  },
  "follow": [],
  "def": false
 },
 {
  "key": "BASE_SMOKING",
  "text": {
   "bg": "Пушите ли (цигари, електронни цигари, наргиле)?",
   "en": "Do you smoke (cigarettes, e-cigarettes, shisha)?",
   "uk": "Чи курите ви (сигарети, електронні сигарети, кальян)?",
   "ru": "Курите ли вы (сигареты, электронные сигареты, кальян)?",
   "de": "Rauchen Sie (Zigaretten, E-Zigaretten, Shisha)?",
   "tr": "Sigara içiyor musunuz (sigara, elektronik sigara, nargile)?"
  },
  "follow": [],
  "def": true,
  "minAge": 12
 },
 {
  "key": "S2_ALCOHOL_USE",
  "text": {
   "bg": "Пиете ли алкохол?",
   "en": "Do you drink alcohol?",
   "uk": "Чи вживаєте ви алкоголь?",
   "ru": "Употребляете ли вы алкоголь?",
   "de": "Trinken Sie Alkohol?",
   "tr": "Alkol kullanıyor musunuz?"
  },
  "follow": [
   {
    "key": "S2_ALCOHOL_HEAVY",
    "text": {
     "bg": "Всеки ден или по много наведнъж?",
     "en": "Every day, or a lot at once?",
     "uk": "Щодня або багато за один раз?",
     "ru": "Каждый день или много за один раз?",
     "de": "Jeden Tag, oder viel auf einmal?",
     "tr": "Her gün mü, yoksa bir seferde çok mu?"
    },
    "follow": []
   },
   {
    "key": "S2_ALCOHOL_WITHDRAWAL",
    "text": {
     "bg": "Получавали ли сте треперене, обърканост или халюцинации, когато сте спирали алкохола?",
     "en": "Have you had shaking, confusion or hallucinations when you stopped drinking?",
     "uk": "Чи було у вас тремтіння, сплутаність або галюцинації, коли ви припиняли пити?",
     "ru": "Были ли у вас дрожь, спутанность или галлюцинации, когда вы прекращали пить?",
     "de": "Hatten Sie Zittern, Verwirrtheit oder Halluzinationen, als Sie mit dem Trinken aufhörten?",
     "tr": "İçmeyi bıraktığınızda titreme, kafa karışıklığı veya halüsinasyon yaşadınız mı?"
    },
    "follow": []
   }
  ],
  "def": false,
  "minAge": 12
 },
 {
  "key": "BASE_SUBSTANCE_ABUSE",
  "text": {
   "bg": "Употребявате ли наркотични вещества, или успокоителни или болкоуспокояващи без лекарско предписание?",
   "en": "Do you use drugs, or sedatives or painkillers without a prescription?",
   "uk": "Чи вживаєте ви наркотики, або заспокійливі чи знеболювальні без рецепта?",
   "ru": "Употребляете ли вы наркотики, или успокоительные или обезболивающие без рецепта?",
   "de": "Nehmen Sie Drogen, oder Beruhigungs- oder Schmerzmittel ohne Rezept?",
   "tr": "Uyuşturucu ya da reçetesiz sakinleştirici veya ağrı kesici kullanıyor musunuz?"
  },
  "follow": [],
  "def": true,
  "minAge": 12
 },
 {
  "key": "A2_REDUCED_EXERCISE_TOLERANCE",
  "text": {
   "bg": "Задъхвате ли се или уморявате ли се по-бързо, отколкото преди?",
   "en": "Do you get breathless or tired more quickly than before?",
   "uk": "Чи задихаєтеся або втомлюєтеся ви швидше, ніж раніше?",
   "ru": "Задыхаетесь или устаёте ли вы быстрее, чем раньше?",
   "de": "Kommen Sie schneller außer Atem oder werden schneller müde als früher?",
   "tr": "Eskisine göre daha çabuk nefes nefese kalıyor veya yoruluyor musunuz?"
  },
  "follow": [
   {
    "key": "A2_CAN_CLIMB_TWO_FLIGHTS",
    "text": {
     "bg": "Можете ли да изкачите два етажа по стълби без спиране?",
     "en": "Can you climb two flights of stairs without stopping?",
     "uk": "Чи можете ви піднятися сходами на два поверхи без зупинки?",
     "ru": "Можете ли вы подняться по лестнице на два этажа без остановки?",
     "de": "Können Sie zwei Stockwerke Treppen ohne Pause steigen?",
     "tr": "İki kat merdiveni durmadan çıkabiliyor musunuz?"
    },
    "follow": []
   }
  ],
  "def": false
 },
 {
  "key": "A15_FUNCTIONAL_STATUS",
  "text": {
   "bg": "Как се справяхте с ежедневието през последния месец?",
   "en": "How did you manage day to day over the past month?",
   "uk": "Як ви справлялися з повсякденними справами за останній місяць?",
   "ru": "Как вы справлялись с повседневными делами за последний месяц?",
   "de": "Wie sind Sie im letzten Monat im Alltag zurechtgekommen?",
   "tr": "Son bir ayda günlük işlerinizi nasıl yaptınız?"
  },
  "follow": [],
  "type": "choice",
  "options": [
   {
    "value": "INDEPENDENT",
    "text": {
     "bg": "Сам/а",
     "en": "On my own",
     "uk": "Самостійно",
     "ru": "Самостоятельно",
     "de": "Allein",
     "tr": "Kendi başıma"
    }
   },
   {
    "value": "PARTIAL",
    "text": {
     "bg": "С частична помощ",
     "en": "With some help",
     "uk": "З частковою допомогою",
     "ru": "С частичной помощью",
     "de": "Mit etwas Hilfe",
     "tr": "Biraz yardımla"
    }
   },
   {
    "value": "TOTAL",
    "text": {
     "bg": "Изцяло с чужда помощ",
     "en": "With full help",
     "uk": "Повністю з допомогою",
     "ru": "Полностью с помощью",
     "de": "Mit voller Hilfe",
     "tr": "Tamamen yardımla"
    }
   }
  ],
  "def": false
 },
 {
  "key": "A4_ADL_DEPENDENCE",
  "text": {
   "bg": "Нуждаете ли се от помощ в ежедневието?",
   "en": "Do you need help in daily life?",
   "uk": "Чи потрібна вам допомога в повсякденному житті?",
   "ru": "Нужна ли вам помощь в повседневной жизни?",
   "de": "Brauchen Sie Hilfe im Alltag?",
   "tr": "Günlük yaşamda yardıma ihtiyacınız var mı?"
  },
  "follow": [
   {
    "key": "A4_ADL",
    "text": {
     "bg": "При какво: къпане, обличане, ходене, ползване на тоалетна?",
     "en": "With what: washing, dressing, walking, using the toilet?",
     "uk": "У чому: митися, одягатися, ходити, користуватися туалетом?",
     "ru": "В чём: мыться, одеваться, ходить, пользоваться туалетом?",
     "de": "Wobei: Waschen, Anziehen, Gehen, Toilettenbenutzung?",
     "tr": "Hangisinde: yıkanma, giyinme, yürüme, tuvalet?"
    },
    "follow": [],
    "type": "multi",
    "options": [
     {
      "value": "A4_ADL_WASHING",
      "text": {
       "bg": "Къпане",
       "en": "Washing",
       "uk": "Миття",
       "ru": "Мытьё",
       "de": "Waschen",
       "tr": "Yıkanma"
      }
     },
     {
      "value": "A4_ADL_DRESSING",
      "text": {
       "bg": "Обличане",
       "en": "Dressing",
       "uk": "Одягання",
       "ru": "Одевание",
       "de": "Anziehen",
       "tr": "Giyinme"
      }
     },
     {
      "value": "A4_ADL_WALKING",
      "text": {
       "bg": "Ходене",
       "en": "Walking",
       "uk": "Ходьба",
       "ru": "Ходьба",
       "de": "Gehen",
       "tr": "Yürüme"
      }
     },
     {
      "value": "A4_ADL_TOILETING",
      "text": {
       "bg": "Тоалетна",
       "en": "Using the toilet",
       "uk": "Туалет",
       "ru": "Туалет",
       "de": "Toilette",
       "tr": "Tuvalet"
      }
     }
    ]
   }
  ],
  "def": false
 },
 {
  "key": "A5_FALLS_LAST_12_MONTHS",
  "text": {
   "bg": "Падали ли сте през последната година?",
   "en": "Have you fallen in the past year?",
   "uk": "Чи падали ви за останній рік?",
   "ru": "Падали ли вы за последний год?",
   "de": "Sind Sie im letzten Jahr gestürzt?",
   "tr": "Son bir yılda düştünüz mü?"
  },
  "follow": [
   {
    "key": "A5_FALL_INJURY_MEDICAL_ATTENTION",
    "text": {
     "bg": "Наложило ли се е да потърсите лекар след падане?",
     "en": "Did you need to see a doctor after a fall?",
     "uk": "Чи довелося звертатися до лікаря після падіння?",
     "ru": "Пришлось ли обращаться к врачу после падения?",
     "de": "Mussten Sie nach einem Sturz zum Arzt?",
     "tr": "Düştükten sonra doktora gitmeniz gerekti mi?"
    },
    "follow": []
   }
  ],
  "def": false
 },
 {
  "key": "A3_UNINTENTIONAL_WEIGHT_LOSS",
  "text": {
   "bg": "Отслабнали ли сте през последните месеци, без да сте искали?",
   "en": "Have you lost weight in recent months without trying?",
   "uk": "Чи схудли ви за останні місяці, не намагаючись цього?",
   "ru": "Похудели ли вы за последние месяцы, не стараясь этого?",
   "de": "Haben Sie in den letzten Monaten ungewollt abgenommen?",
   "tr": "Son aylarda istemeden kilo verdiniz mi?"
  },
  "follow": [],
  "def": false
 },
 {
  "key": "A13_PREGNANCY",
  "text": {
   "bg": "Възможно ли е да сте бременна?",
   "en": "Could you be pregnant?",
   "uk": "Чи можливо, що ви вагітні?",
   "ru": "Возможно ли, что вы беременны?",
   "de": "Könnten Sie schwanger sein?",
   "tr": "Hamile olma ihtimaliniz var mı?"
  },
  "follow": [
   {
    "key": "A13_GESTATIONAL_AGE_KNOWN",
    "text": {
     "bg": "В коя седмица сте?",
     "en": "How many weeks pregnant are you?",
     "uk": "Який у вас термін вагітності в тижнях?",
     "ru": "Какой у вас срок беременности в неделях?",
     "de": "In welcher Schwangerschaftswoche sind Sie?",
     "tr": "Hamileliğinizin kaçıncı haftasındasınız?"
    },
    "follow": [],
    "type": "number",
    "min": 1,
    "max": 42,
    "unit": "wk"
   }
  ],
  "def": false,
  "female": true
 },
 {
  "key": "A14_BREASTFEEDING",
  "text": {
   "bg": "Кърмите ли?",
   "en": "Are you breastfeeding?",
   "uk": "Чи годуєте ви грудьми?",
   "ru": "Кормите ли вы грудью?",
   "de": "Stillen Sie?",
   "tr": "Emziriyor musunuz?"
  },
  "follow": [
   {
    "key": "A14_CONTINUE_BREASTFEEDING",
    "text": {
     "bg": "Искате ли да продължите да кърмите след операцията?",
     "en": "Do you want to keep breastfeeding after the operation?",
     "uk": "Чи хочете ви продовжити годування грудьми після операції?",
     "ru": "Хотите ли вы продолжить кормление грудью после операции?",
     "de": "Möchten Sie nach der Operation weiter stillen?",
     "tr": "Ameliyattan sonra emzirmeye devam etmek istiyor musunuz?"
    },
    "follow": []
   }
  ],
  "def": false,
  "female": true
 }
];
export const CHILD = [
 {
  "key": "BASE_ALLERGIES",
  "text": {
   "bg": "Има ли детето Ви алергия към лекарство, храна или друго вещество?",
   "en": "Is your child allergic to any medicine, food or other substance?",
   "uk": "Чи є у вашої дитини алергія на ліки, їжу чи іншу речовину?",
   "ru": "Есть ли у вашего ребёнка аллергия на лекарства, еду или другое вещество?",
   "de": "Ist Ihr Kind allergisch gegen ein Medikament, ein Lebensmittel oder einen anderen Stoff?",
   "tr": "Çocuğunuzun herhangi bir ilaca, yiyeceğe veya başka bir maddeye alerjisi var mı?"
  },
  "follow": [
   {
    "key": "BASE_ALLERGIES_DETAIL",
    "text": {
     "bg": "Към какво и как се проявява?",
     "en": "To what, and what happens?",
     "uk": "На що і як вона проявляється?",
     "ru": "На что и как она проявляется?",
     "de": "Wogegen, und wie äußert sich das?",
     "tr": "Neye ve nasıl bir tepki oluyor?"
    },
    "type": "text",
    "follow": []
   }
  ],
  "def": true
 },
 {
  "key": "BASE_LATEX_ALLERGY",
  "text": {
   "bg": "Има ли детето Ви алергия към латекс (гумени ръкавици, балони)?",
   "en": "Is your child allergic to latex (rubber gloves, balloons)?",
   "uk": "Чи є у вашої дитини алергія на латекс (гумові рукавички, повітряні кульки)?",
   "ru": "Есть ли у вашего ребёнка аллергия на латекс (резиновые перчатки, воздушные шарики)?",
   "de": "Ist Ihr Kind allergisch gegen Latex (Gummihandschuhe, Luftballons)?",
   "tr": "Çocuğunuzun lateks alerjisi var mı (lastik eldiven, balon)?"
  },
  "follow": [],
  "def": true
 },
 {
  "key": "BASE_UNEXPLAINED_ANAESTHESIA_COMPLICATIONS",
  "text": {
   "bg": "Имало ли е детето Ви неочакван проблем по време на упойка или след нея?",
   "en": "Has your child ever had an unexpected problem during or after an anaesthetic?",
   "uk": "Чи була у вашої дитини колись несподівана проблема під час наркозу або після нього?",
   "ru": "Была ли у вашего ребёнка когда-нибудь неожиданная проблема во время наркоза или после него?",
   "de": "Hatte Ihr Kind jemals ein unerwartetes Problem während oder nach einer Narkose?",
   "tr": "Çocuğunuz daha önce narkoz sırasında veya sonrasında beklenmedik bir sorun yaşadı mı?"
  },
  "follow": [],
  "def": true
 },
 {
  "key": "BASE_MALIGNANT_HYPERTHERMIA_HISTORY",
  "text": {
   "bg": "Казвали ли са Ви, че при упойка детето Ви е имало опасно висока температура и скованост на мускулите?",
   "en": "Have you been told that during an anaesthetic your child had a dangerously high temperature and stiff muscles?",
   "uk": "Чи казали вам, що під час наркозу у вашої дитини була небезпечно висока температура і скутість м'язів?",
   "ru": "Говорили ли вам, что во время наркоза у вашего ребёнка была опасно высокая температура и скованность мышц?",
   "de": "Wurde Ihnen gesagt, dass Ihr Kind während einer Narkose gefährlich hohes Fieber und steife Muskeln hatte?",
   "tr": "Narkoz sırasında çocuğunuzda tehlikeli derecede yüksek ateş ve kas sertliği olduğu size söylendi mi?"
  },
  "follow": [],
  "def": true
 },
 {
  "key": "BASE_FAMILY_ANAESTHESIA_PROBLEMS",
  "text": {
   "bg": "Имал ли е някой от кръвните роднини на детето Ви сериозен проблем при упойка или заболяване на мускулите?",
   "en": "Has any of your child's blood relatives had a serious problem with an anaesthetic, or a muscle disease?",
   "uk": "Чи мав хтось із кровних родичів вашої дитини серйозну проблему з наркозом або захворювання м'язів?",
   "ru": "Была ли у кого-то из кровных родственников вашего ребёнка серьёзная проблема с наркозом или заболевание мышц?",
   "de": "Hatte ein Blutsverwandter Ihres Kindes ein ernstes Problem mit einer Narkose oder eine Muskelerkrankung?",
   "tr": "Çocuğunuzun kan bağı olan bir akrabasının narkozla ciddi bir sorunu veya bir kas hastalığı oldu mu?"
  },
  "follow": [
   {
    "key": "S5_FAMILY_MALIGNANT_HYPERTHERMIA",
    "text": {
     "bg": "Опасно висока температура и скованост на мускулите при упойка?",
     "en": "A dangerously high temperature and stiff muscles during an anaesthetic?",
     "uk": "Небезпечно висока температура і скутість м'язів під час наркозу?",
     "ru": "Опасно высокая температура и скованность мышц во время наркоза?",
     "de": "Gefährlich hohes Fieber und steife Muskeln während einer Narkose?",
     "tr": "Narkoz sırasında tehlikeli derecede yüksek ateş ve kas sertliği?"
    },
    "follow": []
   },
   {
    "key": "S5_FAMILY_SUXAMETHONIUM_APNOEA",
    "text": {
     "bg": "Много дълго събуждане или дълго спиране на дишането след упойка?",
     "en": "Very slow waking, or breathing stopped for a long time, after an anaesthetic?",
     "uk": "Дуже повільне пробудження або тривала зупинка дихання після наркозу?",
     "ru": "Очень медленное пробуждение или долгая остановка дыхания после наркоза?",
     "de": "Sehr langsames Aufwachen oder lange Atemlähmung nach einer Narkose?",
     "tr": "Narkozdan sonra çok yavaş uyanma veya uzun süre nefesin durması?"
    },
    "follow": []
   },
   {
    "key": "S5_FAMILY_MUSCULAR_DYSTROPHY",
    "text": {
     "bg": "Мускулна дистрофия?",
     "en": "Muscular dystrophy?",
     "uk": "М'язова дистрофія?",
     "ru": "Мышечная дистрофия?",
     "de": "Muskeldystrophie?",
     "tr": "Kas distrofisi?"
    },
    "follow": []
   },
   {
    "key": "S5_FAMILY_MYASTHENIA",
    "text": {
     "bg": "Миастения?",
     "en": "Myasthenia?",
     "uk": "Міастенія?",
     "ru": "Миастения?",
     "de": "Myasthenie?",
     "tr": "Miyasteni?"
    },
    "follow": []
   }
  ],
  "def": true
 },
 {
  "key": "S3_DARK_URINE",
  "text": {
   "bg": "Ставала ли е урината на детето Ви тъмна (като кафе или кола) след игра, спорт или без причина?",
   "en": "Has your child's urine ever turned dark (like coffee or cola) after play, sport or for no clear reason?",
   "uk": "Чи темніла сеча вашої дитини (як кава або кола) після гри, спорту або без причини?",
   "ru": "Темнела ли моча вашего ребёнка (как кофе или кола) после игры, спорта или без причины?",
   "de": "War der Urin Ihres Kindes jemals dunkel (wie Kaffee oder Cola) nach Spiel, Sport oder ohne Grund?",
   "tr": "Çocuğunuzun idrarı oyun, spor sonrası veya nedensiz hiç koyulaştı mı (kahve veya kola gibi)?"
  },
  "follow": [],
  "def": false
 },
 {
  "key": "S4_HEAT_STROKE",
  "text": {
   "bg": "Прекарвало ли е детето Ви топлинен удар?",
   "en": "Has your child ever had heat stroke?",
   "uk": "Чи був у вашої дитини колись тепловий удар?",
   "ru": "Был ли у вашего ребёнка когда-нибудь тепловой удар?",
   "de": "Hatte Ihr Kind jemals einen Hitzschlag?",
   "tr": "Çocuğunuz hiç sıcak çarpması geçirdi mi?"
  },
  "follow": [],
  "def": false
 },
 {
  "key": "P10_FAMILY_CHILD_UNEXPLAINED_DEATH",
  "text": {
   "bg": "Имало ли е в семейството внезапна смърт на дете по неизяснена причина?",
   "en": "Has a child in your family died suddenly with no cause found?",
   "uk": "Чи була у вашій родині раптова смерть дитини з нез'ясованої причини?",
   "ru": "Была ли в вашей семье внезапная смерть ребёнка по невыясненной причине?",
   "de": "Ist in Ihrer Familie ein Kind plötzlich ohne erkennbare Ursache gestorben?",
   "tr": "Ailenizde nedeni bulunamayan ani bir çocuk ölümü oldu mu?"
  },
  "follow": [],
  "def": false
 },
 {
  "key": "BASE_DENTAL_PROSTHETICS",
  "text": {
   "bg": "Има ли детето Ви подвижна шина, брекети или протеза?",
   "en": "Does your child have a removable brace, braces or a denture?",
   "uk": "Чи має ваша дитина знімну пластинку, брекети або протез?",
   "ru": "Есть ли у вашего ребёнка съёмная пластинка, брекеты или протез?",
   "de": "Hat Ihr Kind eine herausnehmbare Spange, eine feste Zahnspange oder eine Prothese?",
   "tr": "Çocuğunuzun çıkarılabilir plağı, diş teli veya protezi var mı?"
  },
  "follow": [],
  "def": true
 },
 {
  "key": "BASE_LOOSE_TEETH",
  "text": {
   "bg": "Има ли детето Ви клатещо се зъбче?",
   "en": "Does your child have a loose tooth?",
   "uk": "Чи є у вашої дитини зуб, що хитається?",
   "ru": "Есть ли у вашего ребёнка шатающийся зуб?",
   "de": "Hat Ihr Kind einen lockeren Zahn?",
   "tr": "Çocuğunuzun sallanan dişi var mı?"
  },
  "follow": [],
  "def": true
 },
 {
  "key": "P8_DIFFICULT_VENOUS_ACCESS",
  "text": {
   "bg": "Трудно ли е било да се постави система (абокат) на детето Ви при предишно лечение?",
   "en": "Was it difficult to put a drip (cannula) in your child before?",
   "uk": "Чи було важко поставити вашій дитині крапельницю (катетер у вену) раніше?",
   "ru": "Было ли трудно поставить вашему ребёнку капельницу (катетер в вену) раньше?",
   "de": "War es früher schwierig, Ihrem Kind eine Infusion (Venenkanüle) zu legen?",
   "tr": "Daha önce çocuğunuza serum (damar yolu) takmak zor oldu mu?"
  },
  "follow": [],
  "def": false
 },
 {
  "key": "P1_PREMATURITY_NICU",
  "text": {
   "bg": "Родено ли е детето Ви преждевременно, или е лежало в интензивно отделение след раждането?",
   "en": "Was your child born early, or in intensive care after birth?",
   "uk": "Чи народилася ваша дитина передчасно або лежала в реанімації після народження?",
   "ru": "Родился ли ваш ребёнок раньше срока или лежал в реанимации после рождения?",
   "de": "Wurde Ihr Kind zu früh geboren, oder lag es nach der Geburt auf der Intensivstation?",
   "tr": "Çocuğunuz erken mi doğdu, ya da doğumdan sonra yoğun bakımda kaldı mı?"
  },
  "follow": [
   {
    "key": "P1_BORN_BEFORE_37_WEEKS",
    "text": {
     "bg": "Родено ли е преди 37-ата седмица?",
     "en": "Born before 37 weeks?",
     "uk": "Народилася до 37 тижнів?",
     "ru": "Родился до 37 недель?",
     "de": "Vor der 37. Woche geboren?",
     "tr": "37. haftadan önce mi doğdu?"
    },
    "follow": []
   },
   {
    "key": "P1_GESTATIONAL_AGE_KNOWN",
    "text": {
     "bg": "В коя седмица е родено?",
     "en": "At how many weeks was your child born?",
     "uk": "На якому тижні народилася ваша дитина?",
     "ru": "На какой неделе родился ваш ребёнок?",
     "de": "In welcher Woche wurde Ihr Kind geboren?",
     "tr": "Çocuğunuz kaçıncı haftada doğdu?"
    },
    "follow": [],
    "type": "number",
    "min": 22,
    "max": 42,
    "unit": "wk"
   },
   {
    "key": "P1_NICU_ADMISSION",
    "text": {
     "bg": "Лежало ли е в интензивно отделение за новородени?",
     "en": "In a neonatal intensive care unit?",
     "uk": "У відділенні інтенсивної терапії для новонароджених?",
     "ru": "В отделении интенсивной терапии новорождённых?",
     "de": "Auf einer Neugeborenen-Intensivstation?",
     "tr": "Yenidoğan yoğun bakımında mı?"
    },
    "follow": []
   }
  ],
  "def": false
 },
 {
  "key": "BASE_COLDS_APPLICABLE",
  "text": {
   "bg": "Има ли детето Ви хрема, кашлица или температура сега, или е имало през последните 2 седмици?",
   "en": "Does your child have a runny nose, cough or fever now, or in the past 2 weeks?",
   "uk": "Чи є у вашої дитини нежить, кашель або температура зараз чи протягом останніх 2 тижнів?",
   "ru": "Есть ли у вашего ребёнка насморк, кашель или температура сейчас или в последние 2 недели?",
   "de": "Hat Ihr Kind jetzt oder in den letzten 2 Wochen Schnupfen, Husten oder Fieber?",
   "tr": "Çocuğunuzun şu anda veya son 2 hafta içinde burun akıntısı, öksürüğü veya ateşi var mı / oldu mu?"
  },
  "follow": [],
  "def": true
 },
 {
  "key": "P4_SLEEP_DISORDERED_BREATHING",
  "text": {
   "bg": "Има ли детето Ви проблеми с дишането насън?",
   "en": "Does your child have breathing problems during sleep?",
   "uk": "Чи має ваша дитина проблеми з диханням уві сні?",
   "ru": "Есть ли у вашего ребёнка проблемы с дыханием во сне?",
   "de": "Hat Ihr Kind Atemprobleme im Schlaf?",
   "tr": "Çocuğunuzun uykuda nefes sorunu var mı?"
  },
  "follow": [
   {
    "key": "P4_LOUD_SNORING",
    "text": {
     "bg": "Хърка ли силно?",
     "en": "Loud snoring?",
     "uk": "Голосне хропіння?",
     "ru": "Громкий храп?",
     "de": "Lautes Schnarchen?",
     "tr": "Yüksek sesle horlama?"
    },
    "follow": []
   },
   {
    "key": "P4_OBSERVED_PAUSES",
    "text": {
     "bg": "Спира ли за кратко да диша насън?",
     "en": "Short pauses in breathing during sleep?",
     "uk": "Короткі паузи в диханні уві сні?",
     "ru": "Короткие остановки дыхания во сне?",
     "de": "Kurze Atempausen im Schlaf?",
     "tr": "Uykuda kısa nefes durmaları?"
    },
    "follow": []
   }
  ],
  "def": false
 },
 {
  "key": "P2_HOME_OXYGEN_NIV",
  "text": {
   "bg": "Ползва ли детето Ви кислород вкъщи или апарат за дишане (например маска за сън)?",
   "en": "Does your child use oxygen at home, or a breathing machine (for example a mask at night)?",
   "uk": "Чи користується ваша дитина вдома киснем або апаратом для дихання (наприклад, маскою на ніч)?",
   "ru": "Пользуется ли ваш ребёнок дома кислородом или аппаратом для дыхания (например, маской на ночь)?",
   "de": "Benutzt Ihr Kind zu Hause Sauerstoff oder ein Atemgerät (z. B. eine Maske nachts)?",
   "tr": "Çocuğunuz evde oksijen veya solunum cihazı (örneğin gece maskesi) kullanıyor mu?"
  },
  "follow": [],
  "def": false
 },
 {
  "key": "P3_FEEDING_SWALLOWING",
  "text": {
   "bg": "Има ли детето Ви затруднения при хранене или преглъщане?",
   "en": "Does your child have trouble feeding or swallowing?",
   "uk": "Чи має ваша дитина труднощі з годуванням або ковтанням?",
   "ru": "Есть ли у вашего ребёнка трудности с кормлением или глотанием?",
   "de": "Hat Ihr Kind Probleme beim Essen oder Schlucken?",
   "tr": "Çocuğunuzun beslenme veya yutma güçlüğü var mı?"
  },
  "follow": [
   {
    "key": "P3_CHOKING_FEEDING",
    "text": {
     "bg": "Задавя ли се при хранене?",
     "en": "Choking while feeding?",
     "uk": "Вдавлюється під час годування?",
     "ru": "Поперхивается во время кормления?",
     "de": "Verschluckt es sich beim Essen?",
     "tr": "Beslenirken boğulur gibi oluyor mu?"
    },
    "follow": []
   },
   {
    "key": "P3_ASPIRATION_FEEDING",
    "text": {
     "bg": "Влизала ли е храна в белия дроб (например пневмония след задавяне)?",
     "en": "Has food gone into the lungs (for example pneumonia after choking)?",
     "uk": "Чи потрапляла їжа в легені (наприклад, пневмонія після вдавлювання)?",
     "ru": "Попадала ли пища в лёгкие (например, пневмония после поперхивания)?",
     "de": "Ist Nahrung in die Lunge gelangt (z. B. Lungenentzündung nach Verschlucken)?",
     "tr": "Yiyecek akciğere kaçtı mı (örneğin boğulmadan sonra zatürre)?"
    },
    "follow": []
   },
   {
    "key": "P3_FEEDING_TUBE",
    "text": {
     "bg": "Храни ли се през сонда?",
     "en": "Fed through a tube?",
     "uk": "Годується через зонд?",
     "ru": "Кормится через зонд?",
     "de": "Wird es über eine Sonde ernährt?",
     "tr": "Sonda ile mi besleniyor?"
    },
    "follow": []
   }
  ],
  "def": false
 },
 {
  "key": "P9_RECENT_VACCINATION",
  "text": {
   "bg": "Ваксинирано ли е детето Ви през последните 2 седмици?",
   "en": "Has your child had a vaccination in the past 2 weeks?",
   "uk": "Чи робили вашій дитині щеплення протягом останніх 2 тижнів?",
   "ru": "Делали ли вашему ребёнку прививку в последние 2 недели?",
   "de": "Wurde Ihr Kind in den letzten 2 Wochen geimpft?",
   "tr": "Çocuğunuz son 2 hafta içinde aşı oldu mu?"
  },
  "follow": [],
  "def": false
 },
 {
  "key": "BASE_HEART_ARRHYTHMIA",
  "text": {
   "bg": "Има ли детето Ви ритъмно нарушение на сърцето?",
   "en": "Does your child have a heart rhythm problem?",
   "uk": "Чи має ваша дитина порушення ритму серця?",
   "ru": "Есть ли у вашего ребёнка нарушение ритма сердца?",
   "de": "Hat Ihr Kind eine Herzrhythmusstörung?",
   "tr": "Çocuğunuzun kalp ritim bozukluğu var mı?"
  },
  "follow": [],
  "def": true
 },
 {
  "key": "A8_ABNORMAL_BLEEDING",
  "text": {
   "bg": "Кърви ли детето Ви повече от обичайното (лесно получава синини, дълго кърви от порязване)?",
   "en": "Does your child bleed more than usual (bruises easily, cuts bleed for a long time)?",
   "uk": "Чи кровоточить ваша дитина більше, ніж зазвичай (легко з'являються синці, порізи довго кровоточать)?",
   "ru": "Кровоточит ли ваш ребёнок больше обычного (легко появляются синяки, порезы долго кровоточат)?",
   "de": "Blutet Ihr Kind stärker als üblich (schnell blaue Flecken, Schnitte bluten lange)?",
   "tr": "Çocuğunuz normalden fazla kanar mı (kolay morarma, kesiklerin uzun süre kanaması)?"
  },
  "follow": [
   {
    "key": "A8_BLEEDING_AFTER_PROCEDURE",
    "text": {
     "bg": "След операция или вадене на зъб?",
     "en": "After an operation or tooth extraction?",
     "uk": "Після операції або видалення зуба?",
     "ru": "После операции или удаления зуба?",
     "de": "Nach einer Operation oder Zahnentfernung?",
     "tr": "Ameliyat veya diş çekiminden sonra mı?"
    },
    "follow": []
   },
   {
    "key": "A8_FAMILY_BLEEDING",
    "text": {
     "bg": "Има ли някой в семейството с такова кървене?",
     "en": "Anyone in the family who bleeds like this?",
     "uk": "Чи є в родині хтось із такою кровотечею?",
     "ru": "Есть ли в семье кто-то с такой кровоточивостью?",
     "de": "Jemand in der Familie, der ebenso blutet?",
     "tr": "Ailede böyle kanayan biri var mı?"
    },
    "follow": []
   }
  ],
  "def": false
 },
 {
  "key": "A9_TRANSFUSION_HISTORY",
  "text": {
   "bg": "Преливана ли е кръв на детето Ви?",
   "en": "Has your child had a blood transfusion?",
   "uk": "Чи переливали вашій дитині кров?",
   "ru": "Переливали ли вашему ребёнку кровь?",
   "de": "Hat Ihr Kind eine Bluttransfusion bekommen?",
   "tr": "Çocuğunuza kan nakli yapıldı mı?"
  },
  "follow": [
   {
    "key": "A9_TRANSFUSION_REACTION",
    "text": {
     "bg": "Реакция?",
     "en": "A reaction?",
     "uk": "Реакція?",
     "ru": "Реакция?",
     "de": "Eine Reaktion?",
     "tr": "Tepki oldu mu?"
    },
    "follow": []
   },
   {
    "key": "A9_BLOOD_ANTIBODIES",
    "text": {
     "bg": "Антитела или трудно намиране на кръв?",
     "en": "Antibodies, or matching blood was difficult?",
     "uk": "Антитіла або було важко підібрати кров?",
     "ru": "Антитела или было трудно подобрать кровь?",
     "de": "Antikörper, oder passendes Blut war schwer zu finden?",
     "tr": "Antikor var mı veya uygun kan bulmak zor oldu mu?"
    },
    "follow": []
   }
  ],
  "def": false
 },
 {
  "key": "S1_PREVIOUS_ICU_ADMISSION",
  "text": {
   "bg": "Лежало ли е детето Ви в интензивно отделение (след периода на новороденото)?",
   "en": "Has your child been in intensive care (after the newborn period)?",
   "uk": "Чи лежала ваша дитина в реанімації (після періоду новонародженості)?",
   "ru": "Лежал ли ваш ребёнок в реанимации (после периода новорождённости)?",
   "de": "War Ihr Kind (nach der Neugeborenenzeit) auf einer Intensivstation?",
   "tr": "Çocuğunuz (yenidoğan döneminden sonra) yoğun bakımda kaldı mı?"
  },
  "follow": [],
  "def": false
 },
 {
  "key": "BASE_POVOC_HISTORY",
  "text": {
   "bg": "Повръщало ли е детето Ви след предишна операция, или някой от родителите, братята или сестрите му?",
   "en": "Did your child vomit after a previous operation, or did a parent, brother or sister?",
   "uk": "Чи було блювання після попередньої операції у вашої дитини або у когось із батьків, братів чи сестер?",
   "ru": "Была ли рвота после предыдущей операции у вашего ребёнка или у кого-то из родителей, братьев или сестёр?",
   "de": "Hat Ihr Kind nach einer früheren Operation erbrochen, oder ein Elternteil oder Geschwister?",
   "tr": "Çocuğunuz, anne-babası veya kardeşlerinden biri önceki bir ameliyattan sonra kustu mu?"
  },
  "follow": [],
  "def": true
 },
 {
  "key": "BASE_SMOKING",
  "text": {
   "bg": "Пуши ли детето Ви (включително електронни цигари)?",
   "en": "Does your child smoke (including e-cigarettes)?",
   "uk": "Чи курить ваша дитина (зокрема електронні сигарети)?",
   "ru": "Курит ли ваш ребёнок (включая электронные сигареты)?",
   "de": "Raucht Ihr Kind (auch E-Zigaretten)?",
   "tr": "Çocuğunuz sigara içiyor mu (elektronik sigara dahil)?"
  },
  "follow": [],
  "def": true,
  "minAge": 12
 },
 {
  "key": "BASE_SUBSTANCE_ABUSE",
  "text": {
   "bg": "Употребява ли детето Ви наркотични вещества?",
   "en": "Does your child use drugs?",
   "uk": "Чи вживає ваша дитина наркотики?",
   "ru": "Употребляет ли ваш ребёнок наркотики?",
   "de": "Nimmt Ihr Kind Drogen?",
   "tr": "Çocuğunuz uyuşturucu kullanıyor mu?"
  },
  "follow": [],
  "def": true,
  "minAge": 12
 },
 {
  "key": "S2_ALCOHOL_USE",
  "text": {
   "bg": "Пие ли детето Ви алкохол?",
   "en": "Does your child drink alcohol?",
   "uk": "Чи вживає ваша дитина алкоголь?",
   "ru": "Употребляет ли ваш ребёнок алкоголь?",
   "de": "Trinkt Ihr Kind Alkohol?",
   "tr": "Çocuğunuz alkol kullanıyor mu?"
  },
  "follow": [],
  "def": false,
  "minAge": 12
 }
];
export const ILLNESSES_ADULT = [
 {
  "code": "J45",
  "text": {
   "bg": "Астма",
   "en": "Asthma",
   "uk": "Астма",
   "ru": "Астма",
   "de": "Asthma",
   "tr": "Astım"
  }
 },
 {
  "code": "J44",
  "text": {
   "bg": "ХОББ (хронична белодробна болест)",
   "en": "COPD (chronic lung disease)",
   "uk": "ХОЗЛ (хронічна хвороба легень)",
   "ru": "ХОБЛ (хроническая болезнь лёгких)",
   "de": "COPD (chronische Lungenerkrankung)",
   "tr": "KOAH (kronik akciğer hastalığı)"
  }
 },
 {
  "code": "E03",
  "text": {
   "bg": "Намалена функция на щитовидната жлеза",
   "en": "Underactive thyroid",
   "uk": "Знижена функція щитоподібної залози",
   "ru": "Пониженная функция щитовидной железы",
   "de": "Schilddrüsenunterfunktion",
   "tr": "Tiroid bezinin az çalışması"
  }
 },
 {
  "code": "E05",
  "text": {
   "bg": "Повишена функция на щитовидната жлеза",
   "en": "Overactive thyroid",
   "uk": "Підвищена функція щитоподібної залози",
   "ru": "Повышенная функция щитовидной железы",
   "de": "Schilddrüsenüberfunktion",
   "tr": "Tiroid bezinin fazla çalışması"
  }
 },
 {
  "code": "E04",
  "text": {
   "bg": "Гуша",
   "en": "Goitre",
   "uk": "Зоб",
   "ru": "Зоб",
   "de": "Kropf",
   "tr": "Guatr"
  }
 },
 {
  "code": "G40",
  "text": {
   "bg": "Епилепсия (гърчове)",
   "en": "Epilepsy (seizures)",
   "uk": "Епілепсія (судоми)",
   "ru": "Эпилепсия (судороги)",
   "de": "Epilepsie (Krampfanfälle)",
   "tr": "Epilepsi (nöbetler)"
  }
 },
 {
  "code": "G43",
  "text": {
   "bg": "Мигрена",
   "en": "Migraine",
   "uk": "Мігрень",
   "ru": "Мигрень",
   "de": "Migräne",
   "tr": "Migren"
  }
 },
 {
  "code": "G20",
  "text": {
   "bg": "Болест на Паркинсон",
   "en": "Parkinson's disease",
   "uk": "Хвороба Паркінсона",
   "ru": "Болезнь Паркинсона",
   "de": "Parkinson-Krankheit",
   "tr": "Parkinson hastalığı"
  }
 },
 {
  "code": "F32",
  "text": {
   "bg": "Депресия",
   "en": "Depression",
   "uk": "Депресія",
   "ru": "Депрессия",
   "de": "Depression",
   "tr": "Depresyon"
  }
 },
 {
  "code": "F41",
  "text": {
   "bg": "Тревожност",
   "en": "Anxiety",
   "uk": "Тривожність",
   "ru": "Тревожность",
   "de": "Angststörung",
   "tr": "Kaygı bozukluğu"
  }
 },
 {
  "code": "K25–K27",
  "text": {
   "bg": "Язва на стомаха или дванадесетопръстника",
   "en": "Stomach or duodenal ulcer",
   "uk": "Виразка шлунка або дванадцятипалої кишки",
   "ru": "Язва желудка или двенадцатиперстной кишки",
   "de": "Magen- oder Zwölffingerdarmgeschwür",
   "tr": "Mide veya onikiparmak bağırsağı ülseri"
  }
 },
 {
  "code": "K21",
  "text": {
   "bg": "Киселини, рефлукс",
   "en": "Heartburn, reflux",
   "uk": "Печія, рефлюкс",
   "ru": "Изжога, рефлюкс",
   "de": "Sodbrennen, Reflux",
   "tr": "Mide yanması, reflü"
  }
 },
 {
  "code": "K73",
  "text": {
   "bg": "Хепатит или цироза",
   "en": "Hepatitis or cirrhosis",
   "uk": "Гепатит або цироз",
   "ru": "Гепатит или цирроз",
   "de": "Hepatitis oder Zirrhose",
   "tr": "Hepatit veya siroz"
  }
 },
 {
  "code": "D64",
  "text": {
   "bg": "Анемия (малокръвие)",
   "en": "Anaemia",
   "uk": "Анемія (недокрів'я)",
   "ru": "Анемия (малокровие)",
   "de": "Anämie (Blutarmut)",
   "tr": "Anemi (kansızlık)"
  }
 },
 {
  "code": "M05",
  "text": {
   "bg": "Ревматоиден артрит",
   "en": "Rheumatoid arthritis",
   "uk": "Ревматоїдний артрит",
   "ru": "Ревматоидный артрит",
   "de": "Rheumatoide Arthritis",
   "tr": "Romatoid artrit"
  }
 },
 {
  "code": "M81",
  "text": {
   "bg": "Остеопороза",
   "en": "Osteoporosis",
   "uk": "Остеопороз",
   "ru": "Остеопороз",
   "de": "Osteoporose",
   "tr": "Osteoporoz"
  }
 },
 {
  "code": "I83",
  "text": {
   "bg": "Разширени вени на краката",
   "en": "Varicose veins",
   "uk": "Варикозне розширення вен ніг",
   "ru": "Варикозное расширение вен ног",
   "de": "Krampfadern",
   "tr": "Bacaklarda varis"
  }
 },
 {
  "code": "I73",
  "text": {
   "bg": "Лоша циркулация в краката",
   "en": "Poor circulation in the legs",
   "uk": "Поганий кровообіг у ногах",
   "ru": "Плохое кровообращение в ногах",
   "de": "Durchblutungsstörung der Beine",
   "tr": "Bacaklarda dolaşım bozukluğu"
  }
 },
 {
  "code": "N18",
  "text": {
   "bg": "Хронично бъбречно заболяване",
   "en": "Chronic kidney disease",
   "uk": "Хронічна хвороба нирок",
   "ru": "Хроническая болезнь почек",
   "de": "Chronische Nierenerkrankung",
   "tr": "Kronik böbrek hastalığı"
  }
 },
 {
  "code": "Z99.2",
  "text": {
   "bg": "Диализа",
   "en": "Dialysis",
   "uk": "Діаліз",
   "ru": "Диализ",
   "de": "Dialyse",
   "tr": "Diyaliz"
  }
 },
 {
  "code": "OTHER",
  "text": {
   "bg": "Друго заболяване",
   "en": "Other illness",
   "uk": "Інше захворювання",
   "ru": "Другое заболевание",
   "de": "Andere Erkrankung",
   "tr": "Başka bir hastalık"
  }
 }
];
export const ILLNESSES_CHILD = [
 {
  "code": "J45",
  "text": {
   "bg": "Астма",
   "en": "Asthma",
   "uk": "Астма",
   "ru": "Астма",
   "de": "Asthma",
   "tr": "Astım"
  }
 },
 {
  "code": "G40",
  "text": {
   "bg": "Епилепсия (гърчове)",
   "en": "Epilepsy (seizures)",
   "uk": "Епілепсія (судоми)",
   "ru": "Эпилепсия (судороги)",
   "de": "Epilepsie (Krampfanfälle)",
   "tr": "Epilepsi (nöbetler)"
  }
 },
 {
  "code": "Q24.9",
  "text": {
   "bg": "Сърдечен порок",
   "en": "Heart defect",
   "uk": "Вада серця",
   "ru": "Порок сердца",
   "de": "Herzfehler",
   "tr": "Doğuştan kalp hastalığı"
  }
 },
 {
  "code": "D64",
  "text": {
   "bg": "Анемия (малокръвие)",
   "en": "Anaemia",
   "uk": "Анемія (недокрів'я)",
   "ru": "Анемия (малокровие)",
   "de": "Anämie (Blutarmut)",
   "tr": "Anemi (kansızlık)"
  }
 },
 {
  "code": "K21",
  "text": {
   "bg": "Рефлукс",
   "en": "Reflux",
   "uk": "Рефлюкс",
   "ru": "Рефлюкс",
   "de": "Reflux",
   "tr": "Reflü"
  }
 },
 {
  "code": "OTHER",
  "text": {
   "bg": "Друго заболяване",
   "en": "Other illness",
   "uk": "Інше захворювання",
   "ru": "Другое заболевание",
   "de": "Andere Erkrankung",
   "tr": "Başka bir hastalık"
  }
 }
];
