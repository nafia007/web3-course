import './style.css';
import { courseData } from './course-data.js';
import hljs from 'highlight.js';

class Web3Course {
  constructor() {
    this.currentView = 'overview';
    this.currentLesson = null;
    this.completedLessons = JSON.parse(localStorage.getItem('web3_course_completed') || '[]');
    this.app = document.getElementById('main-content');
    this.progressText = document.getElementById('progress-text');
    this.progressBar = document.getElementById('global-progress');

    this.init();
  }

  init() {
    this.render();
    this.setupNavigation();
    this.updateProgress();

    // Listen for hash changes
    window.addEventListener('hashchange', () => this.handleRouting());
    this.handleRouting();
  }

  handleRouting() {
    const hash = window.location.hash.replace('#', '');
    if (!hash || hash === 'overview') {
      this.currentView = 'overview';
      this.currentLesson = null;
    } else if (hash === 'resources') {
      this.currentView = 'resources';
      this.currentLesson = null;
    } else if (hash.startsWith('lesson/')) {
      const lessonId = hash.split('/')[1];
      this.currentView = 'lesson';
      this.currentLesson = this.findLesson(lessonId);
    }
    this.render();
  }

  findLesson(id) {
    for (const phase of courseData.phases) {
      const lesson = phase.lessons.find(l => l.id === id);
      if (lesson) return lesson;
    }
    return null;
  }

  setupNavigation() {
    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', (e) => {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        e.target.classList.add('active');
      });
    });
  }

  updateProgress() {
    const totalLessons = courseData.phases.reduce((acc, p) => acc + p.lessons.length, 0);
    const progress = Math.round((this.completedLessons.length / totalLessons) * 100);
    this.progressText.textContent = `${progress}%`;
    this.progressBar.style.setProperty('--progress', `${progress}%`);
  }

  render() {
    this.app.innerHTML = '';

    if (this.currentView === 'overview') {
      this.renderOverview();
    } else if (this.currentView === 'resources') {
      this.renderResources();
    } else if (this.currentView === 'lesson') {
      this.renderLesson();
    }

    // Highlight code blocks and icons
    hljs.highlightAll();
    if (window.lucide) {
      window.lucide.createIcons();
    }
  }

  renderOverview() {
    const overviewHTML = `
      <section class="hero fade-in">
        <span class="badge">Professional Training Program</span>
        <h1>${courseData.title} <span class="accent">Mastery</span></h1>
        <p style="font-size: 1.25rem; max-width: 800px; margin: 0 auto;">${courseData.subtitle}</p>
        
        <div class="hero-stats">
          ${courseData.overview.stats.map(stat => `
            <div class="stat-item">
              <span class="stat-value">${stat.value}</span>
              <span class="stat-label">${stat.label}</span>
            </div>
          `).join('')}
        </div>

        <div style="margin-top: 3rem;">
          <a href="#lesson/${courseData.phases[0].lessons[0].id}" class="btn btn-primary">Start Learning Now</a>
        </div>
      </section>

      <section id="phases" style="margin-top: 4rem;">
        <h2 style="text-align: center;">Course Curriculum</h2>
        <div class="sections-grid">
          ${courseData.phases.map((phase, idx) => `
            <div class="card glass phase-card">
              <div class="phase-number">Phase 0${idx + 1}</div>
              <h3>${phase.title}</h3>
              <p>${phase.duration}</p>
              
              <ul class="lesson-list">
                ${phase.lessons.map(lesson => `
                  <li class="lesson-item" onclick="window.location.hash = 'lesson/${lesson.id}'">
                    <div class="lesson-title">
                      ${this.completedLessons.includes(lesson.id) ? '✅' : '📖'} 
                      ${lesson.title}
                    </div>
                    <div class="lesson-meta">${lesson.duration}</div>
                  </li>
                `).join('')}
              </ul>
            </div>
          `).join('')}
        </div>
      </section>

      <section class="card glass" style="margin-top: 4rem; text-align: center;">
        <h2>Learning Objectives</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 2rem; margin-top: 2rem;">
          ${courseData.overview.objectives.map(obj => `
            <div style="text-align: left; display: flex; gap: 1rem; align-items: flex-start;">
              <span style="color: var(--accent-primary); font-size: 1.5rem;">⚙️</span>
              <span style="color: var(--text-secondary);">${obj}</span>
            </div>
          `).join('')}
        </div>
      </section>
    `;
    this.app.innerHTML = overviewHTML;
  }

  renderLesson() {
    const lesson = this.currentLesson;
    if (!lesson) return;

    const lessonHTML = `
      <div class="lesson-container">
        <aside class="lesson-sidebar">
          <div class="card glass" style="padding: 1.5rem; height: 100%;">
            <a href="#overview" style="text-decoration: none; color: var(--text-secondary); display: flex; align-items: center; gap: 0.5rem; margin-bottom: 2rem;">
              <span>←</span> Back to Overview
            </a>
            <h4 style="margin-bottom: 1rem;">Course Progress</h4>
            ${courseData.phases.map(p => `
              <div style="margin-bottom: 1.5rem;">
                <div style="font-size: 0.75rem; color: var(--accent-secondary); margin-bottom: 0.5rem;">${p.title}</div>
                ${p.lessons.map(l => `
                  <div class="lesson-item ${l.id === lesson.id ? 'active' : ''}" 
                       onclick="window.location.hash = 'lesson/${l.id}'"
                       style="padding: 0.5rem 0.75rem; font-size: 0.875rem; ${l.id === lesson.id ? 'border-color: var(--accent-primary); background: rgba(0, 212, 255, 0.05);' : ''}">
                    ${this.completedLessons.includes(l.id) ? '✅' : '○'} ${l.title}
                  </div>
                `).join('')}
              </div>
            `).join('')}
          </div>
        </aside>

        <article class="lesson-content fade-in">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 2rem;">
            <div>
              <span class="badge">${lesson.level}</span>
              <h1 style="margin-bottom: 0.5rem;">${lesson.title}</h1>
              <div style="color: var(--text-muted); display: flex; gap: 1rem;">
                <span>⏱️ ${lesson.duration}</span>
                <span>🎓 Lesson ${this.getLessonIndex(lesson.id)}</span>
              </div>
            </div>
            ${this.completedLessons.includes(lesson.id) ? '<span class="badge" style="background: rgba(16, 185, 129, 0.1); color: #10b981; border-color: rgba(16, 185, 129, 0.2);">Completed</span>' : ''}
          </div>

          <div class="content-body">
            ${lesson.content}
          </div>

          ${lesson.quiz ? this.renderQuiz(lesson) : ''}

          <div style="margin-top: 4rem; padding-top: 2rem; border-top: 1px solid var(--border-color); display: flex; justify-content: space-between;">
            <button class="btn glass" onclick="window.history.back()">Previous Lesson</button>
            <button class="btn btn-primary" id="complete-btn">
              ${this.completedLessons.includes(lesson.id) ? 'Next Lesson' : 'Complete & Next'}
            </button>
          </div>
        </article>
      </div>
    `;

    this.app.innerHTML = lessonHTML;

    document.getElementById('complete-btn')?.addEventListener('click', () => {
      this.markAsComplete(lesson.id);
      this.goToNextLesson(lesson.id);
    });
  }

  renderQuiz(lesson) {
    return `
      <div class="quiz-section" id="quiz-${lesson.id}">
        <h3>Knowledge Check</h3>
        <p>Test your understanding of ${lesson.title}</p>
        
        ${lesson.quiz.questions.map((q, qIdx) => `
          <div class="quiz-question" style="margin-top: 2rem;">
            <p style="font-weight: 600; color: #fff;">Question ${qIdx + 1}: ${q.question}</p>
            <div class="quiz-options">
              ${q.options.map((opt, oIdx) => `
                <div class="quiz-option" data-question="${qIdx}" data-option="${oIdx}" onclick="window.courseApp.handleQuiz(this, ${qIdx}, ${oIdx}, ${q.answer})">
                  ${opt}
                </div>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    `;
  }

  handleQuiz(element, qIdx, oIdx, correctIdx) {
    const options = element.parentElement.querySelectorAll('.quiz-option');
    options.forEach(opt => opt.classList.remove('selected', 'correct', 'wrong'));

    if (oIdx === correctIdx) {
      element.classList.add('correct');
      // Play a subtle sound or reveal explanation
    } else {
      element.classList.add('wrong');
      options[correctIdx].classList.add('correct');
    }
  }

  getLessonIndex(id) {
    let index = 0;
    for (const phase of courseData.phases) {
      for (const lesson of phase.lessons) {
        index++;
        if (lesson.id === id) return index;
      }
    }
    return 0;
  }

  markAsComplete(id) {
    if (!this.completedLessons.includes(id)) {
      this.completedLessons.push(id);
      localStorage.setItem('web3_course_completed', JSON.stringify(this.completedLessons));
      this.updateProgress();
    }
  }

  goToNextLesson(currentId) {
    let flatLessons = [];
    courseData.phases.forEach(p => p.lessons.forEach(l => flatLessons.push(l)));

    const currentIndex = flatLessons.findIndex(l => l.id === currentId);
    if (currentIndex < flatLessons.length - 1) {
      window.location.hash = `lesson/${flatLessons[currentIndex + 1].id}`;
    } else {
      window.location.hash = 'overview';
      alert('Congratulations! You have completed all available lessons.');
    }
  }

  renderResources() {
    this.app.innerHTML = `
      <section class="fade-in">
        <h1 style="text-align: center;">Curated <span class="accent">Resources</span></h1>
        <p style="text-align: center; max-width: 700px; margin: 0 auto 4rem auto;">Master the ecosystem with these industry-leading tools and documentation.</p>
        
        <div class="sections-grid">
          <div class="card glass">
            <h3>🛠️ Development Tools</h3>
            <ul class="lesson-list">
              <li class="lesson-item"><a href="https://remix.ethereum.org" target="_blank">Remix IDE</a></li>
              <li class="lesson-item"><a href="https://hardhat.org" target="_blank">Hardhat</a></li>
              <li class="lesson-item"><a href="https://getfoundry.sh" target="_blank">Foundry</a></li>
            </ul>
          </div>
          <div class="card glass">
            <h3>📚 Documentation</h3>
            <ul class="lesson-list">
              <li class="lesson-item"><a href="https://docs.soliditylang.org" target="_blank">Solidity Docs</a></li>
              <li class="lesson-item"><a href="https://ethereum.org/en/developers" target="_blank">Ethereum Dev Portal</a></li>
              <li class="lesson-item"><a href="https://docs.openzeppelin.com" target="_blank">OpenZeppelin</a></li>
            </ul>
          </div>
          <div class="card glass">
            <h3>🕹️ Practice</h3>
            <ul class="lesson-list">
              <li class="lesson-item"><a href="https://cryptozombies.io" target="_blank">CryptoZombies</a></li>
              <li class="lesson-item"><a href="https://ethernaut.openzeppelin.com" target="_blank">Ethernaut</a></li>
              <li class="lesson-item"><a href="https://speedrunethereum.com" target="_blank">Speedrun Ethereum</a></li>
            </ul>
          </div>
        </div>
      </section>
    `;
  }
}

// Global exposure for event handlers
window.courseApp = new Web3Course();
window.courseApp.handleQuiz = window.courseApp.handleQuiz.bind(window.courseApp);
