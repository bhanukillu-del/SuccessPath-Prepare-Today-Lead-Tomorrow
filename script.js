const dateEl = document.getElementById('todayDate');
dateEl.textContent = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date());

const toast = document.getElementById('toast');
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

const modal = document.getElementById('quizModal');
function openQuiz(title, description) {
  document.getElementById('quizTitle').textContent = title;
  document.getElementById('quizDescription').textContent = description;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}
function closeQuiz() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}
document.getElementById('startQuiz').addEventListener('click', () => openQuiz('Quick practice', '10 mixed questions to warm up your exam skills.'));
document.getElementById('heroQuickStart').addEventListener('click', () => openQuiz('Daily practice', '10 mixed questions across Arithmetic, Reasoning, GK & English.'));
document.getElementById('startMock').addEventListener('click', () => openQuiz('Weekly mock test', 'A full syllabus practice session for All Competitive Exams (Police, SSC, RRB, Groups & Banking).'));
document.getElementById('closeModal').addEventListener('click', closeQuiz);
modal.addEventListener('click', event => { if (event.target === modal) closeQuiz(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeQuiz(); });
document.getElementById('beginQuiz').addEventListener('click', () => { closeQuiz(); showToast('Practice mode is being prepared. Check back soon!'); });

document.querySelectorAll('.circle-arrow').forEach((button, index) => {
  button.addEventListener('click', () => showToast(['Opening Percentage & Profit, Loss', 'Opening Indian Constitution Basics', 'Opening Series & Pattern Recognition'][index]));
});

const activeSectionLabel = document.getElementById('activeSectionLabel');
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelectorAll('.nav-link').forEach(item => item.classList.remove('active'));
    link.classList.add('active');
    const title = link.querySelector('.nav-text b')?.textContent;
    if (activeSectionLabel && title) activeSectionLabel.textContent = title;
    document.getElementById('sidebar')?.classList.remove('open');
  });
});

const EXAM_SYLLABUS = {
  all: {
    title: 'All Competitive Exams',
    sub: 'Police · SSC · RRB · Groups',
    badge: 'ALL COMPETITIVE EXAMS · AP POLICE · SSC · RRB · GROUPS · BANKING · UPSC',
    ticker: 'All Competitive Exams · Click any exam to open its full syllabus & lessons',
    heading: 'All Competitive Exams — Choose Your Target Exam',
    desc: 'Click Group 2, AP Police, SSC, RRB, Banking, or UPSC to open its exact syllabus & matching lessons',
    tag: '7 EXAMS · 9 SUBJECTS',
    defaultCat: 'all',
    cards: [
      { title: 'APPSC / TSPSC Group 2', badge: 'Prelims + Mains', examKey: 'group2', cat: 'polity', items: ['Indian History & Society', 'Indian Polity & Constitution', 'Indian & State Economy', 'Geography, Science & Current Affairs'] },
      { title: 'AP Police (SI & Constable)', badge: '200 Marks', examKey: 'police', cat: 'arithmetic', items: ['Arithmetic & Reasoning Ability', 'General English & Comprehension', 'History, Polity & Economy', 'Geography, Science & Current Affairs'] },
      { title: 'SSC (CGL / CHSL / GD)', badge: 'Tier-I & Tier-II', examKey: 'ssc', cat: 'arithmetic', items: ['Quantitative Aptitude (Arithmetic)', 'General Intelligence & Reasoning', 'English Language & Comprehension', 'General Awareness (GS + CA)'] },
      { title: 'RRB (NTPC / Group D)', badge: 'CBT-1 & CBT-2', examKey: 'rrb', cat: 'general-science', items: ['Mathematics (Arithmetic & DI)', 'General Intelligence & Reasoning', 'General Science (Phy, Chem, Bio)', 'General Awareness & Current Affairs'] },
      { title: 'Banking (IBPS / SBI)', badge: 'Prelims + Mains', examKey: 'banking', cat: 'reasoning', items: ['Quantitative Aptitude & DI', 'Reasoning & Puzzles', 'English Language & Cloze Test', 'Economy, Banking & Current Affairs'] },
      { title: 'UPSC Civil Services', badge: 'Prelims GS + CSAT', examKey: 'upsc', cat: 'history', items: ['History, Art & Culture', 'Indian Polity & Governance', 'Economy & Geography / Environment', 'Science & Tech, Current Affairs & CSAT'] }
    ]
  },
  group2: {
    title: 'APPSC / TSPSC Group 2',
    sub: 'Prelims & Mains Syllabus',
    badge: 'APPSC / TSPSC GROUP 2 · PRELIMS (150M) & MAINS (300M)',
    ticker: 'Group 2 Syllabus Open · History, Polity, Economy, Geography, Mental Ability & Current Affairs',
    heading: 'APPSC / TSPSC Group 2 — Complete Syllabus',
    desc: 'Screening Test (150 Marks) & Mains Paper-I & Paper-II (300 Marks) topic breakdown',
    tag: 'GROUP 2 SYLLABUS',
    defaultCat: 'history',
    cards: [
      { title: 'Paper-I / Prelims: Indian History', badge: '30 Marks', cat: 'history', items: ['Ancient: Indus Valley, Vedic, Buddhism & Jainism', 'Medieval: Delhi Sultanate, Mughals, Bhakti-Sufi', 'Modern: 1857 Revolt, Social Reformers, INC', 'Indian National Movement & Independence'] },
      { title: 'Prelims: Geography & Indian Society', badge: '30+30 Marks', cat: 'geography', items: ['Physical Geography: Solar System, Latitudes, Landforms', 'Indian Geography: Himalayas, Rivers, Monsoon, Soils', 'Economic Geography: Minerals, Crops, Industries', 'Indian Society: Structure, Issues & Welfare'] },
      { title: 'Prelims: Current Affairs & Mental Ability', badge: '30+30 Marks', cat: 'reasoning', items: ['National, International & Regional Current Affairs', 'Summits, Govt Schemes, Awards, ISRO & Sports', 'Logical Reasoning: Series, Coding, Blood Relations', 'Basic Numeracy: Percentage, Ratio, Averages & DI'] },
      { title: 'Mains Paper-I: Indian Polity & History', badge: '150 Marks', cat: 'polity', items: ['Constitutional Framework & Preamble', 'Fundamental Rights, DPSP & Duties', 'Union & State Govt, Parliament & Judiciary', 'Panchayati Raj (73rd/74th) & Constitutional Bodies'] },
      { title: 'Mains Paper-II: Indian & State Economy', badge: '150 Marks', cat: 'economy', items: ['National Income (GDP, GNP) & NITI Aayog', 'RBI, Monetary Policy, Banking & Inflation', 'Union Budget, Fiscal Policy & GST', 'Science & Technology (ISRO, Physics, Bio)'] }
    ]
  },
  police: {
    title: 'AP Police (SI & Constable)',
    sub: 'Prelims, Mains & PET',
    badge: 'AP POLICE CONSTABLE & SI · FULL SYLLABUS',
    ticker: 'AP Police SI & Constable Syllabus Open · Arithmetic, Reasoning, English & General Studies',
    heading: 'AP Police (SI & Constable) — Complete Syllabus',
    desc: 'Preliminary Written Test & Final Written Exam syllabus across all scoring sections',
    tag: 'POLICE SYLLABUS',
    defaultCat: 'arithmetic',
    cards: [
      { title: 'Arithmetic (Quantitative Ability)', badge: 'High Weightage', cat: 'arithmetic', items: ['Number System, HCF & LCM, Simplification', 'Percentage, Profit & Loss, SI & CI', 'Ratio, Averages, Mixture & Time-Work', 'Time-Speed-Distance, Mensuration & DI'] },
      { title: 'Test of Reasoning / Mental Ability', badge: 'High Weightage', cat: 'reasoning', items: ['Number & Alphabet Series, Coding-Decoding', 'Analogy, Odd One Out & Blood Relations', 'Direction Sense, Syllogism & Venn Diagrams', 'Seating Arrangement & Non-Verbal (Mirror/Dice)'] },
      { title: 'General English', badge: 'Qualifying / Mains', cat: 'english', items: ['Parts of Speech & Subject-Verb Agreement', 'Tenses, Active/Passive Voice & Narration', 'Articles, Prepositions, Synonyms & Antonyms', 'Idioms, One-Word Substitution & Comprehension'] },
      { title: 'General Studies (History, Polity, Geo, Eco)', badge: '100 Marks', cat: 'polity', items: ['Indian History & National Movement', 'Indian Constitution, Fundamental Rights & Parliament', 'Indian Geography, Rivers, Monsoon & Parks', 'Indian Economy, General Science & Current Affairs'] }
    ]
  },
  ssc: {
    title: 'SSC (CGL / CHSL / GD)',
    sub: 'Tier-I & Tier-II Syllabus',
    badge: 'SSC CGL, CHSL, MTS & GD · COMPLETE SYLLABUS',
    ticker: 'SSC Syllabus Open · Quantitative Aptitude, Reasoning, English & General Awareness',
    heading: 'SSC (CGL / CHSL / MTS / GD) — Complete Syllabus',
    desc: 'Tier-I (100 Qs / 200 Marks) & Tier-II modular syllabus breakdown',
    tag: 'SSC SYLLABUS',
    defaultCat: 'arithmetic',
    cards: [
      { title: 'Quantitative Aptitude', badge: '25 Qs / 50M', cat: 'arithmetic', items: ['Number System, HCF/LCM & BODMAS', 'Percentage, Profit-Loss, Discount, SI & CI', 'Ratio, Partnership, Time-Work, Speed-Distance', 'Mensuration (2D & 3D) & Data Interpretation'] },
      { title: 'General Intelligence & Reasoning', badge: '25 Qs / 50M', cat: 'reasoning', items: ['Series, Coding-Decoding & Analogy', 'Blood Relations & Direction Sense', 'Syllogism, Venn Diagrams & Puzzles', 'Mirror Image, Dice & Counting Figures'] },
      { title: 'English Comprehension', badge: '25 Qs / 50M', cat: 'english', items: ['Grammar: Error Spotting, Agreement, Prepositions', 'Voice & Narration (Active/Passive, Direct/Indirect)', 'Vocabulary: Synonyms, Antonyms, Idioms, OWS', 'Cloze Test & Reading Comprehension'] },
      { title: 'General Awareness', badge: '25 Qs / 50M', cat: 'current-affairs', items: ['History, Polity & Constitution', 'Geography & Indian Economy', 'General Science (Physics, Chemistry, Biology)', 'Current Affairs, Summits, Awards & Sports'] }
    ]
  },
  rrb: {
    title: 'RRB (NTPC / Group D)',
    sub: 'CBT-1 & CBT-2 Syllabus',
    badge: 'RRB NTPC, GROUP D & ALP · COMPLETE SYLLABUS',
    ticker: 'RRB Railways Syllabus Open · Maths, Reasoning, General Science & General Awareness',
    heading: 'RRB (NTPC / Group D) — Complete Syllabus',
    desc: 'Computer Based Test (CBT-1 & CBT-2) subject-wise syllabus',
    tag: 'RRB SYLLABUS',
    defaultCat: 'general-science',
    cards: [
      { title: 'Mathematics', badge: '30 Qs', cat: 'arithmetic', items: ['Number System, Decimals, Fractions, LCM & HCF', 'Ratio & Proportions, Percentage, Mensuration', 'Time & Work, Time & Distance, SI & CI', 'Profit & Loss, Simplification & Elementary DI'] },
      { title: 'General Intelligence & Reasoning', badge: '30 Qs', cat: 'reasoning', items: ['Analogies, Number & Alphabetical Series', 'Coding-Decoding, Mathematical Operations', 'Relationships, Syllogism & Venn Diagrams', 'Data Sufficiency, Directions & Statement-Conclusion'] },
      { title: 'General Science (High Priority)', badge: '25–40 Qs', cat: 'general-science', items: ['Physics: Motion, Light, Sound, Electricity & SI Units', 'Chemistry: Acids, Bases, Metals, Alloys & Formulas', 'Biology: Cell, Blood, Human Systems & Diseases', 'Vitamins, Nutrition & Scientific Instruments'] },
      { title: 'General Awareness & Current Affairs', badge: '40 Qs', cat: 'current-affairs', items: ['Current Events of National & International Importance', 'Indian Polity, History & Freedom Struggle', 'Indian Geography, Rivers, National Parks & Transport', 'ISRO Space Missions, Govt Schemes & Economy'] }
    ]
  },
  banking: {
    title: 'Banking (IBPS / SBI)',
    sub: 'Prelims & Mains Syllabus',
    badge: 'IBPS PO/CLERK & SBI PO/CLERK · COMPLETE SYLLABUS',
    ticker: 'Banking Syllabus Open · Quant & DI, Reasoning Puzzles, English & Financial Economy',
    heading: 'Banking (IBPS / SBI) — Complete Syllabus',
    desc: 'Prelims (100 Marks) & Mains (200 Marks) speed & accuracy syllabus',
    tag: 'BANKING SYLLABUS',
    defaultCat: 'arithmetic',
    cards: [
      { title: 'Quantitative Aptitude & DI', badge: '35 Qs', cat: 'arithmetic', items: ['Simplification, Approximation & Number Series', 'Percentage, Ratio, Averages & Age Problems', 'Profit-Loss, SI/CI, Mixture & Time-Work', 'Data Interpretation (Tables, Pie, Bar & Line Charts)'] },
      { title: 'Reasoning Ability', badge: '35 Qs', cat: 'reasoning', items: ['Seating Arrangement (Linear & Circular) & Puzzles', 'Syllogism, Inequalities & Coding-Decoding', 'Blood Relations & Direction Sense', 'Alphanumeric Series & Order-Ranking'] },
      { title: 'English Language', badge: '30 Qs', cat: 'english', items: ['Reading Comprehension & Vocabulary in Context', 'Cloze Test & Para Jumbles', 'Error Detection & Subject-Verb Agreement', 'Phrase Replacement & Fillers'] },
      { title: 'Economy, Banking & Current Awareness', badge: '40–50 Qs (Mains)', cat: 'economy', items: ['RBI, Monetary Policy (Repo, CRR, SLR) & Banking', 'Union Budget, Fiscal Deficit, GDP & Inflation', 'Govt Schemes, Appointments & Awards', 'International Financial Bodies (IMF, World Bank, WTO)'] }
    ]
  },
  upsc: {
    title: 'UPSC Civil Services',
    sub: 'Prelims GS & CSAT',
    badge: 'UPSC CSE PRELIMS · GS PAPER-I & CSAT PAPER-II',
    ticker: 'UPSC Prelims Syllabus Open · History, Polity, Economy, Geography, Science & CSAT',
    heading: 'UPSC Civil Services (Prelims) — Complete Syllabus',
    desc: 'GS Paper-I (200 Marks) & CSAT Paper-II (200 Marks, Qualifying) core syllabus',
    tag: 'UPSC SYLLABUS',
    defaultCat: 'polity',
    cards: [
      { title: 'History of India & National Movement', badge: 'GS Paper-I', cat: 'history', items: ['Indus Valley, Vedic, Buddhism & Jainism', 'Mauryan, Gupta, Delhi Sultanate & Mughals', 'Bhakti-Sufi Movements & Social Reformers', '1857 Revolt & Indian National Movement'] },
      { title: 'Indian Polity & Governance', badge: 'GS Paper-I', cat: 'polity', items: ['Constitution, Preamble, FRs, DPSP & Duties', 'Parliament, President, PM & Federal Structure', 'Supreme Court, High Courts & Judicial Review', 'Panchayati Raj, Constitutional Bodies & Amendments'] },
      { title: 'Geography, Economy & Environment', badge: 'GS Paper-I', cat: 'geography', items: ['Indian & World Physical Geography, Rivers & Climate', 'National Parks, Biosphere Reserves & Agriculture', 'National Income, RBI Monetary Policy, Budget & GST', 'Inflation, Poverty, Unemployment & Global Bodies'] },
      { title: 'Current Affairs, Science & CSAT', badge: 'GS-I + CSAT', cat: 'current-affairs', items: ['National/International Summits, ISRO & Defence', 'General Science: Physics, Chemistry & Biology Basics', 'CSAT Comprehension, Logical Reasoning & Puzzles', 'CSAT Numeracy: Number System, % , Ratio, Time-Work, DI'] }
    ]
  }
};

const examSelectBtn = document.getElementById('examSelect');
const examMenu = document.getElementById('examMenu');
const syllabusGrid = document.getElementById('syllabusGrid');

function selectExam(examKey, shouldScroll = false) {
  const data = EXAM_SYLLABUS[examKey] || EXAM_SYLLABUS.all;
  document.getElementById('examTitle').textContent = data.title;
  document.getElementById('examSub').textContent = data.sub;
  document.getElementById('heroExamBadge').textContent = data.badge;
  document.getElementById('navTickerText').textContent = data.ticker;
  document.getElementById('syllabusHeading').textContent = data.heading;
  document.getElementById('syllabusSub').textContent = data.desc;
  document.getElementById('syllabusTag').textContent = data.tag;

  document.querySelectorAll('.exam-tab').forEach(btn => btn.classList.toggle('active', btn.dataset.exam === examKey));
  document.querySelectorAll('.exam-menu-item').forEach(btn => btn.classList.toggle('active', btn.dataset.exam === examKey));

  syllabusGrid.innerHTML = data.cards.map(card => `
    <article class="syllabus-card">
      <div class="syllabus-card-head">
        <b>${card.title}</b>
        <span class="syllabus-marks">${card.badge}</span>
      </div>
      <ul>${card.items.map(it => `<li>${it}</li>`).join('')}</ul>
      <div class="syllabus-card-foot">
        <button type="button" class="syllabus-open-btn" ${card.examKey ? `data-open-exam="${card.examKey}"` : `data-open-cat="${card.cat}"`}>
          ${card.examKey ? 'Open Exam Syllabus →' : 'Study Concepts & Videos →'}
        </button>
      </div>
    </article>
  `).join('');

  if (typeof applyLearningFilter === 'function') {
    applyLearningFilter(data.defaultCat, document.getElementById('searchInput').value);
  }

  if (shouldScroll) {
    document.getElementById('examSyllabusSection').scrollIntoView({ behavior: 'smooth' });
  }
}

examSelectBtn.addEventListener('click', event => {
  event.stopPropagation();
  const isHidden = examMenu.hidden;
  examMenu.hidden = !isHidden;
  examSelectBtn.setAttribute('aria-expanded', String(isHidden));
});

document.addEventListener('click', event => {
  if (!event.target.closest('.exam-dropdown-wrap')) {
    examMenu.hidden = true;
    examSelectBtn.setAttribute('aria-expanded', 'false');
  }
});

examMenu.addEventListener('click', event => {
  const item = event.target.closest('.exam-menu-item');
  if (!item) return;
  examMenu.hidden = true;
  examSelectBtn.setAttribute('aria-expanded', 'false');
  selectExam(item.dataset.exam, true);
  showToast(`Opened ${EXAM_SYLLABUS[item.dataset.exam].title} syllabus`);
});

document.getElementById('examTabsRow').addEventListener('click', event => {
  const tab = event.target.closest('.exam-tab');
  if (!tab) return;
  selectExam(tab.dataset.exam, false);
  showToast(`Opened ${EXAM_SYLLABUS[tab.dataset.exam].title} syllabus`);
});

syllabusGrid.addEventListener('click', event => {
  const btn = event.target.closest('.syllabus-open-btn');
  if (!btn) return;
  if (btn.dataset.openExam) {
    selectExam(btn.dataset.openExam, true);
    showToast(`Opened ${EXAM_SYLLABUS[btn.dataset.openExam].title} syllabus`);
  } else if (btn.dataset.openCat) {
    applyLearningFilter(btn.dataset.openCat);
    document.getElementById('learning').scrollIntoView({ behavior: 'smooth' });
  }
});

document.getElementById('notifyBtn').addEventListener('click', () => showToast('61 concepts & 61 video lessons are ready across 9 subjects.'));
document.getElementById('menuToggle')?.addEventListener('click', () => document.getElementById('sidebar')?.classList.toggle('open'));

document.querySelectorAll('.hero-pill').forEach(pill => {
  pill.addEventListener('click', () => {
    applyLearningFilter(pill.dataset.jump);
    document.getElementById('learning').scrollIntoView({ behavior: 'smooth' });
  });
});

const SUBJECT_META = {
  arithmetic: { label: 'Arithmetic', bullet: 'math', thumb: 'thumb-math' },
  reasoning: { label: 'Reasoning', bullet: 'reason', thumb: 'thumb-reason' },
  english: { label: 'English', bullet: 'eng', thumb: 'thumb-eng' },
  history: { label: 'History', bullet: 'hist', thumb: 'thumb-hist' },
  polity: { label: 'Polity', bullet: 'gk', thumb: 'thumb-gk' },
  economy: { label: 'Economy', bullet: 'econ', thumb: 'thumb-econ' },
  geography: { label: 'Geography', bullet: 'geo', thumb: 'thumb-reason' },
  'current-affairs': { label: 'Current Affairs', bullet: 'ca', thumb: 'thumb-ca' },
  'general-science': { label: 'General Science', bullet: 'science', thumb: 'thumb-science' }
};

const TOPICS_DATA = [
  // Arithmetic (13)
  { cat: 'arithmetic', icon: '#', title: 'Number System & Divisibility', time: '4 min read', desc: 'Classify numbers (natural, whole, integers, prime, composite) and use quick divisibility rules for remainder and unit-digit problems.', formula: 'Divisible by 3 or 9: sum of digits ÷ 3 or 9 · Divisible by 11: |(odd-place sum) − (even-place sum)| = 0 or 11k', example: 'For 4,851, sum = 4+8+5+1 = 18 (÷ 9), and |(4+5)−(8+1)| = 0 (÷ 11).', query: 'number system divisibility rules police exam arithmetic' },
  { cat: 'arithmetic', icon: '÷', title: 'HCF & LCM', time: '3 min read', desc: 'HCF is the largest number dividing all given numbers; LCM is the smallest number divisible by all given numbers.', formula: 'a × b = HCF(a, b) × LCM(a, b) · HCF of fractions = HCF(numerators) ÷ LCM(denominators)', example: 'For 12 and 18, HCF = 6, LCM = 36, and 12 × 18 = 6 × 36 = 216.', query: 'HCF and LCM shortcuts competitive exam arithmetic' },
  { cat: 'arithmetic', icon: '()', title: 'Simplification & BODMAS', time: '3 min read', desc: 'Evaluate expressions in strict BODMAS order: Brackets, Orders (powers/roots), Division, Multiplication, Addition, Subtraction.', formula: '(a + b)² = a² + 2ab + b² · a² − b² = (a + b)(a − b) · aᵐ × aⁿ = aᵐ⁺ⁿ', example: '48 ÷ 6 × 2 + 3 = 8 × 2 + 3 = 16 + 3 = 19.', query: 'simplification BODMAS tricks competitive exam' },
  { cat: 'arithmetic', icon: '%', title: 'Percentage & Percentage Change', time: '3 min read', desc: 'Percentage means “out of 100.” Memorize key fractions (1/4 = 25%, 1/5 = 20%, 1/8 = 12.5%) for exam speed.', formula: 'Percentage change = (Change ÷ Original value) × 100 · Net % = a + b + (ab ÷ 100)', example: 'A score rises from 40 to 50: increase = (10 ÷ 40) × 100 = 25%.', query: 'percentage shortcuts police SI constable exam' },
  { cat: 'arithmetic', icon: '₹', title: 'Profit, Loss & Discount', time: '4 min read', desc: 'Profit or loss is always calculated on Cost Price (CP), while discount is always calculated on Marked Price (MP).', formula: 'Profit% = ((SP − CP) ÷ CP) × 100 · SP = MP × (100 − Discount%) ÷ 100', example: 'CP = ₹400, SP = ₹460 → Profit = ₹60, so Profit% = (60 ÷ 400) × 100 = 15%.', query: 'profit loss and discount competitive exam lesson' },
  { cat: 'arithmetic', icon: '↗', title: 'Simple & Compound Interest', time: '4 min read', desc: 'In Simple Interest, interest is charged only on principal. In Compound Interest, interest earns interest every period.', formula: 'SI = (P × R × T) ÷ 100 · CI Amount = P(1 + R/100)ᵀ · 2-yr (CI − SI) = P(R/100)²', example: 'On ₹10,000 at 10% for 2 years: SI = ₹2,000, CI = ₹2,100, difference = ₹100.', query: 'simple and compound interest tricks competitive exam' },
  { cat: 'arithmetic', icon: ':', title: 'Ratio, Proportion & Partnership', time: '3 min read', desc: 'A ratio compares quantities of the same unit. In partnerships, profit is shared in the ratio of Investment × Time.', formula: 'If a : b :: c : d, then a × d = b × c · Profit Share = Capital × Time', example: 'A invests ₹4,000 for 6 mo and B invests ₹6,000 for 4 mo → Ratio = 24,000 : 24,000 = 1 : 1.', query: 'ratio proportion and partnership competitive exam' },
  { cat: 'arithmetic', icon: 'x̄', title: 'Averages & Age Problems', time: '3 min read', desc: 'An average represents the central value of a set. For age problems, remember that the age difference between two people never changes.', formula: 'Average = Sum ÷ Count · Weighted Avg = (n₁A₁ + n₂A₂) ÷ (n₁ + n₂)', example: 'Average of 5 numbers is 20 (sum = 100). Adding 32 makes new average = 132 ÷ 6 = 22.', query: 'averages and ages problems competitive exam tricks' },
  { cat: 'arithmetic', icon: '⚗', title: 'Mixture & Alligation', time: '3 min read', desc: 'Use the alligation cross rule to find the ratio in which two ingredients of different prices are mixed to get a mean value.', formula: 'Qty(Cheaper) ÷ Qty(Dearer) = (Dearer − Mean) ÷ (Mean − Cheaper)', example: 'Mixing ₹40/kg and ₹60/kg rice to get ₹45/kg → Ratio = (60−45) : (45−40) = 3 : 1.', query: 'mixture and alligation shortcuts competitive exam' },
  { cat: 'arithmetic', icon: '⏱', title: 'Time & Work (Pipes & Cisterns)', time: '4 min read', desc: 'Take total work as the LCM of individual days. Efficiency is inversely proportional to time. Emptying pipes have negative efficiency.', formula: 'Combined 1-day work = 1/A + 1/B · (M₁ × D₁ × H₁) ÷ W₁ = (M₂ × D₂ × H₂) ÷ W₂', example: 'A does a job in 10 days, B in 15 days. Total = 30 units → A=3, B=2 → Together = 30 ÷ 5 = 6 days.', query: 'time and work pipes and cisterns competitive exam' },
  { cat: 'arithmetic', icon: '⇄', title: 'Time, Speed, Distance, Trains & Boats', time: '4 min read', desc: 'Convert units cleanly before solving. For trains crossing poles, distance = train length; for platforms, distance = train + platform.', formula: 'km/h × 5/18 = m/s · Avg Speed = 2xy ÷ (x + y) · Downstream = u + v, Upstream = u − v', example: 'A 150 m train at 54 km/h (15 m/s) crosses a pole in 150 ÷ 15 = 10 seconds.', query: 'time speed distance trains boats and streams exam' },
  { cat: 'arithmetic', icon: '△', title: 'Mensuration (2D & 3D)', time: '4 min read', desc: '2D covers area & perimeter (triangle, rectangle, circle); 3D covers surface area & volume (cube, cylinder, cone, sphere).', formula: 'Circle Area = πr² · Cylinder Vol = πr²h · Cone Vol = ⅓πr²h · Sphere Vol = ⁴⁄₃πr³', example: 'A cylinder with r = 7 cm and h = 10 cm has volume = (22/7) × 49 × 10 = 1,540 cm³.', query: 'mensuration 2D and 3D formulas tricks competitive exam' },
  { cat: 'arithmetic', icon: '◔', title: 'Data Interpretation (DI)', time: '3 min read', desc: 'DI tests speed in reading tables, bar graphs, line charts, and pie charts using ratios, averages, and percentage comparisons.', formula: 'Pie chart: 100% = 360° → 1% = 3.6° · Percentage share = (Part ÷ Total) × 100', example: 'A pie-chart sector of 72° represents (72 ÷ 360) × 100 = 20% of the total.', query: 'data interpretation tables pie chart competitive exam' },

  // Reasoning (8)
  { cat: 'reasoning', icon: '◇', title: 'Number & Alphabet Series', time: '3 min read', desc: 'Identify repeatable rules: constant differences, squares/cubes, alternating operations, or alphabet position shifts (A=1 to Z=26).', formula: 'EJOTY positions: E=5, J=10, O=15, T=20, Y=25 · Opposite letter sum = 27', example: '3, 7, 11, 15, ? → +4 each time → 19. Opposite of C (3) is X (24) since 3+24 = 27.', query: 'number and alphabet series reasoning competitive exam' },
  { cat: 'reasoning', icon: '⌘', title: 'Coding & Decoding', time: '3 min read', desc: 'Compare letter positions in word-to-code pairs: forward/backward shifts, reverse order, cross-pair swapping, or direct symbol substitution.', formula: 'Check: (1) Same shift +k, (2) Reverse + shift, (3) Opposite letters (A↔Z, B↔Y)', example: 'If CAT = DBU (+1 each), then DOG = EPH.', query: 'coding decoding tricks reasoning police exam' },
  { cat: 'reasoning', icon: '≈', title: 'Analogy & Classification (Odd One Out)', time: '2 min read', desc: 'Find the exact relationship between the first pair (synonym, tool-worker, square-cube, country-capital) and apply it to the second.', formula: 'A : B :: C : ? → Match relationship type first, then check number/letter pattern', example: 'Doctor : Hospital :: Teacher : School. Odd one out among 16, 25, 36, 48 → 48 (not a square).', query: 'analogy and classification odd one out reasoning' },
  { cat: 'reasoning', icon: '⚯', title: 'Blood Relations', time: '3 min read', desc: 'Draw a quick family tree: use + for male, − for female, = for married couples, and vertical lines for parent-child generations.', formula: 'Same generation: Siblings/Cousins · +1 generation: Parents/Uncle/Aunt · −1: Children/Nephew', example: '“A is the son of B’s father’s only daughter” → B’s father’s only daughter is B (if female) or B’s sister → A is B’s son/nephew.', query: 'blood relations reasoning tricks competitive exam' },
  { cat: 'reasoning', icon: '🧭', title: 'Direction Sense Test', time: '3 min read', desc: 'Track turns relative to current facing direction (N, E, S, W) and use Pythagoras theorem for shortest straight-line distance.', formula: 'Shortest Distance = √(Horizontal² + Vertical²) · Right turn = +90° clockwise', example: 'Walk 3 km North, then 4 km East → Distance from start = √(3² + 4²) = 5 km North-East.', query: 'direction sense test reasoning shortcuts' },
  { cat: 'reasoning', icon: '◎', title: 'Syllogism & Venn Diagrams', time: '4 min read', desc: 'Draw minimum-overlapping Venn diagrams for “All”, “Some”, “No”, and “Some not” statements. A conclusion is true only if it holds in ALL valid diagrams.', formula: 'All A are B + All B are C → All A are C · Some A are B ↔ Some B are A', example: 'If “All dogs are animals” and “Some animals are pets”, “Some dogs are pets” is NOT definite.', query: 'syllogism venn diagram reasoning competitive exam' },
  { cat: 'reasoning', icon: '⊞', title: 'Seating Arrangement & Puzzles', time: '4 min read', desc: 'Start with definite clues (fixed ends or exact left/right positions). In circular facing-center arrangements, Right = anti-clockwise, Left = clockwise.', formula: 'Facing Center: Left = Clockwise, Right = Anti-clockwise · Facing North: Left = West, Right = East', example: 'Always place the person with the most connections first, then link remaining clues.', query: 'seating arrangement and puzzles reasoning tricks' },
  { cat: 'reasoning', icon: '◩', title: 'Non-Verbal: Mirror, Dice & Counting Figures', time: '3 min read', desc: 'Mirror images flip left↔right; water images flip top↔bottom. In standard dice, opposite faces sum to 7.', formula: 'Triangles in n-part base = n(n+1) ÷ 2 · Standard Dice: 1↔6, 2↔5, 3↔4', example: 'A triangle divided into 4 vertical parts from top vertex has 4×5 ÷ 2 = 10 triangles.', query: 'non verbal reasoning mirror image dice counting figures' },

  // English (7)
  { cat: 'english', icon: 'Aa', title: 'Parts of Speech & Subject-Verb Agreement', time: '4 min read', desc: 'Match singular subjects with singular verbs and plural subjects with plural verbs. Watch out for collective nouns and “neither…nor”.', formula: 'Each / Every / Everyone + Singular Verb · Either A or B → Verb agrees with B (nearest subject)', example: 'Neither the captain nor the players were late. (“players” is plural → “were”).', query: 'subject verb agreement english grammar competitive exam' },
  { cat: 'english', icon: '⏳', title: 'Tenses & Active / Passive Voice', time: '4 min read', desc: 'In Passive Voice, the object becomes the subject and the main verb always takes the Past Participle (V3) form.', formula: 'Active: Sub + V2 + Obj → Passive: Obj + was/were + V3 + by Sub', example: 'Active: “The police caught the thief.” → Passive: “The thief was caught by the police.”', query: 'tenses and active passive voice english grammar' },
  { cat: 'english', icon: '“”', title: 'Direct & Indirect Speech (Narration)', time: '3 min read', desc: 'When the reporting verb is in the past (“said”), shift tense one step back and update time words (now → then, today → that day).', formula: 'Simple Present → Simple Past · Present Continuous → Past Continuous · will → would', example: 'He said, “I am busy now.” → He said that he was busy then.', query: 'direct and indirect speech rules competitive exam' },
  { cat: 'english', icon: '✎', title: 'Articles, Prepositions & Conjunctions', time: '3 min read', desc: 'Use “a/an” by vowel sound (an honest man, a university), “the” for specific/unique nouns, and fixed prepositions with verbs.', formula: 'at (exact time/point) · on (days/dates) · in (months/years/enclosed spaces) · since (point) vs for (duration)', example: 'He has been studying since 6 AM for three hours.', query: 'articles and prepositions rules competitive exam english' },
  { cat: 'english', icon: '📖', title: 'Synonyms, Antonyms & One-Word Substitution', time: '3 min read', desc: 'Learn high-frequency root words (bene = good, mal = bad, omni = all, phobia = fear) to decode unfamiliar vocabulary.', formula: 'Benevolent (kind) ↔ Malevolent (harmful) · Omniscient = one who knows everything', example: '“A person who loves mankind” = Philanthropist; “one who hates mankind” = Misanthrope.', query: 'synonyms antonyms one word substitution ssc police exam' },
  { cat: 'english', icon: '✦', title: 'Idioms, Phrases & Spelling Rules', time: '3 min read', desc: 'Idioms carry figurative meanings, not literal ones. Practice common double-letter spellings (accommodate, committee, occurrence).', formula: '“Break the ice” = start a conversation · “Once in a blue moon” = very rarely', example: '“Beat around the bush” means avoiding the main topic.', query: 'important idioms phrases and spelling rules competitive exam' },
  { cat: 'english', icon: '☰', title: 'Reading Comprehension & Cloze Test', time: '3 min read', desc: 'Read the questions first to know what to scan for. For Cloze Tests, check grammar (preposition/tense) and tone of the whole paragraph.', formula: 'Eliminate extreme options · Verify answers directly from passage lines, not assumptions', example: 'If a blank follows “despite”, look for a noun phrase or gerund (despite being tired).', query: 'reading comprehension and cloze test tricks english' },

  // History (6)
  { cat: 'history', icon: '🏛', title: 'Indus Valley & Vedic Civilization', time: '4 min read', desc: 'Indus Valley (2500–1750 BCE) is known for urban town planning (Harappa, Mohenjodaro, Lothal dockyard). Vedic Age introduced the 4 Vedas.', formula: 'Harappa (Ravi river) · Mohenjodaro (Indus, Great Bath) · Rigveda = oldest Veda (1028 hymns)', example: 'Lothal in Gujarat was the major port city of the Indus Valley Civilization.', query: 'indus valley civilization and vedic age indian history' },
  { cat: 'history', icon: '☸', title: 'Buddhism, Jainism & Mauryan Empire', time: '4 min read', desc: 'Gautama Buddha founded Buddhism (Four Noble Truths, Eightfold Path); Mahavira was the 24th Tirthankara of Jainism. Ashoka spread Dhamma.', formula: '4 Buddhist Councils: Rajagriha, Vaishali, Pataliputra, Kashmir · Kalinga War: 261 BCE', example: 'Chandragupta Maurya founded the Mauryan Empire with Chanakya (author of Arthashastra).', query: 'buddhism jainism mauryan empire indian history exam' },
  { cat: 'history', icon: '⚔', title: 'Gupta Age & Delhi Sultanate', time: '4 min read', desc: 'Gupta period is called the Golden Age of India (Aryabhata, Kalidasa). Delhi Sultanate (1206–1526) had 5 dynasties: Slave, Khilji, Tughlaq, Sayyid, Lodi.', formula: 'Qutub Minar: started by Qutb-ud-din Aibak, completed by Iltutmish · First Battle of Panipat: 1526', example: 'Alauddin Khilji introduced market control reforms and Dagh/Chehra system.', query: 'gupta empire and delhi sultanate history competitive exam' },
  { cat: 'history', icon: '👑', title: 'Mughal Empire & Bhakti-Sufi Movements', time: '4 min read', desc: 'Babur founded the Mughal Empire in 1526. Akbar introduced Din-i-Ilahi and Mansabdari. Bhakti saints (Kabir, Nanak, Mirabai) promoted devotion.', formula: 'B-H-A-J-S-A: Babur, Humayun, Akbar, Jahangir, Shah Jahan, Aurangzeb', example: 'Battle of Haldighati (1576) was fought between Akbar’s forces and Maharana Pratap.', query: 'mughal empire bhakti sufi movement indian history' },
  { cat: 'history', icon: '⚑', title: 'Revolt of 1857 & National Movement', time: '5 min read', desc: '1857 Revolt began at Meerut (Mangal Pandey at Barrackpore). INC formed in 1885. Key phases: Swadeshi (1905), Non-Cooperation (1920), Civil Disobedience (1930), Quit India (1942).', formula: '1885 INC (W.C. Bonnerjee) · 1905 Partition of Bengal · 1930 Dandi March · 1942 Quit India', example: 'Subhas Chandra Bose founded the Forward Bloc (1939) and led the INA.', query: 'revolt of 1857 and indian national movement modern history' },
  { cat: 'history', icon: '📜', title: 'Governor-Generals, Acts & Reformers', time: '3 min read', desc: 'Memorize key reforms: Raja Ram Mohan Roy (Brahmo Samaj, Sati abolition 1829), Dayananda Saraswati (Arya Samaj), Jyotiba Phule (Satyashodhak Samaj).', formula: '1773 Regulating Act · 1853 First Railway (Bombay–Thane) · 1919 Govt of India Act · 1935 GOI Act', example: 'Lord William Bentinck abolished Sati in 1829 with Raja Ram Mohan Roy’s support.', query: 'governor generals social reformers modern history india' },

  // Polity (6)
  { cat: 'polity', icon: '§', title: 'Making of Constitution & Preamble', time: '4 min read', desc: 'Adopted on 26 Nov 1949, enforced on 26 Jan 1950. The Preamble declares India Sovereign, Socialist, Secular, Democratic, Republic.', formula: '42nd Amendment (1976) added: Socialist, Secular, Integrity · Chairman of Drafting Committee: Dr. B.R. Ambedkar', example: 'Dr. Rajendra Prasad was the President of the Constituent Assembly.', query: 'making of indian constitution and preamble polity' },
  { cat: 'polity', icon: '⚖', title: 'Fundamental Rights (Art. 12–35) & DPSP', time: '4 min read', desc: 'Part III gives 6 Fundamental Rights (justiciable). Part IV (Art. 36–51) has Directive Principles (DPSP, non-justiciable). Art. 51A lists 11 Fundamental Duties.', formula: 'Art. 14–18 Equality · Art. 19–22 Freedom · Art. 21 Life & Liberty · Art. 32 Constitutional Remedies', example: 'Dr. Ambedkar called Article 32 (Writs: Habeas Corpus, Mandamus, etc.) the “Heart and Soul” of the Constitution.', query: 'fundamental rights and dpsp indian polity articles' },
  { cat: 'polity', icon: '🏛', title: 'President, PM & Parliament', time: '4 min read', desc: 'Parliament = President + Lok Sabha (max 550, 5-yr term) + Rajya Sabha (max 250, permanent house, 1/3 retire every 2 yrs).', formula: 'Min Age: Lok Sabha = 25 yrs, Rajya Sabha = 30 yrs, President = 35 yrs · Money Bill: Art. 110 (Lok Sabha only)', example: 'Joint sitting of Parliament (Art. 108) is summoned by the President and presided over by the Lok Sabha Speaker.', query: 'president prime minister and parliament indian polity' },
  { cat: 'polity', icon: '⚖', title: 'Judiciary (Supreme Court & High Courts)', time: '3 min read', desc: 'India has an integrated judiciary. Supreme Court (Art. 124) is the guardian of the Constitution and has Original, Appellate, and Advisory (Art. 143) jurisdiction.', formula: 'SC Retirement Age: 65 yrs · HC Retirement Age: 62 yrs · High Court Writ Jurisdiction: Art. 226', example: 'Judicial Review allows courts to strike down laws violating the Basic Structure.', query: 'supreme court and high court indian polity exam' },
  { cat: 'polity', icon: '🏘', title: 'State Govt, Panchayati Raj & Municipalities', time: '3 min read', desc: '73rd Amendment (1992) gave constitutional status to Panchayati Raj (11th Schedule, 29 subjects); 74th Amendment added Municipalities (12th Schedule, 18 subjects).', formula: '3-tier Panchayati Raj (Balwant Rai Mehta Committee) · Min age to contest Panchayat = 21 yrs', example: 'Nagaur (Rajasthan, 2 Oct 1959) was the first district to adopt Panchayati Raj.', query: 'panchayati raj 73rd and 74th amendment indian polity' },
  { cat: 'polity', icon: '📋', title: 'Constitutional Bodies & Key Amendments', time: '3 min read', desc: 'Know key articles: Election Commission (Art. 324), UPSC (Art. 315), CAG (Art. 148), Finance Commission (Art. 280), and GST (101st Amendment).', formula: '42nd = Mini Constitution · 44th = Right to Property made Legal Right (Art. 300A) · 86th = Right to Education (Art. 21A)', example: 'Finance Commission is constituted every 5 years by the President under Article 280.', query: 'constitutional bodies and important amendments polity' },

  // Economy (5)
  { cat: 'economy', icon: '₹', title: 'National Income (GDP, GNP) & NITI Aayog', time: '4 min read', desc: 'GDP measures goods/services produced within India’s borders; GNP = GDP + Net Factor Income from Abroad. NITI Aayog replaced Planning Commission in 2015.', formula: 'NNP at Factor Cost = National Income · NNP = GNP − Depreciation · Per Capita Income = NI ÷ Population', example: 'NITI Aayog (1 Jan 2015) is chaired by the Prime Minister.', query: 'national income gdp gnp niti aayog indian economy' },
  { cat: 'economy', icon: '🏦', title: 'RBI, Monetary Policy & Banking', time: '4 min read', desc: 'RBI (est. 1935, nationalized 1949) controls money supply via Monetary Policy Committee (MPC). Tools: Repo, Reverse Repo, CRR, SLR.', formula: 'Higher Repo Rate → loans costlier → controls inflation · CRR = cash kept with RBI', example: 'RBI is the “Lender of Last Resort” and issuer of all currency notes except ₹1 note.', query: 'RBI monetary policy repo rate crr slr indian economy' },
  { cat: 'economy', icon: '📊', title: 'Union Budget, Fiscal Policy & GST', time: '3 min read', desc: 'Union Budget is called Annual Financial Statement (Art. 112). Fiscal Deficit = Total Expenditure − Total Receipts (excluding borrowings).', formula: 'Primary Deficit = Fiscal Deficit − Interest Payments · GST Slabs: 0%, 5%, 12%, 18%, 28%', example: 'GST (1 July 2017) is a destination-based indirect tax.', query: 'union budget fiscal deficit and GST indian economy' },
  { cat: 'economy', icon: '📉', title: 'Inflation, Poverty & Unemployment', time: '3 min read', desc: 'Inflation is measured by CPI (Consumer Price Index) and WPI. Unemployment types include seasonal, disguised (agriculture), and structural.', formula: 'CPI measures retail inflation (used by RBI) · Phillips Curve: inverse relation between inflation & unemployment', example: 'Disguised unemployment means marginal productivity of extra workers is zero.', query: 'inflation poverty and unemployment indian economy' },
  { cat: 'economy', icon: '🌐', title: 'Sectors of Economy & Global Bodies', time: '3 min read', desc: 'Primary (Agriculture/Mining), Secondary (Manufacturing), Tertiary (Services — largest share in India’s GDP).', formula: 'IMF & World Bank HQ: Washington D.C. · WTO HQ: Geneva · Green Revolution: M.S. Swaminathan', example: 'Tertiary (Services) sector contributes over 50% of India’s GDP.', query: 'sectors of indian economy IMF World Bank WTO' },

  // Geography (6)
  { cat: 'geography', icon: '🌍', title: 'Solar System, Latitudes & Longitudes', time: '4 min read', desc: 'Mercury is closest to the Sun; Venus is hottest; Jupiter is largest. Standard Time of India (IST) is 82°30′ E (+5:30 hrs from GMT).', formula: '1° Longitude = 4 minutes · Tropic of Cancer (23½° N) passes through 8 Indian states', example: 'Earth rotates West to East, causing day & night; revolution causes seasons.', query: 'solar system latitudes longitudes indian standard time' },
  { cat: 'geography', icon: '⛰', title: 'Physiographic Divisions of India', time: '4 min read', desc: 'India has 6 divisions: Himalayas (Himadri, Himachal, Shiwalik), Northern Plains, Peninsular Plateau, Indian Desert, Coastal Plains, Islands.', formula: 'Highest peak in India: Kanchenjunga / K2 · Oldest fold mountain: Aravalli · Western Ghats = Sahyadri', example: 'Andaman & Nicobar are separated by the 10° Channel.', query: 'physiographic divisions of india himalayas geography' },
  { cat: 'geography', icon: '🌊', title: 'Indian River Systems', time: '4 min read', desc: 'Himalayan rivers (Indus, Ganga, Brahmaputra) are perennial. Peninsular rivers: East-flowing (Godavari, Krishna, Kaveri) form deltas; West-flowing (Narmada, Tapi) form estuaries.', formula: 'Longest river of India: Ganga (2,525 km) · Dakshin Ganga: Godavari', example: 'Narmada and Tapi flow westward through rift valleys into the Arabian Sea.', query: 'indian river systems ganga godavari narmada geography' },
  { cat: 'geography', icon: '🌧', title: 'Indian Monsoon, Climate & Soils', time: '3 min read', desc: 'India receives ~75% rainfall from South-West Monsoon (June–Sept). Tamil Nadu coast gets winter rain from North-East Monsoon.', formula: 'Alluvial soil = most fertile (Northern Plains) · Black (Regur) soil = best for Cotton', example: 'Mawsynram (Meghalaya) receives the highest average annual rainfall in the world.', query: 'indian monsoon climate and soils geography exam' },
  { cat: 'geography', icon: '🌿', title: 'National Parks, Biosphere Reserves & Crops', time: '3 min read', desc: '3 crop seasons: Kharif (monsoon: rice, cotton), Rabi (winter: wheat, mustard), Zaid (summer: watermelon). Know famous National Parks.', formula: 'Jim Corbett (Uttarakhand, 1st NP) · Kaziranga (Assam, 1-horned Rhino) · Gir (Gujarat, Asiatic Lion)', example: 'Sundarbans (West Bengal) is famous for Royal Bengal Tigers and mangrove forests.', query: 'national parks biosphere reserves crops indian geography' },
  { cat: 'geography', icon: '🚂', title: 'Minerals, Industries & Transport', time: '3 min read', desc: 'Chota Nagpur Plateau is the “Ruhr of India” (coal, iron). Know Golden Quadrilateral highways and major ports (Kandla, Mumbai, Visakhapatnam, Chennai).', formula: 'Kolar & Hutti (Karnataka): Gold · Digboi (Assam): Oldest oilfield · Jaduguda (Jharkhand): Uranium', example: 'NH-44 is the longest National Highway in India (Srinagar to Kanyakumari).', query: 'minerals industries and transport indian geography' },

  // Current Affairs (5)
  { cat: 'current-affairs', icon: '★', title: 'National & International Summits', time: '3 min read', desc: 'Track host countries, themes, and key declarations of G20, BRICS, ASEAN, SCO, QUAD, and COP Climate Summits.', formula: 'Focus on: Host City + Year + India’s representative + Theme/Outcome', example: 'Prepare a 1-page table of summit name, host country, and next host.', query: 'important national international summits current affairs' },
  { cat: 'current-affairs', icon: '🛡', title: 'Govt Schemes & Defence Exercises', time: '3 min read', desc: 'Questions test launch year, ministry, and target beneficiaries of flagship schemes, plus bilateral military exercises.', formula: 'Yudh Abhyas / Malabar (USA) · Garuda / Varuna (France) · Indra (Russia) · Dharma Guardian (Japan)', example: 'Always note which service (Army, Navy, Air Force) conducted the exercise and where.', query: 'government schemes and defence exercises current affairs' },
  { cat: 'current-affairs', icon: '🏆', title: 'Awards, Honours & Sports', time: '3 min read', desc: 'Cover Padma Awards, Bharat Ratna, Nobel Prizes, Booker/Jnanpith, National Film Awards, Olympics, Asian Games, and Cricket/Chess titles.', formula: 'Note: Winner + Field/Sport + Venue/Host + First Indian/Milestone', example: 'Dadasaheb Phalke Award is India’s highest award in cinema.', query: 'awards honours and sports current affairs competitive exam' },
  { cat: 'current-affairs', icon: '🚀', title: 'Science, Space (ISRO) & Tech Updates', time: '3 min read', desc: 'Track ISRO launch vehicles (PSLV, GSLV Mk-III/LVM3), Chandrayaan, Aditya-L1, Gaganyaan milestones, and DRDO missile tests.', formula: 'ISRO HQ: Bengaluru · Launchpad: Sriharikota (Satish Dhawan Space Centre)', example: 'Note mission objective, launch vehicle, and landing/orbit target.', query: 'ISRO space missions science and technology current affairs' },
  { cat: 'current-affairs', icon: '📅', title: 'Appointments, Books & Important Days', time: '3 min read', desc: 'Memorize new Constitutional/Chief appointments (CJI, CEC, RBI Governor, Chiefs of Staff), recent books/authors, and UN/National Day themes.', formula: '12 Jan: National Youth Day · 15 Jan: Army Day · 26 Nov: Constitution Day · 4 Dec: Navy Day', example: 'Link each important day with its annual theme for 1-mark current affairs questions.', query: 'important appointments books authors and days current affairs' },

  // General Science (5)
  { cat: 'general-science', icon: '⚡', title: 'Physics: Motion, Light, Sound & Electricity', time: '4 min read', desc: 'Cover Newton’s Laws, mirrors/lenses (concave for headlights/dentists, convex for rear-view), sound waves, and Ohm’s Law.', formula: 'F = m × a · V = I × R · Speed of light = 3 × 10⁸ m/s · Mirror formula: 1/f = 1/v + 1/u', example: 'Total Internal Reflection (TIR) causes mirages and optical fiber signal transmission.', query: 'physics light electricity motion general science competitive exam' },
  { cat: 'general-science', icon: '⚗', title: 'Chemistry: Acids, Bases, Metals & Alloys', time: '4 min read', desc: 'pH < 7 is acidic, pH = 7 is neutral, pH > 7 is basic. Memorize common chemical names and important alloys.', formula: 'Brass = Cu + Zn · Bronze = Cu + Sn · Baking Soda = NaHCO₃ · Washing Soda = Na₂CO₃·10H₂O', example: 'Aqua Regia (3 HCl + 1 HNO₃) dissolves noble metals like Gold and Platinum.', query: 'chemistry acids bases metals alloys general science exam' },
  { cat: 'general-science', icon: '🧬', title: 'Biology: Cell, Blood & Human Systems', time: '4 min read', desc: 'Mitochondria is the powerhouse of the cell; Ribosome synthesizes proteins. Blood groups: O− universal donor, AB+ universal recipient.', formula: 'Normal Blood Pressure: 120/80 mmHg · Human Heart: 4 chambers · Longest bone: Femur', example: 'Insulin is secreted by Beta cells of Pancreas (Islets of Langerhans) to regulate blood sugar.', query: 'biology cell human body systems blood general science exam' },
  { cat: 'general-science', icon: '🩺', title: 'Vitamins, Nutrition & Diseases', time: '3 min read', desc: 'Water-soluble vitamins: B & C; Fat-soluble: A, D, E, K. Know deficiency diseases and viral vs bacterial diseases.', formula: 'Vit A: Night blindness · Vit B1: Beriberi · Vit C: Scurvy · Vit D: Rickets · Vit K: Blood clotting', example: 'Malaria is caused by Plasmodium (protozoa) spread by female Anopheles mosquito.', query: 'vitamins deficiency diseases general science competitive exam' },
  { cat: 'general-science', icon: '🔬', title: 'SI Units, Instruments & Inventions', time: '3 min read', desc: 'Memorize standard SI units and measuring instruments frequently asked in Police SI & Constable exams.', formula: 'Force: Newton · Power: Watt · Energy: Joule · Pressure: Pascal · Frequency: Hertz', example: 'Barometer measures atmospheric pressure; Seismograph measures earthquake intensity.', query: 'SI units scientific instruments inventions general science' }
];

const conceptsList = document.getElementById('conceptsList');
const videosList = document.getElementById('videosList');
const conceptCountEl = document.getElementById('conceptCount');

function renderLearningLists() {
  conceptsList.innerHTML = TOPICS_DATA.map((item, idx) => {
    const meta = SUBJECT_META[item.cat];
    return `
      <details class="concept-item" data-category="${item.cat}"${idx === 0 ? ' open' : ''}>
        <summary>
          <span class="concept-bullet ${meta.bullet}">${item.icon}</span>
          <span><b>${item.title}</b><small>${meta.label} · ${item.time}</small></span>
          <span class="concept-chevron">⌄</span>
        </summary>
        <div class="concept-body">
          <p>${item.desc}</p>
          <div class="formula">${item.formula}</div>
          <p class="example"><b>Example:</b> ${item.example}</p>
        </div>
      </details>`;
  }).join('');

  videosList.innerHTML = TOPICS_DATA.map((item, idx) => {
    const meta = SUBJECT_META[item.cat];
    const num = String(idx + 1).padStart(2, '0');
    const ytUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(item.query)}`;
    return `
      <a class="video-item" data-category="${item.cat}" target="_blank" rel="noopener noreferrer" href="${ytUrl}">
        <span class="video-thumb ${meta.thumb}"><span>▶</span><i>${num}</i></span>
        <span class="video-info"><b>${item.title}</b><small>${meta.label} · Video lesson</small></span>
        <span class="video-open">↗</span>
      </a>`;
  }).join('');
}

renderLearningLists();

const filterPills = document.querySelectorAll('.filter-pill');
const conceptItems = () => document.querySelectorAll('.concept-item');
const videoItems = () => document.querySelectorAll('.video-item');

function applyLearningFilter(category, query = '') {
  const q = query.trim().toLowerCase();
  filterPills.forEach(pill => pill.classList.toggle('active', pill.dataset.filter === category));
  let visibleConcepts = 0;
  conceptItems().forEach(item => {
    const matchesCat = category === 'all' || item.dataset.category === category;
    const matchesQuery = !q || item.textContent.toLowerCase().includes(q);
    const show = matchesCat && matchesQuery;
    item.hidden = !show;
    if (show) visibleConcepts++;
  });
  videoItems().forEach(item => {
    const matchesCat = category === 'all' || item.dataset.category === category;
    const matchesQuery = !q || item.textContent.toLowerCase().includes(q);
    item.hidden = !(matchesCat && matchesQuery);
  });
  if (conceptCountEl) conceptCountEl.textContent = `${visibleConcepts} CONCEPT${visibleConcepts === 1 ? '' : 'S'}`;
}

filterPills.forEach(pill => pill.addEventListener('click', () => {
  applyLearningFilter(pill.dataset.filter, document.getElementById('searchInput').value);
}));

const SUBJECT_FILTER_MAP = {
  'Arithmetic': 'arithmetic',
  'Reasoning': 'reasoning',
  'English': 'english',
  'History': 'history',
  'Polity': 'polity',
  'Economy': 'economy',
  'Geography': 'geography',
  'Current Affairs': 'current-affairs',
  'General Science': 'general-science'
};

document.querySelectorAll('.subject-card').forEach(card => card.addEventListener('click', () => {
  const subject = card.dataset.subject;
  const filterKey = SUBJECT_FILTER_MAP[subject] || 'all';
  applyLearningFilter(filterKey);
  document.getElementById('learning').scrollIntoView({ behavior: 'smooth' });
  showToast(`Showing ${subject} concepts & video lessons.`);
}));

document.getElementById('viewAllSubjects').addEventListener('click', () => applyLearningFilter('all'));

const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('input', event => {
  const activeFilter = document.querySelector('.filter-pill.active')?.dataset.filter || 'all';
  applyLearningFilter(activeFilter, event.currentTarget.value);
});
searchInput.addEventListener('keydown', event => {
  if (event.key === 'Enter' && event.currentTarget.value.trim()) {
    document.getElementById('learning').scrollIntoView({ behavior: 'smooth' });
  }
});
document.addEventListener('keydown', event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    searchInput.focus();
  }
});

selectExam('all', false);
