/**
 * Application State
 */
const appState = {
  currentView: 'dashboard', // 'dashboard', 'form', 'report'
  currentStep: 1,
  totalSteps: 7,
  reports: [], // List of saved reports
  currentReportId: null, // ID of the report being viewed or edited
  editingReportId: null, // ID of the report currently being edited (null for new)
  currentReport: {
    reportId: '',
    schoolName: 'โรงเรียนพระโขนงพิทยาลัย',
    schoolLogoUrl: 'pklogo.png',
    semester: 'ภาคเรียนที่ 1',
    academicYear: 'ปีการศึกษา 2569',
    classLevel: 'ชั้นมัธยมศึกษาปีที่ 5/5',
    totalStudents: 35,
    visitPeriodStart: '15 พฤษภาคม',
    visitPeriodEnd: '10 มิถุนายน 2569',
    advisorTeachers: ['นายกฤษฎ์ปัวร ปรีดาสร้อยสุด', 'นางสาวภริษา ข่าทิว'],
    stat_visitedCount: 35,
    stat_onlineCount: 5,
    stat_inPersonCount: 30,
    family_complete: { count: 25, percent: 70 },
    family_separated: { count: 5, percent: 15 },
    family_withRelatives: { count: 4, percent: 10 },
    family_other: { count: 1, percent: 5 },
    incomeRanges: [
      { label: 'ต่ำกว่า 10,000 บาท', count: 6, percent: 17.14 },
      { label: '10,000 – 30,000 บาท', count: 16, percent: 45.71 },
      { label: '30,000 – 50,000 บาท', count: 9, percent: 25.71 },
      { label: 'มากกว่า 50,000 บาท', count: 4, percent: 11.44 }
    ],
    topIssues: [
      { rank: 1, label: 'ปัญหาด้านการเรียน', count: 12 },
      { rank: 2, label: 'ปัญหาด้านเศรษฐกิจ/ทุนการศึกษา', count: 8 },
      { rank: 3, label: 'ปัญหาสุขภาพจิต/อารมณ์', count: 6 },
      { rank: 4, label: 'ปัญหาด้านครอบครัว/สัมพันธภาพ', count: 4 },
      { rank: 5, label: 'ปัญหาการเดินทางมาเรียน', count: 3 }
    ],
    notableFindings: [
      'ผู้ปกครองให้ความร่วมมือในการให้ข้อมูลที่เป็นประโยชน์อย่างดียิ่ง',
      'นักเรียนมีความพึงพอใจต่อสภาพแวดล้อมการเรียนรู้ในระดับดี',
      'นักเรียนมีความมุ่งมั่นและเป้าหมายในการเรียนต่อระดับอุดมศึกษา',
      'สัมพันธภาพของสมาชิกในครอบครัวส่วนใหญ่มีความอบอุ่นและเกื้อหนุนกัน'
    ],
    actionPlans: [
      'ติดตามผลการเรียนและพฤติกรรมของนักเรียนกลุ่มเสี่ยงอย่างใกล้ชิด',
      'ส่งต่อครูแนะแนวและนักจิตวิทยาเพื่อดูแลประเด็นสุขภาพจิต',
      'ประสานทุนการศึกษาของโรงเรียนและสมาคมผู้ปกครองเพื่อช่วยเหลือนักเรียนขาดแคลน',
      'จัดหาอุปกรณ์การเรียนเพิ่มเติมผ่านโครงการกองทุนสนับสนุนการศึกษา',
      'วางแผนเยี่ยมบ้านซ้ำหรือประสานการพูดคุยกับผู้ปกครองรายบุคคลอย่างต่อเนื่อง'
    ],
    photos: ['', '', '', '', '', ''], // Base64 or URLs (6 slots)
    summaryText: 'จากการดำเนินงานออกเยี่ยมบ้านนักเรียนชั้นมัธยมศึกษาปีที่ 5/5 จำนวน 35 คน ตามระบบดูแลช่วยเหลือนักเรียนของโรงเรียนพระโขนงพิทยาลัย พบว่านักเรียนส่วนใหญ่ได้รับการดูแลเอาใจใส่จากผู้ปกครองเป็นอย่างดี อย่างไรก็ตามยังมีนักเรียนบางส่วนที่ประสบปัญหาด้านเศรษฐกิจและการเรียน ซึ่งโรงเรียนได้ร่วมมือกับผู้ปกครองจัดเตรียมมาตรการช่วยเหลือ เช่น การสนับสนุนทุนการศึกษา การให้คำปรึกษาทางจิตวิทยา และการวางแผนติดตามผลการพัฒนาเป็นรายบุคคล เพื่อให้นักเรียนสามารถเรียนรู้ได้อย่างมีประสิทธิภาพและเต็มตามศักยภาพ',
    signSupervisorName: 'นางสาวอรุณี ศรีสุข',
    signSupervisorTitle: 'หัวหน้าระดับชั้น ม.5',
    quotation: '"ดูแลด้วยใจ ห่วงใยใกล้ชิด พัฒนาเด็กทุกชีวิต ให้เติบโตอย่างมีคุณภาพ"'
  }
};

/**
 * App Module
 */
const app = {
  /**
   * Initialize Application
   */
  init() {
    this.loadReportsFromStorage();
    this.setupEventListeners();
    this.initDynamicListListeners();
    this.autoFillDemoForm();
    this.switchView('dashboard');
    this.checkUrlParams();
  },

  /**
   * Load saved reports from local storage
   */
  loadReportsFromStorage() {
    const rawReports = localStorage.getItem('visit_reports');
    if (rawReports) {
      try {
        appState.reports = JSON.parse(rawReports);
      } catch (e) {
        console.error("Error parsing reports from localStorage:", e);
        appState.reports = [];
      }
    }
    
    // Seed default sample report if no reports are found
    if (appState.reports.length === 0) {
      const seedReport = { ...appState.currentReport, reportId: 'RPT-SAMPLE55' };
      appState.reports = [seedReport];
      localStorage.setItem('visit_reports', JSON.stringify(appState.reports));
    }
  },

  /**
   * Save reports array to localStorage
   */
  saveReportsToStorage() {
    localStorage.setItem('visit_reports', JSON.stringify(appState.reports));
  },

  /**
   * Check URL params to load shared reports
   */
  checkUrlParams() {
    const urlParams = new URLSearchParams(window.location.search);
    const reportId = urlParams.get('reportId');
    if (reportId) {
      this.viewReport(reportId);
    }
  },

  /**
   * Setup UI Event Listeners
   */
  setupEventListeners() {
    // Inputs that trigger auto-calculations
    const calcInputs = [
      'input-total-students',
      'input-visited-count',
      'input-online-count',
      'input-family-complete',
      'input-family-separated',
      'input-family-with-relatives',
      'input-family-other',
      'input-income-tier1',
      'input-income-tier2',
      'input-income-tier3',
      'input-income-tier4'
    ];

    calcInputs.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', () => this.calculateFormStats());
      }
    });
  },

  /**
   * Switch Active View
   * @param {string} viewName - 'dashboard', 'form', 'report'
   */
  switchView(viewName) {
    appState.currentView = viewName;

    // Toggle views in DOM
    document.getElementById('view-dashboard').style.display = viewName === 'dashboard' ? 'block' : 'none';
    document.getElementById('view-form').style.display = viewName === 'form' ? 'block' : 'none';
    document.getElementById('view-report').style.display = viewName === 'report' ? 'block' : 'none';

    // Update Header tab highlights
    document.getElementById('tab-dashboard').classList.toggle('active', viewName === 'dashboard');
    document.getElementById('tab-form').classList.toggle('active', viewName === 'form');

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (viewName === 'dashboard') {
      this.renderDashboard();
    }
  },

  /**
   * Form Wizard: Go to Specific Step
   */
  goToStep(stepNumber) {
    if (stepNumber < 1 || stepNumber > appState.totalSteps) return;

    // Validate active step before proceeding to higher steps
    if (stepNumber > appState.currentStep) {
      for (let s = appState.currentStep; s < stepNumber; s++) {
        if (!this.validateStep(s)) {
          this.showToast(`กรุณากรอกข้อมูลในขั้นตอนที่ ${s} ให้ครบถ้วนและถูกต้อง`, 'error');
          this.goToStep(s);
          return;
        }
      }
    }

    appState.currentStep = stepNumber;

    // Update Step classes in Wizard progress bar
    document.querySelectorAll('.step-item').forEach(el => {
      const step = parseInt(el.getAttribute('data-step'));
      el.classList.toggle('active', step === stepNumber);
      el.classList.toggle('completed', step < stepNumber);
    });

    // Toggle form steps visibility
    document.querySelectorAll('.form-step').forEach(el => {
      const step = parseInt(el.getAttribute('data-step'));
      el.classList.toggle('active', step === stepNumber);
    });

    // Update nav control buttons
    document.getElementById('btn-prev').style.visibility = stepNumber === 1 ? 'hidden' : 'visible';
    if (stepNumber === appState.totalSteps) {
      document.getElementById('btn-next').style.display = 'none';
      document.getElementById('btn-save').style.display = 'inline-flex';
    } else {
      document.getElementById('btn-next').style.display = 'inline-flex';
      document.getElementById('btn-save').style.display = 'none';
    }
  },

  nextStep() {
    this.goToStep(appState.currentStep + 1);
  },

  prevStep() {
    this.goToStep(appState.currentStep - 1);
  },

  /**
   * Validate fields on a specific wizard step
   */
  validateStep(step) {
    let isValid = true;
    
    if (step === 1) {
      const school = document.getElementById('input-school-name').value.trim();
      const semester = document.getElementById('input-semester').value;
      const year = document.getElementById('input-academic-year').value;
      const classLevel = document.getElementById('input-class-level').value.trim();
      const totalStud = parseInt(document.getElementById('input-total-students').value) || 0;
      const advisor1 = document.getElementById('input-advisor-1').value.trim();

      if (!school || !semester || !year || !classLevel || totalStud <= 0 || !advisor1) {
        isValid = false;
      }
    } else if (step === 2) {
      const totalStud = parseInt(document.getElementById('input-total-students').value) || 0;
      const visited = parseInt(document.getElementById('input-visited-count').value) || 0;
      const online = parseInt(document.getElementById('input-online-count').value) || 0;

      if (visited > totalStud) {
        document.getElementById('visit-validation-message').textContent = '⚠️ จำนวนนักเรียนที่เยี่ยมแล้ว ห้ามเกินจำนวนนักเรียนทั้งหมด';
        isValid = false;
      } else if (online > visited) {
        document.getElementById('visit-validation-message').textContent = '⚠️ จำนวนเยี่ยมออนไลน์ ห้ามมากกว่าจำนวนนักเรียนที่เยี่ยมแล้ว';
        isValid = false;
      } else {
        document.getElementById('visit-validation-message').textContent = '';
      }
    } else if (step === 3) {
      const visited = parseInt(document.getElementById('input-visited-count').value) || 0;
      const complete = parseInt(document.getElementById('input-family-complete').value) || 0;
      const separated = parseInt(document.getElementById('input-family-separated').value) || 0;
      const withRelatives = parseInt(document.getElementById('input-family-with-relatives').value) || 0;
      const other = parseInt(document.getElementById('input-family-other').value) || 0;

      const sum = complete + separated + withRelatives + other;
      if (sum !== visited) {
        document.getElementById('family-validation-message').textContent = `⚠️ ผลรวมของสถานะครอบครัว (${sum} คน) ต้องเท่ากับจำนวนนักเรียนที่เยี่ยมบ้านแล้ว (${visited} คน)`;
        isValid = false;
      } else {
        document.getElementById('family-validation-message').textContent = '';
      }
    } else if (step === 4) {
      const visited = parseInt(document.getElementById('input-visited-count').value) || 0;
      const tier1 = parseInt(document.getElementById('input-income-tier1').value) || 0;
      const tier2 = parseInt(document.getElementById('input-income-tier2').value) || 0;
      const tier3 = parseInt(document.getElementById('input-income-tier3').value) || 0;
      const tier4 = parseInt(document.getElementById('input-income-tier4').value) || 0;

      const sum = tier1 + tier2 + tier3 + tier4;
      if (sum !== visited) {
        document.getElementById('income-validation-message').textContent = `⚠️ ผลรวมรายได้ครัวเรือน (${sum} คน) ต้องเท่ากับจำนวนนักเรียนที่เยี่ยมบ้านแล้ว (${visited} คน)`;
        isValid = false;
      } else {
        document.getElementById('income-validation-message').textContent = '';
      }
    } else if (step === 7) {
      const summary = document.getElementById('input-summary-text').value.trim();
      const signName = document.getElementById('input-sign-supervisor-name').value.trim();
      const signTitle = document.getElementById('input-sign-supervisor-title').value.trim();

      if (!summary || !signName || !signTitle) {
        isValid = false;
      }
    }

    return isValid;
  },

  /**
   * Auto Fill Form with Demo Data for fast preview
   */
  autoFillDemoForm() {
    const data = appState.currentReport;
    
    // Step 1
    document.getElementById('input-school-name').value = data.schoolName;
    document.getElementById('input-semester').value = data.semester;
    document.getElementById('input-academic-year').value = data.academicYear;
    document.getElementById('input-class-level').value = data.classLevel;
    document.getElementById('input-total-students').value = data.totalStudents;
    document.getElementById('input-visit-period-start').value = data.visitPeriodStart;
    document.getElementById('input-visit-period-end').value = data.visitPeriodEnd;
    document.getElementById('input-advisor-1').value = data.advisorTeachers[0] || '';
    document.getElementById('input-advisor-2').value = data.advisorTeachers[1] || '';

    // Step 2
    document.getElementById('input-visited-count').value = data.stat_visitedCount;
    document.getElementById('input-online-count').value = data.stat_onlineCount;

    // Step 3
    document.getElementById('input-family-complete').value = data.family_complete.count;
    document.getElementById('input-family-separated').value = data.family_separated.count;
    document.getElementById('input-family-with-relatives').value = data.family_withRelatives.count;
    document.getElementById('input-family-other').value = data.family_other.count;

    // Step 4
    document.getElementById('input-income-tier1').value = data.incomeRanges[0].count;
    document.getElementById('input-income-tier2').value = data.incomeRanges[1].count;
    document.getElementById('input-income-tier3').value = data.incomeRanges[2].count;
    document.getElementById('input-income-tier4').value = data.incomeRanges[3].count;

    // Step 5
    data.topIssues.forEach((issue, idx) => {
      const num = idx + 1;
      const labelEl = document.getElementById(`input-issue-${num}-label`);
      const countEl = document.getElementById(`input-issue-${num}-count`);
      if (labelEl) labelEl.value = issue.label;
      if (countEl) countEl.value = issue.count;
    });

    // Step 6
    this.renderDynamicListForm('findings-list-inputs', data.notableFindings);
    this.renderDynamicListForm('actionplans-list-inputs', data.actionPlans);

    // Step 7
    document.getElementById('input-summary-text').value = data.summaryText;
    document.getElementById('input-sign-supervisor-name').value = data.signSupervisorName || '';
    document.getElementById('input-sign-supervisor-title').value = data.signSupervisorTitle || '';
    document.getElementById('input-quotation').value = data.quotation;

    // Photos
    this.photoPreviewArray = [...data.photos];
    this.updatePhotoPreviews();

    // Trigger Calculations
    this.calculateFormStats();
  },

  /**
   * Pre-populate form with specific report data for editing
   */
  editReport(reportId, event) {
    if (event) event.stopPropagation();

    const report = appState.reports.find(r => r.reportId === reportId);
    if (!report) return;

    appState.editingReportId = reportId;

    // Map properties to form
    document.getElementById('input-school-name').value = report.schoolName;
    document.getElementById('input-semester').value = report.semester;
    document.getElementById('input-academic-year').value = report.academicYear;
    document.getElementById('input-class-level').value = report.classLevel;
    document.getElementById('input-total-students').value = report.totalStudents;
    document.getElementById('input-visit-period-start').value = report.visitPeriodStart;
    document.getElementById('input-visit-period-end').value = report.visitPeriodEnd;
    document.getElementById('input-advisor-1').value = report.advisorTeachers[0] || '';
    document.getElementById('input-advisor-2').value = report.advisorTeachers[1] || '';

    document.getElementById('input-visited-count').value = report.stat_visitedCount;
    document.getElementById('input-online-count').value = report.stat_onlineCount;

    document.getElementById('input-family-complete').value = report.family_complete.count;
    document.getElementById('input-family-separated').value = report.family_separated.count;
    document.getElementById('input-family-with-relatives').value = report.family_withRelatives.count;
    document.getElementById('input-family-other').value = report.family_other.count;

    document.getElementById('input-income-tier1').value = report.incomeRanges[0].count;
    document.getElementById('input-income-tier2').value = report.incomeRanges[1].count;
    document.getElementById('input-income-tier3').value = report.incomeRanges[2].count;
    document.getElementById('input-income-tier4').value = report.incomeRanges[3].count;

    for (let i = 1; i <= 5; i++) {
      const issue = report.topIssues[i-1] || { label: '', count: '' };
      document.getElementById(`input-issue-${i}-label`).value = issue.label;
      document.getElementById(`input-issue-${i}-count`).value = issue.count;
    }

    this.renderDynamicListForm('findings-list-inputs', report.notableFindings);
    this.renderDynamicListForm('actionplans-list-inputs', report.actionPlans);

    document.getElementById('input-summary-text').value = report.summaryText;
    document.getElementById('input-sign-supervisor-name').value = report.signSupervisorName || '';
    document.getElementById('input-sign-supervisor-title').value = report.signSupervisorTitle || '';
    document.getElementById('input-quotation').value = report.quotation;

    this.photoPreviewArray = [...report.photos];
    this.updatePhotoPreviews();

    // Trigger calculations
    this.calculateFormStats();

    // Open Form Wizard View
    this.goToStep(1);
    this.switchView('form');
  },

  /**
   * Action: Create New Report from scratch
   */
  createNewReport() {
    appState.editingReportId = null;
    this.resetForm();
    this.goToStep(1);
    this.switchView('form');
  },

  /**
   * Reset all form inputs to empty/defaults
   */
  resetForm() {
    document.getElementById('report-form').reset();
    document.getElementById('input-school-name').value = 'โรงเรียนพระโขนงพิทยาลัย';
    document.getElementById('input-semester').value = 'ภาคเรียนที่ 1';
    document.getElementById('input-academic-year').value = 'ปีการศึกษา 2569';
    document.getElementById('input-total-students').value = '';
    
    // Clear dynamic inputs
    document.getElementById('findings-list-inputs').innerHTML = '';
    document.getElementById('actionplans-list-inputs').innerHTML = '';
    this.addDynamicItem('findings-list-inputs');
    this.addDynamicItem('actionplans-list-inputs');

    this.photoPreviewArray = ['', '', '', '', '', ''];
    this.updatePhotoPreviews();

    this.calculateFormStats();
  },

  /**
   * Calculate form statistics on input changes
   */
  calculateFormStats() {
    const totalStudents = parseInt(document.getElementById('input-total-students').value) || 0;
    const visitedCount = parseInt(document.getElementById('input-visited-count').value) || 0;
    const onlineCount = parseInt(document.getElementById('input-online-count').value) || 0;

    // 1. Visit Stats percentages
    let visitedPercent = 0;
    let onlinePercent = 0;
    let inPersonCount = 0;
    let inPersonPercent = 0;

    if (totalStudents > 0) {
      visitedPercent = (visitedCount / totalStudents) * 100;
      onlinePercent = (onlineCount / totalStudents) * 100;
      
      inPersonCount = Math.max(0, visitedCount - onlineCount);
      inPersonPercent = (inPersonCount / totalStudents) * 100;
    }

    // Set auto-calc in DOM
    document.getElementById('calc-visited-percent').textContent = visitedPercent.toFixed(2) + '%';
    document.getElementById('calc-online-percent').textContent = onlinePercent.toFixed(2) + '%';
    document.getElementById('display-inperson-count').textContent = inPersonCount;
    document.getElementById('calc-inperson-percent').textContent = inPersonPercent.toFixed(2) + '%';

    // Placeholders updates
    document.querySelectorAll('.target-students-placeholder').forEach(el => {
      el.textContent = visitedCount; // Validate against visited count
    });

    // 2. Family Status percentages
    const complete = parseInt(document.getElementById('input-family-complete').value) || 0;
    const separated = parseInt(document.getElementById('input-family-separated').value) || 0;
    const withRelatives = parseInt(document.getElementById('input-family-with-relatives').value) || 0;
    const other = parseInt(document.getElementById('input-family-other').value) || 0;

    const familySum = complete + separated + withRelatives + other;
    const familyDiff = visitedCount - familySum;

    const completePct = visitedCount > 0 ? (complete / visitedCount * 100) : 0;
    const separatedPct = visitedCount > 0 ? (separated / visitedCount * 100) : 0;
    const relativesPct = visitedCount > 0 ? (withRelatives / visitedCount * 100) : 0;
    const otherPct = visitedCount > 0 ? (other / visitedCount * 100) : 0;

    document.getElementById('calc-family-complete-percent').textContent = completePct.toFixed(0) + '%';
    document.getElementById('calc-family-separated-percent').textContent = separatedPct.toFixed(0) + '%';
    document.getElementById('calc-family-relatives-percent').textContent = relativesPct.toFixed(0) + '%';
    document.getElementById('calc-family-other-percent').textContent = otherPct.toFixed(0) + '%';

    const familyStatusEl = document.getElementById('family-sum-status');
    if (familyStatusEl) {
      if (familyDiff === 0) {
        familyStatusEl.className = 'status-value valid';
        familyStatusEl.innerHTML = `${familySum} / ${visitedCount} คน ✅ (ครบถ้วน)`;
        document.getElementById('family-validation-message').textContent = '';
      } else {
        familyStatusEl.className = 'status-value invalid';
        const text = familyDiff > 0 ? `ขาดอีก ${familyDiff} คน` : `เกินมา ${Math.abs(familyDiff)} คน`;
        familyStatusEl.innerHTML = `${familySum} / ${visitedCount} คน ❌ (${text})`;
      }
    }

    // 3. Income Tiers percentages
    const tier1 = parseInt(document.getElementById('input-income-tier1').value) || 0;
    const tier2 = parseInt(document.getElementById('input-income-tier2').value) || 0;
    const tier3 = parseInt(document.getElementById('input-income-tier3').value) || 0;
    const tier4 = parseInt(document.getElementById('input-income-tier4').value) || 0;

    const incomeSum = tier1 + tier2 + tier3 + tier4;
    const incomeDiff = visitedCount - incomeSum;

    const t1Pct = visitedCount > 0 ? (tier1 / visitedCount * 100) : 0;
    const t2Pct = visitedCount > 0 ? (tier2 / visitedCount * 100) : 0;
    const t3Pct = visitedCount > 0 ? (tier3 / visitedCount * 100) : 0;
    const t4Pct = visitedCount > 0 ? (tier4 / visitedCount * 100) : 0;

    document.getElementById('calc-income-tier1-percent').textContent = t1Pct.toFixed(2) + '%';
    document.getElementById('calc-income-tier2-percent').textContent = t2Pct.toFixed(2) + '%';
    document.getElementById('calc-income-tier3-percent').textContent = t3Pct.toFixed(2) + '%';
    document.getElementById('calc-income-tier4-percent').textContent = t4Pct.toFixed(2) + '%';

    const incomeStatusEl = document.getElementById('income-sum-status');
    if (incomeStatusEl) {
      if (incomeDiff === 0) {
        incomeStatusEl.className = 'status-value valid';
        incomeStatusEl.innerHTML = `${incomeSum} / ${visitedCount} คน ✅ (ครบถ้วน)`;
        document.getElementById('income-validation-message').textContent = '';
      } else {
        incomeStatusEl.className = 'status-value invalid';
        const text = incomeDiff > 0 ? `ขาดอีก ${incomeDiff} คน` : `เกินมา ${Math.abs(incomeDiff)} คน`;
        incomeStatusEl.innerHTML = `${incomeSum} / ${visitedCount} คน ❌ (${text})`;
      }
    }
  },

  /**
   * Dynamic Input list logic
   */
  initDynamicListListeners() {
    this.photoPreviewArray = ['', '', '', '', '', ''];
  },

  /**
   * Add text row to Dynamic Inputs
   */
  addDynamicItem(containerId, value = '') {
    const container = document.getElementById(containerId);
    if (!container) return;

    const row = document.createElement('div');
    row.className = 'dynamic-item-row';
    row.innerHTML = `
      <input type="text" class="form-input dynamic-list-input" value="${value}" placeholder="ระบุข้อความ...">
      <button type="button" class="btn btn-danger btn-sm" onclick="app.removeDynamicItem(this)">🗑️</button>
    `;
    container.appendChild(row);
  },

  removeDynamicItem(button) {
    const row = button.parentNode;
    const container = row.parentNode;
    row.remove();
    // Keep at least one row
    if (container.children.length === 0) {
      this.addDynamicItem(container.id);
    }
  },

  /**
   * Build dynamic list inputs from string array
   */
  renderDynamicListForm(containerId, itemsArray) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = '';
    if (!itemsArray || itemsArray.length === 0) {
      this.addDynamicItem(containerId);
    } else {
      itemsArray.forEach(item => {
        this.addDynamicItem(containerId, item);
      });
    }
  },

  /**
   * Extract array values from dynamic inputs in form
   */
  getDynamicListValues(containerId) {
    const inputs = document.querySelectorAll(`#${containerId} .dynamic-list-input`);
    const values = [];
    inputs.forEach(input => {
      const val = input.value.trim();
      if (val) values.push(val);
    });
    return values;
  },

  /**
   * Photo Upload preview
   */
  triggerPhotoUpload(input, index) {
    if (input.files && input.files[0]) {
      const reader = new FileReader();
      reader.onload = (e) => {
        this.photoPreviewArray[index] = e.target.result;
        this.updatePhotoPreviews();
      };
      reader.readAsDataURL(input.files[0]);
    }
  },

  removePhoto(index) {
    this.photoPreviewArray[index] = '';
    // Clear the input file element
    const slot = document.querySelector(`.photo-slot[data-index="${index}"]`);
    if (slot) {
      const fileInput = slot.querySelector('.photo-file-input');
      if (fileInput) fileInput.value = '';
    }
    this.updatePhotoPreviews();
  },

  updatePhotoPreviews() {
    this.photoPreviewArray.forEach((base64, index) => {
      const slot = document.querySelector(`.photo-slot[data-index="${index}"]`);
      if (!slot) return;

      const placeholder = slot.querySelector('.photo-preview-placeholder');
      const img = slot.querySelector('.photo-preview-img');
      const delBtn = slot.querySelector('.delete-photo-btn');

      if (base64) {
        img.src = base64;
        img.style.display = 'block';
        placeholder.style.display = 'none';
        delBtn.style.display = 'flex';
      } else {
        img.src = '';
        img.style.display = 'none';
        placeholder.style.display = 'flex';
        delBtn.style.display = 'none';
      }
    });
  },

  /**
   * Action: Collect and Save Form Data
   */
  saveReport() {
    // Perform final validations across all steps
    for (let step = 1; step <= appState.totalSteps; step++) {
      if (!this.validateStep(step)) {
        this.showToast(`กรุณากรอกข้อมูลในขั้นตอนที่ ${step} ให้ครบถ้วนและถูกต้อง`, 'error');
        this.goToStep(step);
        return;
      }
    }

    // Collect all inputs to build Report Object
    const totalStudents = parseInt(document.getElementById('input-total-students').value) || 0;
    const visitedCount = parseInt(document.getElementById('input-visited-count').value) || 0;
    const onlineCount = parseInt(document.getElementById('input-online-count').value) || 0;
    const inPersonCount = Math.max(0, visitedCount - onlineCount);

    const complete = parseInt(document.getElementById('input-family-complete').value) || 0;
    const separated = parseInt(document.getElementById('input-family-separated').value) || 0;
    const withRelatives = parseInt(document.getElementById('input-family-with-relatives').value) || 0;
    const other = parseInt(document.getElementById('input-family-other').value) || 0;

    const tier1 = parseInt(document.getElementById('input-income-tier1').value) || 0;
    const tier2 = parseInt(document.getElementById('input-income-tier2').value) || 0;
    const tier3 = parseInt(document.getElementById('input-income-tier3').value) || 0;
    const tier4 = parseInt(document.getElementById('input-income-tier4').value) || 0;

    // Top 5 issues
    const topIssues = [];
    for (let i = 1; i <= 5; i++) {
      const label = document.getElementById(`input-issue-${i}-label`).value.trim();
      const count = parseInt(document.getElementById(`input-issue-${i}-count`).value) || 0;
      if (label || count > 0) {
        topIssues.push({ rank: i, label: label || `ประเด็นปัญหาที่ ${i}`, count });
      }
    }

    // Advisors
    const advisorTeachers = [document.getElementById('input-advisor-1').value.trim()];
    const advisor2 = document.getElementById('input-advisor-2').value.trim();
    if (advisor2) advisorTeachers.push(advisor2);

    const reportId = appState.editingReportId || 'RPT-' + Date.now().toString(36).toUpperCase();

    const reportData = {
      reportId,
      createdAt: new Date().toISOString(),
      schoolName: document.getElementById('input-school-name').value.trim(),
      schoolLogoUrl: 'pklogo.png', // Always use the attached logo
      semester: document.getElementById('input-semester').value,
      academicYear: document.getElementById('input-academic-year').value,
      classLevel: document.getElementById('input-class-level').value.trim(),
      totalStudents,
      visitPeriodStart: document.getElementById('input-visit-period-start').value.trim(),
      visitPeriodEnd: document.getElementById('input-visit-period-end').value.trim(),
      advisorTeachers,
      stat_visitedCount: visitedCount,
      stat_onlineCount: onlineCount,
      stat_inPersonCount: inPersonCount,
      
      family_complete: { count: complete, percent: visitedCount > 0 ? Math.round(complete / visitedCount * 100) : 0 },
      family_separated: { count: separated, percent: visitedCount > 0 ? Math.round(separated / visitedCount * 100) : 0 },
      family_withRelatives: { count: withRelatives, percent: visitedCount > 0 ? Math.round(withRelatives / visitedCount * 100) : 0 },
      family_other: { count: other, percent: visitedCount > 0 ? Math.round(other / visitedCount * 100) : 0 },

      incomeRanges: [
        { label: 'ต่ำกว่า 10,000 บาท', count: tier1, percent: visitedCount > 0 ? (tier1 / visitedCount * 100) : 0 },
        { label: '10,000 – 30,000 บาท', count: tier2, percent: visitedCount > 0 ? (tier2 / visitedCount * 100) : 0 },
        { label: '30,000 – 50,000 บาท', count: tier3, percent: visitedCount > 0 ? (tier3 / visitedCount * 100) : 0 },
        { label: 'มากกว่า 50,000 บาท', count: tier4, percent: visitedCount > 0 ? (tier4 / visitedCount * 100) : 0 }
      ],
      
      topIssues,
      notableFindings: this.getDynamicListValues('findings-list-inputs'),
      actionPlans: this.getDynamicListValues('actionplans-list-inputs'),
      photos: [...this.photoPreviewArray],
      
      summaryText: document.getElementById('input-summary-text').value.trim(),
      signSupervisorName: document.getElementById('input-sign-supervisor-name').value.trim(),
      signSupervisorTitle: document.getElementById('input-sign-supervisor-title').value.trim(),
      quotation: document.getElementById('input-quotation').value.trim()
    };

    // Save to State
    if (appState.editingReportId) {
      const idx = appState.reports.findIndex(r => r.reportId === reportId);
      if (idx !== -1) appState.reports[idx] = reportData;
    } else {
      appState.reports.unshift(reportData);
    }

    // Save to LocalStorage
    this.saveReportsToStorage();
    this.showToast(appState.editingReportId ? 'แก้ไขข้อมูลเรียบร้อย!' : 'บันทึกรายงานสำเร็จ!', 'success');

    // Reset Editing ID
    appState.editingReportId = null;

    // View the Report
    this.viewReport(reportId);
  },

  /**
   * Action: Open Report View with Rendered content
   */
  viewReport(reportId) {
    const report = appState.reports.find(r => r.reportId === reportId);
    if (!report) {
      this.showToast('ไม่พบข้อมูลรายงานที่ต้องการ', 'error');
      this.switchView('dashboard');
      return;
    }

    appState.currentReportId = reportId;
    this.renderReportContent(report);
    this.switchView('report');
  },

  /**
   * Action: Trigger form editing based on current report ID
   */
  editCurrentReport() {
    if (appState.currentReportId) {
      this.editReport(appState.currentReportId);
    }
  },

  /**
   * Action: Delete specific report
   */
  deleteReport(reportId, event) {
    if (event) event.stopPropagation();

    if (confirm('คุณยืนยันที่จะลบรายงานนี้ใช่หรือไม่? การลบข้อมูลนี้จะไม่สามารถกู้คืนได้')) {
      appState.reports = appState.reports.filter(r => r.reportId !== reportId);
      this.saveReportsToStorage();
      this.showToast('ลบรายงานเรียบร้อยแล้ว', 'success');
      this.renderDashboard();
    }
  },

  /**
   * Action: Filter Dashboard Reports List
   */
  filterReports() {
    this.renderDashboard();
  },

  /**
   * Dashboard Rendering
   */
  renderDashboard() {
    const grid = document.getElementById('reports-grid');
    if (!grid) return;

    // Apply Filter Criteria
    const semFilter = document.getElementById('filter-semester').value;
    const yearFilter = document.getElementById('filter-year').value;
    const searchVal = document.getElementById('search-input').value.trim().toLowerCase();

    const filtered = appState.reports.filter(r => {
      if (semFilter && r.semester !== semFilter) return false;
      if (yearFilter && r.academicYear !== yearFilter) return false;
      
      if (searchVal) {
        const matchClass = r.classLevel.toLowerCase().includes(searchVal);
        const matchAdvisors = r.advisorTeachers.some(t => t.toLowerCase().includes(searchVal));
        const matchSchool = r.schoolName.toLowerCase().includes(searchVal);
        if (!matchClass && !matchAdvisors && !matchSchool) return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <div class="empty-icon">🔍</div>
          <h3>ไม่พบรายงานที่ตรงกับการค้นหา</h3>
          <p>ลองปรับฟิลเตอร์หรือคำค้นหาของคุณอีกครั้ง</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = '';
    filtered.forEach(report => {
      const card = document.createElement('div');
      card.className = 'report-card';
      card.onclick = () => this.viewReport(report.reportId);

      const tPercent = report.totalStudents > 0 ? (report.stat_visitedCount / report.totalStudents * 100).toFixed(0) : 0;
      
      card.innerHTML = `
        <div class="card-top">
          <h3 class="card-title">${report.classLevel}</h3>
          <span class="card-semester-badge">${report.semester}</span>
        </div>
        <div class="card-meta-line">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89l-.06-.582V9.397zM6 10.546l1.394.598a3 3 0 002.396 0l7.98-3.42V12.75a2.25 2.25 0 01-2.25 2.25H9.866a9.01 9.01 0 00-1.05.174 1 1 0 01-.89-.89l-.06-.582V10.546z"/></svg>
          ${report.schoolName}
        </div>
        <div class="card-meta-line">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd"/></svg>
          ${report.advisorTeachers.join(', ')}
        </div>
        <div class="card-meta-line">
          📅 ${report.academicYear}
        </div>
        
        <div class="card-stats-mini">
          <div class="mini-stat">
            <span class="mini-stat-label">นร. ทั้งหมด</span>
            <span class="mini-stat-value">${report.totalStudents} คน</span>
          </div>
          <div class="mini-stat">
            <span class="mini-stat-label">เยี่ยมแล้ว</span>
            <span class="mini-stat-value">${report.stat_visitedCount} คน (${tPercent}%)</span>
          </div>
        </div>

        <div class="card-actions">
          <button class="btn btn-secondary btn-sm" onclick="app.editReport('${report.reportId}', event)">✏️ แก้ไข</button>
          <button class="btn btn-danger btn-sm" onclick="app.deleteReport('${report.reportId}', event)">🗑️ ลบ</button>
        </div>
      `;
      grid.appendChild(card);
    });
  },

  /**
   * A4 Infographic Report Rendering
   * Build report elements in full detail
   */
  renderReportContent(data) {
    const container = document.getElementById('a4-report-content');
    if (!container) return;

    // Reset A4 Content
    container.innerHTML = '';

    // Calculate dynamic values for conic gradient
    const completePercent = data.family_complete.percent;
    const separatedPercent = data.family_separated.percent;
    const relativesPercent = data.family_withRelatives.percent;
    const otherPercent = data.family_other.percent;

    const slice1 = completePercent;
    const slice2 = slice1 + separatedPercent;
    const slice3 = slice2 + relativesPercent;
    
    // Conic gradient style for family status donut chart
    const donutGradient = `conic-gradient(
      #2B5EA7 0% ${slice1}%, 
      #5B9BD5 ${slice1}% ${slice2}%, 
      #A5C8E1 ${slice2}% ${slice3}%, 
      #E8B54D ${slice3}% 100%
    )`;

    // Max count for scaling the horizontal income bars
    const maxIncomeCount = Math.max(...data.incomeRanges.map(r => r.count), 1);

    // Build School Logo tag - Always pklogo.png
    const logoUrl = 'pklogo.png';

    // Render stats
    const visitedPercent = data.totalStudents > 0 ? (data.stat_visitedCount / data.totalStudents * 100).toFixed(1) : 0;
    const onlinePercent = data.totalStudents > 0 ? (data.stat_onlineCount / data.totalStudents * 100).toFixed(1) : 0;
    const inPersonPercent = data.totalStudents > 0 ? (data.stat_inPersonCount / data.totalStudents * 100).toFixed(1) : 0;

    // Render top issues list
    let issuesHtml = '';
    if (data.topIssues && data.topIssues.length > 0) {
      data.topIssues.forEach(issue => {
        issuesHtml += `
          <div class="issue-item">
            <div class="issue-badge rank-${issue.rank}">${issue.rank}</div>
            <div class="issue-label">${issue.label}</div>
            <div class="issue-count">${issue.count} คน</div>
          </div>
        `;
      });
    } else {
      issuesHtml = '<div class="empty-list-txt">ไม่มีข้อมูลประเด็นปัญหา</div>';
    }

    // Render findings
    let findingsHtml = '';
    if (data.notableFindings && data.notableFindings.length > 0) {
      data.notableFindings.forEach(finding => {
        findingsHtml += `
          <li class="finding-item">
            <span class="check-icon">✓</span>
            <div>${finding}</div>
          </li>
        `;
      });
    } else {
      findingsHtml = '<div class="empty-list-txt">ไม่มีข้อมูลจุดเด่น</div>';
    }

    // Render action plans
    let actionsHtml = '';
    if (data.actionPlans && data.actionPlans.length > 0) {
      data.actionPlans.forEach(plan => {
        actionsHtml += `
          <li class="action-item">
            <span class="bullet-icon">▪</span>
            <div>${plan}</div>
          </li>
        `;
      });
    } else {
      actionsHtml = '<div class="empty-list-txt">ไม่มีข้อมูลแนวทางการช่วยเหลือ</div>';
    }

    // Render Income bars
    let incomeBarsHtml = '';
    data.incomeRanges.forEach(income => {
      const fillPercent = (income.count / maxIncomeCount) * 100;
      incomeBarsHtml += `
        <div class="bar-row">
          <span class="bar-label" title="${income.label}">${income.label}</span>
          <div class="bar-track">
            <div class="bar-fill" style="width: ${fillPercent}%;"></div>
          </div>
          <span class="bar-value">${income.count} ครอบครัว (${income.percent.toFixed(1)}%)</span>
        </div>
      `;
    });

    // Render Photos Grid
    let photoGridHtml = '';
    for (let idx = 0; idx < 6; idx++) {
      const photo = data.photos[idx];
      if (photo) {
        photoGridHtml += `
          <div class="photo-grid-item">
            <img src="${photo}" alt="ภาพกิจกรรม ${idx+1}" />
          </div>
        `;
      } else {
        photoGridHtml += `
          <div class="photo-grid-item">
            <div class="photo-grid-placeholder">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="camera-icon"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path><circle cx="12" cy="13" r="4"></circle></svg>
              <span>ไม่มีรูปภาพ</span>
            </div>
          </div>
        `;
      }
    }

    // Build overall A4 Template HTML
    container.innerHTML = `
      <!-- Corner decorations -->
      <div class="corner-decoration top-left"></div>
      <div class="corner-decoration top-right"></div>
      <div class="corner-decoration bottom-left"></div>
      <div class="corner-decoration bottom-right"></div>

      <!-- REPORT HEADER -->
      <div class="report-header">
        <div class="report-header-badge">
          <img src="${logoUrl}" class="header-school-logo" alt="School Logo" />
        </div>
        <h1>รายงานสรุปผลการเยี่ยมบ้านนักเรียน</h1>
        <h2>ระบบดูแลช่วยเหลือนักเรียน โรงเรียนพระโขนงพิทยาลัย</h2>
        <div class="report-header-sub">${data.semester} ${data.academicYear}</div>
        
        <div class="report-meta">
          <span class="report-meta-item">📚 ระดับชั้น: <strong>${data.classLevel}</strong> (นักเรียนทั้งหมด ${data.totalStudents} คน)</span>
          <span class="report-meta-item">📅 ระยะเวลา: <strong>${data.visitPeriodStart} – ${data.visitPeriodEnd}</strong></span>
          <span class="report-meta-item">👨‍🏫 ครูที่ปรึกษา: <strong>${data.advisorTeachers.join(', ')}</strong></span>
        </div>
      </div>

      <!-- REPORT BODY -->
      <div class="report-body">
        
        <!-- Section 1: Stats -->
        <div class="section-title">
          <span class="section-num">1</span> สถิติผลการออกเยี่ยมบ้านนักเรียน
        </div>
        <div class="stats-row">
          <div class="stat-card">
            <div class="stat-icon">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            </div>
            <div class="stat-label">นร. ทั้งหมดในห้อง</div>
            <div class="stat-number">${data.totalStudents}</div>
            <div class="stat-sub">คน</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon" style="background-color: #e8f8f5; color: var(--success-green);">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <div class="stat-label">เยี่ยมเรียบร้อยแล้ว</div>
            <div class="stat-number">${data.stat_visitedCount}</div>
            <div class="stat-sub">${visitedPercent}%</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon" style="background-color: #ebf5fb; color: var(--light-blue);">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
            </div>
            <div class="stat-label">เยี่ยมรูปแบบออนไลน์</div>
            <div class="stat-number">${data.stat_onlineCount}</div>
            <div class="stat-sub">${onlinePercent}%</div>
          </div>
          <div class="stat-card">
            <div class="stat-icon" style="background-color: #fef9e7; color: var(--gold-accent);">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            </div>
            <div class="stat-label">เยี่ยม ณ บ้านนักเรียน</div>
            <div class="stat-number">${data.stat_inPersonCount}</div>
            <div class="stat-sub">${inPersonPercent}%</div>
          </div>
        </div>

        <!-- Row Grid: Family (Pie/Donut) & Income (Bars) -->
        <div class="report-grid">
          <div>
            <div class="section-title">
              <span class="section-num">2</span> สถานภาพทางครอบครัว (นร.ที่เยี่ยม)
            </div>
            <div class="donut-chart-container">
              <div class="donut-chart" style="background: ${donutGradient};">
                <div class="donut-hole">
                  <span class="donut-value">${completePercent}%</span>
                  <span class="donut-label">อยู่ร่วมกัน</span>
                </div>
              </div>
              <ul class="chart-legend">
                <li><span class="legend-color" style="background-color:#2B5EA7;"></span> อยู่ร่วมกัน: ${completePercent}% (${data.family_complete.count} คน)</li>
                <li><span class="legend-color" style="background-color:#5B9BD5;"></span> หย่าร้าง/แยกกัน: ${separatedPercent}% (${data.family_separated.count} คน)</li>
                <li><span class="legend-color" style="background-color:#A5C8E1;"></span> อาศัยอยู่กับญาติ: ${relativesPercent}% (${data.family_withRelatives.count} คน)</li>
                <li><span class="legend-color" style="background-color:#E8B54D;"></span> อื่นๆ: ${otherPercent}% (${data.family_other.count} คน)</li>
              </ul>
            </div>
          </div>
          <div>
            <div class="section-title">
              <span class="section-num">3</span> สภาพเศรษฐกิจครัวเรือน (รายได้/เดือน)
            </div>
            <div class="bar-chart">
              ${incomeBarsHtml}
            </div>
          </div>
        </div>

        <!-- Row Grid: Issues (Top 5) & Notable Findings -->
        <div class="report-grid">
          <div>
            <div class="section-title">
              <span class="section-num">4</span> ปัญหา/อุปสรรคที่พบมากสุด 5 อันดับ
            </div>
            <div class="issues-list">
              ${issuesHtml}
            </div>
          </div>
          <div>
            <div class="section-title">
              <span class="section-num">5</span> จุดเด่น/ด้านบวกที่พบในนร.
            </div>
            <ul class="findings-list">
              ${findingsHtml}
            </ul>
          </div>
        </div>

        <!-- Row Grid: Action Plans & Photos -->
        <div class="report-grid">
          <div>
            <div class="section-title">
              <span class="section-num">6</span> แนวทางช่วยเหลือ/พัฒนาร่วมกัน
            </div>
            <ul class="action-list">
              ${actionsHtml}
            </ul>
          </div>
          <div>
            <div class="section-title">
              <span class="section-num">7</span> ภาพกิจกรรมการออกเยี่ยมบ้าน
            </div>
            <div class="photo-grid">
              ${photoGridHtml}
            </div>
          </div>
        </div>

        <!-- Summary analysis -->
        <div class="summary-box">
          <div class="summary-title">📝 อภิปรายและสรุปผลภาพรวมการเยี่ยมบ้านนักเรียน</div>
          <p>${data.summaryText}</p>
        </div>

        <!-- Footer Signatures & Quotes -->
        <div class="bottom-area">
          <div class="signature-row">
            <div class="signature-block">
              <div class="signature-line"></div>
              <div class="signature-name">( ${data.advisorTeachers[0] || '......................................................'} )</div>
              <div class="signature-title">ครูที่ปรึกษาคนที่ 1</div>
            </div>
            <div class="signature-block">
              <div class="signature-line"></div>
              <div class="signature-name">( ${data.advisorTeachers[1] || '......................................................'} )</div>
              <div class="signature-title">ครูที่ปรึกษาคนที่ 2</div>
            </div>
            <div class="signature-block">
              <div class="signature-line"></div>
              <div class="signature-name">( ${data.signSupervisorName || '......................................................'} )</div>
              <div class="signature-title">${data.signSupervisorTitle || 'หัวหน้าระดับชั้น'}</div>
            </div>
          </div>
          <div class="quotation">${data.quotation}</div>
        </div>
      </div>
    `;
  },

  /**
   * Action: Open Print dialogue
   */
  printReport() {
    window.print();
  },

  /**
   * Action: Export Report to PDF (using html2canvas + jsPDF)
   */
  async exportPDF() {
    const reportId = appState.currentReportId;
    const report = appState.reports.find(r => r.reportId === reportId);
    const fileName = report 
      ? `รายงานสรุปผลเยี่ยมบ้าน_${report.classLevel.replace(/\s+/g, '')}.pdf` 
      : 'รายงานสรุปผลการเยี่ยมบ้านนักเรียน.pdf';

    this.showToast('กำลังเตรียมโครงสร้างรายงาน... กรุณารอสักครู่', 'info');

    try {
      // 1. Load html2canvas and jsPDF dynamically if not loaded
      if (!window.html2canvas) {
        await this.loadScript('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js');
      }
      if (!window.jspdf) {
        await this.loadScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');
      }

      const reportEl = document.getElementById('a4-report-content');

      // Use html2canvas to capture elements
      const canvas = await html2canvas(reportEl, {
        scale: 2, // High resolution scale
        useCORS: true, // Allow cross-origin images
        allowTaint: true,
        backgroundColor: '#ffffff',
        logging: false
      });

      const imgData = canvas.toDataURL('image/jpeg', 0.95);
      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210; // A4 size width in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      pdf.addImage(imgData, 'JPEG', 0, 0, imgWidth, imgHeight);
      pdf.save(fileName);

      this.showToast('ดาวน์โหลด PDF สำเร็จ!', 'success');
    } catch (err) {
      console.error("Error generating PDF:", err);
      this.showToast('ไม่สามารถส่งออก PDF ได้ กรุณาใช้ระบบสั่งพิมพ์ของเบราว์เซอร์แทน', 'error');
    }
  },

  /**
   * Helper to load scripts dynamically
   */
  loadScript(src) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = src;
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  },

  /**
   * Action: Copy sharing link to clipboard
   */
  shareReport() {
    if (!appState.currentReportId) return;

    const shareUrl = `${window.location.origin}${window.location.pathname}?reportId=${appState.currentReportId}`;
    
    navigator.clipboard.writeText(shareUrl)
      .then(() => {
        this.showToast('📋 คัดลอกลิงก์แชร์รายงานแล้ว! ส่งต่อให้ผู้บริหารหรือเพื่อนครูได้เลย', 'success');
      })
      .catch(err => {
        console.error('Could not copy text: ', err);
        this.showToast('คัดลอกลิงก์ไม่สำเร็จ', 'error');
      });
  },

  /**
   * Show Toast Notification
   * @param {string} msg - The notification message
   * @param {string} type - 'success', 'info', 'error'
   */
  showToast(msg, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <span>${msg}</span>
    `;

    container.appendChild(toast);

    // Auto remove after 3s (matched with CSS animation)
    setTimeout(() => {
      toast.remove();
    }, 3000);
  }
};

// Start the Application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  app.init();
});
