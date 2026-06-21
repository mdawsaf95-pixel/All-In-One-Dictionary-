// =================================================================
// 1. SCREEN NAVIGATION MANAGEMENT
// =================================================================
function switchScreen(screenId) {
    document.querySelectorAll('.app-screen').forEach(screen => screen.classList.add('hidden'));
    document.getElementById(screenId).classList.remove('hidden');
    
    document.querySelectorAll('.nav-tab').forEach(tab => tab.classList.remove('active'));
    if (screenId === 'homeScreen') document.querySelectorAll('.nav-tab')[0].classList.add('active');
    if (screenId === 'offlineSearchScreen') document.querySelectorAll('.nav-tab')[1].classList.add('active');
    if (screenId === 'transScreen') document.querySelectorAll('.nav-tab')[2].classList.add('active');
    if (screenId === 'aiScreen') document.querySelectorAll('.nav-tab')[3].classList.add('active');
    if (screenId === 'quizScreen') document.querySelectorAll('.nav-tab')[4].classList.add('active');

    if (screenId === 'quizScreen') {
        autoReformQuiz();
    }
}

// =================================================================
// 2. 50 LANGUAGES SYSTEM WITH QUIZ SUPPORT
// =================================================================
const languages = [
    { code: 'en', name: 'English', flag: 'us' },
    { code: 'bn', name: 'Bengali', flag: 'bd' },
    { code: 'hi', name: 'Hindi', flag: 'in' },
    { code: 'ur', name: 'Urdu', flag: 'pk' },
    { code: 'ar', name: 'Arabic', flag: 'sa' },
    { code: 'zh', name: 'Chinese (Mandarin)', flag: 'cn' },
    { code: 'ja', name: 'Japanese', flag: 'jp' },
    { code: 'ko', name: 'Korean', flag: 'kr' },
    { code: 'fr', name: 'French', flag: 'fr' },
    { code: 'de', name: 'German', flag: 'de' },
    { code: 'es', name: 'Spanish', flag: 'es' },
    { code: 'pt', name: 'Portuguese', flag: 'pt' },
    { code: 'it', name: 'Italian', flag: 'it' },
    { code: 'ru', name: 'Russian', flag: 'ru' },
    { code: 'tr', name: 'Turkish', flag: 'tr' },
    { code: 'fa', name: 'Persian', flag: 'ir' },
    { code: 'ms', name: 'Malay', flag: 'my' },
    { code: 'id', name: 'Indonesian', flag: 'id' },
    { code: 'th', name: 'Thai', flag: 'th' },
    { code: 'vi', name: 'Vietnamese', flag: 'vn' },
    { code: 'nl', name: 'Dutch', flag: 'nl' },
    { code: 'el', name: 'Greek', flag: 'gr' },
    { code: 'he', name: 'Hebrew', flag: 'il' },
    { code: 'pl', name: 'Polish', flag: 'pl' },
    { code: 'sv', name: 'Swedish', flag: 'se' },
    { code: 'no', name: 'Norwegian', flag: 'no' },
    { code: 'da', name: 'Danish', flag: 'dk' },
    { code: 'fi', name: 'Finnish', flag: 'fi' },
    { code: 'uk', name: 'Ukrainian', flag: 'ua' },
    { code: 'ro', name: 'Romanian', flag: 'ro' },
    { code: 'cs', name: 'Czech', flag: 'cz' },
    { code: 'sk', name: 'Slovak', flag: 'sk' },
    { code: 'hu', name: 'Hungarian', flag: 'hu' },
    { code: 'sr', name: 'Serbian', flag: 'rs' },
    { code: 'hr', name: 'Croatian', flag: 'hr' },
    { code: 'bg', name: 'Bulgarian', flag: 'bg' },
    { code: 'ta', name: 'Tamil', flag: 'in' },
    { code: 'te', name: 'Telugu', flag: 'in' },
    { code: 'kn', name: 'Kannada', flag: 'in' },
    { code: 'ml', name: 'Malayalam', flag: 'in' },
    { code: 'pa', name: 'Punjabi', flag: 'in' },
    { code: 'gu', name: 'Gujarati', flag: 'in' },
    { code: 'mr', name: 'Marathi', flag: 'in' },
    { code: 'ne', name: 'Nepali', flag: 'np' },
    { code: 'si', name: 'Sinhala', flag: 'lk' },
    { code: 'ps', name: 'Pashto', flag: 'af' },
    { code: 'sw', name: 'Swahili', flag: 'tz' },
    { code: 'tl', name: 'Filipino', flag: 'ph' },
    { code: 'la', name: 'Latin', flag: 'va' },
    { code: 'eo', name: 'Esperanto', flag: 'eo' }
];

let routingTarget = 'from';
let selectedFrom = languages[0]; 
let selectedTo = languages[1];   
let selectedQuizFrom = languages[0]; 
let selectedQuizTo = languages[1];   

function openLangModal(target) {
    routingTarget = target;
    document.getElementById('langModal').classList.remove('hidden');
    buildLanguageList(languages);
}

function closeLangModal() {
    document.getElementById('langModal').classList.add('hidden');
}

function buildLanguageList(list) {
    const container = document.getElementById('modalLangList');
    container.innerHTML = "";
    list.forEach(lang => {
        let div = document.createElement('div');
        div.className = "lang-item";
        div.innerHTML = `<img src="https://flagcdn.com/16x12/${lang.flag}.png"> <span>${lang.name}</span>`;
        div.onclick = () => selectLanguage(lang);
        container.appendChild(div);
    });
}

function selectLanguage(lang) {
    if (routingTarget === 'from') {
        selectedFrom = lang;
        document.getElementById('fromLangText').innerText = lang.name;
        document.getElementById('fromFlag').src = `https://flagcdn.com/16x12/${lang.flag}.png`;
    } else if (routingTarget === 'to') {
        selectedTo = lang;
        document.getElementById('toLangText').innerText = lang.name;
        document.getElementById('toFlag').src = `https://flagcdn.com/16x12/${lang.flag}.png`;
    } else if (routingTarget === 'quizFrom') {
        selectedQuizFrom = lang;
        document.getElementById('quizFromLangText').innerText = lang.name;
        document.getElementById('quizFromFlag').src = `https://flagcdn.com/16x12/${lang.flag}.png`;
        autoReformQuiz(); 
    } else if (routingTarget === 'quizTo') {
        selectedQuizTo = lang;
        document.getElementById('quizToLangText').innerText = lang.name;
        document.getElementById('quizToFlag').src = `https://flagcdn.com/16x12/${lang.flag}.png`;
        autoReformQuiz(); 
    }
    closeLangModal();
}

function swapLanguages() {
    let temp = selectedFrom;
    selectedFrom = selectedTo;
    selectedTo = temp;
    document.getElementById('fromLangText').innerText = selectedFrom.name;
    document.getElementById('fromFlag').src = `https://flagcdn.com/16x12/${selectedFrom.flag}.png`;
    document.getElementById('toLangText').innerText = selectedTo.name;
    document.getElementById('toFlag').src = `https://flagcdn.com/16x12/${selectedTo.flag}.png`;
}

function filterLanguages() {
    let q = document.getElementById('langSearch').value.toLowerCase();
    let filtered = languages.filter(l => l.name.toLowerCase().includes(q));
    buildLanguageList(filtered);
}

// =================================================================
// EXPANDED MULTI-WORD OFFLINE DICTIONARY DATA (For Instant Offline Search)
// =================================================================
const offlineDictionary = {
    // --- 1. Core Common Words ---
    hello: { word: "Hello", phonetic: "/həˈləʊ/", pos: "Exclamation", definition: "A common greeting used to begin a conversation.", example: "Hello! How are you doing today?", synonyms: ["greetings", "hi", "hey"] },
    goodbye: { word: "Goodbye", phonetic: "/ˌɡʊdˈbaɪ/", pos: "Exclamation", definition: "Used to express good wishes when parting or at the end of a conversation.", example: "She said goodbye and waved from the bus.", synonyms: ["farewell", "bye", "adieu"] },
    yes: { word: "Yes", phonetic: "/jes/", pos: "Adverb", definition: "Used to give an affirmative response or agreement.", example: "Yes, I would love to join the project.", synonyms: ["affirmative", "agree", "indeed"] },
    no: { word: "No", phonetic: "/nəʊ/", pos: "Adverb", definition: "Used to give a negative response, refusal, or disagreement.", example: "There is no doubt about his technical skills.", synonyms: ["negative", "nay", "never"] },
    please: { word: "Please", phonetic: "/pliːz/", pos: "Adverb", definition: "Used in polite requests or to gain attention politely.", example: "Please pass the screwdriver set.", synonyms: ["kindly", "pray"] },
    thankyou: { word: "Thank you", phonetic: "/θæŋk juː/", pos: "Exclamation", definition: "A polite expression of gratitude.", example: "Thank you for fixing my motherboard issue.", synonyms: ["thanks", "gratitude", "appreciate"] },
    sorry: { word: "Sorry", phonetic: "/ˈsɒri/", pos: "Adjective", definition: "Feeling regret, compunction, or sympathy for a fault or mistake.", example: "I am sorry for the delay in code compilation.", synonyms: ["apologetic", "regretful", "remorseful"] },
    friend: { word: "Friend", phonetic: "/frend/", pos: "Noun", definition: "A person whom one knows and has a bond of mutual affection with.", example: "A reliable friend is hard to find.", synonyms: ["buddy", "companion", "mate"] },
    family: { word: "Family", phonetic: "/ˈfæməli/", pos: "Noun", definition: "A group of one or more parents and their children living together.", example: "He values his family above everything else.", synonyms: ["household", "relatives", "kin"] },
    love: { word: "Love", phonetic: "/lʌv/", pos: "Noun", definition: "An intense feeling of deep affection or strong liking.", example: "She has a deep love for computing and logic.", synonyms: ["affection", "fondness", "devotion"] },
    water: { word: "Water", phonetic: "/ˈwɔːtə/", pos: "Noun", definition: "A colorless, transparent, odorless liquid that forms the seas, lakes, and rain.", example: "Keep a bottle of water near your workspace.", synonyms: ["aqua", "liquid", "moisture"] },
    food: { word: "Food", phonetic: "/fuːd/", pos: "Noun", definition: "Any nutritious substance that people or animals eat or drink to maintain life.", example: "Healthy food boosts your coding focus.", synonyms: ["meals", "nourishment", "cuisine"] },
    house: { word: "House", phonetic: "/haʊs/", pos: "Noun", definition: "A building for human habitation, especially one that is lived in by a family.", example: "They moved to a new house in the city.", synonyms: ["home", "residence", "building"] },
    school: { word: "School", phonetic: "/skuːl/", pos: "Noun", definition: "An institution for educating children or students.", example: "The school is located in a very accessible area.", synonyms: ["institute", "academy", "college"] },
    teacher: { word: "Teacher", phonetic: "/ˈtiːtʃə/", pos: "Noun", definition: "A person who teaches, especially in a school or academic residency.", example: "Our teacher explained the cell division process perfectly.", synonyms: ["educator", "instructor", "mentor"] },
    student: { word: "Student", phonetic: "/ˈstjuːdnt/", pos: "Noun", definition: "A person who is studying at a school, college, or training center.", example: "Every student must practice geometry rules.", synonyms: ["learner", "pupil", "scholar"] },
    book: { word: "Book", phonetic: "/bʊk/", pos: "Noun", definition: "A written or printed work consisting of pages glued or fastened together.", example: "He loves to read a good textbook on science.", synonyms: ["volume", "novel", "publication"] },
    pen: { word: "Pen", phonetic: "/pen/", pos: "Noun", definition: "An instrument for writing or drawing with ink.", example: "Use a black pen to draw the plant anatomy chart.", synonyms: ["quill", "marker"] },
    computer: { word: "Computer", phonetic: "/kəmˈpjuːtə/", pos: "Noun", definition: "An electronic device for storing and processing data, typically in binary form.", example: "A fast computer reduces gaming lag instantly.", synonyms: ["pc", "laptop", "machine"] },
    phone: { word: "Phone", phonetic: "/fəʊn/", pos: "Noun", definition: "A telephone, especially a smartphone or portable cellular device.", example: "Do not get distracted by your phone during studies.", synonyms: ["mobile", "smartphone", "cellular"] },
    car: { word: "Car", phonetic: "/kɑː/", pos: "Noun", definition: "A road vehicle, typically with four wheels, powered by an internal combustion engine.", example: "He dreams of driving a fast sports car.", synonyms: ["automobile", "vehicle", "ride"] },
    road: { word: "Road", phonetic: "/rəʊd/", pos: "Noun", definition: "A wide way leading from one place to another, especially one with a specially prepared surface.", example: "The main road is busy during peak hours.", synonyms: ["street", "highway", "path"] },
    city: { word: "City", phonetic: "/ˈsɪti/", pos: "Noun", definition: "A large town, typically a significant hub of business and culture.", example: "Living in a modern city offers many opportunities.", synonyms: ["town", "metropolis", "urban-center"] },
    country: { word: "Country", phonetic: "/ˈkʌntri/", pos: "Noun", definition: "A nation with its own government, occupying a particular territory.", example: "He is preparing to visit another country for studies.", synonyms: ["nation", "state", "land"] },
    day: { word: "Day", phonetic: "/deɪ/", pos: "Noun", definition: "A period of twenty-four hours, or the time when the sun is shining.", example: "It was a productive day for web development.", synonyms: ["daytime", "duration"] },
    night: { word: "Night", phonetic: "/naɪ/", pos: "Noun", definition: "The period from sunset to sunrise in each twenty-four hours.", example: "Coding late at night requires good lighting.", synonyms: ["darkness", "nighttime"] },
    time: { word: "Time", phonetic: "/taɪm/", pos: "Noun", definition: "The indefinite continued progress of existence and events in the past, present, and future.", example: "Manage your time wisely between gaming and studies.", synonyms: ["duration", "period", "era"] },
    money: { word: "Money", phonetic: "/ˈmʌni/", pos: "Noun", definition: "A current medium of exchange in the form of coins and banknotes.", example: "Online freelancing can help you earn extra money.", synonyms: ["cash", "funds", "currency"] },
    work: { word: "Work", phonetic: "/wɜːk/", pos: "Noun", definition: "Activity involving mental or physical effort done in order to achieve a purpose or result.", example: "Hard work is the secret to engineering success.", synonyms: ["labor", "task", "employment"] },
    job: { word: "Job", phonetic: "/dʒɒb/", pos: "Noun", definition: "A paid position of regular employment.", example: "He is looking for a remote web development job.", synonyms: ["occupation", "profession", "career"] },
    doctor: { word: "Doctor", phonetic: "/ˈdɒktə/", pos: "Noun", definition: "A qualified practitioner of medicine; a physician.", example: "The doctor checked his pulse and prescribed rest.", synonyms: ["physician", "medic", "clinician"] },
    hospital: { word: "Hospital", phonetic: "/ˈhɒspɪtl/", pos: "Noun", definition: "An institution providing medical and surgical treatment and nursing care for sick or injured people.", example: "The hospital is fully equipped with modern labs.", synonyms: ["clinic", "medical-center", "infirmary"] },
    medicine: { word: "Medicine", phonetic: "/ˈmedsn/", pos: "Noun", definition: "A drug or other preparation used for the treatment or prevention of disease.", example: "Always store your medicine in a cool, dry place.", synonyms: ["drug", "remedy", "cure"] },
    heart: { word: "Heart", phonetic: "/hɑːt/", pos: "Noun", definition: "The hollow muscular organ that pumps blood through the circulatory system.", example: "Exercise keeps your heart healthy and strong.", synonyms: ["cardiac-organ", "core"] },
    brain: { word: "Brain", phonetic: "/breɪn/", pos: "Noun", definition: "An organ of soft nervous tissue contained in the skull of vertebrates, functioning as the coordinating center.", example: "The brain processes billions of signals per second.", synonyms: ["mind", "intellect"] },
    child: { word: "Child", phonetic: "/tʃaɪld/", pos: "Noun", definition: "A young human being below the age of puberty or full legal age.", example: "The child was playing a game on the tablet.", synonyms: ["kid", "toddler", "infant"] },
    man: { word: "Man", phonetic: "/mæn/", pos: "Noun", definition: "An adult human male.", example: "He is a man of strong principles and logic.", synonyms: ["male", "gentleman"] },
    woman: { word: "Woman", phonetic: "/ˈwʊmən/", pos: "Noun", definition: "An adult human female.", example: "She is a talented woman working in tech.", synonyms: ["female", "lady"] },
    boy: { word: "Boy", phonetic: "/bɔɪ/", pos: "Noun", definition: "A male child or a youth.", example: "The young boy won the science competition.", synonyms: ["lad", "youth", "male-child"] },
    girl: { word: "Girl", phonetic: "/ɡɜːl/", pos: "Noun", definition: "A female child or a youth.", example: "The girl is practicing her English grammar lessons.", synonyms: ["lass", "female-child"] },
    sun: { word: "Sun", phonetic: "/sʌn/", pos: "Noun", definition: "The star around which the earth revolves and from which it receives light and warmth.", example: "The sun was bright and clear this morning.", synonyms: ["solar-body", "daystar"] },
    moon: { word: "Moon", phonetic: "/muːn/", pos: "Noun", definition: "The natural satellite of the earth, visible by reflected light from the sun.", example: "The full moon looked beautiful last night.", synonyms: ["lunar-body", "satellite"] },
    star: { word: "Star", phonetic: "/stɑː/", pos: "Noun", definition: "A luminous point in the night sky which is a large, remote incandescent body like the sun.", example: "Polaris is a famous star used for navigation.", synonyms: ["luminous-body", "asteroid"] },
    earth: { word: "Earth", phonetic: "/ɜːθ/", pos: "Noun", definition: "The planet on which we live; the world.", example: "Earth is the third planet from the sun.", synonyms: ["globe", "world", "planet"] },
    air: { word: "Air", phonetic: "/eə/", pos: "Noun", definition: "The invisible gaseous substance surrounding the earth, a mixture mainly of oxygen and nitrogen.", example: "Clean air is vital for a healthy brain.", synonyms: ["atmosphere", "wind", "oxygen"] },
    fire: { word: "Fire", phonetic: "/ˈfaɪə/", pos: "Noun", definition: "Combustion or burning, in which substances combine chemically with oxygen from the air.", example: "Keep flammable liquids away from open fire.", synonyms: ["flame", "blaze", "heat"] },
    tree: { word: "Tree", phonetic: "/triː/", pos: "Noun", definition: "A woody perennial plant, typically having a single stem or trunk growing to a considerable height.", example: "An old banyan tree stood near the school.", synonyms: ["plant", "timber"] },
    flower: { word: "Flower", phonetic: "/ˈflaʊə/", pos: "Noun", definition: "The seed-bearing part of a plant, consisting of reproductive organs.", example: "The rose is a very beautiful flower.", synonyms: ["blossom", "bloom"] },
    language: { word: "Language", phonetic: "/ˈlæŋɡwɪdʒ/", pos: "Noun", definition: "The method of human communication, either spoken or written, consisting of the use of words in a structured way.", example: "JavaScript is a powerful programming language.", synonyms: ["speech", "tongue", "dialect"] },

    // --- 2. Modern Technology Words ---
    app: { word: "App", phonetic: "/æp/", pos: "Noun", definition: "An application, especially as downloaded by a user to a mobile device or PC.", example: "This hybrid dictionary app works offline too.", synonyms: ["application", "software", "program"] },
    website: { word: "Website", phonetic: "/ˈwebsaɪt/", pos: "Noun", definition: "A set of related web pages located under a single domain name.", example: "He created a personal portfolio website using Flexbox.", synonyms: ["site", "webpage", "portal"] },
    internet: { word: "Internet", phonetic: "/ˈɪntənet/", pos: "Noun", definition: "A global computer network providing a variety of information and communication facilities.", example: "You need a stable internet connection for freelancing.", synonyms: ["web", "net", "world-wide-web"] },
    account: { word: "Account", phonetic: "/əˈkaʊnt/", pos: "Noun", definition: "A profile or registration for a user on a digital platform or service.", example: "Secure your account with a strong password.", synonyms: ["profile", "login", "register"] },
    password: { word: "Password", phonetic: "/ˈpɑːswɜːd/", pos: "Noun", definition: "A secret word or phrase that must be used to gain admission to a computer or program.", example: "Never share your Upwork password with anyone.", synonyms: ["passcode", "secret-key"] },
    login: { word: "Login", phonetic: "/ˈlɒɡɪn/", pos: "Noun", definition: "An act of logging in to a computer system, profile, or application.", example: "The user entered his credentials at the login screen.", synonyms: ["signin", "access"] },
    message: { word: "Message", phonetic: "/ˈmesɪdʒ/", pos: "Noun", definition: "A verbal, written, or recorded communication sent to or left for a recipient.", example: "He received a message confirming his admission payment.", synonyms: ["text", "notification", "note"] },
    chat: { word: "Chat", phonetic: "/tʃæt/", pos: "Noun", definition: "An informal conversation or an exchange of messages online.", example: "You can ask tech questions in the AI chat screen.", synonyms: ["conversation", "talk", "discussion"] },
    video: { word: "Video", phonetic: "/ˈvɪdiəʊ/", pos: "Noun", definition: "The recording, reproducing, or broadcasting of moving visual images.", example: "Watch a video tutorial to fix motherboard bugs.", synonyms: ["clip", "movie", "footage"] },
    photo: { word: "Photo", phonetic: "/ˈfəʊtəʊ/", pos: "Noun", definition: "A photograph or image captured by a camera.", example: "Upload a clean profile photo on your professional networks.", synonyms: ["image", "picture", "snapshot"] },
    camera: { word: "Camera", phonetic: "/ˈkæmrə/", pos: "Noun", definition: "A device for recording visual images in the form of photographs, film, or video signals.", example: "The OCR tool requires access to your camera.", synonyms: ["lens", "recorder"] },
    download: { word: "Download", phonetic: "/ˌdaʊnˈləʊd/", pos: "Verb", definition: "Copy data or software from one computer system or the internet to another.", example: "Always download operating systems from official links.", synonyms: ["fetch", "save", "retrieve"] },
    upload: { word: "Upload", phonetic: "/ˌʌpˈləʊd/", pos: "Verb", definition: "Transfer data or files from a local computer to a central server or internet platform.", example: "Upload your code to GitHub regularly.", synonyms: ["publish", "post", "send"] },
    search: { word: "Search", phonetic: "/sɜːtʃ/", pos: "Verb", definition: "Try to find something by looking or otherwise seeking carefully and thoroughly.", example: "Type a word into the input box and press search.", synonyms: ["seek", "hunt", "explore"] },
    update: { word: "Update", phonetic: "/ˌʌpˈdeɪt/", pos: "Noun", definition: "An act of bringing something or some software up to date.", example: "Installing the latest software update optimizes memory.", synonyms: ["upgrade", "patch", "revision"] },
    settings: { word: "Settings", phonetic: "/ˈsetɪŋz/", pos: "Noun", definition: "Controls or configurations with which an instrument, software, or app is adjusted.", example: "Go to settings to customize your emulator layout.", synonyms: ["configurations", "options", "preferences"] },
    ai: { word: "AI", phonetic: "/ˌeɪ ˈaɪ/", pos: "Noun", definition: "Artificial Intelligence; the simulation of human intelligence processes by machines.", example: "The dictionary features an integrated AI assistant tool.", synonyms: ["artificial-intelligence", "expert-system"] },
    robot: { word: "Robot", phonetic: "/ˈrəʊbɒt/", pos: "Noun", definition: "A machine capable of carrying out a complex series of actions automatically.", example: "Automation utilizes advanced robot systems.", synonyms: ["android", "automation", "bot"] },

    // --- 3. Academic Science Words ---
    science: { word: "Science", phonetic: "/ˈsaɪəns/", pos: "Noun", definition: "The systematic study of the structure and behavior of the physical and natural world.", example: "He loves exploring new concepts in modern science.", synonyms: ["empirical study", "knowledge", "discipline"] },
    physics: { word: "Physics", phonetic: "/ˈfɪzɪks/", pos: "Noun", definition: "The branch of science concerned with the nature and properties of matter and energy.", example: "Kinematics is a major chapter in basic physics.", synonyms: ["natural philosophy", "science of matter"] },
    chemistry: { word: "Chemistry", phonetic: "/ˈkemɪstri/", pos: "Noun", definition: "The branch of science concerned with the substances of which matter is composed.", example: "He participated in an advanced chemistry olympiad competition.", synonyms: ["chemical science"] },
    biology: { word: "Biology", phonetic: "/baɪˈɒlədʒ/", pos: "Noun", definition: "The scientific study of living organisms, including their structure and anatomy.", example: "Plant tissue classification is taught in core biology.", synonyms: ["life science", "natural science"] }
};

// গ্লোবাল ডিকশনারি ম্যাট্রিক্স কুইজ অটো-জেনারেশনের জন্য
const glossaryData = [
    { en: "School", bn: "বিদ্যালয়", fr: "École", zh: "学校", ar: "مدرسة", ur: "اسکول" },
    { en: "Teacher", bn: "শিক্ষক", fr: "Enseignant", zh: "老师", ar: "معلم", ur: "استاد" },
    { en: "Student", bn: "ছাত্র", fr: "Étudiant", zh: "学生", ar: "طالب", ur: "طالب علم" },
    { en: "Friend", bn: "বন্ধু", fr: "Ami", zh: "朋友", ar: "صديق", ur: "دوست" },
    { en: "Family", bn: "পরিবার", fr: "Famille", zh: "家庭", ar: "عائلة", ur: "خاندان" },
    { en: "House", bn: "বাড়ি", fr: "Maison", zh: "房子", ar: "منزل", ur: "گھر" },
    { en: "Car", bn: "গাড়ি", fr: "Voiture", zh: "汽车", ar: "سيارة", ur: "گاڑی" },
    { en: "Road", bn: "রাস্তা", fr: "Route", zh: "路", ar: "طريق", ur: "سڑک" },
    { en: "City", bn: "শহর", fr: "Ville", zh: "城市", ar: "مدينة", ur: "شہر" },
    { en: "Country", bn: "দেশ", fr: "Pays", zh: "国家", ar: "بلد", ur: "ملک" },
    { en: "River", bn: "নদী", fr: "Rivière", zh: "河", ar: "نهر", ur: "دریا" },
    { en: "Ocean", bn: "মহাসাগর", fr: "Océan", zh: "海洋", ar: "محيط", ur: "سمندر" },
    { en: "Mountain", bn: "পাহাড়", fr: "Montagne", zh: "山", ar: "جبل", ur: "پہاڑ" },
    { en: "Tree", bn: "গাছ", fr: "Arbre", zh: "树", ar: "شجرة", ur: "درخت" },
    { en: "Flower", bn: "ফুল", fr: "Fleur", zh: "花", ar: "زهرة", ur: "پھول" },
    { en: "Fruit", bn: "ফল", fr: "Fruit", zh: "水果", ar: "فاكهة", ur: "پھল" },
    { en: "Food", bn: "খাবার", fr: "Nourriture", zh: "食物", ar: "طعام", ur: "کھانا" },
    { en: "Water", bn: "পানি", fr: "Eau", zh: "水", ar: "ماء", ur: "پانی" },
    { en: "Air", bn: "বাতাস", fr: "Air", zh: "空气", ar: "هواء", ur: "ہوا" },
    { en: "Fire", bn: "আগুন", fr: "Feu", zh: "火", ar: "نار", ur: "آگ" },
    { en: "Earth", bn: "পৃথিবী", fr: "Terre", zh: "地球", ar: "أرض", ur: "زمین" },
    { en: "Sun", bn: "সূর্য", fr: "Soleil", zh: "太阳", ar: "شمس", ur: "سورج" },
    { en: "Moon", bn: "চাঁদ", fr: "Lune", zh: "月亮", ar: "قمر", ur: "چاند" },
    { en: "Star", bn: "তারা", fr: "Étoile", zh: "星星", ar: "نجم", ur: "ستارہ" },
    { en: "Heart", bn: "হৃদয়", fr: "Cœur", zh: "心", ar: "قلب", ur: "دل" },
    { en: "Brain", bn: "مস্তিষ্ক", fr: "Cerveau", zh: "大脑", ar: "دماغ", ur: "دماغ" },
    { en: "Doctor", bn: "ডাক্তার", fr: "Médecin", zh: "医生", ar: "طبيب", ur: "ڈاکٹر" },
    { en: "Hospital", bn: "হাসপাতাল", fr: "Hôpital", zh: "医院", ar: "مستشفى", ur: "اسپتال" },
    { en: "Medicine", bn: "ওষুধ", fr: "Médicament", zh: "药", ar: "دواء", ur: "دوا" },
    { en: "Science", bn: "বিজ্ঞান", fr: "Science", zh: "科学", ar: "علوم", ur: "سائنس" },
    { en: "Language", bn: "ভাষা", fr: "Langue", zh: "语言", ar: "لغة", ur: "زبان" },
    { en: "Music", bn: "গান", fr: "Musique", zh: "音乐", ar: "موسيقى", ur: "موسیقی" },
    { en: "Movie", bn: "চলচ্চিত্র", fr: "Film", zh: "电影", ar: "فيلم", ur: "فلم" },
    { en: "Game", bn: "খেলা", fr: "Jeu", zh: "游戏", ar: "لعبة", ur: "کھیل" },
    { en: "Business", bn: "ব্যবসা", fr: "Entreprise", zh: "商业", ar: "عمل", ur: "کاروبار" },
    { en: "Money", bn: "টাকা", fr: "Argent", zh: "钱", ar: "مال", ur: "پیسہ" },
    { en: "Job", bn: "চাকরি", fr: "Emploi", zh: "工作", ar: "وظيفة", ur: "نوکری" },
    { en: "Office", bn: "কার্যালয়", fr: "Bureau", zh: "办公室", ar: "مكتب", ur: "دفتر" },
    { en: "Project", bn: "প্রকল্প", fr: "Projet", zh: "项目", ar: "مشروع", ur: "منصوبہ" },
    { en: "Team", bn: "দল", fr: "Équipe", zh: "团队", ar: "فريق", ur: "ٹیم" },
    { en: "Knowledge", bn: "জ্ঞান", fr: "Connaissance", zh: "知识", ar: "معرفة", ur: "علم" },
    { en: "Skill", bn: "দক্ষতা", fr: "Compétence", zh: "技能", ar: "مهارة", ur: "مہارت" },
    { en: "Success", bn: "সাফল্য", fr: "Succès", zh: "成功", ar: "نجاح", ur: "کامیابی" },
    { en: "Future", bn: "ভবিষ্যৎ", fr: "Avenir", zh: "未来", ar: "مستقبل", ur: "مستقبل" },

    // --- 50 PRONOUNS ---
    { en: "I", bn: "আমি", fr: "Je", zh: "我", ar: "أنا", ur: "میں" },
    { en: "Me", bn: "আমাকে", fr: "Moi", zh: "我", ar: "ني", ur: "مجهے" },
    { en: "My", bn: "আমার", fr: "Mon", zh: "我的", ar: "لي", ur: "میرا" },
    { en: "Mine", bn: "আমার নিজের", fr: "Le mien", zh: "我的", ar: "ملكي", ur: "میরা اپنا" },
    { en: "Myself", bn: "আমি নিজে", fr: "Moi-même", zh: "我自己", ar: "نفسي", ur: "میں خود" },
    { en: "You", bn: "তুমি", fr: "Tu", zh: "你", ar: "أنت", ur: "تم" },
    { en: "Your", bn: "তোমার", fr: "Ton", zh: "你的", ar: "ك", ur: "تمہارا" },
    { en: "Yours", bn: "তোমাদের", fr: "Le tien", zh: "你的", ar: "لك", ur: "تمہارا اپنا" },
    { en: "Yourself", bn: "তুমি নিজে", fr: "Toi-même", zh: "你自己", ar: "نفسك", ur: "تم خود" },
    { en: "He", bn: "সে (পুরুষ)", fr: "Il", zh: "他", ar: "هو", ur: "وہ" },
    { en: "Him", bn: "তাকে (পুরুষ)", fr: "Lui", zh: "他", ar: "ه", ur: "اسے" },
    { en: "His", bn: "তার (পুরুষ)", fr: "Son", zh: "他的", ar: "له", ur: "اس کا" },
    { en: "Himself", bn: "সে নিজে", fr: "Lui-même", zh: "他自己", ar: "نفسه", ur: "وہ خود" },
    { en: "She", bn: "সে (স্ত্রী)", fr: "Elle", zh: "她", ar: "هي", ur: "وہ" },
    { en: "Her", bn: "তাকে (স্ত্রী)", fr: "La / Elle", zh: "她", ar: "ها", ur: "اسে" },
    { en: "Hers", bn: "তার (স্ত্রী)", fr: "Le sien", zh: "她的", ar: "لها", ur: "اس کا" },
    { en: "Herself", bn: "সে নিজে (স্ত্রী)", fr: "Elle-même", zh: "她自己", ar: "نفسها", ur: "وہ خود" },
    { en: "It", bn: "এটি", fr: "Il / Elle", zh: "它", ar: "هذا", ur: "یہ" },
    { en: "Its", bn: "এটার", fr: "Son", zh: "它的", ar: "له", ur: "اس کا" },
    { en: "Itself", bn: "এটি নিজে", fr: "Lui-même", zh: "它自己", ar: "ذاته", ur: "یہ خود" },
    { en: "We", bn: "আমরা", fr: "Nous", zh: "我们", ar: "نحن", ur: "ہم" },
    { en: "Us", bn: "আমাদেরকে", fr: "Nous", zh: "我们", ar: "نا", ur: "ہمیں" },
    { en: "Our", bn: "আমাদের", fr: "Notre", zh: "我们的", ar: "لنا", ur: "ہمارا" },
    { en: "Ours", bn: "আমাদের নিজস্ব", fr: "Le nôtre", zh: "我们的", ar: "خاصتنا", ur: "ہمارا اپنا" },
    { en: "Ourselves", bn: "আমরা নিজেরা", fr: "Nous-mêmes", zh: "我们自己", ar: "أنفسنا", ur: "ہم خود" },
    { en: "They", bn: "তারা", fr: "Ils / Elles", zh: "他们", ar: "هم", ur: "وہ" },
    { en: "Them", bn: "তাদেরকে", fr: "Eux", zh: "他们", ar: "هم", ur: "انہیں" },
    { en: "Their", bn: "তাদের", fr: "Leur", zh: "他们的", ar: "لهم", ur: "ان کا" },
    { en: "Theirs", bn: "তাদের নিজস্ব", fr: "Le leur", zh: "他们的", ar: "ملکهم", ur: "ان کا اپنا" },
    { en: "Themselves", bn: "তারা নিজেরা", fr: "Eux-mêmes", zh: "他们自己", ar: "أنفسهم", ur: "وہ خود" },
    { en: "This", bn: "এটি / এই", fr: "Ce", zh: "这", ar: "هذا", ur: "یہ" },
    { en: "That", bn: "ঐটি / ওই", fr: "Cela", zh: "那", ar: "ذلك", ur: "وہ" },
    { en: "These", bn: "এইগুলো", fr: "Ces", zh: "这些", ar: "هؤلاء", ur: "یہ سب" },
    { en: "Those", bn: "ওইগুলো", fr: "Ces... là", zh: "那些", ar: "أولئك", ur: "وہ سب" },
    { en: "Someone", bn: "কেউ একজন", fr: "Quelqu'un", zh: "有人", ar: "شخص ما", ur: "کوئی ایک" },
    { en: "Anyone", bn: "যেকেউ", fr: "N'importe qui", zh: "任何人", ar: "أي شخص", ur: "کوئی بھی" },
    { en: "Everyone", bn: "প্রত্যেকে", fr: "Tout le monde", zh: "每个人", ar: "الجميع", ur: "ہر کوئی" },
    { en: "Nobody", bn: "কেউ না", fr: "Personne", zh: "没有人", ar: "لا أحد", ur: "کوئی نہیں" },
    { en: "Somebody", bn: "কেউ একজন", fr: "Quelqu'un", zh: "某人", ar: "شخص ما", ur: "کوئی" },
    { en: "Anybody", bn: "যেকেউ", fr: "Quiconque", zh: "任何人", ar: "أي أحد", ur: "کوئی بھی" },
    { en: "Everything", bn: "সবকিছু", fr: "Tout", zh: "一切", ar: "كل شيء", ur: "سب کچھ" },
    { en: "Something", bn: "কিছু একটা", fr: "Quelque chose", zh: "某事", ar: "شيء ما", ur: "کچھ" },
    { en: "Nothing", bn: "কিছুই না", fr: "Rien", zh: "没什么", ar: "لا شيء", ur: "کچھ نہیں" },
    { en: "Each", bn: "প্রতিটি", fr: "Chaque", zh: "每个", ar: "كل", ur: "ہر এক" },
    { en: "Either", bn: "যেকোনো একটি", fr: "Soit", zh: "任一", ar: "إما", ur: "یا کوئی ایک" },
    { en: "Neither", bn: "কোনোটিই না", fr: "Ni l'un ni l'autre", zh: "都不", ar: "ولا واحد", ur: "کوئی भी नहीं" },
    { en: "Who", bn: "কে", fr: "Qui", zh: "谁", ar: "من", ur: "کون" },
    { en: "Whom", bn: "কাকে", fr: "Qui", zh: "谁", ar: "من", ur: "کسے" },
    { en: "Which", bn: "কোনটি", fr: "Quel", zh: "哪个", ar: "أي", ur: "کون سا" },
    { en: "What", bn: "কী", fr: "Quoi", zh: "什么", ar: "ماذا", ur: "کیا" },

    // --- 50 ADJECTIVES ---
    { en: "Good", bn: "ভালো", fr: "Bon", zh: "好", ar: "جيد", ur: "اچھا" },
    { en: "Bad", bn: "খারাপ", fr: "Mauvais", zh: "坏", ar: "سيء", ur: "برا" },
    { en: "Beautiful", bn: "সুন্দর", fr: "Beau", zh: "美丽", ar: "جميل", ur: "خوبصورت" },
    { en: "Ugly", bn: "কুৎসিত", fr: "Laid", zh: "丑陋", ar: "قبيح", ur: "بدصورت" },
    { en: "Big", bn: "বড়", fr: "Grand", zh: "大", ar: "كبير", ur: "بڑا" },
    { en: "Small", bn: "ছোট", fr: "Petit", zh: "小", ar: "صغير", ur: "چھوٹا" },
    { en: "Tall", bn: "লম্বা", fr: "Grand", zh: "高", ar: "طويل", ur: "لمبا" },
    { en: "Short", bn: "খাটো", fr: "Court", zh: "矮", ar: "قصير", ur: "چھوٹا" },
    { en: "Long", bn: "দীর্ঘ", fr: "Long", zh: "长", ar: "طويل", ur: "لمبا" },
    { en: "Fast", bn: "দ্রুত", fr: "Rapide", zh: "快", ar: "سريع", ur: "تیز" },
    { en: "Slow", bn: "ধীর", fr: "Lent", zh: "慢", ar: "بطيء", ur: "دھیমা" },
    { en: "Happy", bn: "খুশি", fr: "Heureux", zh: "快乐", ar: "سعيد", ur: "خوش" },
    { en: "Sad", bn: "দুঃখিত", fr: "Triste", zh: "悲伤", ar: "حزين", ur: "اداس" },
    { en: "Rich", bn: "ধনী", fr: "Riche", zh: "富有", ar: "غني", ur: "امیر" },
    { en: "Poor", bn: "গরিব", fr: "Pauvre", zh: "贫穷", ar: "فقير", ur: "غریب" },
    { en: "Strong", bn: "শক্তিশালী", fr: "Fort", zh: "强壮", ar: "قوي", ur: "مضبوط" },
    { en: "Weak", bn: "দুর্বল", fr: "Faible", zh: "弱", ar: "ضعيف", ur: "کمزور" },
    { en: "Smart", bn: "চতুর", fr: "Intelligent", zh: "聪明", ar: "ذكي", ur: "ہوشیار" },
    { en: "Clever", bn: "চালাক", fr: "Futé", zh: "机灵", ar: "ماهر", ur: "چالاک" },
    { en: "Honest", bn: "সৎ", fr: "Honnête", zh: "诚实", ar: "صادق", ur: "ایماندار" },
    { en: "Brave", bn: "সাহসী", fr: "Courageux", zh: "勇敢", ar: "شجاع", ur: "بہادر" },
    { en: "Kind", bn: "দয়ালু", fr: "Gentil", zh: "善良", ar: "لطيف", ur: "مہربان" },
    { en: "Polite", bn: "নম্র", fr: "Poli", zh: "礼貌", ar: "مهذب", ur: "شائستہ" },
    { en: "Friendly", bn: "বন্ধুসুলভ", fr: "Amical", zh: "友好", ar: "ودود", ur: "دوستانہ" },
    { en: "Helpful", bn: "সহায়ক", fr: "Utile", zh: "乐于助人", ar: "مفيد", ur: "مددگار" },
    { en: "Hardworking", bn: "পরিশ্রমী", fr: "Trailleur", zh: "勤奋", ar: "مجتهد", ur: "محنتی" },
    { en: "Intelligent", bn: "বুদ্ধিমান", fr: "Intelligent", zh: "有才智", ar: "ذكي", ur: "ذہین" },
    { en: "Creative", bn: "সৃজনশীল", fr: "Créatif", zh: "创造性", ar: "مبدع", ur: "تخلیقی" },
    { en: "Modern", bn: "আধুনিক", fr: "Moderne", zh: "现代", ar: "حديث", ur: "جدید" },
    { en: "Ancient", bn: "প্রাচীন", fr: "Ancien", zh: "古代", ar: "قديم", ur: "قدیم" },
    { en: "Young", bn: "তরুণ", fr: "Jeune", zh: "年轻", ar: "شاب", ur: "جوان" },
    { en: "Old", bn: "পুরানো", fr: "Vieux", zh: "老", ar: "قديم", ur: "بوڑھا" },
    { en: "New", bn: "নতুন", fr: "Nouveau", zh: "新", ar: "جديد", ur: "نیا" },
    { en: "Clean", bn: "পরিষ্কার", fr: "Propre", zh: "干净", ar: "نظيف", ur: "صاف" },
    { en: "Dirty", bn: "নোংরা", fr: "Sale", zh: "脏", ar: "قذر", ur: "گندا" },
    { en: "Hot", bn: "গরম", fr: "Chaud", zh: "热", ar: "ساخن", ur: "گرم" },
    { en: "Cold", bn: "ঠান্ডা", fr: "Froid", zh: "冷", ar: "بارد", ur: "ٹھنڈا" },
    { en: "Warm", bn: "উষ্ণ", fr: "Chaud", zh: "温暖", ar: "دافئ", ur: "نیم گرم" },
    { en: "Cool", bn: "শীতল", fr: "Frais", zh: "凉快", ar: "بارد", ur: "ٹھنڈا" },
    { en: "Easy", bn: "সহজ", fr: "Facile", zh: "容易", ar: "سهل", ur: "آسان" },
    { en: "Difficult", bn: "কঠিন", fr: "Difficile", zh: "困难", ar: "صعب", ur: "مشکل" },
    { en: "Important", bn: "গুরুত্বপূর্ণ", fr: "Important", zh: "重要", ar: "مهم", ur: "اہم" },
    { en: "Famous", bn: "বিখ্যাত", fr: "Célèbre", zh: "著名", ar: "مشهور", ur: "مشہور" },
    { en: "Popular", bn: "জনপ্রিয়", fr: "Populaire", zh: "受欢迎", ar: "محبوب", ur: "مقبول" },
    { en: "Successful", bn: "সফল", fr: "Réussi", zh: "成功", ar: "ناجح", ur: "کامیاب" },
    { en: "Powerful", bn: "ক্ষমতাশালী", fr: "Puissant", zh: "强大", ar: "قوي", ur: "طاقتور" },
    { en: "Healthy", bn: "স্বাস্থ্যকর", fr: "Sain", zh: "健康", ar: "صحي", ur: "صحت مند" },
    { en: "Safe", bn: "নিরাপদ", fr: "Sûr", zh: "安全", ar: "آمن", ur: "محفوظ" },
    { en: "Dangerous", bn: "বিপজ্জনক", fr: "Dangereux", zh: "危险", ar: "خطير", ur: "خطرناک" },
    { en: "Amazing", bn: "অসাধারণ", fr: "Incroyable", zh: "惊人", ar: "مذهل", ur: "حیرت انگیز" },

    // --- 50 PREPOSITIONS ---
    { en: "In", bn: "ভেতরে", fr: "Dans", zh: "在...里", ar: "في", ur: "میں" },
    { en: "On", bn: "উপরে", fr: "Sur", zh: "在...上", ar: "على", ur: "پر" },
    { en: "At", bn: "প্রতি / স্থানে", fr: "À", zh: "在", ar: "في", ur: "پر" },
    { en: "By", bn: "দ্বারা", fr: "Par", zh: "通过", ar: "بواسطة", ur: "ذریعے" },
    { en: "With", bn: "সাথে", fr: "Avec", zh: "随着", ar: "مع", ur: "ساتھ" },
    { en: "Without", bn: "ব্যতীত", fr: "Sans", zh: "没有", ar: "بدون", ur: "بغیر" },
    { en: "Under", bn: "নিচে", fr: "Sous", zh: "在... নিচে", ar: "تحت", ur: "نیچے" },
    { en: "Over", bn: "ওপরে", fr: "Sur", zh: "超过", ar: "فوق", ur: "اوپر" },
    { en: "Above", bn: "উপরে (স্পর্শ ছাড়া)", fr: "Au-dessus", zh: "上面", ar: "فوق", ur: "اوپر" },
    { en: "Below", bn: "নিচে", fr: "Au-dessous", zh: "下方", ar: "أدنى", ur: "نیچے" },
    { en: "Between", bn: "দুজনের মধ্যে", fr: "Entre", zh: "之间", ar: "بين", ur: "درمیان" },
    { en: "Among", bn: "সবার মধ্যে", fr: "Parmi", zh: "当中", ar: "بين", ur: "درمیان میں" },
    { en: "Behind", bn: "পেছনে", fr: "Derrière", zh: "背后", ar: "خلف", ur: "پیچھے" },
    { en: "In front of", bn: "সামনে", fr: "Devant", zh: "前面", ar: "أمام", ur: "سامنے" },
    { en: "Near", bn: "কাছে", fr: "Près de", zh: "附近", ar: "قرب", ur: "قریب" },
    { en: "Beside", bn: "পাশে", fr: "À côté de", zh: "旁边", ar: "بجانب", ur: "پاس" },
    { en: "Around", bn: "চারপাশে", fr: "Autour", zh: "周围", ar: "حول", ur: "ارد گرد" },
    { en: "Through", bn: "মধ্য দিয়ে", fr: "À travers", zh: "通过", ar: "خلال", ur: "کے ذریعے" },
    { en: "Across", bn: "আড়াআড়ি", fr: "À travers", zh: "穿过", ar: "عبر", ur: "آر پار" },
    { en: "Along", bn: "বরাবর", fr: "Le long de", zh: "沿着", ar: "على طول", ur: "ساتھ ساتھ" },
    { en: "Into", bn: "ভেতরের দিকে", fr: "Dans", zh: "进入", ar: "إلى داخل", ur: "میں" },
    { en: "Onto", bn: "উপরের দিকে", fr: "Sur", zh: "到... 上面", ar: "على", ur: "پر" },
    { en: "Out of", bn: "বাইরে", fr: "Hors de", zh: "出于", ar: "خارج من", ur: "باہر" },
    { en: "From", bn: "হতে / থেকে", fr: "De", zh: "来自", ar: "من", ur: "سے" },
    { en: "To", bn: "প্রতি / কাছে", fr: "À", zh: "到", ar: "إلى", ur: "کو" },
    { en: "Toward", bn: "দিকের দিকে", fr: "Vers", zh: "走向", ar: "نحو", ur: "کی طرف" },
    { en: "Against", bn: "বিরুদ্ধে", fr: "Contre", zh: "反对", ar: "ضد", ur: "خلاف" },
    { en: "During", bn: "সময়ে", fr: "Pendant", zh: "期间", ar: "خلال", ur: "دوران" },
    { en: "Before", bn: "পূর্বে", fr: "Avant", zh: "ก่อน", ar: "قبل", ur: "پہلے" },
    { en: "After", bn: "পরে", fr: "Après", zh: "后", ar: "بعد", ur: "بعد" },
    { en: "Since", bn: "থেকে", fr: "Depuis", zh: "自从", ar: "منذ", ur: "سے" },
    { en: "Until", bn: "পর্যন্ত", fr: "Jusqu'à", zh: "直到", ar: "حتى", ur: "تک" },
    { en: "For", bn: "জন্য", fr: "Pour", zh: "for", ar: "من أجل", ur: "کے لیے" },
    { en: "About", bn: "সম্পর্কে", fr: "Environ", zh: "关于", ar: "حول", ur: "بارے میں" },
    { en: "Like", bn: "মতো", fr: "Comme", zh: "像", ar: "مثل", ur: "طرح" },
    { en: "Unlike", bn: "ভিন্ন", fr: "Contrairement à", zh: "不像", ar: "على عكس", ur: "برعکس" },
    { en: "Despite", bn: "সত্ত্বেও", fr: "Malgré", zh: "尽管", ar: "بالرغم من", ur: "کے باوجود" },
    { en: "Except", bn: "ব্যতীত", fr: "Sauf", zh: "除了", ar: "باستثناء", ur: "علاوہ" },
    { en: "Regarding", bn: "সম্পর্কিত", fr: "Concernant", zh: "关于", ar: "بشأن", ur: "سلسلے میں" },
    { en: "Concerning", bn: "সম্পর্কে", fr: "Concernant", zh: "至于", ar: "فيما يتعلق", ur: "متعلقہ" },
    { en: "Beneath", bn: "নিচে", fr: "Sous", zh: "在...之下", ar: "تحت", ur: "نیچے" },
    { en: "Beyond", bn: "বাইরে", fr: "Au-delà de", zh: "超出", ar: "وراء", ur: "باہر" },
    { en: "Inside", bn: "অভ্যন্তরে", fr: "À l'intérieur", zh: "里面", ar: "داخل", ur: "اندر" },
    { en: "Outside", bn: "বাইরে", fr: "À l'extérieur", zh: "外面", ar: "خارج", ur: "باہر" },
    { en: "Past", bn: "অতীত", fr: "Passé", zh: "过去", ar: "ماضي", ur: "ماضی" },
    { en: "Within", bn: "মধ্যে", fr: "Dans", zh: "মধ্যে", ar: "في حدود", ur: "اندر اندر" },
    { en: "Upon", bn: "উপরে", fr: "Sur", zh: "根据", ar: "بناء على", ur: "پر" },
    { en: "Off", bn: "দূরে / বন্ধ", fr: "De", zh: "关", ar: "بعيداً عن", ur: "دور" },
    { en: "Amid", bn: "মধ্যে", fr: "Au milieu de", zh: "মধ্যে", ar: "وسط", ur: "درمیان" },
    { en: "Opposite", bn: "বিপরীত", fr: "En face de", zh: "对面", ar: "مقابل", ur: "مخالف" }
    
    
];
// =================================================================
// NEW EXCLUSIVE OFFLINE SEARCH DATA (TOTAL 200 WORDS)
// =================================================================
const offlineSearchData = [
    // --- 50 NOUNS ---
   
    
];

// =================================================================
// 4. DICTIONARY HYBRID SEARCH ENGINE WITH HISTORY PRESERVATION
// =================================================================
async function triggerDirectSearch(word) {
    if (!word) return;
    switchScreen('dictScreen');
    document.getElementById('wordTitle').innerText = "Searching...";
    
    // 🕘 ৫. সার্চ হিস্ট্রি সংরক্ষণ ইঞ্জিন
    let history = JSON.parse(localStorage.getItem("history")) || [];
    history.unshift(word);
    history = [...new Set(history)]; // ডুপ্লিকেট রিমুভ
    localStorage.setItem("history", JSON.stringify(history.slice(0, 50)));

    if (offlineDictionary[word]) { 
        renderWordData(offlineDictionary[word]); 
        updateHeartIcon(offlineDictionary[word].word);
        return; 
    }
    try {
        let res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
        let data = await res.json();
        let apiData = {
            word: data[0].word, phonetic: data[0].phonetic || '', pos: data[0].meanings[0].partOfSpeech,
            definition: data[0].meanings[0].definitions[0].definition, example: data[0].meanings[0].definitions[0].example || 'No formal example found.',
            synonyms: data[0].meanings[0].synonyms.slice(0, 3)
        };
        if (apiData.synonyms.length === 0) apiData.synonyms = ['universal', 'general'];
        renderWordData(apiData);
        updateHeartIcon(apiData.word);
    } catch(err) {
        document.getElementById('wordTitle').innerText = "Not Found";
        document.getElementById('wordDefinition').innerText = "Word not found in local or online list.";
    }
}

function renderWordData(data) {
    document.getElementById('wordTitle').innerText = data.word;
    document.getElementById('wordPhonetic').innerText = data.phonetic;
    document.getElementById('wordPos').innerText = data.pos;
    document.getElementById('wordDefinition').innerText = data.definition;
    document.getElementById('wordExample').innerText = `"${data.example}"`;
    let synsContainer = document.getElementById('wordSyns');
    synsContainer.innerHTML = '';
    data.synonyms.forEach(s => { synsContainer.innerHTML += `<span class="tag">${s}</span>`; });
}

// =================================================================
// 5. PRONUNCIATION AUDIO ENGINE
// =================================================================
function playAccentAudio(accent) {
    let currentWord = document.getElementById('wordTitle').innerText;
    if (currentWord === "Searching..." || currentWord === "Not Found") return;
    let voice = new SpeechSynthesisUtterance(currentWord.split(' ')[0]);
    voice.lang = accent === 'uk' ? 'en-GB' : 'en-US';
    window.speechSynthesis.speak(voice);
}

// =================================================================
// 6. DIRECT GOOGLE TRANSLATION ENGINE WITH MULTI-MODAL SPEECH
// =================================================================
async function performTranslation() {
    let txt = document.getElementById('transInput').value.trim();
    let out = document.getElementById('transOutput');
    if (!txt) return;
    out.innerText = "Translating text...";
    try {
        let res = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=${selectedFrom.code}&tl=${selectedTo.code}&dt=t&q=${encodeURIComponent(txt)}`);
        let data = await res.json();
        let translatedText = "";
        data[0].forEach(sentence => { if (sentence[0]) translatedText += sentence[0]; });
        out.innerText = translatedText;
        out.classList.remove('placeholder-text');
    } catch (e) { out.innerText = "Error completing live cloud translation."; }
}

// 🔊 ২. ট্রান্সলেটরের জন্য ভয়েস ইনপুট ফাংশন
function startTranslateVoice() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
        alert("Voice Input Not Supported in this Browser.");
        return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = selectedFrom.code || "en-US";
    recognition.start();

    recognition.onresult = function(e) {
        document.getElementById("transInput").value = e.results[0][0].transcript;
        performTranslation();
    };
}

// 🔈 ৩. ট্রান্সলেশন অডিও আউটপুট স্পিকার (Listen Function)
function speakTranslation() {
    const text = document.getElementById("transOutput").innerText;
    if (!text || text === "Translation output will appear here...") return;

    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = selectedTo.code || "bn-BD";
    window.speechSynthesis.speak(speech);
}

// =================================================================
// 7. LIVE FREE AI ASSISTANT
// =================================================================
async function sendAiMessage() {
    let inp = document.getElementById('aiInput');
    let msg = inp.value.trim();
    if (!msg) return;
    let container = document.getElementById('chatContainer');
    container.innerHTML += `<div class="chat-bubble user">${msg}</div>`;
    inp.value = '';
    container.scrollTop = container.scrollHeight;
    let botBubble = document.createElement('div');
    botBubble.className = "chat-bubble bot";
    botBubble.innerText = "AI is thinking...";
    container.appendChild(botBubble);
    try {
        let res = await fetch(`https://text.pollinations.ai/${encodeURIComponent(msg)}`);
        let aiText = await res.text();
        botBubble.innerText = aiText;
    } catch (e) { botBubble.innerText = "🤖 AI Engine Error."; }
    container.scrollTop = container.scrollHeight;
}

// =================================================================
// 8. DYNAMIC UNIVERSAL QUIZ ENGINE WITH STREAK & LOCAL STORAGE
// =================================================================
let totalQuiz = 0;
let correctQuiz = 0;
let streak = Number(localStorage.getItem("streak")) || 0;

function checkQuizAnswer(btn, isCorrect) {
    totalQuiz++;
    if (isCorrect) {
        correctQuiz++;
        streak++;
        btn.classList.add('correct-ans');
    } else {
        streak = 0; // ভুল উত্তর দিলে স্ট্রিক রিসেট হয়ে যাবে
        btn.classList.add('wrong-ans');
    }
    
    localStorage.setItem("streak", streak);
    document.getElementById("quizScore").innerText = `Score: ${correctQuiz}/${totalQuiz} 🔥 ${streak}`;
    document.getElementById('nextQuizBtn').removeAttribute('disabled');
}

function autoReformQuiz() {
    document.getElementById('nextQuizBtn').removeAttribute('disabled');
    generateNextQuiz();
}

function generateNextQuiz() {
    let fromCode = selectedQuizFrom.code;
    let toCode = selectedQuizTo.code;

    let validPool = glossaryData.filter(item => item[fromCode] && item[toCode]);

    if (validPool.length < 4) {
        fromCode = 'en'; 
        toCode = 'bn';
        validPool = glossaryData;
    }

    let correctItem = validPool[Math.floor(Math.random() * validPool.length)];
    let questionText = `What is the meaning of "${correctItem[fromCode]}" in ${selectedQuizTo.name}?`;
    
    if (selectedQuizTo.code === 'bn') {
        questionText = `"${correctItem[fromCode]}" शब्दটির সঠিক অর্থ বা অনুবাদ কোনটি?`;
    }

    document.getElementById('quizQuestion').innerText = questionText;

    let options = [correctItem[toCode]];
    let wrongPool = validPool.filter(item => item[toCode] !== correctItem[toCode]);
    
    wrongPool.sort(() => 0.5 - Math.random());
    for(let i = 0; i < 3; i++) {
        if(wrongPool[i]) options.push(wrongPool[i][toCode]);
    }

    options.sort(() => 0.5 - Math.random());
    let correctIndex = options.indexOf(correctItem[toCode]);

    let card = document.getElementById('quizScreen');
    let ops = card.querySelectorAll('.option-btn');
    ops.forEach((btn, index) => {
        btn.className = "option-btn";
        btn.style.display = 'block';
        btn.innerText = options[index];
        btn.onclick = () => checkQuizAnswer(btn, index === correctIndex);
    });

    document.getElementById('nextQuizBtn').setAttribute('disabled', 'true');
}

function resetQuizScore() {
    totalQuiz = 0;
    correctQuiz = 0;
    streak = 0;
    localStorage.setItem("streak", 0);
    document.getElementById("quizScore").innerText = `Score: 0/0 🔥 0`;
    autoReformQuiz();
}

// =================================================================
// 9. SPEECH RECOGNITION (🎤 ১. প্রধান হেডার ভয়েস সার্চ ইঞ্জিন)
// =================================================================
function startVoiceSearch() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        alert("Voice Search Not Supported in this browser!");
        return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = selectedFrom.code || "en-US";
    recognition.start();

    recognition.onresult = function(e) {
        const text = e.results[0][0].transcript;
        document.getElementById("mainSearchInput").value = text;
        triggerDirectSearch(text.toLowerCase());
    };
}

// =================================================================
// 10. FAVORITE WORDS DATA REPOSITORY (⭐ ৪. সেভ ও টগল ইঞ্জিন)
// =================================================================
function toggleFavorite() {
    const word = document.getElementById("wordTitle").innerText;
    if(word === "Searching..." || word === "Not Found") return;

    let favs = JSON.parse(localStorage.getItem("favorites")) || [];

    if (favs.includes(word)) {
        favs = favs.filter(w => w !== word);
        alert(`${word} removed from Favorites.`);
    } else {
        favs.push(word);
        alert(`${word} added to Favorites.`);
    }

    localStorage.setItem("favorites", JSON.stringify(favs));
    updateHeartIcon(word);
}

function updateHeartIcon(word) {
    let favs = JSON.parse(localStorage.getItem("favorites")) || [];
    let icon = document.getElementById('heartIcon');
    if(!icon) return;
    
    if (favs.includes(word)) {
        icon.className = "fa-solid fa-heart";
        icon.style.color = "#ef4444";
    } else {
        icon.className = "fa-regular fa-heart";
        icon.style.color = "inherit";
    }
}

// =================================================================
// 11. DARK MODE TOGGLE INTERACTION (🌙 ৬. থিমিং লজিক)
// =================================================================
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    localStorage.setItem("themeMode", isDark ? "dark" : "light");
}

function applyPersistedTheme() {
    const currentTheme = localStorage.getItem("themeMode");
    if (currentTheme === "dark") {
        document.body.classList.add("dark-mode");
    }
}

// =================================================================
// 12. REAL TIME WORD OF THE DAY ENGINE (📅 ৭. ক্যালেন্ডার ট্র্যাকার)
// =================================================================
const dailyWords = [
    { w: "Serendipity", d: "The occurrence and development of events by chance in a happy or beneficial way." },
    { w: "Ephemeral", d: "Lasting for a very short time; transient." },
    { w: "Eloquent", d: "Fluent or persuasive in speaking or writing." },
    { w: "Resilience", d: "The capacity to recover quickly from difficulties; toughness." },
    { w: "Harmony", d: "The state of being in agreement or concord." },
    { w: "Integrity", d: "The quality of being honest and having strong moral principles." },
    { w: "Curiosity", d: "A strong desire to know or learn something." }
];

function loadWordOfDay(){
    const day = new Date().getDate();
    const item = dailyWords[day % dailyWords.length];

    const targetH4 = document.querySelector("#dailyWordTitle");
    const targetP = document.querySelector("#dailyWordDef");
    
    if(targetH4 && targetP) {
        targetH4.innerText = item.w;
        targetP.innerText = item.d;
    }
}

// =================================================================
// 13. APP CONTROLLERS & INITIALIZATION
// =================================================================
function openMenuModal() { document.getElementById('menuModal').classList.remove('hidden'); }
function closeMenuModal() { document.getElementById('menuModal').classList.add('hidden'); }
function triggerCameraOCR() { alert("📸 Accessing phone camera scanner..."); }

// অন-লোড ইনিশিয়ালাইজারস
window.addEventListener('DOMContentLoaded', () => {
    loadWordOfDay();
    applyPersistedTheme();
    
    // স্কোরবোর্ড ইনিশিয়াল রেন্ডারিং
    document.getElementById("quizScore").innerText = `Score: 0/0 🔥 ${streak}`;
    
    const mainSearchInput = document.getElementById('mainSearchInput');
    if(mainSearchInput) {
        mainSearchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                let word = mainSearchInput.value.trim().toLowerCase();
                if (word) triggerDirectSearch(word);
            }
        });
    }

    // Word of the day কার্ডে ক্লিক করলে ডিরেক্ট সার্চ হবে
    const dailyWordCard = document.getElementById('dailyWordCard');
    if(dailyWordCard) {
        dailyWordCard.onclick = () => {
            const word = document.getElementById('dailyWordTitle').innerText.toLowerCase();
            triggerDirectSearch(word);
        };
    }
});
// =================================================================
// AI-STYLE MULTI-LANGUAGE OFFLINE SEARCH FUNCTION
// =================================================================
function filterOfflineSearch() {
    const searchInput = document.getElementById('offlineSearchInput').value.trim().toLowerCase();
    const resultsContainer = document.getElementById('offlineSearchResults');
    const targetLang = document.getElementById('offlineToLang').value; // ইউজার কোন ভাষা সিলেক্ট করল (bn, fr, es ইত্যাদি)
    
    // সিলেক্টেড ভাষার পুরো নাম দেখানোর অবজেক্ট
    const langNames = {
        bn: "Bengali",
        fr: "French",
        es: "Spanish",
        de: "German",
        zh: "Chinese",
        ar: "Arabic"
    };

    // ইনপুট খালি থাকলে ডিফল্ট গাইড মেসেজ
    if (searchInput === "") {
        resultsContainer.innerHTML = `
            <div class="chat-bubble bot" style="max-width: 100%; width: 100%;">
                Type a word to see its <b>${langNames[targetLang]}</b> translation instantly!
            </div>`;
        return;
    }

    // glossaryData থেকে সার্চ করা শব্দটি ফিল্টার করা
   const filtered = glossaryData.filter(item => 
    item.en.toLowerCase() === searchInput || 
    (item.bn && item.bn === searchInput)
);
    // শব্দ খুঁজে না পাওয়া গেলে মেসেজ
    if (filtered.length === 0) {
        resultsContainer.innerHTML = `
            <div style="background: #fef3c7; color: #b45309; padding: 12px; border-radius: 8px; text-align: center; font-size: 14px; width: 100%;">
                <i class="fa-solid fa-triangle-exclamation"></i> No offline matches found for your current search.
            </div>`;
        return;
    }

    // স্ক্রিন কন্টেইনার ক্লিয়ার করে রেজাল্ট বসানো
    resultsContainer.innerHTML = "";
    filtered.forEach(item => {
        const resultCard = document.createElement('div');
        resultCard.className = "chat-bubble bot";
        resultCard.style.cssText = "max-width: 100%; width: 100%; background: #f1f5f9; color: #1e293b; padding: 15px; border-radius: 12px; margin-bottom: 8px; text-align: left; box-shadow: 0 2px 4px rgba(0,0,0,0.05);";
        
        // ডাইনামিকালি সিলেক্ট করা অনুবাদের ডেটা নেওয়া
        const translation = item[targetLang] || "Translation not available";

        resultCard.innerHTML = `
            <div style="font-size: 12px; color: #64748b; text-transform: uppercase; font-weight: 700; letter-spacing: 0.5px;">Main Word</div>
            <strong style="color: var(--primary); font-size: 22px; display: block; margin-bottom: 5px;">${item.en}</strong>
            <div style="border-top: 1px dashed #cbd5e1; margin: 8px 0;"></div>
            <div style="font-size: 12px; color: #64748b; font-weight: 700;">${langNames[targetLang]} Translation</div>
            <p style="margin: 3px 0; font-size: 18px; color: #0f172a; font-weight: 600;">${translation}</p>
        `;
        resultsContainer.appendChild(resultCard);
    });
}
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then((reg) => console.log('Service Worker Registered Successfully!'))
            .catch((err) => console.error('Service Worker Registration Failed:', err));
    });
}