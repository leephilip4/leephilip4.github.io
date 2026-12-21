const projectsData = [
    {
        id: 1,
        category: 'WEB',
        categoryLabel: 'web Portal & SQL',
        title: 'Kirinyaga Express Sacco Fleet System',
        summary: 'Matatu dispatch portal and 4-table SQL database tracking routes, fares, fuel expenses, and net profit',
        tech: ['HTML5/CSS3', 'JavaScript', 'SQL', 'localStorage'],
        highlights:[
            'Regex validation for kenyan number plates (e.g., KDJ 412M).',
            'Automated route fare and net trip profit calculator.',
            'Normalized 4-table SQL with 12 analytical JOIN and GROUP BY queries.'
        ]
    },
    {
    id: 2,
    category: 'NET',
    categoryLabel: 'Networking & NOC Suite',
    title: 'Kirinyaga ISP & CIDR Subnet Lab',
    summary: 'Three-module ISP toolkit featuring an IPv4 CIDR subnet calculator, fiber download estimator, and Kanban NOC ticket board.',
    tech: ['Bitwise JS', 'IPv4 CIDR', 'Kanban UI', 'Regex'],
    highlights: [
      'Calculates Subnet Mask, Network ID, Broadcast IP, and usable hosts for /24 to /30.',
      '85%-throughput Fiber Download Time Estimator for real-world bandwidth planning.',
      '3-column NOC support board with SLA priority badges and billing late-fee logic.'
    ]
},
{
    id: 3,
    category: 'SQL',
    categoryLabel: 'Agri-Tech & Database',
    title: 'Kirinyaga Agri-Fresh Cooperative Portal',
    summary: 'Weighbridge intake and farmer payout ledger with crate tare deductions, Grade A/B/C multipliers, and M-Pesa CSV export.',
    tech: ['JavaScript', '3NF SQL', 'CSV Blob Export', 'Excel'],
    highlights: [
      'Validates KNY-XXX farmer IDs and 10-digit Kenyan M-Pesa numbers.',
      'Generates bulk M-Pesa disbursement CSV batches for unpaid deliveries.',
      'Backed by a 4-table normalized database (Farmers, Crops, Deliveries, Disbursements).'
    ]
  },
   {
    id: 4,
    category: 'WEB',
    categoryLabel: 'Agri-Tech Web App',
    title: 'Kirinyaga Tea Factory Weighbridge',
    summary: 'Buying center green leaf weighing register with moisture deductions and monthly + annual bonus projections.',
    tech: ['HTML5', 'CSS Grid', 'Modular JS', 'localStorage'],
    highlights: [
      'Validates KTDA-style grower numbers (KR-04512) and leaf moisture conditions.',
      'Computes net green leaf weight, monthly rate (KES 25/kg), and estimated bonus.',
      'Clean separation of concerns with external JavaScript architecture.'
    ]
},
{
    id: 5,
    category: 'WEB',
    categoryLabel: 'Healthcare Portal',
    title: 'Nduini Hospital Outpatient Portal',
    summary: 'Patient intake, triage status tracking, and pharmacy billing portal built for local clinic workflows.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Regex'],
    highlights: [
      'Strict validation for patient names, Kenyan phone numbers, age, and drug costs.',
      'Real-time summary KPI cards and instant Pending/Completed status toggling.',
      'Live search filtering across patient records persisted in localStorage.'
    ]
  },
   {
    id: 6,
    category: 'SQL',
    categoryLabel: 'Database & Systems Design',
    title: 'Kirinyaga County Library & Flowcharts',
    summary: 'Relational library circulation system with automatic overdue fine math and draw.io system flowcharts.',
    tech: ['SQL', 'draw.io', 'JavaScript', 'DFD / ERD'],
    highlights: [
      '4-table SQL schema enforcing UNIQUE, CHECK, and FOREIGN KEY integrity.',
      'Automatic due-date calculation and KES 50/day overdue fine tracking.',
      'Accompanied by color-coded M-Pesa tariff logic and circulation flowcharts.'
    ]
}
];
const projectsGrid = document.getElementById('projectsGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const projectModal = document.getElementById('projectModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

function renderProjects(filter = 'ALL') {
  projectsGrid.innerHTML ='';
  const filtered = filter === 'ALL'
  ? projectsData
  : projectsData.filter(p => p.category === filter);
  filtered.forEach(project => {
    const card = document.createElement('div');
    card.className = 'project-card';
    const techBadges = project.tech.map(t => `<span>${t}</span>`).join('');
    card.innerHTML=`
    <div>
    <div class="project-cat">${project.categoryLabel}</div>
    <h3>${project.title}</h3>
    <p>${project.summary}</p>
    <div class="tech-row">${techBadges}</div>
    </div>
    <button type="button" class="details-btn" onclick="openCaseStudy(${project.id})">
    view Architecture &amp; Features
    </button>
     `;
    projectsGrid.appendChild(card);  
  });
}
function openCaseStudy(id){
  const project = projectsData.find(p => p.id === id);
  if(!project)return;
  document.getElementById('modalTitle').textContent = project.title;
  document.getElementById('modalDesc').textContent = project.summary;
  const list = document.getElementById('modalHighlights');
  list.innerHTML = project.highlights.map(item => `<li>${item}</li>`).join('');

  projectModal.style.display = 'flex';
}
closeModalBtn.addEventListener('click', () => {
  projectModal.style.display = 'none';
});
projectModal.addEventListener('click', (e)=>{
  if(e.target === projectModal){
    projectModal.style.display = 'none';
  }
});
filterButtons.forEach(btn =>{
  btn.addEventListener('click', () =>{
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProjects(btn.dataset.filter);
  });
});
contactForm.addEventListener('submit', (e)=>{
  e.preventDefault();
  const name = document.getElementById('senderName').value.trim();
  const email = document.getElementById('senderEmail').value.trim();
  const message = document.getElementById('senderMessage').value.trim();

  if(name.length < 2 || !email.includes('@')|| message.length <5){
    formFeedback.style.color = '#f87171';
    formFeedback.textContent = 'Please fill in all fields with valid details';
    return;
  }
  window.location.href = `mailto:leephilip697@gmail.com?subject=${encodeURIComponent('Portfolio message from ' + name)}&body=${encodeURIComponent(message + '\n\nReply to: ' + email)}`;
formFeedback.style.color = '#34d399';
formFeedback.textContent = `Thank you, ${name}! Press send in your email app to deliver the message.`;
});
renderProjects();