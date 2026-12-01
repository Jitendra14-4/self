/**
 * ==============================================================================
 * MAKRO PLATFORM ENGINE — JITENDRA KUMAR JENA
 * Client-Side Interactivity, Live Sandboxes, Filter System & API Handlers
 * ==============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initProjectFilters();
  initProjectModals();
  initPaddyMoistureSimulator();
  initRagCacheSimulator();
  initFaqAccordion();
  initContactForm();
  initDatabaseInspector();
});

/* ==============================================================================
   1. NAVBAR & MOBILE DRAWER
   ============================================================================== */
function initNavbar() {
  const toggleBtn = document.getElementById('mobileMenuToggle');
  const drawer = document.getElementById('mobileDrawer');
  const navLinks = document.querySelectorAll('.makro-nav-link');

  if (toggleBtn && drawer) {
    toggleBtn.addEventListener('click', () => {
      drawer.classList.toggle('open');
      const icon = toggleBtn.querySelector('i');
      if (icon) {
        icon.classList.toggle('bi-list');
        icon.classList.toggle('bi-x');
      }
    });

    // Close drawer on link click
    drawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        drawer.classList.remove('open');
        const icon = toggleBtn.querySelector('i');
        if (icon) {
          icon.classList.add('bi-list');
          icon.classList.remove('bi-x');
        }
      });
    });
  }

  // Active section indicator on scroll
  window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section[id]');
    
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

/* ==============================================================================
   2. PROJECT FILTERING SYSTEM
   ============================================================================== */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-pill-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (filterValue === 'all' || cardCategory === filterValue) {
          card.style.display = 'flex';
          card.style.opacity = '0';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==============================================================================
   3. PROJECT ARCHITECTURE MODAL
   ============================================================================== */
const projectDetailsData = {
  'student-management-rag': {
    title: 'Student Management System & RAG QA Chatbot',
    badge: 'AI & Full-Stack • 90% Test Accuracy',
    overview: 'An enterprise-grade academic operations platform combined with an intelligent Retrieval-Augmented Generation (RAG) assistant for automated student inquiry resolution.',
    architecture: [
      'Backend: Python, Flask REST API with role-based routing (Admin, Faculty, Student)',
      'RAG Engine: In-memory cached vector embeddings to index university ordinances, exam schedules, and syllabus documents',
      'Retrieval Optimization: Sub-20ms cache hit response time with 90% validated question-answering accuracy',
      'Database: MySQL relational schema tracking students, course enrollments, attendance records, and grade metrics'
    ],
    outcomes: 'Reduced manual administrative inquiry turnaround by 75% with zero hallucinated test outputs.',
    github: 'https://github.com/Jitendra14-4'
  },
  'sales-data-analysis': {
    title: 'Sales Data Analysis Dashboard',
    badge: 'Data Science & BI • Pandas + SQL',
    overview: 'High-throughput business intelligence pipeline cleaning, aggregating, and visualizing multi-region commercial sales transactions.',
    architecture: [
      'ETL Pipeline: Python and Pandas for null handling, currency normalization, and outlier detection',
      'SQL Query Optimization: Complex group-by, window functions, and month-over-month profit margin calculations',
      'Visualization Layer: Power BI and Seaborn/Matplotlib dashboards visualizing regional revenue trends and product sales velocity',
      'Reporting: Automated export to Excel sheets with key management KPIs'
    ],
    outcomes: 'Identified three underperforming product segments and highlighted regional growth opportunities.',
    github: 'https://github.com/Jitendra14-4'
  },
  'hospital-management-system': {
    title: 'Electronic Hospital Management System',
    badge: 'Healthcare Full-Stack • Django & Flask',
    overview: 'Clinical operations and appointment scheduling system ensuring airtight doctor availability and patient electronic health records (EHR).',
    architecture: [
      'Authentication: Multi-level role-based authorization (Patients, Doctors, Hospital Desk Staff)',
      'API Design: RESTful endpoints for real-time doctor slot booking, cancellation, and medical history retrieval',
      'Data Integrity: MySQL database enforcing referential constraints, appointment overlap prevention, and audit logs',
      'Frontend: Responsive UI built with HTML5, CSS3, JavaScript, and Bootstrap 5'
    ],
    outcomes: 'Completely eliminated double-booking conflicts and streamlined patient registration queues.',
    github: 'https://github.com/Jitendra14-4'
  },
  'paddy-moisture-detection': {
    title: 'Paddy Moisture Detection System',
    badge: 'Machine Learning • Agricultural QA',
    overview: 'Agricultural grain suitability classification engine deployed to automate moisture compliance during government grain procurement.',
    architecture: [
      'Data Analysis: Exploratory Data Analysis (EDA) on grain moisture sensor telemetry across varying temperatures and humidity',
      'Classification Logic: Implemented decision algorithms enforcing the statutory 14.0% government procurement ceiling',
      'Decision Pipeline: Classifies grain samples into Approved (Procurement Ready), Conditional (Requires Drying), and Rejected (High Spoilage Risk)',
      'Backend: Python logic with SQLite storage for batch audit history'
    ],
    outcomes: 'Prevented post-harvest storage losses by ensuring grain batches comply with warehousing standards.',
    github: 'https://github.com/Jitendra14-4'
  },
  'student-marks-prediction': {
    title: 'Student Marks Prediction System',
    badge: 'Predictive Analytics • Scikit-Learn',
    overview: 'Machine learning regression suite evaluating historical academic performance, study habits, and attendance telemetry to forecast final exam scores.',
    architecture: [
      'Algorithms: Linear Regression and Random Forest Regressor implemented in Scikit-Learn',
      'Evaluation Metrics: Achieved an R² coefficient of determination of 0.92 with low Mean Squared Error (MSE)',
      'Deployment: Flask web service providing an interactive prediction interface for academic counselors',
      'Feature Engineering: Weighted study hours, attendance ratio, and internal assessment test trends'
    ],
    outcomes: 'Empowered educators to proactively identify at-risk students 6 weeks before final board examinations.',
    github: 'https://github.com/Jitendra14-4'
  },
  'ai-job-finder': {
    title: 'AI-Based Job Finder & Semantic Match Engine',
    badge: 'NLP & Web Scraping • Cosine Similarity',
    overview: 'Intelligent candidate-job matching engine extracting developer competencies and ranking relevant job postings.',
    architecture: [
      'Resume Parsing: NLP tokenization extracting key skills (Python, Django, SQL, Data Science, QA)',
      'Requisition Scraper: BeautifulSoup scraper collecting live technical job listings and requirements',
      'Matching Algorithm: Vector space cosine similarity scoring to rank job matches by semantic relevance',
      'Interface: Interactive dashboard presenting top matches with skill gap recommendations'
    ],
    outcomes: 'Enabled candidates to instantly discover jobs matching their exact technical stack with high relevance.',
    github: 'https://github.com/Jitendra14-4'
  }
};

function initProjectModals() {
  const modalBackdrop = document.getElementById('projectModal');
  const closeBtn = document.getElementById('closeModalBtn');
  const inspectButtons = document.querySelectorAll('[data-inspect-project]');

  if (!modalBackdrop) return;

  inspectButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const slug = btn.getAttribute('data-inspect-project');
      const data = projectDetailsData[slug];

      if (data) {
        document.getElementById('modalTitle').textContent = data.title;
        document.getElementById('modalBadge').textContent = data.badge;
        document.getElementById('modalOverview').textContent = data.overview;
        
        const archList = document.getElementById('modalArchitectureList');
        archList.innerHTML = '';
        data.architecture.forEach(item => {
          const li = document.createElement('li');
          li.className = 'timeline-bullet-item';
          li.innerHTML = `<i class="bi bi-arrow-right-circle-fill text-dark me-2"></i><span>${item}</span>`;
          archList.appendChild(li);
        });

        document.getElementById('modalOutcomes').textContent = data.outcomes;
        document.getElementById('modalGithubBtn').href = data.github;

        modalBackdrop.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modalBackdrop.classList.remove('active');
      document.body.style.overflow = 'auto';
    });
  }

  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) {
      modalBackdrop.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
  });
}

/* ==============================================================================
   4. INTERACTIVE SANDBOX 1: PADDY MOISTURE DECISION ENGINE
   ============================================================================== */
function initPaddyMoistureSimulator() {
  const moistureInput = document.getElementById('moistureRange');
  const moistureValueDisplay = document.getElementById('moistureValueDisplay');
  const tempInput = document.getElementById('tempRange');
  const tempValueDisplay = document.getElementById('tempValueDisplay');
  const evaluateBtn = document.getElementById('evaluateMoistureBtn');
  const outputBox = document.getElementById('moistureOutputBox');
  const resultTitle = document.getElementById('moistureResultTitle');
  const resultDesc = document.getElementById('moistureResultDesc');
  const resultMetric = document.getElementById('moistureResultMetric');

  if (!moistureInput || !evaluateBtn) return;

  function updateMoistureValues() {
    const moisture = parseFloat(moistureInput.value);
    moistureValueDisplay.textContent = `${moisture.toFixed(1)}%`;
    if (tempInput && tempValueDisplay) {
      tempValueDisplay.textContent = `${tempInput.value}°C`;
    }

    // Dynamic decision calculation
    outputBox.className = 'decision-output-box';
    if (moisture <= 14.0) {
      outputBox.classList.add('suitable');
      resultTitle.textContent = 'STATUS: APPROVED FOR PROCUREMENT';
      resultTitle.style.color = '#059669';
      resultDesc.textContent = 'Grain moisture satisfies statutory Mandi procurement ceiling (<= 14.0%). Safe for central godown storage and long-term milling without microbial heating.';
      resultMetric.textContent = `Moisture Delta: ${(14.0 - moisture).toFixed(1)}% safe margin • Shelf Life: 12-18 Months`;
    } else if (moisture <= 17.0) {
      outputBox.classList.add('conditional');
      resultTitle.textContent = 'STATUS: CONDITIONAL — DRYING REQUIRED';
      resultTitle.style.color = '#d97706';
      resultDesc.textContent = 'Grain moisture is above acceptable intake threshold. Requires mechanical hot-air or sun drying to reduce moisture to 14.0% before acceptance.';
      resultMetric.textContent = `Excess Moisture: +${(moisture - 14.0).toFixed(1)}% • Estimated Drying Time: 18-24 Hours`;
    } else {
      outputBox.classList.add('unsuitable');
      resultTitle.textContent = 'STATUS: REJECTED — EXCESS MOISTURE HAZARD';
      resultTitle.style.color = '#dc2626';
      resultDesc.textContent = 'Moisture level exceeds maximum allowable limits (> 17.0%). High risk of mold proliferation, discoloration, and rapid post-harvest spoilage.';
      resultMetric.textContent = `Excess Moisture: +${(moisture - 14.0).toFixed(1)}% • Spoilage Risk Index: CRITICAL`;
    }
  }

  moistureInput.addEventListener('input', updateMoistureValues);
  if (tempInput) tempInput.addEventListener('input', updateMoistureValues);
  evaluateBtn.addEventListener('click', updateMoistureValues);

  // Initial trigger
  updateMoistureValues();
}

/* ==============================================================================
   5. INTERACTIVE SANDBOX 2: RAG EMBEDDINGS CACHE SIMULATOR
   ============================================================================== */
function initRagCacheSimulator() {
  const queryInput = document.getElementById('ragQueryInput');
  const runBtn = document.getElementById('runRagQueryBtn');
  const chipBtns = document.querySelectorAll('.rag-chip-btn');
  const logBox = document.getElementById('ragConsoleLog');

  if (!queryInput || !runBtn) return;

  const cacheStore = {
    'How does the RAG system retrieve student exam marks?': {
      cached: true,
      latency: 14,
      similarity: 0.942,
      response: "Retrieval from MySQL indexed tables with in-memory vector embeddings. Returns roll number, GPA, and subject breakdown instantly."
    },
    'What are the government paddy procurement moisture standards?': {
      cached: true,
      latency: 18,
      similarity: 0.965,
      response: "Standard procurement norms dictate a maximum moisture threshold of 14.0%. Grain exceeding this limit requires drying before mill procurement."
    },
    'How does doctor appointment scheduling prevent double-booking?': {
      cached: true,
      latency: 12,
      similarity: 0.951,
      response: "Flask backend enforces database-level SQL transaction locks with doctor shift schedule constraints, returning HTTP 409 Conflict upon overlap."
    }
  };

  chipBtns.forEach(chip => {
    chip.addEventListener('click', () => {
      queryInput.value = chip.getAttribute('data-query');
      executeRagQuery();
    });
  });

  runBtn.addEventListener('click', executeRagQuery);

  function executeRagQuery() {
    const query = queryInput.value.trim();
    if (!query) return;

    logBox.innerHTML = `<span style="color:#a5b2cf;">[VECTOR SCAN] Ingesting query: "${escapeHtml(query)}"...</span><br>`;

    setTimeout(() => {
      const match = cacheStore[query];
      if (match) {
        logBox.innerHTML += `
          <span style="color:#d9ff5c; font-weight:bold;">[CACHE HIT] Matched existing embedding in RAM!</span><br>
          <span style="color:#fff;">Latency: <strong>${match.latency}ms</strong> | Vector Similarity: <strong>${(match.similarity * 100).toFixed(1)}%</strong> | Tokens Consumed: <strong>0</strong></span><br>
          <div style="background:rgba(255,255,255,0.08); padding:10px 14px; border-radius:8px; margin-top:8px; border-left:3px solid #d9ff5c; color:#fff;">
            ${escapeHtml(match.response)}
          </div>
        `;
      } else {
        const simLatency = Math.floor(Math.random() * 80) + 140;
        const simSimilarity = (Math.random() * 0.08 + 0.88).toFixed(3);
        logBox.innerHTML += `
          <span style="color:#c0adff; font-weight:bold;">[CACHE MISS] Query vector generated & stored in RAM!</span><br>
          <span style="color:#fff;">Latency: <strong>${simLatency}ms</strong> (Cold Embedding Search) | Vector Similarity: <strong>${(simSimilarity * 100).toFixed(1)}%</strong></span><br>
          <div style="background:rgba(255,255,255,0.08); padding:10px 14px; border-radius:8px; margin-top:8px; border-left:3px solid #c0adff; color:#fff;">
            Query successfully processed via semantic RAG pipeline. Embeddings cached for subsequent lookups.
          </div>
        `;
        cacheStore[query] = {
          cached: true,
          latency: 15,
          similarity: parseFloat(simSimilarity),
          response: "Cached result for query: " + query
        };
      }
    }, 250);
  }
}

/* ==============================================================================
   6. FAQ ACCORDION
   ============================================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-question-btn');
    if (btn) {
      btn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        faqItems.forEach(i => i.classList.remove('active'));
        if (!isActive) {
          item.classList.add('active');
        }
      });
    }
  });
}

/* ==============================================================================
   7. CONTACT FORM SUBMISSION VIA FETCH API
   ============================================================================== */
function initContactForm() {
  const form = document.getElementById('makroContactForm');
  const submitBtn = document.getElementById('contactSubmitBtn');
  const btnText = document.getElementById('contactBtnText');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();
    const honeypot = form.website ? form.website.value.trim() : '';

    if (!name || !email || !subject || !message) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }

    if (submitBtn) submitBtn.disabled = true;
    if (btnText) btnText.textContent = 'Transmitting...';

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, email, phone, subject, message, honeypot })
      });

      const data = await response.json();

      if (response.ok && data.status === 'success') {
        showToast(data.message || 'Message received! We will be in touch shortly.', 'success');
        form.reset();
      } else {
        const errorMsg = data.errors ? data.errors.join(' ') : (data.message || 'Transmission failed.');
        showToast(errorMsg, 'error');
      }
    } catch (err) {
      showToast('Network error. Please reach out directly to jitendrax144@gmail.com.', 'error');
    } finally {
      if (submitBtn) submitBtn.disabled = false;
      if (btnText) btnText.textContent = 'Send Message';
    }
  });
}

/* ==============================================================================
   8. DATABASE INSPECTOR MODAL (FOR RECRUITER VERIFICATION)
   ============================================================================== */
function initDatabaseInspector() {
  const inspectBtn = document.getElementById('openDbInspectorBtn');
  const modalBackdrop = document.getElementById('dbInspectorModal');
  const closeBtn = document.getElementById('closeDbModalBtn');
  const tableBody = document.getElementById('dbInquiriesTableBody');

  if (!inspectBtn || !modalBackdrop) return;

  inspectBtn.addEventListener('click', async () => {
    modalBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden';

    if (tableBody) {
      tableBody.innerHTML = '<tr><td colspan="5" class="text-center py-3">Loading inquiries from SQLite database...</td></tr>';
    }

    try {
      const res = await fetch('/api/contacts?limit=25');
      const data = await res.json();

      if (data.status === 'success' && data.contacts && tableBody) {
        if (data.contacts.length === 0) {
          tableBody.innerHTML = '<tr><td colspan="5" class="text-center py-3 text-muted">No messages in database yet. Be the first to send a transmission!</td></tr>';
        } else {
          tableBody.innerHTML = '';
          data.contacts.forEach(c => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
              <td><span class="badge bg-light text-dark font-monospace">${escapeHtml(c.id)}</span></td>
              <td><strong>${escapeHtml(c.name)}</strong><br><small class="text-muted">${escapeHtml(c.email)}</small></td>
              <td>${escapeHtml(c.subject)}</td>
              <td><small>${escapeHtml(c.message.length > 50 ? c.message.slice(0, 50) + '...' : c.message)}</small></td>
              <td><small class="text-muted">${escapeHtml(c.created_at)}</small></td>
            `;
            tableBody.appendChild(tr);
          });
        }
      }
    } catch (err) {
      if (tableBody) {
        tableBody.innerHTML = '<tr><td colspan="5" class="text-danger text-center py-3">Failed to load inquiries from server.</td></tr>';
      }
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modalBackdrop.classList.remove('active');
      document.body.style.overflow = 'auto';
    });
  }

  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) {
      modalBackdrop.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
  });
}

/* ==============================================================================
   TOAST HELPER
   ============================================================================== */
function showToast(message, type = 'success') {
  let toast = document.getElementById('makroToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'makroToast';
    toast.className = 'makro-toast';
    document.body.appendChild(toast);
  }

  toast.className = `makro-toast toast-${type} show`;
  const icon = type === 'success' ? 'bi-check-circle-fill text-lime' : 'bi-exclamation-triangle-fill text-danger';
  toast.innerHTML = `<i class="bi ${icon}"></i> <span>${escapeHtml(message)}</span>`;

  setTimeout(() => {
    toast.classList.remove('show');
  }, 4500);
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}
