/* ==========================================================================
   SUY MARKETING LANDING PAGE - INTERACTIVE LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* -------------------------------------------------------------
   * 1. MOBILE NAVIGATION MENU
   * ------------------------------------------------------------- */
  const mobileToggle = document.getElementById('mobile-nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const body = document.body;

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
      
      mobileToggle.setAttribute('aria-expanded', !isExpanded);
      navMenu.classList.toggle('open');
      body.classList.toggle('mobile-nav-active');
    });

    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && e.target !== mobileToggle) {
        mobileToggle.setAttribute('aria-expanded', 'false');
        navMenu.classList.remove('open');
        body.classList.remove('mobile-nav-active');
      }
    });

    const dropdownTriggers = navMenu.querySelectorAll('.has-dropdown > a');
    dropdownTriggers.forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
          e.preventDefault();
          const parent = trigger.parentElement;
          const isDropdownOpen = parent.classList.contains('open-dropdown');
          
          navMenu.querySelectorAll('.has-dropdown').forEach(item => {
            if (item !== parent) item.classList.remove('open-dropdown');
          });

          parent.classList.toggle('open-dropdown');
          trigger.setAttribute('aria-expanded', !isDropdownOpen);
        }
      });
    });
  }

  /* -------------------------------------------------------------
   * 2. SCROLL ACTIONS: STICKY HEADER
   * ------------------------------------------------------------- */
  const siteHeader = document.getElementById('site-header');

  const handleScroll = () => {
    if (window.scrollY > 50) {
      siteHeader.classList.add('scrolled');
    } else {
      siteHeader.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* -------------------------------------------------------------
   * 3. SCROLL ENTRANCE ANIMATIONS (FADE-IN OBSERVER)
   * ------------------------------------------------------------- */
  const fadeElements = document.querySelectorAll('.fade-in-up');

  if ('IntersectionObserver' in window) {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -80px 0px',
      threshold: 0.1
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    fadeElements.forEach(element => {
      scrollObserver.observe(element);
    });
  } else {
    fadeElements.forEach(element => {
      element.classList.add('active');
    });
  }

  /* -------------------------------------------------------------
   * 4. HOMEPAGE: LEAD FUNNEL SIMULATOR
   * ------------------------------------------------------------- */
  const btnFunnelLeak = document.getElementById('btn-funnel-leak');
  const btnFunnelFixed = document.getElementById('btn-funnel-fixed');
  const homeFunnel = document.getElementById('home-funnel');

  if (btnFunnelLeak && btnFunnelFixed && homeFunnel) {
    const vStage2 = document.getElementById('val-stage-2');
    const vStage3 = document.getElementById('val-stage-3');
    const vStage4 = document.getElementById('val-stage-4');

    const leak2 = document.getElementById('leak-stage-2');
    const leak3 = document.getElementById('leak-stage-3');
    const leak4 = document.getElementById('leak-stage-4');

    btnFunnelLeak.addEventListener('click', () => {
      btnFunnelLeak.classList.add('active');
      btnFunnelFixed.classList.remove('active');
      homeFunnel.classList.remove('fixed');
      homeFunnel.classList.add('leaking');

      vStage2.textContent = '500';
      vStage3.textContent = '50';
      vStage4.textContent = '5';

      leak2.style.display = 'block';
      leak3.style.display = 'block';
      leak4.style.display = 'block';
    });

    btnFunnelFixed.addEventListener('click', () => {
      btnFunnelFixed.classList.add('active');
      btnFunnelLeak.classList.remove('active');
      homeFunnel.classList.remove('leaking');
      homeFunnel.classList.add('fixed');

      vStage2.textContent = '850';
      vStage3.textContent = '750';
      vStage4.textContent = '650';

      leak2.style.display = 'none';
      leak3.style.display = 'none';
      leak4.style.display = 'none';
    });
  }

  /* -------------------------------------------------------------
   * 5. PPC PAGE: GOOGLE ADS SIMULATOR
   * ------------------------------------------------------------- */
  const adBtnWaste = document.getElementById('ad-btn-waste');
  const adBtnSuy = document.getElementById('ad-btn-suy');

  if (adBtnWaste && adBtnSuy) {
    const adSearchQuery = document.getElementById('ad-search-query');
    const adDisplayUrl = document.getElementById('ad-display-url');
    const adTitle = document.getElementById('ad-title');
    const adDesc = document.getElementById('ad-desc');
    const adSitelinks = document.getElementById('ad-sitelinks');

    const adMatchType = document.getElementById('ad-match-type');
    const adNegatives = document.getElementById('ad-negatives');
    const adLandingPage = document.getElementById('ad-landing-page');
    const adCvr = document.getElementById('ad-cvr');

    adBtnWaste.addEventListener('click', () => {
      adBtnWaste.classList.add('active');
      adBtnSuy.classList.remove('active');

      adSearchQuery.textContent = 'emergency plumber near me';
      adDisplayUrl.textContent = 'www.plumbingservice.com/generic-home';
      adTitle.textContent = 'Plumbing Services | We Fix Everything Fast';
      adDesc.textContent = 'Call us today for plumbing repairs. Leaks, pipes, boilers, and more. Certified plumbers available for domestic and commercial works.';
      adSitelinks.style.display = 'none';

      adMatchType.textContent = 'Broad Match (Wasteful)';
      adMatchType.style.color = 'var(--color-coral)';
      adNegatives.textContent = 'None Set (Wasting on "DIY tools")';
      adNegatives.style.color = 'var(--color-coral)';
      adLandingPage.textContent = 'Generic Cluttered Home Page';
      adLandingPage.style.color = '';
      adCvr.textContent = '1.2%';
      adCvr.style.color = 'var(--color-coral)';
    });

    adBtnSuy.addEventListener('click', () => {
      adBtnSuy.classList.add('active');
      adBtnWaste.classList.remove('active');

      adSearchQuery.textContent = 'emergency plumber Tel Aviv';
      adDisplayUrl.textContent = 'www.plumbingservice.com/emergency-plumber';
      adTitle.textContent = 'Emergency Plumber Tel Aviv | 45-Min Response Time';
      adDesc.textContent = 'Burst pipe or active leak? Talk directly to our plumber on WhatsApp. Instant dispatch across Tel Aviv. Licensed technicians & flat-rate pricing.';
      adSitelinks.style.display = 'grid';

      adMatchType.textContent = 'Phrase / Exact Match (High Intent)';
      adMatchType.style.color = 'var(--color-green)';
      adNegatives.textContent = '150+ Negatives Active (No DIY waste)';
      adNegatives.style.color = 'var(--color-green)';
      adLandingPage.textContent = 'GetSpeed Mobile-Optimized Page';
      adLandingPage.style.color = 'var(--color-green)';
      adCvr.textContent = '18.5%';
      adCvr.style.color = 'var(--color-green)';
    });
  }

  /* -------------------------------------------------------------
   * 6. GETSPEED PAGE: PAGE PERFORMANCE SIMULATOR
   * ------------------------------------------------------------- */
  const btnSpeedTest = document.getElementById('btn-speed-test');
  const speedGauge = document.getElementById('speed-gauge');

  if (btnSpeedTest && speedGauge) {
    const speedScore = document.getElementById('speed-score');
    const speedStatus = document.getElementById('speed-status');
    const speedFcp = document.getElementById('speed-fcp');
    const speedLcp = document.getElementById('speed-lcp');
    const speedTti = document.getElementById('speed-tti');
    const speedLeak = document.getElementById('speed-leak-est');

    // Total dash array of circle: 502
    const setGauge = (score) => {
      // Circle stroke dash offset calculations
      // 0 score = 502 offset, 100 score = 0 offset
      const offset = 502 - (502 * (score / 100));
      speedGauge.style.strokeDashoffset = offset;
    };

    btnSpeedTest.addEventListener('click', () => {
      btnSpeedTest.disabled = true;
      btnSpeedTest.textContent = 'Analyzing Site Performance...';
      
      // Reset displays
      speedScore.textContent = '--';
      speedStatus.textContent = 'Testing...';
      speedStatus.className = 'speed-status-badge';
      speedGauge.style.stroke = 'var(--color-teal)';
      setGauge(0);
      
      // Step 1: Slow Result Simulation
      setTimeout(() => {
        speedScore.textContent = '28';
        speedStatus.textContent = 'POOR (Mobile)';
        speedStatus.classList.add('poor');
        speedStatus.style.backgroundColor = 'var(--color-red-light)';
        speedStatus.style.color = 'var(--color-red)';
        speedGauge.style.stroke = 'var(--color-red)';
        setGauge(28);

        speedFcp.textContent = '2.5s';
        speedLcp.textContent = '4.2s';
        speedTti.textContent = '6.1s';
        speedLeak.textContent = '53% of ad spend';
        speedLeak.style.color = 'var(--color-red)';

        btnSpeedTest.textContent = 'Fixing Speed Issues (SUY Mode)...';

        // Step 2: SUY Optimized Result Simulation
        setTimeout(() => {
          speedScore.textContent = '98';
          speedStatus.textContent = 'EXCELLENT (Mobile)';
          speedStatus.classList.add('fast');
          speedStatus.style.backgroundColor = 'var(--color-green-light)';
          speedStatus.style.color = 'var(--color-green)';
          speedGauge.style.stroke = 'var(--color-green)';
          setGauge(98);

          speedFcp.textContent = '0.4s';
          speedLcp.textContent = '0.8s';
          speedTti.textContent = '1.1s';
          speedLeak.textContent = '0% budget wasted';
          speedLeak.style.color = 'var(--color-green)';

          btnSpeedTest.disabled = false;
          btnSpeedTest.textContent = 'Re-run Speed Test';
        }, 3000);

      }, 1500);
    });
  }

  /* -------------------------------------------------------------
   * 7. BOTS PAGE: WHATSAPP SIMULATOR
   * ------------------------------------------------------------- */
  const chatBody = document.getElementById('whatsapp-chat-body');

  if (chatBody) {
    // Interactive script execution
    const createBubble = (text, type, delay) => {
      return new Promise((resolve) => {
        setTimeout(() => {
          // If bot typing mock
          const bubble = document.createElement('div');
          bubble.className = `chat-bubble ${type}`;
          
          const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          bubble.innerHTML = `${text}<span class="chat-time">${time}</span>`;
          
          chatBody.appendChild(bubble);
          
          // Force layout refresh and animate
          setTimeout(() => {
            bubble.classList.add('active');
            chatBody.scrollTop = chatBody.scrollHeight;
            resolve();
          }, 50);

        }, delay);
      });
    };

    const createOptions = (optionsList) => {
      return new Promise((resolve) => {
        setTimeout(() => {
          const container = document.createElement('div');
          container.className = 'funnel-tabs';
          container.style.padding = '0 8px';
          container.style.flexWrap = 'wrap';
          container.style.gap = '8px';
          container.style.marginTop = '4px';

          optionsList.forEach(optionText => {
            const button = document.createElement('button');
            button.className = 'funnel-tab';
            button.style.fontSize = '12px';
            button.style.padding = '6px 12px';
            button.style.backgroundColor = 'var(--color-white)';
            button.textContent = optionText;
            
            button.addEventListener('click', () => {
              // Delete options container and trigger resolve with selected option
              container.remove();
              resolve(optionText);
            });
            container.appendChild(button);
          });
          
          chatBody.appendChild(container);
          chatBody.scrollTop = chatBody.scrollHeight;
        }, 500);
      });
    };

    // Chat simulation state script
    const runChat = async () => {
      // Step 2 options selection
      const choice1 = await createOptions(['Emergency Service 🚨', 'Standard Quote 🛠️']);
      
      // User output bubble
      await createBubble(choice1, 'outgoing', 100);
      
      if (choice1.includes('Emergency')) {
        await createBubble('Got it! Tel Aviv emergency rate is $120. Is the water actively leaking?', 'incoming', 1200);
        const choice2 = await createOptions(['Yes, active leak!', 'No, just slow leak']);
        
        await createBubble(choice2, 'outgoing', 100);
        
        if (choice2.includes('Yes')) {
          await createBubble('Understood. Tap below to send your phone number and our plumber will call you in 3 minutes.', 'incoming', 1200);
          const choice3 = await createOptions(['Send Number (+972 54-123-4567)']);
          
          await createBubble('+972 54-123-4567', 'outgoing', 100);
          await createBubble('Thank you! Dispatching emergency plumber. Calling you now.', 'incoming', 1200);
        } else {
          await createBubble('No problem. Please type your name and we will schedule a repair plumber for today.', 'incoming', 1200);
        }
      } else {
        await createBubble('Excellent. What plumbing fixtures need attention? (e.g. Toilet, Sink, Faucet)', 'incoming', 1200);
        const choice2 = await createOptions(['Faucet Leak 🚰', 'Blocked Drain 🛁', 'Other Repair']);
        
        await createBubble(choice2, 'outgoing', 100);
        await createBubble('Great. Please send your phone number and we will provide an estimate within 10 minutes.', 'incoming', 1200);
        const choice3 = await createOptions(['Send Number (+972 54-123-4567)']);
        
        await createBubble('+972 54-123-4567', 'outgoing', 100);
        await createBubble('Thank you! We are preparing your quote and will contact you shortly.', 'incoming', 1200);
      }
    };

    // Trigger chat flow after 1 second
    setTimeout(runChat, 1000);
  }

  /* -------------------------------------------------------------
   * 8. CONTACT PAGE: AUDIT REQUEST FORM SUBMISSION
   * ------------------------------------------------------------- */
  const auditForm = document.getElementById('audit-request-form');
  const auditSuccess = document.getElementById('audit-success');

  if (auditForm && auditSuccess) {
    auditForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const submitBtn = auditForm.querySelector('.btn-form-submit');
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Submitting Audit Request...';

      // Simulate API submission delay
      setTimeout(() => {
        // Fade out form and fade in success message
        auditForm.style.transition = 'opacity 0.4s ease';
        auditForm.style.opacity = '0';
        
        setTimeout(() => {
          auditForm.style.display = 'none';
          auditSuccess.classList.add('active');
          auditSuccess.style.opacity = '0';
          auditSuccess.style.transition = 'opacity 0.4s ease';
          
          setTimeout(() => {
            auditSuccess.style.opacity = '1';
          }, 50);
        }, 400);

      }, 1500);
    });
  }
});
