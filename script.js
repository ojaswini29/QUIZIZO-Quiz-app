(function(){

  const CATEGORIES = [
    { key: "indian politics", label: "indian politics", badge: "IN" },
    { key: "Current-Affairs", label: "Current-Affairs", badge: "CA" },
    { key: "Technology", label: "Technology", badge: "TC" },
    { key: "Science ", label: "Science", badge: "SC" },
    { key: "History", label: "History", badge: "HI" },
    { key: "Sports", label: "Sports", badge: "SP" }
  ];

  const QUESTION_BANK = {
    "indian politics": {
      easy: [
        { q: "Who is the constitutional head of the Government of India?", options: ["Prime Minister","President","Chief Justice of India","Vice President"], answer: 1 },
        { q: "How many houses are there in the Parliament of India?", options: ["One","Two","Three","Four"], answer: 1 },
        { q: "Which part of the Indian Constitution contains the Fundamental Rights?", options: ["Part I","Part II","Part III","Part IV"], answer: 2 },
        { q: "What is the minimum voting age in India?", options: ["18 years","21 years","16 years","25 years"], answer: 0 },
        { q: "Which house of Parliament is directly elected by the people?", options: ["Rajya Sabha","Lok Sabha","Legislative Council","Vidhan Parishad"], answer: 1 },
        { q: "Who is known as the 'Father of the Indian Constitution'?", options: ["Jawaharlal Nehru","B. R. Ambedkar","Sardar Patel","Rajendra Prasad"], answer: 1 },
        { q: "Which is the highest law of India?", options: ["Indian Penal Code","Constitution of India","Parliamentary Act","Supreme Court Judgment"], answer: 1 },
        { q: "How often are General Elections to the Lok Sabha normally held?", options: ["Every 4 years","Every 5 years","Every 6 years","Every 7 years"], answer: 1 },
        { q: "Which national symbol represents the Government of India?", options: ["Lotus","Lion Capital of Ashoka","Peacock","Tiger"], answer: 1 },
        { q: "Who appoints the Prime Minister of India?", options: ["Chief Justice of India","President","Lok Sabha Speaker","Vice President"], answer: 1 }
      ],
      medium: [
        { q: "Which constitutional body conducts elections in India?", options: ["Finance Commission","Election Commission of India","Union Public Service Commission","NITI Aayog"], answer: 1 },
        { q: "Who appoints the Governor of an Indian state?", options: ["Prime Minister","Chief Minister","President of India","Chief Justice of India"], answer: 2 },
        { q: "Which Article of the Indian Constitution provides for Constitutional Remedies?", options: ["Article 19","Article 21","Article 32","Article 44"], answer: 2 },
        { q: "Who presides over the joint sitting of both Houses of Parliament?", options: ["President","Vice President","Speaker of the Lok Sabha","Chief Justice of India"], answer: 2 },
        { q: "Which schedule of the Constitution lists the recognized official languages of India?", options: ["Seventh Schedule","Eighth Schedule","Ninth Schedule","Tenth Schedule"], answer: 1 },
        { q: "Who is the ex-officio Chairman of the Rajya Sabha?", options: ["President","Prime Minister","Vice President","Speaker of Lok Sabha"], answer: 2 },
        { q: "Which Article defines India as a 'Union of States'?", options: ["Article 1","Article 2","Article 14","Article 50"], answer: 0 },
        { q: "Who administers the oath of office to the President of India?", options: ["Prime Minister","Vice President","Chief Justice of India","Lok Sabha Speaker"], answer: 2 },
        { q: "Which amendment lowered the voting age from 21 to 18 years?", options: ["42nd Amendment","44th Amendment","61st Amendment","73rd Amendment"], answer: 2 },
        { q: "Which constitutional office prepares and presents the Union Budget in Parliament?", options: ["President","Finance Minister","Prime Minister","Comptroller and Auditor General"], answer: 1 }
      ],
      hard: [
        { q: "The Directive Principles of State Policy are inspired by the Constitution of which country?", options: ["United States","Canada","Ireland","Australia"], answer: 2 },
        { q: "Which Article of the Constitution deals with the proclamation of National Emergency?", options: ["Article 352","Article 356","Article 360","Article 370"], answer: 0 },
        { q: "Which Schedule of the Indian Constitution contains the Anti-Defection Law?", options: ["Eighth Schedule","Ninth Schedule","Tenth Schedule","Eleventh Schedule"], answer: 2 },
        { q: "Who has the authority to remove the Vice President of India from office?", options: ["President","Supreme Court","Parliament","Prime Minister"], answer: 2 },
        { q: "Which constitutional amendment added the words 'Socialist' and 'Secular' to the Preamble?", options: ["24th Amendment","42nd Amendment","44th Amendment","52nd Amendment"], answer: 1 },
        { q: "Which Article provides for President's Rule in a state?", options: ["Article 352","Article 356","Article 360","Article 365"], answer: 1 },
        { q: "The Finance Commission of India is constituted under which Article?", options: ["Article 280","Article 324","Article 356","Article 368"], answer: 0 },
        { q: "Which case established the doctrine of the Basic Structure of the Constitution?", options: ["Golaknath v. State of Punjab","Kesavananda Bharati v. State of Kerala","Minerva Mills v. Union of India","S. R. Bommai v. Union of India"], answer: 1 },
        { q: "Which constitutional amendment introduced the Panchayati Raj system as a constitutional institution?", options: ["52nd Amendment","61st Amendment","73rd Amendment","74th Amendment"], answer: 2 },
        { q: "Which Article empowers Parliament to amend the Constitution?", options: ["Article 356","Article 368","Article 370","Article 324"], answer: 1 }
      ]
    },
    "Current-Affairs": {
      easy: [
  { q: "Which country hosted the 2024 Summer Olympics?", options: ["Japan","France","Australia","United States"], answer: 1 },
  { q: "Who won the ICC Men's T20 World Cup 2024?", options: ["Australia","India","England","South Africa"], answer: 1 },
  { q: "Which Indian chess player won the Candidates Tournament 2024?", options: ["R. Praggnanandhaa","D. Gukesh","Viswanathan Anand","Arjun Erigaisi"], answer: 1 },
  { q: "Which city hosted the G20 Summit in India in 2023?", options: ["Mumbai","New Delhi","Bengaluru","Hyderabad"], answer: 1 },
  { q: "Which space agency launched the Aditya-L1 mission?", options: ["NASA","ESA","ISRO","JAXA"], answer: 2 },
  { q: "Which Indian mission successfully landed near the Moon's south pole in 2023?", options: ["Chandrayaan-2","Mangalyaan","Chandrayaan-3","Aditya-L1"], answer: 2 },
  { q: "Who became the Prime Minister of India for a third consecutive term in 2024?", options: ["Narendra Modi","Rahul Gandhi","Amit Shah","Yogi Adityanath"], answer: 0 },
  { q: "Which country won the UEFA Euro 2024 football championship?", options: ["England","Spain","France","Germany"], answer: 1 },
  { q: "Which Indian city is known as the headquarters of ISRO?", options: ["Chennai","Hyderabad","Bengaluru","Pune"], answer: 2 },
  { q: "Which organization conducts the Civil Services Examination in India?", options: ["SSC","UPSC","NTA","IBPS"], answer: 1 }
],
medium: [
  { q: "Which country became the newest member of NATO in 2024?", options: ["Ukraine","Sweden","Finland","Austria"], answer: 1 },
  { q: "Who won the ICC Men's T20 World Cup 2024 Player of the Tournament award?", options: ["Virat Kohli","Jasprit Bumrah","Rohit Sharma","Hardik Pandya"], answer: 1 },
  { q: "Who was elected as the Speaker of the 18th Lok Sabha in 2024?", options: ["Om Birla","Rajnath Singh","Jagdeep Dhankhar","Piyush Goyal"], answer: 0 },
  { q: "Which Indian state was severely affected by Cyclone Remal in 2024?", options: ["Kerala","West Bengal","Tamil Nadu","Gujarat"], answer: 1 },
  { q: "Which Indian company became the world's most valuable company by market capitalization for a brief period in 2024?", options: ["Infosys","Reliance Industries","Tata Consultancy Services","NVIDIA"], answer: 3 },
  { q: "Which Grand Slam tournament did Carlos Alcaraz win in 2024?", options: ["Australian Open","French Open","US Open","None"], answer: 1 },
  { q: "Who won the 2024 Women's Premier League (WPL) title?", options: ["Mumbai Indians","Royal Challengers Bengaluru","Delhi Capitals","UP Warriorz"], answer: 1 },
  { q: "Which spacecraft carried astronauts back to the Moon under NASA's Artemis program?", options: ["Orion","Dragon","Starliner","Soyuz"], answer: 0 },
  { q: "Which nation hosted the COP29 climate conference in 2024?", options: ["Brazil","Azerbaijan","UAE","Egypt"], answer: 1 },
  { q: "Which Indian athlete won a silver medal in javelin at the Paris Olympics 2024?", options: ["Neeraj Chopra","Kishore Jena","Murali Sreeshankar","Avinash Sable"], answer: 0 }
],
hard: [
  { q: "Which Indian became the youngest-ever World Chess Championship challenger after winning the 2024 Candidates Tournament?", options: ["R. Praggnanandhaa","Arjun Erigaisi","D. Gukesh","Vidit Gujrathi"], answer: 2 },
  { q: "Which spacecraft performed the first commercial crewed mission to orbit Earth over the poles in 2024?", options: ["Dragon","Starliner","Orion","Soyuz MS"], answer: 0 },
  { q: "Which country officially joined BRICS as a new member in 2024?", options: ["Argentina","Ethiopia","Mexico","Pakistan"], answer: 1 },
  { q: "Who was awarded the 2024 Nobel Peace Prize?", options: ["Nihon Hidankyo","UNICEF","World Food Programme","António Guterres"], answer: 0 },
  { q: "Which country won the ICC Women's T20 World Cup 2024?", options: ["India","Australia","New Zealand","South Africa"], answer: 2 },
  { q: "Which mission marked ISRO's first solar observatory placed at the L1 point?", options: ["Chandrayaan-3","Aditya-L1","Mangalyaan","AstroSat"], answer: 1 },
  { q: "Which Indian state became the first to implement the Uniform Civil Code in 2024?", options: ["Goa","Uttarakhand","Gujarat","Uttar Pradesh"], answer: 1 },
  { q: "Who won the 2024 Formula One Drivers' World Championship?", options: ["Lewis Hamilton","Lando Norris","Charles Leclerc","Max Verstappen"], answer: 3 },
  { q: "Which organization released the 'World Economic Outlook' report?", options: ["World Bank","IMF","OECD","WTO"], answer: 1 },
  { q: "Which city hosted the World Audio Visual & Entertainment Summit (WAVES) announced by the Government of India for 2025?", options: ["Mumbai","New Delhi","Hyderabad","Bengaluru"], answer: 0 }
]
    },
    "Technology": {
      easy: [
  { q: "What does CPU stand for?", options: ["Central Processing Unit","Computer Power Unit","Central Program Utility","Control Processing Unit"], answer: 0 },
  { q: "Which company developed the Android operating system?", options: ["Apple","Google","Microsoft","Samsung"], answer: 1 },
  { q: "Which device is primarily used to connect a computer to the internet?", options: ["Scanner","Router","Printer","Projector"], answer: 1 },
  { q: "What does Wi-Fi primarily allow you to do?", options: ["Print documents","Connect to the internet wirelessly","Charge devices","Store files"], answer: 1 },
  { q: "Which company manufactures the iPhone?", options: ["Samsung","Google","Apple","Xiaomi"], answer: 2 },
  { q: "Which of these is a web browser?", options: ["Windows","Chrome","Linux","Excel"], answer: 1 },
  { q: "What does USB stand for?", options: ["Universal Serial Bus","United System Board","Universal System Bridge","User Storage Base"], answer: 0 },
  { q: "Which storage device typically has the fastest read and write speeds?", options: ["Hard Disk Drive (HDD)","CD-ROM","Solid State Drive (SSD)","DVD"], answer: 2 },
  { q: "Which company created the Windows operating system?", options: ["Google","Microsoft","IBM","Intel"], answer: 1 },
  { q: "What is the full form of AI?", options: ["Automated Intelligence","Artificial Intelligence","Advanced Internet","Artificial Internet"], answer: 1 }
],
medium: [
  { q: "Which programming language is primarily used for developing Android applications?", options: ["Swift","Kotlin","Ruby","PHP"], answer: 1 },
  { q: "What does HTTPS provide compared to HTTP?", options: ["Faster downloads","Encrypted communication","More storage","Offline access"], answer: 1 },
  { q: "Which company developed the ChatGPT AI assistant?", options: ["Google","Microsoft","OpenAI","Meta"], answer: 2 },
  { q: "Which cloud computing model provides virtual machines and storage over the internet?", options: ["SaaS","PaaS","IaaS","DaaS"], answer: 2 },
  { q: "Which technology is used to verify identity using fingerprints or facial recognition?", options: ["Blockchain","Biometrics","Virtualization","Compression"], answer: 1 },
  { q: "Which protocol is commonly used to transfer web pages over the internet?", options: ["FTP","SMTP","HTTP","SSH"], answer: 2 },
  { q: "Which company designs the Ryzen series of processors?", options: ["Intel","AMD","Qualcomm","NVIDIA"], answer: 1 },
  { q: "What is the primary purpose of a firewall?", options: ["Increase internet speed","Protect a network from unauthorized access","Store files","Cool the computer"], answer: 1 },
  { q: "Which file format is commonly used for portable documents?", options: ["DOCX","PDF","TXT","CSV"], answer: 1 },
  { q: "Which technology is commonly used for contactless payments?", options: ["NFC","VGA","HDMI","USB"], answer: 0 }
],
hard: [
  { q: "Which data structure operates on the Last In, First Out (LIFO) principle?", options: ["Queue","Stack","Tree","Graph"], answer: 1 },
  { q: "Which protocol is primarily used for secure remote login to a server?", options: ["FTP","SSH","SMTP","DNS"], answer: 1 },
  { q: "Which algorithm is commonly used for public-key encryption?", options: ["RSA","AES","DES","SHA-256"], answer: 0 },
  { q: "What does RAID stand for in computer storage?", options: ["Random Array of Independent Drives","Redundant Array of Independent Disks","Rapid Access Internal Drive","Reliable Access Integrated Disk"], answer: 1 },
  { q: "Which layer of the OSI model is responsible for routing packets?", options: ["Transport Layer","Network Layer","Session Layer","Presentation Layer"], answer: 1 },
  { q: "Which database language is primarily used to query relational databases?", options: ["HTML","SQL","CSS","JSON"], answer: 1 },
  { q: "Which hashing algorithm produces a 256-bit hash value?", options: ["MD5","SHA-256","CRC32","DES"], answer: 1 },
  { q: "Which Git command is used to upload local commits to a remote repository?", options: ["git pull","git commit","git push","git clone"], answer: 2 },
  { q: "Which programming paradigm emphasizes functions without changing state or mutable data?", options: ["Object-Oriented Programming","Procedural Programming","Functional Programming","Event-Driven Programming"], answer: 2 },
  { q: "Which networking device forwards data packets based on IP addresses?", options: ["Hub","Switch","Router","Repeater"], answer: 2 }
]
    },
    "Science": {
      easy: [
  { q: "Which planet is known as the 'Red Planet'?", options: ["Venus","Mars","Jupiter","Saturn"], answer: 1 },
  { q: "What is the chemical symbol for water?", options: ["O2","H2O","CO2","NaCl"], answer: 1 },
  { q: "Which gas do plants absorb from the atmosphere during photosynthesis?", options: ["Oxygen","Nitrogen","Carbon Dioxide","Hydrogen"], answer: 2 },
  { q: "Which organ in the human body pumps blood?", options: ["Liver","Lungs","Heart","Kidney"], answer: 2 },
  { q: "What is the largest planet in our Solar System?", options: ["Earth","Jupiter","Saturn","Neptune"], answer: 1 },
  { q: "Which vitamin is mainly produced in the human body through sunlight exposure?", options: ["Vitamin A","Vitamin C","Vitamin D","Vitamin K"], answer: 2 },
  { q: "Which part of a plant absorbs water from the soil?", options: ["Leaves","Stem","Roots","Flowers"], answer: 2 },
  { q: "How many bones does an adult human body typically have?", options: ["206","201","212","198"], answer: 0 },
  { q: "Which force keeps objects on the Earth's surface?", options: ["Magnetism","Gravity","Friction","Electricity"], answer: 1 },
  { q: "What is the nearest star to Earth?", options: ["Sirius","Alpha Centauri","The Sun","Polaris"], answer: 2 }
],
medium: [
  { q: "Which blood cells help fight infections in the human body?", options: ["Red Blood Cells","White Blood Cells","Platelets","Plasma"], answer: 1 },
  { q: "What is the SI unit of electric current?", options: ["Volt","Watt","Ampere","Ohm"], answer: 2 },
  { q: "Which planet has the most prominent ring system?", options: ["Mars","Saturn","Venus","Mercury"], answer: 1 },
  { q: "What is the chemical symbol for gold?", options: ["Ag","Gd","Au","Go"], answer: 2 },
  { q: "Which part of the cell contains the genetic material (DNA)?", options: ["Cytoplasm","Nucleus","Cell Membrane","Mitochondria"], answer: 1 },
  { q: "Which gas is most abundant in Earth's atmosphere?", options: ["Oxygen","Carbon Dioxide","Nitrogen","Hydrogen"], answer: 2 },
  { q: "What type of energy is stored in food?", options: ["Kinetic Energy","Chemical Energy","Thermal Energy","Electrical Energy"], answer: 1 },
  { q: "Which instrument is used to measure atmospheric pressure?", options: ["Thermometer","Barometer","Hygrometer","Anemometer"], answer: 1 },
  { q: "Which scientist proposed the three laws of motion?", options: ["Albert Einstein","Isaac Newton","Galileo Galilei","Nikola Tesla"], answer: 1 },
  { q: "Which organ is primarily responsible for filtering blood in the human body?", options: ["Heart","Kidney","Liver","Lungs"], answer: 1 }
],
hard: [
  { q: "What is the speed of light in a vacuum?", options: ["3 × 10⁸ m/s","3 × 10⁶ m/s","3 × 10⁵ km/s","1.5 × 10⁸ m/s"], answer: 0 },
  { q: "Which organelle is known as the 'powerhouse of the cell'?", options: ["Nucleus","Golgi Apparatus","Mitochondria","Ribosome"], answer: 2 },
  { q: "What is the pH value of a neutral solution at 25°C?", options: ["0","7","10","14"], answer: 1 },
  { q: "Which law states that energy cannot be created or destroyed, only transformed?", options: ["Newton's First Law","Law of Conservation of Energy","Boyle's Law","Ohm's Law"], answer: 1 },
  { q: "Which subatomic particle has no electric charge?", options: ["Electron","Proton","Neutron","Positron"], answer: 2 },
  { q: "Which scientist developed the theory of general relativity?", options: ["Isaac Newton","Albert Einstein","Niels Bohr","James Clerk Maxwell"], answer: 1 },
  { q: "Which gas is primarily responsible for the greenhouse effect?", options: ["Nitrogen","Carbon Dioxide","Helium","Argon"], answer: 1 },
  { q: "Which branch of science studies fungi?", options: ["Botany","Zoology","Mycology","Ecology"], answer: 2 },
  { q: "What is the SI unit of force?", options: ["Joule","Pascal","Newton","Watt"], answer: 2 },
  { q: "Which element has the atomic number 1?", options: ["Helium","Hydrogen","Lithium","Oxygen"], answer: 1 }
]
    },
    "History": {
      easy: [
        { q: "Who was the first President of the United States?", options: ["Thomas Jefferson","George Washington","John Adams","Abraham Lincoln"], answer: 1 },
        { q: "In which year did World War II end?", options: ["1943","1944","1945","1946"], answer: 2 },
        { q: "Which ancient civilization built the pyramids of Giza?", options: ["Ancient Greeks","Ancient Romans","Ancient Egyptians","Mesopotamians"], answer: 2 },
        { q: "Who is traditionally credited with reaching the Americas in 1492 while sailing for Spain?", options: ["Ferdinand Magellan","Christopher Columbus","Vasco da Gama","Amerigo Vespucci"], answer: 1 }
      ],
      medium: [
        { q: "The Great Wall was primarily built to help defend which country?", options: ["Japan","China","Mongolia","Korea"], answer: 1 },
        { q: "Julius Caesar was a leader of which ancient empire?", options: ["Greek Empire","Persian Empire","Roman Empire","Ottoman Empire"], answer: 2 },
        { q: "In which year did the French Revolution begin?", options: ["1776","1789","1804","1815"], answer: 1 },
        { q: "Who served as British Prime Minister for most of World War II?", options: ["Neville Chamberlain","Winston Churchill","Clement Attlee","Anthony Eden"], answer: 1 }
      ],
      hard: [
        { q: "The 1494 Treaty of Tordesillas divided newly discovered lands between which two countries?", options: ["Spain and Portugal","France and England","Spain and France","Portugal and England"], answer: 0 },
        { q: "The Korean War was fought mainly between 1950 and which year?", options: ["1951","1952","1953","1954"], answer: 2 },
        { q: "Who was the last Tsar of Russia?", options: ["Alexander III","Nicholas II","Peter the Great","Ivan IV"], answer: 1 },
        { q: "In which year was the Magna Carta signed?", options: ["1066","1215","1348","1492"], answer: 1 }
      ]
    },
    "sports": {
      easy: [
        { q: "How many players from each team are on the field in standard football (soccer)?", options: ["9","10","11","12"], answer: 2 },
        { q: "In which sport would you perform a 'slam dunk'?", options: ["Volleyball","Basketball","Handball","Badminton"], answer: 1 },
        { q: "The Summer Olympic Games are typically held every how many years?", options: ["2","3","4","5"], answer: 2 },
        { q: "Which sport is often nicknamed 'the gentleman's game'?", options: ["Rugby","Cricket","Golf","Tennis"], answer: 1 }
      ],
      medium: [
        { q: "As of its long-standing record, which country has won the most FIFA World Cup titles?", options: ["Germany","Argentina","Brazil","Italy"], answer: 2 },
        { q: "In tennis scoring, what term is used for a score of zero?", options: ["Nil","Love","Zero","Deuce"], answer: 1 },
        { q: "How many players make up a standard cricket team?", options: ["10","11","12","9"], answer: 1 },
        { q: "The Ashes is a Test cricket series played between England and which other country?", options: ["South Africa","Australia","New Zealand","India"], answer: 1 }
      ],
      hard: [
        { q: "Which country hosted the first modern Olympic Games in 1896?", options: ["Italy","France","Greece","England"], answer: 2 },
        { q: "In Formula 1, what does 'DRS' stand for?", options: ["Drag Reduction System","Direct Race Signal","Downforce Regulation System","Driver Response System"], answer: 0 },
        { q: "Which boxer, known as 'The Greatest', famously fought in the 'Rumble in the Jungle'?", options: ["Mike Tyson","Muhammad Ali","Joe Frazier","George Foreman"], answer: 1 },
        { q: "Golf's major championships include the Masters, US Open, The Open Championship, and which other?", options: ["Players Championship","Ryder Cup","PGA Championship","World Match Play"], answer: 2 }
      ]
    }
  };

  const letters = ["A","B","C","D","E","F"];
  const stage = document.getElementById("stage");
  const scoreValueEl = document.getElementById("scoreValue");
  const scoreBox = document.getElementById("scoreBox");
  const progressFill = document.getElementById("progressFill");
  const progressTrack = document.getElementById("progressTrack");

  let playerName = "";
  let selectedCategory = null;
  let selectedDifficulty = null;
  let quizQuestions = [];
  let current = 0;
  let score = 0;
  let selected = null;
  let answered = false;

  function pad(n){ return n < 10 ? "0" + n : String(n); }

  function shuffle(arr){
    const a = arr.slice();
    for(let i = a.length - 1; i > 0; i--){
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function categoryLabel(key){
    const found = CATEGORIES.find(c => c.key === key);
    return found ? found.label : key;
  }

  /* ---------------- setup screen ---------------- */
  function renderSetup(){
    scoreBox.classList.remove("visible");
    progressTrack.classList.remove("visible");
    document.getElementById("playerTag").textContent = "";

    const panel = document.createElement("div");
    panel.className = "setup-panel";
    panel.innerHTML = `
      <div class="eyebrow mono">CHOOSE YOUR CHALLENGE</div>
      <p class="question serif" style="font-size:22px; margin-bottom:24px;">Pick a category and difficulty to begin.</p>

      <div class="setup-section">
        <div class="setup-heading mono">YOUR NAME</div>
        <input type="text" class="name-input" id="nameInput" placeholder="Enter your name" maxlength="24" autocomplete="off">
      </div>

      <div class="setup-section">
        <div class="setup-heading mono">CATEGORY</div>
        <div class="category-grid" id="categoryGrid"></div>
      </div>

      <div class="setup-section">
        <div class="setup-heading mono">DIFFICULTY</div>
        <div class="difficulty-row" id="difficultyRow">
          <button class="diff-pick" data-diff="easy"><span class="dot"></span>Easy</button>
          <button class="diff-pick" data-diff="medium"><span class="dot"></span>Medium</button>
          <button class="diff-pick" data-diff="hard"><span class="dot"></span>Hard</button>
        </div>
      </div>

      <div class="start-row">
        <button class="btn" id="startBtn" disabled>Start Quiz</button>
      </div>
    `;
    stage.innerHTML = "";
    stage.appendChild(panel);

    const categoryGrid = panel.querySelector("#categoryGrid");
    const startBtn = panel.querySelector("#startBtn");
    const nameInput = panel.querySelector("#nameInput");

    nameInput.value = playerName;
    nameInput.addEventListener("input", () => {
      playerName = nameInput.value.trim();
      checkReady();
    });

    CATEGORIES.forEach(cat => {
      const btn = document.createElement("button");
      btn.className = "pick";
      btn.innerHTML = `<span class="badge">${cat.badge}</span><span>${cat.label}</span>`;
      btn.addEventListener("click", () => {
        selectedCategory = cat.key;
        categoryGrid.querySelectorAll(".pick").forEach(p => p.classList.remove("active"));
        btn.classList.add("active");
        checkReady();
      });
      categoryGrid.appendChild(btn);
    });

    panel.querySelectorAll(".diff-pick").forEach(btn => {
      btn.addEventListener("click", () => {
        selectedDifficulty = btn.getAttribute("data-diff");
        panel.querySelectorAll(".diff-pick").forEach(p => p.classList.remove("active"));
        btn.classList.add("active");
        checkReady();
      });
    });

    function checkReady(){
      startBtn.disabled = !(playerName && selectedCategory && selectedDifficulty);
    }

    startBtn.addEventListener("click", startQuiz);
  }

  function startQuiz(){
    const desiredCount = 10;
    const pool = (QUESTION_BANK[selectedCategory] && QUESTION_BANK[selectedCategory][selectedDifficulty]) || [];
    // build quizQuestions up to desiredCount, cycling shuffled pool if needed
    quizQuestions = [];
    if(pool.length === 0){
      // nothing available; leave quizQuestions empty and bail
      quizQuestions = [];
    } else {
      let poolCopy = shuffle(pool.slice());
      while(quizQuestions.length < desiredCount){
        if(poolCopy.length === 0){
          poolCopy = shuffle(pool.slice());
        }
        quizQuestions.push(poolCopy.pop());
      }
    }

    // trim to desiredCount just in case
    quizQuestions = quizQuestions.slice(0, desiredCount);

    current = 0;
    score = 0;
    scoreValueEl.textContent = "00";
    scoreBox.classList.add("visible");
    progressTrack.classList.add("visible");
    document.getElementById("playerTag").textContent = playerName;
    renderQuestion();
  }

  /* ---------------- quiz screen ---------------- */
  function updateProgress(){
    const pct = (current / quizQuestions.length) * 100;
    progressFill.style.width = pct + "%";
  }

  function bumpScore(){
    score++;
    scoreValueEl.textContent = pad(score);
    scoreValueEl.classList.remove("flip");
    void scoreValueEl.offsetWidth;
    scoreValueEl.classList.add("flip");
  }

  function renderQuestion(){
    updateProgress();
    const item = quizQuestions[current];
    selected = null;
    answered = false;

    const panel = document.createElement("div");
    panel.className = "q-panel";
    panel.innerHTML = `
      <div class="eyebrow mono">${categoryLabel(selectedCategory).toUpperCase()} · ${selectedDifficulty.toUpperCase()} · Q${pad(current+1)}/${pad(quizQuestions.length)}</div>
      <p class="question serif">${item.q}</p>
      <div class="options" id="optionsWrap"></div>
      <div class="footer-row">
        <div class="feedback mono" id="feedback"></div>
        <button class="btn" id="actionBtn" disabled>Submit</button>
      </div>
    `;
    stage.innerHTML = "";
    stage.appendChild(panel);

    const optionsWrap = panel.querySelector("#optionsWrap");
    const actionBtn = panel.querySelector("#actionBtn");
    const feedback = panel.querySelector("#feedback");

    item.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.className = "option";
      btn.innerHTML = `<span class="letter">${letters[idx]}</span><span>${opt}</span>`;
      btn.addEventListener("click", () => {
        if(answered) return;
        selected = idx;
        optionsWrap.querySelectorAll(".option").forEach(o => o.classList.remove("selected"));
        btn.classList.add("selected");
        actionBtn.disabled = false;
      });
      optionsWrap.appendChild(btn);
    });

    actionBtn.addEventListener("click", () => {
      if(!answered){
        answered = true;
        const optionEls = optionsWrap.querySelectorAll(".option");
        optionEls.forEach(o => o.disabled = true);
        const correctEl = optionEls[item.answer];
        correctEl.classList.add("correct");

        if(selected === item.answer){
          bumpScore();
          feedback.textContent = "Correct.";
          feedback.classList.add("correct-text");
        } else {
          optionEls[selected].classList.add("incorrect");
          feedback.textContent = "Not quite.";
          feedback.classList.add("incorrect-text");
        }

        actionBtn.textContent = current === quizQuestions.length - 1 ? "See Results" : "Next";
      } else {
        goNext(panel);
      }
    });
  }

  function goNext(panel){
    panel.classList.add("leaving");
    setTimeout(() => {
      current++;
      if(current >= quizQuestions.length){
        updateProgress();
        renderResults();
      } else {
        renderQuestion();
      }
    }, 220);
  }

  function remarkFor(pct){
    if(pct === 100) return "Perfect run. Nothing gets past you.";
    if(pct >= 80) return "Nearly flawless.";
    if(pct >= 60) return "Solid showing.";
    if(pct >= 40) return "Middle of the pack.";
    if(pct >= 20) return "Rough night at the table.";
    return "Better luck next round.";
  }

  function renderResults(){
    const pct = Math.round((score / quizQuestions.length) * 100);
    const panel = document.createElement("div");
    panel.className = "results";
    panel.innerHTML = `
      <div class="eyebrow mono">GAME OVER · ${categoryLabel(selectedCategory).toUpperCase()} · ${selectedDifficulty.toUpperCase()}</div>
      <div class="big-score mono">${pad(score)}<span> / ${pad(quizQuestions.length)}</span></div>
      <div class="remark serif">${playerName ? playerName + " — " : ""}${remarkFor(pct)}</div>
      <div class="results-actions">
        <button class="btn" id="restartBtn">Play Again</button>
        <button class="btn ghost" id="newQuizBtn">New Category</button>
      </div>
    `;
    stage.innerHTML = "";
    stage.appendChild(panel);
    panel.querySelector("#restartBtn").addEventListener("click", startQuiz);
    panel.querySelector("#newQuizBtn").addEventListener("click", () => {
      selectedCategory = null;
      selectedDifficulty = null;
      renderSetup();
    });
  }

  const welcomeEl = document.getElementById('welcome');
  const welcomeBtn = document.getElementById('welcomeStart');
  if(welcomeBtn){
    welcomeBtn.addEventListener('click', () => {
      if(welcomeEl) welcomeEl.style.display = 'none';
      renderSetup();
    });
  } else {
    // fallback: if welcome button not found, start immediately
    renderSetup();
  }

})();
