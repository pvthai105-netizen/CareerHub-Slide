/**
 * CAREERHUB PRESENTATION CONTROLLER (V2 - 15 SLIDES & DYNAMIC POPUPS)
 * Keyboard, Touch, Fullscreen, Grid Overview, Timer, Interactive Components & Theory Popups
 */

(function () {
  'use strict';

  // State
  let currentSlide = 1;
  const totalSlides = 15;
  let timerSeconds = 0;
  let timerInterval = null;
  let isTimerRunning = false;

  // DOM Elements
  const slides = document.querySelectorAll('.slide');
  const currSlideEl = document.getElementById('hud-curr-slide');
  const totalSlideEl = document.getElementById('hud-total-slide');
  const progressBar = document.getElementById('hud-progress-bar');
  const gridOverlay = document.getElementById('grid-overview');
  const timerDisplay = document.getElementById('timer-display');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const btnFullscreen = document.getElementById('btn-fullscreen');
  const btnOverview = document.getElementById('btn-overview');
  const btnTimerToggle = document.getElementById('btn-timer-toggle');

  // Theory Modal Elements
  const theoryModal = document.getElementById('theory-modal');
  const theoryTitle = document.getElementById('theory-modal-title');
  const theoryBody = document.getElementById('theory-modal-body');
  const theoryClose = document.getElementById('theory-modal-close');

  // Database lý thuyết / kiến trúc chi tiết để hiển thị khi click vào các thành phần
  const theoryDatabase = {
    'auth': {
      title: '🔐 Kiến Trúc Xác Thực JWT & Phân Quyền RBAC',
      body: `
        <p><strong>Bcrypt Password Hashing:</strong> Mật khẩu người dùng được băm 1 chiều kết hợp Salt ngẫu nhiên bằng thư viện <code>bcrypt</code>. Khi lưu vào MySQL, bảng <code>users.hashed_password</code> chỉ chứa chuỗi hash, ngăn chặn hoàn toàn nguy cơ lộ mật khẩu kể cả khi rò rỉ database.</p>
        <p><strong>JSON Web Token (JWT) Stateless:</strong> Sau khi đăng nhập thành công, máy chủ tạo Access Token mã hóa thuật toán <code>HS256</code> với payload chứa <code>sub</code> (User ID), <code>role</code> (student/employer/admin) và <code>exp</code> (thời hạn phiên). Server không cần lưu Session trong RAM/Redis, đảm bảo khả năng mở rộng không giới hạn (Stateless Scalability).</p>
        <p><strong>Two-tier Protection (2 Lớp Bảo Vệ):</strong></p>
        <ul>
          <li><strong>Frontend:</strong> <code>auth-guard.js</code> đọc token từ <code>localStorage</code>, giải mã payload và ẩn/hiện điều hướng, redirect nếu chưa đăng nhập.</li>
          <li><strong>Backend:</strong> <code>deps.py</code> (Dependency Injection) của FastAPI chặn đứng mọi request không có header <code>Authorization: Bearer &lt;token&gt;</code> hoặc không đúng quyền với mã <strong>HTTP 401</strong> / <strong>HTTP 403 Forbidden</strong>.</li>
        </ul>
      `,
      code: `def require_roles(*roles: Role):\n    def checker(user: User = Depends(get_current_user)):\n        if user.role not in roles:\n            raise HTTPException(403, "Bạn không có quyền truy cập!")\n        return user\n    return checker`
    },
    'jobs': {
      title: '💼 Quản Lý Vòng Đời Tin Tuyển Dụng & Composite Indexes',
      body: `
        <p><strong>Vòng Đời Trạng Thái (Job Life-cycle):</strong></p>
        <ul>
          <li><code>DRAFT</code>: Tin mới tạo bởi Nhà tuyển dụng, chỉ chủ tin xem được.</li>
          <li><code>ACTIVE</code>: Tin đã được Admin kiểm duyệt phê duyệt, hiển thị công khai trên trang chủ.</li>
          <li><code>CLOSED / EXPIRED</code>: Tin đã bị đóng thủ công hoặc tự động quá hạn nộp.</li>
        </ul>
        <p><strong>Tối Ưu Hóa Truy Vấn Bằng Composite Indexes:</strong> Để trang tìm việc phản hồi dưới 50ms khi lọc đồng thời theo trạng thái và hạn nộp, bảng <code>jobs</code> được đánh chỉ mục kết hợp: <code>Index("idx_job_status_deadline", "status", "deadline")</code> và <code>Index("idx_job_employer_status", "employer_id", "status")</code>.</p>
        <p><strong>Tự Động Đóng Tin Quá Hạn:</strong> Module <code>APScheduler</code> chạy ngầm chu kỳ mỗi giờ (cron job), tự động quét và chuyển trạng thái <code>ACTIVE &rarr; EXPIRED</code> đối với các tin có <code>deadline &lt; TODAY</code>.</p>
      `,
      code: `scheduler.add_job(run_close_expired_jobs, "cron", minute=0)\n# Đảm bảo người tìm việc không bao giờ thấy tin đã hết hạn nộp`
    },
    'applications': {
      title: '📝 Xử Lý Đơn Ứng Tuyển & Ràng Buộc Toàn Vẹn Dữ Liệu',
      body: `
        <p><strong>Unique Constraint Chống Spam:</strong> Để tránh việc ứng viên click nộp đơn nhiều lần cho cùng một vị trí, bảng <code>applications</code> thiết lập ràng buộc duy nhất trên cặp khóa: <code>UniqueConstraint("job_id", "student_id", name="uq_student_job_application")</code>. Nếu nộp trùng lặp, cơ sở dữ liệu sẽ chặn đứng ngay lập tức với lỗi IntegrityError.</p>
        <p><strong>Máy Trạng Thái Đơn Ứng Tuyển (State Machine):</strong></p>
        <p>Quy trình duyệt hồ sơ tuân theo các bước logic nghiêm ngặt: <code>pending</code> (Chờ duyệt) &rarr; <code>reviewed</code> (Đã xem) &rarr; <code>interview</code> (Mời phỏng vấn) &rarr; <code>accepted</code> (Trúng tuyển) hoặc <code>rejected</code> (Từ chối). Không cho phép nhảy cóc trạng thái.</p>
        <p><strong>File CV Đính Kèm:</strong> Lưu trữ an toàn đường dẫn file CV trên server và cung cấp quyền xem bảo mật cho đúng Nhà tuyển dụng sở hữu tin đăng.</p>
      `,
      code: `__table_args__ = (\n    UniqueConstraint("job_id", "student_id", name="uq_student_job_application"),\n)`
    },
    'profiles': {
      title: '👤 Mô Hình Hồ Sơ Mở Rộng 1-1 (Profile Extension Pattern)',
      body: `
        <p><strong>Tại Sao Tách Bảng User và Profile?</strong></p>
        <ul>
          <li>Bảng <code>users</code> đóng vai trò tài khoản định danh (Identity), chỉ chứa email, password băm và vai trò. Bảng này cực kỳ nhẹ, tối ưu hóa tốc độ xác thực đăng nhập.</li>
          <li>Thông tin chi tiết được tách thành <code>students_profile</code> và <code>employers_profile</code> với quan hệ <strong>1-1</strong> thông qua khóa ngoại <code>user_id (UNIQUE, ON DELETE CASCADE)</code>.</li>
        </ul>
        <p><strong>Lợi Ích Nghiệp Vụ:</strong> Sinh viên có các trường đặc thù (trường đại học, chuyên ngành, kỹ năng, nguyện vọng part-time/intern); trong khi Doanh nghiệp có mã số thuế, địa chỉ trụ sở, link website và logo. Việc tách biệt giúp schema cơ sở dữ liệu luôn chuẩn hóa (3NF), không có cột thừa null vô nghĩa.</p>
      `
    },
    'notifications': {
      title: '🔔 Trung Tâm Thông Báo Đa Kênh Tự Động',
      body: `
        <p><strong>Kích Hoạt Sự Kiện Tự Động (Event-driven Notification):</strong></p>
        <ul>
          <li>Khi sinh viên nộp đơn mới &rarr; Hệ thống tự động tạo 1 bản ghi vào bảng <code>notifications</code> gửi tới Nhà tuyển dụng tương ứng.</li>
          <li>Khi Nhà tuyển dụng chuyển trạng thái đơn (ví dụ sang <code>interview</code>) &rarr; Sinh viên nhận ngay thông báo kèm lời nhắn phỏng vấn.</li>
        </ul>
        <p><strong>Cơ Chế Polling & Unread Counter:</strong> Frontend kiểm tra định kỳ số lượng thông báo chưa đọc qua <code>GET /notifications/unread-count</code> và cập nhật badge đỏ trên thanh Navbar. Thao tác đánh dấu đã đọc hỗ trợ cập nhật tức thì.</p>
      `
    },
    'ai': {
      title: '🤖 Module Trợ Lý AI Tư Vấn Nghề Nghiệp & Phân Tích CV',
      body: `
        <p><strong>Tích Hợp Google Gemini API:</strong></p>
        <ul>
          <li><strong>Chatbot Tư Vấn:</strong> Nhận diện câu hỏi của sinh viên, cung cấp lời khuyên định hướng nghề nghiệp, cách viết CV và lộ trình học tập lập trình.</li>
          <li><strong>Phân Tích & Chấm Điểm CV (Bảng <code>cv_analyses</code>):</strong> Mô hình đọc nội dung CV ứng viên, so sánh độ tương đồng với mô tả công việc (Job Description) và trả về điểm số khách quan cùng nhận xét chi tiết.</li>
          <li><strong>Bảo Mật API Key:</strong> Toàn bộ <code>GEMINI_API_KEY</code> được giấu kín trong <code>backend/.env</code>, client chỉ giao tiếp thông qua API Router backend kiểm soát chặt chẽ.</li>
        </ul>
      `
    },
    'admin': {
      title: '⚡ Hệ Thống Quản Trị Hệ Thống Toàn Quyền (Admin Ops)',
      body: `
        <p><strong>Khóa Tài Khoản Tức Thì:</strong> Endpoint <code>PATCH /api/admin/users/{id}/status</code> cho phép Admin đảo cờ <code>is_locked</code>. Ngay trong request tiếp theo của user vi phạm, middleware <code>deps.py</code> sẽ từ chối với lỗi <strong>403 Tài khoản đã bị khóa</strong>.</p>
        <p><strong>Kiểm Duyệt Nội Dung Tin Tuyển Dụng:</strong> Chức năng Phê duyệt (Approve) và Ẩn tin (Hide). Được bảo vệ bởi validation chặn Admin không phê duyệt các tin đã quá hạn nộp hồ sơ.</p>
      `
    }
  };

  // Initialize
  function init() {
    if (totalSlideEl) totalSlideEl.textContent = String(totalSlides).padStart(2, '0');
    goToSlide(1);
    setupEvents();
    startTimer();
    setupInteractiveComponents();
    setupTheoryPopups();
  }

  // Go to specific slide
  function goToSlide(n) {
    if (n < 1) n = 1;
    if (n > totalSlides) n = totalSlides;

    currentSlide = n;

    slides.forEach((s, idx) => {
      if (idx + 1 === currentSlide) {
        s.classList.add('active');
      } else {
        s.classList.remove('active');
      }
    });

    if (currSlideEl) {
      currSlideEl.textContent = String(currentSlide).padStart(2, '0');
    }

    if (progressBar) {
      const progress = ((currentSlide - 1) / (totalSlides - 1)) * 100;
      progressBar.style.width = `${progress}%`;
    }

    // Update active in grid overview
    const gridCards = document.querySelectorAll('.grid-card');
    gridCards.forEach((card, idx) => {
      if (idx + 1 === currentSlide) {
        card.classList.add('active');
      } else {
        card.classList.remove('active');
      }
    });
  }

  function nextSlide() {
    if (currentSlide < totalSlides) {
      goToSlide(currentSlide + 1);
    }
  }

  function prevSlide() {
    if (currentSlide > 1) {
      goToSlide(currentSlide - 1);
    }
  }

  // Toggle Grid Overview
  function toggleOverview() {
    if (!gridOverlay) return;
    const isShowing = gridOverlay.classList.toggle('show');
    if (isShowing) {
      const container = document.getElementById('grid-cards-container');
      if (container && container.children.length === 0) {
        slides.forEach((s, idx) => {
          const title = s.querySelector('.slide-title')?.textContent || `Slide ${idx + 1}`;
          const card = document.createElement('div');
          card.className = `grid-card ${idx + 1 === currentSlide ? 'active' : ''}`;
          card.innerHTML = `
            <span class="grid-card-num">SLIDE ${String(idx + 1).padStart(2, '0')}</span>
            <div class="grid-card-title">${title}</div>
            <div style="font-size: 10px; color: #94a3b8;">Nhấn để chuyển</div>
          `;
          card.addEventListener('click', () => {
            goToSlide(idx + 1);
            gridOverlay.classList.remove('show');
          });
          container.appendChild(card);
        });
      }
    }
  }

  // Fullscreen
  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.warn('Error attempting to enable fullscreen:', err);
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  }

  // Timer
  function startTimer() {
    if (isTimerRunning) return;
    isTimerRunning = true;
    timerInterval = setInterval(() => {
      timerSeconds++;
      renderTimer();
    }, 1000);
  }

  function toggleTimer() {
    if (isTimerRunning) {
      clearInterval(timerInterval);
      isTimerRunning = false;
      if (btnTimerToggle) btnTimerToggle.textContent = 'Tiếp tục';
    } else {
      startTimer();
      if (btnTimerToggle) btnTimerToggle.textContent = 'Dừng';
    }
  }

  function renderTimer() {
    if (!timerDisplay) return;
    const mins = Math.floor(timerSeconds / 60);
    const secs = timerSeconds % 60;
    timerDisplay.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    
    // Warning color when reaching 18+ mins
    if (mins >= 18) {
      timerDisplay.style.color = '#ef4444';
      timerDisplay.style.borderColor = 'rgba(239, 68, 68, 0.4)';
    } else if (mins >= 15) {
      timerDisplay.style.color = '#f59e0b';
    }
  }

  // Event Listeners
  function setupEvents() {
    document.addEventListener('keydown', (e) => {
      const erdModal = document.getElementById('erd-modal');
      if (erdModal && erdModal.style.display === 'flex') {
        if (e.key === 'Escape') {
          erdModal.style.display = 'none';
          return;
        }
      }

      if (theoryModal && theoryModal.classList.contains('show')) {
        if (e.key === 'Escape') closeTheoryModal();
        return;
      }

      if (gridOverlay && gridOverlay.classList.contains('show')) {
        if (e.key === 'Escape' || e.key === 'g' || e.key === 'G') {
          toggleOverview();
        }
        return;
      }

      switch (e.key) {
        case 'ArrowRight':
        case 'PageDown':
        case ' ': // Spacebar
          nextSlide();
          break;
        case 'ArrowLeft':
        case 'PageUp':
          prevSlide();
          break;
        case 'Home':
          goToSlide(1);
          break;
        case 'End':
          goToSlide(totalSlides);
          break;
        case 'f':
        case 'F':
          toggleFullscreen();
          break;
        case 'g':
        case 'G':
          toggleOverview();
          break;
        case 't':
        case 'T':
          toggleTimer();
          break;
      }
    });

    if (btnNext) btnNext.addEventListener('click', nextSlide);
    if (btnPrev) btnPrev.addEventListener('click', prevSlide);
    if (btnFullscreen) btnFullscreen.addEventListener('click', toggleFullscreen);
    if (btnOverview) btnOverview.addEventListener('click', toggleOverview);
    if (btnTimerToggle) btnTimerToggle.addEventListener('click', toggleTimer);

    const btnCloseOverview = document.getElementById('btn-close-overview');
    if (btnCloseOverview) btnCloseOverview.addEventListener('click', toggleOverview);
  }

  // Setup Theory Popups (Mở popup lý thuyết chuyên sâu khi bấm vào các thành phần)
  function setupTheoryPopups() {
    const triggerElements = document.querySelectorAll('[data-theory]');
    triggerElements.forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const key = el.getAttribute('data-theory');
        openTheoryModal(key);
      });
    });

    if (theoryClose) theoryClose.addEventListener('click', closeTheoryModal);
    if (theoryModal) {
      theoryModal.addEventListener('click', (e) => {
        if (e.target === theoryModal) closeTheoryModal();
      });
    }
  }

  function openTheoryModal(key) {
    if (!theoryDatabase[key] || !theoryModal) return;
    const data = theoryDatabase[key];
    if (theoryTitle) theoryTitle.innerHTML = data.title;
    
    let htmlContent = data.body;
    if (data.code) {
      htmlContent += `<div class="theory-code-snippet">${escapeHtml(data.code)}</div>`;
    }
    if (theoryBody) theoryBody.innerHTML = htmlContent;

    theoryModal.classList.add('show');
  }

  function closeTheoryModal() {
    if (theoryModal) theoryModal.classList.remove('show');
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  // Interactive Components inside slides
  function setupInteractiveComponents() {
    // 1. Layer detail switcher (Slide 5: Architecture)
    const layerBoxes = document.querySelectorAll('.layer-box');
    const layerDetailTitle = document.getElementById('arch-layer-title');
    const layerDetailDesc = document.getElementById('arch-layer-desc');
    const layerDetailCode = document.getElementById('arch-layer-code');

    const layerDetails = {
      router: {
        title: 'Tầng 1: Router Layer (FastAPI Routers)',
        desc: 'Tiếp nhận các HTTP Request từ client, định tuyến URL (/api/auth, /api/jobs...), kiểm tra cấu trúc dữ liệu đầu vào thông qua Pydantic Schema.',
        code: `@router.post("/login", response_model=TokenResponse)\ndef login(data: LoginRequest, db: Session = Depends(get_db)):\n    # 1. Nhận data từ request\n    # 2. Ủy quyền xác thực & cấp JWT\n    return auth_service.login(data, db)`
      },
      deps: {
        title: 'Tầng 2: Dependency & RBAC Security Layer',
        desc: 'Trái tim bảo mật của hệ thống: kiểm tra Token JWT, tự động giải mã user_id, chặn request giả mạo và phân quyền nghiêm ngặt theo Role (student/employer/admin).',
        code: `def require_roles(*roles: Role):\n    def checker(user: User = Depends(get_current_user)):\n        if user.role not in roles:\n            raise HTTPException(403, "Không có quyền")\n        return user\n    return checker`
      },
      service: {
        title: 'Tầng 3: Service Layer (Business Logic)',
        desc: 'Chứa 100% logic nghiệp vụ cốt lõi: kiểm tra hạn nộp hồ sơ trước khi duyệt tin, băm mật khẩu Bcrypt, tính toán thống kê dashboard, xử lý đơn ứng tuyển.',
        code: `def approve_job_by_admin(db: Session, job_id: int):\n    job = db.get(Job, job_id)\n    if job.deadline < date.today():\n        raise HTTPException(400, "Không thể duyệt tin đã hết hạn!")\n    job.status = "ACTIVE"\n    db.commit()`
      },
      model: {
        title: 'Tầng 4: Model & ORM Layer (SQLAlchemy)',
        desc: 'Định nghĩa 9 bảng trong cơ sở dữ liệu MySQL, quan hệ 1-1, 1-N, thiết lập CASCADE on delete và Index tối ưu truy vấn.',
        code: `class Job(Base):\n    __tablename__ = "jobs"\n    job_id = Column(Integer, primary_key=True)\n    employer_id = Column(Integer, ForeignKey("users.id"))\n    applications = relationship("Application", cascade="all, delete-orphan")`
      },
      db: {
        title: 'Tầng 5: MySQL Database Layer',
        desc: 'Lưu trữ bền vững toàn bộ dữ liệu hệ thống, kết nối thông qua Connection Pool SQLAlchemy SessionLocal trên môi trường Render/Cloud.',
        code: `DATABASE_URL = "mysql+pymysql://user:pass@host:3306/careerhub"\nengine = create_engine(DATABASE_URL, pool_recycle=3600)\nSessionLocal = sessionmaker(bind=engine)`
      }
    };

    layerBoxes.forEach((box) => {
      box.addEventListener('click', () => {
        layerBoxes.forEach((b) => b.classList.remove('active-layer'));
        box.classList.add('active-layer');

        const key = box.getAttribute('data-layer');
        if (key && layerDetails[key]) {
          if (layerDetailTitle) layerDetailTitle.textContent = layerDetails[key].title;
          if (layerDetailDesc) layerDetailDesc.textContent = layerDetails[key].desc;
          if (layerDetailCode) layerDetailCode.textContent = layerDetails[key].code;
        }
      });
    });

    // 2. Screen Tab Switcher (Slide Demo)
    const tabBtns = document.querySelectorAll('.screen-tab-btn');
    const previewContent = document.getElementById('demo-preview-content');

    const previewScreens = {
      auth: {
        badge: 'AUTH MODULE (FIGMA SPLIT-SCREEN)',
        title: 'Đăng ký & Đăng nhập 2 Cột',
        desc: 'Giao diện đồng bộ nhận diện thương hiệu tím (#594ea7) chuẩn Figma: cột trái banner truyền cảm hứng, cột phải form nhập liệu có toggle password, role pills và validation mượt mà.',
        link: 'https://careerhub-zcbm.onrender.com/login.html'
      },
      jobs: {
        badge: 'STUDENT MODULE',
        title: 'Tìm việc làm & Bộ lọc thông minh',
        desc: 'Trang chủ tìm việc với thanh tìm kiếm từ khóa, bộ lọc linh hoạt theo mức lương (Dưới 4tr, 4-5tr, Trên 5tr), địa điểm, ngành nghề và hình thức (Thực tập, Part-time).',
        link: 'https://careerhub-zcbm.onrender.com/home.html'
      },
      dashboard: {
        badge: 'DASHBOARD MODULE',
        title: 'Việc làm của tôi & Thống kê ứng tuyển',
        desc: 'Biểu đồ tròn Doughnut Chart.js hiển thị tỉ lệ trạng thái đơn ứng tuyển (Chờ duyệt, Phỏng vấn, Trúng tuyển, Từ chối) và danh sách lịch sử nộp CV.',
        link: 'https://careerhub-zcbm.onrender.com/student_dashboard.html'
      },
      admin: {
        badge: 'ADMINISTRATION MODULE',
        title: 'Cổng Quản Trị Hệ Thống (Admin)',
        desc: '2 Tab nghiệp vụ chuyên biệt: Quản lý người dùng (Khóa/Mở khóa tài khoản ngay lập tức) và Kiểm duyệt tin tuyển dụng (Phê duyệt tin mới, ẩn tin quá hạn).',
        link: 'https://careerhub-zcbm.onrender.com/admin.html'
      }
    };

    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        tabBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const key = btn.getAttribute('data-screen');
        if (key && previewScreens[key] && previewContent) {
          const s = previewScreens[key];
          previewContent.innerHTML = `
            <div style="padding: 20px; display: flex; flex-direction: column; gap: 10px; height: 100%; justify-content: center;">
              <span class="slide-badge" style="align-self: flex-start;">${s.badge}</span>
              <h4 style="font-size: 18px; color: #fff; font-weight: 700;">${s.title}</h4>
              <p style="font-size: 13px; color: #cbd5e1; line-height: 1.5;">${s.desc}</p>
              <div style="margin-top: 8px;">
                <a href="${s.link}" target="_blank" class="hud-btn" style="background: rgba(89, 78, 167, 0.4); border-color: #a78bfa;">
                  Truy cập màn hình này ↗
                </a>
              </div>
            </div>
          `;
        }
      });
    });

    // 3. ERD Modal Zoom
    const erdViewer = document.getElementById('erd-image-viewer');
    const erdModal = document.getElementById('erd-modal');
    if (erdViewer && erdModal) {
      erdViewer.addEventListener('click', () => {
        erdModal.style.display = 'flex';
      });
      erdModal.addEventListener('click', () => {
        erdModal.style.display = 'none';
      });
    }
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
