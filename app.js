document.addEventListener('DOMContentLoaded', () => {
  
  // --- 1. DYNAMIC GLITCH LOGO ROTATION ---
  const logoImg = document.getElementById('ngrt-logo');
  if (logoImg) {
    const totalLogos = 5;
    const isBlogSub = window.location.pathname.includes('/blog/');
    const prefix = isBlogSub ? '../' : '';
    const logoPathPrefix = `${prefix}assets/logos/logo`;
    
    // Retrieve last logo index from localStorage, or default to 1
    let currentIndex = parseInt(localStorage.getItem('ngrt_logo_index') || '1', 10);
    
    // Update to next index (round-robin on page load)
    let nextIndex = (currentIndex % totalLogos) + 1;
    localStorage.setItem('ngrt_logo_index', nextIndex.toString());
    
    // Set initial logo
    logoImg.src = `${logoPathPrefix}${currentIndex}.png`;
    
    // Function to trigger a glitched swap
    const triggerLogoSwap = () => {
      logoImg.classList.add('glitching');
      
      setTimeout(() => {
        // Pick a random logo that is different from current
        let newIndex = currentIndex;
        while (newIndex === currentIndex) {
          newIndex = Math.floor(Math.random() * totalLogos) + 1;
        }
        currentIndex = newIndex;
        logoImg.src = `${logoPathPrefix}${currentIndex}.png`;
        
        setTimeout(() => {
          logoImg.classList.remove('glitching');
        }, 150);
      }, 400); // duration of glitch
    };
    
    // Swap logo on interval (every 15 seconds)
    setInterval(triggerLogoSwap, 15000);
    
    // Swap logo on hover/click for interactivity
    logoImg.addEventListener('mouseenter', triggerLogoSwap);
  }

  // --- 2. TERMINAL SCAN SIMULATOR ---
  const terminalBody = document.getElementById('terminal-body');
  if (terminalBody) {
    const scanLines = [
      { text: 'ngrt --engage --target nextgenredteam.com', type: 'command' },
      { text: '[*] Initializing NextGenRedTeam Research & Emulation Framework v4.0...', type: 'info' },
      { text: '[+] Loading modules: [OffsecAI] [EdgeNPU] [ThreatEmulation] [CPT] [vCISO]', type: 'success' },
      { text: '[+] Threat Simulation & Research Node: ACTIVE (NextGenPVE / LXC 211)', type: 'success' },
      { text: '[*] Running 3-Layer Scope Gate (Go CIDR Pinning + Proxy + Tree-Sitter AST)...', type: 'info' },
      { text: '[+] Scope Verified: 0 canary touches | Stateful OWASP WSTG v4.2 ready', type: 'success' },
      { text: '[!] DISCOVERED: Radxa AI Core AX-M1 NPU (Axera AX8850 // 24 TOPS)', type: 'warning' },
      { text: '[*] Running NextGen-Hunter Multi-Brain Quorum + Clang ASan/UBSan verifier...', type: 'info' },
      { text: '[+] ASan/UBSan Exit 0: 7 AX-LLM flaws cataloged (CAN-2026-2038776..2038802)', type: 'success' },
      { text: '[*] Spawning AetherShift Ephemeral V8 Isolates (<2ms boot, <8MB RAM)...', type: 'info' },
      { text: '[+] Evidence Oracle: SHA-256 wire proof + Playwright session keepalive ONLINE', type: 'success' },
      { text: 'trigger_4625_windows_amd64.exe -t 198.51.100.10 -u Administrator -c 2', type: 'command' },
      { text: 'Starting Event ID 4625 Emulation Loop (Go)', type: 'info' },
      { text: 'Targets  : 198.51.100.10 | Domain: WORKGROUP | Username: Administrator', type: 'info' },
      { text: '[Attempt #1] Sending failed SMB authentication to 198.51.100.10...', type: 'info' },
      { text: '  [SUCCESS] Triggered Logon Failure status (Event ID 4625 generated on target).', type: 'success' },
      { text: './trigger_ssh_failure_linux_amd64 -t 198.51.100.50 -u root -c 2', type: 'command' },
      { text: 'Starting SSH Logon Failure Emulation Loop (Go)', type: 'info' },
      { text: 'Targets  : 198.51.100.50 | Port: 22 | Username: root | Auth Mode: password', type: 'info' },
      { text: '[Attempt #1] Sending failed SSH authentication to 198.51.100.50:22...', type: 'info' },
      { text: '  [SUCCESS] Triggered SSH Logon Failure status (auth failure log generated on target).', type: 'success' },
      { text: '[*] Smart Table reverse-engineering bypass: ACTIVE (JoeBro PWA)', type: 'info' },
      { text: 'ngrt --status // RESEARCH-FIRST & HUMAN-IN-THE-LOOP READY', type: 'command' }
    ];

    let lineIndex = 0;
    let terminalTimeoutId = null;
    let isTabVisible = true;

    const renderNextLine = () => {
      if (!isTabVisible) return; // Pause updates if tab is backgrounded

      if (lineIndex >= scanLines.length) {
        // Clear and loop after a delay
        terminalTimeoutId = setTimeout(() => {
          terminalBody.innerHTML = '<div class="terminal-line"><span class="text-cyan">guest@ngrt-threat-lab:~$</span><span class="cursor-blink"></span></div>';
          lineIndex = 0;
          if (isTabVisible) terminalTimeoutId = setTimeout(renderNextLine, 1000);
        }, 5000);
        return;
      }

      // Remove blinking cursor from previous lines
      const activeCursors = terminalBody.querySelectorAll('.cursor-blink');
      activeCursors.forEach(c => c.remove());

      const current = scanLines[lineIndex];
      const lineDiv = document.createElement('div');
      lineDiv.className = 'terminal-line';

      if (current.type === 'command') {
        lineDiv.innerHTML = `<span class="text-cyan">guest@ngrt-threat-lab:~$</span> <span class="text-primary">${current.text}</span><span class="cursor-blink"></span>`;
        terminalBody.appendChild(lineDiv);
        lineIndex++;
        terminalTimeoutId = setTimeout(renderNextLine, 1200); // commands take longer
      } else {
        let textSpan = '';
        if (current.type === 'success') textSpan = `<span class="text-cyan">${current.text}</span>`;
        else if (current.type === 'warning') textSpan = `<span class="text-pink">${current.text}</span>`;
        else textSpan = `<span class="text-secondary">${current.text}</span>`;

        lineDiv.innerHTML = textSpan + '<span class="cursor-blink"></span>';
        terminalBody.appendChild(lineDiv);
        lineIndex++;
        terminalTimeoutId = setTimeout(renderNextLine, 600); // outputs render fast
      }

      terminalBody.scrollTop = terminalBody.scrollHeight;
    };

    // Page Visibility State Handler
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        isTabVisible = false;
        clearTimeout(terminalTimeoutId);
      } else {
        if (!isTabVisible) {
          isTabVisible = true;
          renderNextLine();
        }
      }
    });

    // Kick off terminal animation
    setTimeout(renderNextLine, 1000);
  }

  // --- 3. ANTI-SCRAPING CONTACT MODAL ---
  const contactModal = document.getElementById('contact-modal');
  const contactTrigger = document.getElementById('contact-trigger');
  const closeModalBtn = document.getElementById('modal-close');
  
  // Obfuscated contact data — char-code shift encoding (+5)
  const encodedPhone = '7572;<525676'; // Public website phone (202-670-0121)
  const encodedWaPhone = '7572;<525676'; // Public routing phone (202-670-0121)
  const encodedEmail = 'Otj3Gwnspqj~Esj}yljswjiyjfr3htr';

  const decrypt = (str, shift = 5) => {
    return str.split('').map(c => String.fromCharCode(c.charCodeAt(0) - shift)).join('');
  };

  if (contactTrigger && contactModal && closeModalBtn) {
    
    // Decrypt and display details
    const openModal = (e) => {
      e.preventDefault();
      
      const phoneDecrypted = decrypt(encodedPhone);
      const emailDecrypted = decrypt(encodedEmail);
      
      // Populate elements dynamically
      const emailVal = document.getElementById('modal-email-val');
      const phoneVal = document.getElementById('modal-phone-val');
      const emailLink = document.getElementById('modal-email-link');
      const phoneLink = document.getElementById('modal-phone-link');
      const signalLink = document.getElementById('modal-signal-link');
      const whatsappLink = document.getElementById('modal-whatsapp-link');

      if (emailVal) emailVal.innerText = emailDecrypted;
      if (phoneVal) phoneVal.innerText = phoneDecrypted;

      // Set hyperlinks
      if (emailLink) emailLink.href = `mailto:${emailDecrypted}`;
      const cleanNumber = decrypt(encodedWaPhone).replace(/[^0-9]/g, '');
      if (phoneLink) phoneLink.href = `tel:+1${cleanNumber}`;
      if (whatsappLink) whatsappLink.href = `https://wa.me/1${cleanNumber}`;
      if (signalLink) signalLink.href = `https://signal.me/#p/+1${cleanNumber}`;

      contactModal.classList.add('active');
    };

    const closeModal = () => {
      contactModal.classList.remove('active');
    };

    contactTrigger.addEventListener('click', openModal);
    closeModalBtn.addEventListener('click', closeModal);
    
    // Close modal if user clicks outside content
    contactModal.addEventListener('click', (e) => {
      if (e.target === contactModal) {
        closeModal();
      }
    });
  }

  // --- 4. MOBILE NAVIGATION MENU TOGGLE & ACCESSIBILITY CONTROLS ---
  const burger = document.getElementById('nav-burger');
  const navLinks = document.querySelector('.nav-links');
  if (burger && navLinks) {
    burger.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('active');
      burger.classList.toggle('open', isOpen);
      burger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  // --- 5. THEME TOGGLE (DARK DEFAULT) & TEXT SIZE SCALER ---
  const htmlEl = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');
  const themeLabel = document.getElementById('theme-toggle-label');
  const themeIcon = themeBtn ? themeBtn.querySelector('.theme-icon') : null;
  const mobileThemeBtn = document.getElementById('mobile-theme-toggle');
  const fontResetBtn = document.getElementById('font-reset');
  const mobileFontResetBtn = document.getElementById('mobile-font-reset');
  const liveStatus = document.getElementById('a11y-live-status');

  let currentTheme = localStorage.getItem('ngrt_theme') || 'dark';
  let currentScale = parseInt(localStorage.getItem('ngrt_font_scale') || '100', 10);
  if (isNaN(currentScale) || currentScale < 85 || currentScale > 150) {
    currentScale = 100;
  }

  const announce = (msg) => {
    if (liveStatus) liveStatus.textContent = msg;
  };

  const applyTheme = (theme, shouldAnnounce = false) => {
    currentTheme = theme;
    htmlEl.setAttribute('data-theme', theme);
    localStorage.setItem('ngrt_theme', theme);
    const isLight = theme === 'light';
    if (themeBtn && themeLabel && themeIcon) {
      themeBtn.setAttribute('aria-pressed', isLight ? 'true' : 'false');
      themeBtn.setAttribute('aria-label', isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode');
      themeIcon.textContent = isLight ? '🌙' : '☀️';
      themeLabel.textContent = isLight ? 'Dark' : 'Light';
    }
    if (mobileThemeBtn) {
      mobileThemeBtn.setAttribute('aria-pressed', isLight ? 'true' : 'false');
      mobileThemeBtn.setAttribute('aria-label', isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode');
      mobileThemeBtn.textContent = isLight ? '🌙 Dark Mode' : '☀️ Light Mode';
    }
    if (shouldAnnounce) {
      announce(isLight ? 'Light mode enabled' : 'Dark mode enabled');
    }
  };

  const applyFontScale = (scale, shouldAnnounce = false) => {
    currentScale = Math.max(85, Math.min(150, scale));
    htmlEl.style.fontSize = `${currentScale}%`;
    localStorage.setItem('ngrt_font_scale', String(currentScale));
    if (fontResetBtn) {
      fontResetBtn.textContent = `${currentScale}%`;
      fontResetBtn.setAttribute('aria-label', `Reset text size (currently ${currentScale}%)`);
    }
    if (mobileFontResetBtn) {
      mobileFontResetBtn.textContent = `${currentScale}%`;
    }
    if (shouldAnnounce) {
      announce(`Text size set to ${currentScale} percent`);
    }
  };

  applyTheme(currentTheme, false);
  applyFontScale(currentScale, false);

  const toggleTheme = () => applyTheme(currentTheme === 'dark' ? 'light' : 'dark', true);
  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);
  if (mobileThemeBtn) mobileThemeBtn.addEventListener('click', toggleTheme);

  const incBtn = document.getElementById('font-increase');
  const decBtn = document.getElementById('font-decrease');
  const mobIncBtn = document.getElementById('mobile-font-increase');
  const mobDecBtn = document.getElementById('mobile-font-decrease');

  if (incBtn) incBtn.addEventListener('click', () => applyFontScale(currentScale + 10, true));
  if (decBtn) decBtn.addEventListener('click', () => applyFontScale(currentScale - 10, true));
  if (fontResetBtn) fontResetBtn.addEventListener('click', () => applyFontScale(100, true));
  if (mobIncBtn) mobIncBtn.addEventListener('click', () => applyFontScale(currentScale + 10, true));
  if (mobDecBtn) mobDecBtn.addEventListener('click', () => applyFontScale(currentScale - 10, true));
  if (mobileFontResetBtn) mobileFontResetBtn.addEventListener('click', () => applyFontScale(100, true));

});
