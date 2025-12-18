
/**
 * Starbucks Korea Website - Main JavaScript
 * Enhanced with accessibility, performance, and UX improvements
 */

(function() {
    'use strict';
  
    // ============================================
    // Initialization
    // ============================================
    
    document.addEventListener('DOMContentLoaded', function() {
      initPageLoader();
      initThemeToggle();
      initMobileNav();
      initHeroSlider();
      initRewardsState();
      initStoreMap();
      initStoreSearch();
      initScrollAnimations();
      initBottomTabs();
      initSearch();
      initKeyboardNavigation();
      initErrorHandling();
      initScrollEffects();
      initHeaderScroll();
      initCouponFeatures();
      initSirenOrder();
      initNavigation();
      initHeaderButtons();
      initScrollToTop();
      initNewsletter();
      initPromoBanner();
      initLanguageToggle();
      initImageLoading();
      initContentLoading();
    });
    
    // ============================================
    // Page Loader
    // ============================================
    
    function initPageLoader() {
      const pageLoader = document.getElementById('pageLoader');
      if (!pageLoader) return;
      
      // 페이지 로드 완료 후 로더 숨기기
      window.addEventListener('load', function() {
        // 최소 로딩 시간 보장 (너무 빠른 전환 방지)
        setTimeout(function() {
          pageLoader.classList.add('hidden');
          
          // 애니메이션 완료 후 DOM에서 제거
          setTimeout(function() {
            pageLoader.style.display = 'none';
          }, 500);
        }, 800); // 최소 800ms 표시
      });
      
      // 이미 로드된 경우 즉시 숨기기
      if (document.readyState === 'complete') {
        setTimeout(function() {
          pageLoader.classList.add('hidden');
          setTimeout(function() {
            pageLoader.style.display = 'none';
          }, 500);
        }, 800);
      }
    }
    
    // ============================================
    // Image Loading
    // ============================================
    
    function initImageLoading() {
      const images = document.querySelectorAll('img');
      
      images.forEach(function(img) {
        // 이미 로드된 이미지는 처리하지 않음
        if (img.complete) {
          img.classList.remove('loading');
          return;
        }
        
        // 로딩 클래스 추가
        img.classList.add('loading');
        
        // 이미지 로드 완료 이벤트
        img.addEventListener('load', function() {
          this.classList.remove('loading');
          this.classList.add('loaded');
        });
        
        // 이미지 로드 실패 이벤트
        img.addEventListener('error', function() {
          this.classList.remove('loading');
          this.classList.add('error');
        });
      });
    }
    
    // ============================================
    // Content Loading Animation
    // ============================================
    
    function initContentLoading() {
      const contentElements = document.querySelectorAll('.card, .section-title, .tile, .popular-card, .event-card, .news-card');
      
      contentElements.forEach(function(element, index) {
        element.classList.add('content-loading');
        
        // Intersection Observer로 뷰포트에 들어올 때 애니메이션
        const observer = new IntersectionObserver(
          function(entries) {
            entries.forEach(function(entry) {
              if (entry.isIntersecting) {
                setTimeout(function() {
                  entry.target.classList.add('loaded');
                }, index * 50); // 순차적 애니메이션
                observer.unobserve(entry.target);
              }
            });
          },
          {
            threshold: 0.1,
            rootMargin: '50px'
          }
        );
        
        observer.observe(element);
      });
    }
    
    // ============================================
    // Button Loading State
    // ============================================
    
    function setButtonLoading(button, loading) {
      if (!button) return;
      
      if (loading) {
        button.classList.add('loading');
        button.disabled = true;
        button.setAttribute('aria-busy', 'true');
      } else {
        button.classList.remove('loading');
        button.disabled = false;
        button.removeAttribute('aria-busy');
      }
    }
    
    // ============================================
    // Scroll Effects (Intersection Observer)
    // ============================================
    
    function initScrollEffects() {
      const sections = document.querySelectorAll('section');
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in-view');
            }
          });
        },
        {
          threshold: 0.1,
          rootMargin: '0px 0px -50px 0px'
        }
      );
      
      sections.forEach(section => {
        observer.observe(section);
      });
    }
    
    // ============================================
    // Header Scroll Effect
    // ============================================
    
    function initHeaderScroll() {
      const header = document.querySelector('.gnb');
      if (!header) return;
      
      let lastScrollY = window.scrollY;
      
      window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 100) {
          header.classList.add('scrolled');
        } else {
          header.classList.remove('scrolled');
        }
        
        lastScrollY = currentScrollY;
      }, { passive: true });
    }
  
    // ============================================
    // Mobile Navigation Toggle
    // ============================================
    
    function initMobileNav() {
      const navToggle = document.getElementById('navToggle');
      const primaryNav = document.getElementById('primaryNav');
      
      if (!navToggle || !primaryNav) return;
      
      // 초기 상태 설정
      primaryNav.setAttribute('aria-hidden', 'true');
      
      navToggle.addEventListener('click', function(e) {
        e.stopPropagation();
        const isOpen = primaryNav.getAttribute('aria-hidden') === 'false';
        const newState = !isOpen;
        
        primaryNav.setAttribute('aria-hidden', String(!newState));
        navToggle.setAttribute('aria-expanded', String(newState));
        navToggle.setAttribute('aria-label', newState ? '메뉴 닫기' : '메뉴 열기');
        
        // body 스크롤 방지
        if (newState) {
          document.body.style.overflow = 'hidden';
        } else {
          document.body.style.overflow = '';
        }
      });
      
      // 메뉴 링크 클릭 시 메뉴 닫기
      const menuLinks = primaryNav.querySelectorAll('a');
      menuLinks.forEach(link => {
        link.addEventListener('click', function() {
          primaryNav.setAttribute('aria-hidden', 'true');
          navToggle.setAttribute('aria-expanded', 'false');
          navToggle.setAttribute('aria-label', '메뉴 열기');
          document.body.style.overflow = '';
        });
      });
      
      // Close menu when clicking outside
      document.addEventListener('click', function(e) {
        if (!primaryNav.contains(e.target) && !navToggle.contains(e.target)) {
          if (primaryNav.getAttribute('aria-hidden') === 'false') {
            primaryNav.setAttribute('aria-hidden', 'true');
            navToggle.setAttribute('aria-expanded', 'false');
            navToggle.setAttribute('aria-label', '메뉴 열기');
            document.body.style.overflow = '';
          }
        }
      });
      
      // Close menu on escape key
      document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && primaryNav.getAttribute('aria-hidden') === 'false') {
          primaryNav.setAttribute('aria-hidden', 'true');
          navToggle.setAttribute('aria-expanded', 'false');
          navToggle.setAttribute('aria-label', '메뉴 열기');
          navToggle.focus();
          document.body.style.overflow = '';
        }
      });
    }
  
    // ============================================
    // Hero Slider
    // ============================================
    
    function initHeroSlider() {
      const slides = Array.from(document.querySelectorAll('.slide'));
      const dots = Array.from(document.querySelectorAll('.dot'));
      const nextBtn = document.getElementById('nextSlide');
      const prevBtn = document.getElementById('prevSlide');
      const hero = document.querySelector('.hero');
      
      if (!slides.length || !dots.length) return;
      
      let idx = 0;
      let timer;
      let isPaused = false;
      
      function showSlide(i) {
        const prevIdx = idx;
        // 무한 반복을 위해 모듈로 연산 사용
        let targetIdx = i;
        if (targetIdx >= slides.length) {
          targetIdx = targetIdx % slides.length;
        } else if (targetIdx < 0) {
          targetIdx = (targetIdx % slides.length + slides.length) % slides.length;
        }
        const newIdx = targetIdx;
        idx = newIdx;
        
        // Update slides with sliding animation
        slides.forEach((slide, j) => {
          const wasActive = j === prevIdx && prevIdx !== newIdx;
          const isActive = j === idx;
          
          slide.classList.remove('active', 'prev');
          
          if (isActive) {
            // 다음 슬라이드는 페이드 인
            slide.style.opacity = '0';
            slide.style.transform = '';
            slide.classList.remove('active', 'prev');
            // 강제로 리플로우를 발생시켜 초기 상태를 적용
            void slide.offsetHeight;
            // 그 다음 active 클래스를 추가하여 페이드 인 애니메이션 시작
            requestAnimationFrame(() => {
              requestAnimationFrame(() => {
                slide.classList.add('active');
                slide.setAttribute('aria-hidden', 'false');
              });
            });
          } else if (wasActive) {
            // 이전 슬라이드는 페이드 아웃
            slide.style.opacity = '1';
            slide.style.transform = '';
            slide.classList.remove('active', 'prev');
            // 강제로 리플로우를 발생시켜 현재 상태를 적용
            void slide.offsetHeight;
            // 그 다음 prev 클래스를 추가하여 페이드 아웃 애니메이션 시작
            requestAnimationFrame(() => {
              requestAnimationFrame(() => {
                slide.classList.add('prev');
                slide.setAttribute('aria-hidden', 'true');
              });
            });
          } else {
            // 비활성 슬라이드는 숨김
            slide.style.opacity = '0';
            slide.style.transform = '';
            slide.setAttribute('aria-hidden', 'true');
          }
        });
        
        // Update dots
        dots.forEach((dot, j) => {
          dot.classList.toggle('active', j === idx);
          dot.setAttribute('aria-current', j === idx ? 'page' : null);
          dot.setAttribute('aria-label', `${j + 1}번 슬라이드로 이동`);
        });
        
        // Update button labels
        const nextIdx = (idx + 1) % slides.length;
        const prevBtnIdx = (idx - 1 + slides.length) % slides.length;
        if (nextBtn) nextBtn.setAttribute('aria-label', `${nextIdx + 1}번 슬라이드로 이동`);
        if (prevBtn) prevBtn.setAttribute('aria-label', `${prevBtnIdx + 1}번 슬라이드로 이동`);
      }
      
      function nextSlide() {
        showSlide(idx + 1);
      }
      
      function prevSlide() {
        showSlide(idx - 1);
      }
      
      function startAutoPlay() {
        // 기존 타이머가 있으면 정리
        if (timer) {
          clearInterval(timer);
          timer = null;
        }
        
        // 자동 재생 시작
        if (!isPaused && slides.length > 0) {
          timer = setInterval(function() {
            if (!isPaused && slides.length > 0) {
              nextSlide();
            }
          }, 5000);
        }
      }
      
      function stopAutoPlay() {
        if (timer) {
          clearInterval(timer);
          timer = null;
        }
      }
      
      // Button controls
      if (nextBtn) {
        nextBtn.addEventListener('click', function() {
          stopAutoPlay();
          nextSlide();
          startAutoPlay();
        });
      }
      
      if (prevBtn) {
        prevBtn.addEventListener('click', function() {
          stopAutoPlay();
          prevSlide();
          startAutoPlay();
        });
      }
      
      // Dot controls
      dots.forEach((dot, i) => {
        dot.addEventListener('click', function() {
          stopAutoPlay();
          showSlide(i);
          startAutoPlay();
        });
        
        // Keyboard support for dots
        dot.addEventListener('keydown', function(e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            stopAutoPlay();
            showSlide(i);
            startAutoPlay();
          }
        });
      });
      
      // Pause on hover - 자동 재생은 계속 유지하고, 마우스 오버 시에만 일시 정지
      if (hero) {
        let isHovering = false;
        
        hero.addEventListener('mouseenter', function() {
          isHovering = true;
          stopAutoPlay();
        });
        hero.addEventListener('mouseleave', function() {
          isHovering = false;
          if (!isPaused && slides.length > 0) {
            startAutoPlay();
          }
        });
        
        hero.addEventListener('focusin', function() {
          stopAutoPlay();
        });
        hero.addEventListener('focusout', function() {
          if (!isPaused && slides.length > 0) {
            startAutoPlay();
          }
        });
      }
      
      // Keyboard navigation
      document.addEventListener('keydown', function(e) {
        if (hero && hero.contains(document.activeElement)) {
          if (e.key === 'ArrowLeft') {
            e.preventDefault();
            stopAutoPlay();
            prevSlide();
            startAutoPlay();
          } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            stopAutoPlay();
            nextSlide();
            startAutoPlay();
          }
        }
      });
      
      // Touch swipe support - Enhanced
      let touchStartX = 0;
      let touchStartY = 0;
      let touchEndX = 0;
      let touchEndY = 0;
      let minSwipeDistance = 50;
      let swiping = false;
      
      function handleTouchStart(e) {
        if (!e.touches || e.touches.length === 0) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        swiping = true;
      }
      
      function handleTouchMove(e) {
        if (!swiping || !e.touches || e.touches.length === 0) return;
        // 수평 스와이프인지 확인
        touchEndX = e.touches[0].clientX;
        touchEndY = e.touches[0].clientY;
      }
      
      function handleTouchEnd() {
        if (!swiping) return;
        
        const deltaX = touchEndX - touchStartX;
        const deltaY = touchEndY - touchStartY;
        const absDeltaX = Math.abs(deltaX);
        const absDeltaY = Math.abs(deltaY);
        
        // 수평 스와이프가 수직 스와이프보다 크고 최소 거리 이상일 때만 실행
        if (absDeltaX > absDeltaY && absDeltaX > minSwipeDistance) {
          stopAutoPlay();
          if (deltaX > 0) {
            // 오른쪽으로 스와이프 = 이전
            prevSlide();
          } else {
            // 왼쪽으로 스와이프 = 다음
            nextSlide();
          }
          startAutoPlay();
        }
        
        // 초기화
        touchStartX = 0;
        touchStartY = 0;
        touchEndX = 0;
        touchEndY = 0;
        swiping = false;
      }
      
      if (hero) {
        hero.addEventListener('touchstart', handleTouchStart, { passive: true });
        hero.addEventListener('touchmove', handleTouchMove, { passive: true });
        hero.addEventListener('touchend', handleTouchEnd, { passive: true });
        
        // 터치 피드백
        hero.style.touchAction = 'pan-y pinch-zoom';
      }
      
      // Initialize - 첫 번째 슬라이드 설정
      idx = 0;
      // 초기 슬라이드는 이미 active 클래스를 가지고 있으므로, 직접 설정
      slides.forEach((slide, j) => {
        if (j === 0) {
          slide.style.transform = 'translateX(0)';
          slide.style.opacity = '1';
          slide.classList.add('active');
          slide.setAttribute('aria-hidden', 'false');
        } else {
          slide.style.transform = 'translateX(100%)';
          slide.style.opacity = '0';
          slide.classList.remove('active', 'prev');
          slide.setAttribute('aria-hidden', 'true');
        }
      });
      
      // 자동 재생 시작 (약간의 지연을 두어 초기화 완료 후 시작)
      setTimeout(function() {
        isPaused = false; // 초기화 시 자동 재생 활성화
        startAutoPlay();
      }, 500);
    }
  
    // ============================================
    // Rewards State Management
    // ============================================
    
    function initRewardsState() {
      const btnLoginState = document.getElementById('btnLoginState');
      const rewardsState = document.getElementById('rewardsState');
      
      if (!btnLoginState || !rewardsState) return;
      
      const loggedInEl = rewardsState.querySelector('.logged-in');
      const guestEl = rewardsState.querySelector('.guest');
      
      if (!loggedInEl || !guestEl) return;
      
      let isLoggedIn = false;
      
        function renderRewards() {
          loggedInEl.hidden = !isLoggedIn;
          guestEl.hidden = isLoggedIn;
          btnLoginState.textContent = isLoggedIn ? 'Member' : 'Guest';
          btnLoginState.setAttribute('aria-label', isLoggedIn ? '로그아웃' : '로그인');
          
          if (isLoggedIn) {
            // Mock data - in real app, fetch from API
            const starsEl = document.getElementById('stars');
            const couponsEl = document.getElementById('coupons');
            const balanceEl = document.getElementById('balance');
            
            // 별 적립 데이터
            const currentStars = 54;
            const nextLevelStars = 100;
            const remainingStars = nextLevelStars - currentStars;
            const progressPercent = Math.round((currentStars / nextLevelStars) * 100);
            const currentLevel = '골드'; // 현재 등급
            
            // 숫자 애니메이션으로 업데이트
            if (starsEl) animateNumber(starsEl, 0, currentStars, 800);
            if (couponsEl) animateNumber(couponsEl, 0, 3, 600);
            if (balanceEl) animateBalance(balanceEl, 0, 25000, 800);
            
            // 별 적립 진행률 업데이트 (애니메이션 포함)
            const currentStarsEl = document.getElementById('current-stars');
            const nextLevelEl = document.getElementById('next-level');
            const remainingStarsEl = document.getElementById('remaining-stars');
            const currentLevelEl = document.getElementById('current-level');
            const progressFillEl = document.getElementById('progress-fill');
            const progressPercentEl = document.getElementById('progress-percent');
            
            if (currentStarsEl) animateNumber(currentStarsEl, 0, currentStars, 800);
            if (nextLevelEl) nextLevelEl.textContent = nextLevelStars;
            if (remainingStarsEl) animateNumber(remainingStarsEl, 0, remainingStars, 800);
            if (currentLevelEl) currentLevelEl.textContent = currentLevel;
            
            // 프로그레스 바 애니메이션
            if (progressFillEl) {
              setTimeout(() => {
                progressFillEl.style.width = '0%';
                // Force reflow
                progressFillEl.offsetHeight;
                progressFillEl.style.width = progressPercent + '%';
              }, 100);
            }
            
            if (progressPercentEl) {
              animateNumber(progressPercentEl, 0, progressPercent, 800, '%');
            }
          }
        }
        
        // 숫자 애니메이션 함수
        function animateNumber(element, start, end, duration, suffix = '') {
          const startTime = performance.now();
          const range = end - start;
          
          function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function (ease-out)
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(start + range * easeProgress);
            
            element.textContent = current + suffix;
            
            if (progress < 1) {
              requestAnimationFrame(update);
            } else {
              element.textContent = end + suffix;
            }
          }
          
          requestAnimationFrame(update);
        }
        
        // 잔액 애니메이션 함수 (천단위 콤마 포함)
        function animateBalance(element, start, end, duration) {
          const startTime = performance.now();
          const range = end - start;
          
          function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function (ease-out)
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(start + range * easeProgress);
            
            element.textContent = '₩' + current.toLocaleString('ko-KR');
            
            if (progress < 1) {
              requestAnimationFrame(update);
            } else {
              element.textContent = '₩' + end.toLocaleString('ko-KR');
            }
          }
          
          requestAnimationFrame(update);
        }
      
      btnLoginState.addEventListener('click', function() {
        isLoggedIn = !isLoggedIn;
        renderRewards();
        
        // Announce to screen readers
        const announcement = document.createElement('div');
        announcement.setAttribute('role', 'status');
        announcement.setAttribute('aria-live', 'polite');
        announcement.className = 'sr-only';
        announcement.textContent = isLoggedIn ? '로그인되었습니다' : '로그아웃되었습니다';
        document.body.appendChild(announcement);
        
        setTimeout(() => {
          announcement.remove();
        }, 1000);
      });
      
      renderRewards();
    }
  
    // ============================================
    // Store Map
    // ============================================
    
    let storeMap = null;
    let storeMarkers = [];
    let activeStoreFilter = null; // 활성 필터: 'DT', 'Reserve', 'Community', null
    
    // 모든 매장 데이터 (공통 사용)
    const allStores = [
      { 
        name: '강남점', 
        address: '서울특별시 강남구 테헤란로 123',
        phone: '02-1234-5678',
        hours: '07:00 - 22:00',
        features: ['DT', 'Wi-Fi', 'Parking'],
        distance: '0.5km',
        keywords: ['강남', 'gangnam', '테헤란로'],
        lat: 37.4979,
        lng: 127.0276
      },
      { 
        name: '홍대입구점', 
        address: '서울특별시 마포구 홍익로 456',
        phone: '02-2345-6789',
        hours: '06:30 - 23:00',
        features: ['Reserve', 'Wi-Fi', '24시간'],
        distance: '1.2km',
        keywords: ['홍대', 'hongdae', '홍익로', '마포구'],
        lat: 37.5569,
        lng: 126.9234
      },
      { 
        name: '신촌점', 
        address: '서울특별시 서대문구 연세로 789',
        phone: '02-3456-7890',
        hours: '07:00 - 22:30',
        features: ['Community', 'Wi-Fi', 'Parking'],
        distance: '2.1km',
        keywords: ['신촌', 'sinchon', '연세로', '서대문구'],
        lat: 37.5598,
        lng: 126.9373
      },
      { 
        name: '이태원점', 
        address: '서울특별시 용산구 이태원로 321',
        phone: '02-4567-8901',
        hours: '06:00 - 23:00',
        features: ['DT', 'Reserve', 'Wi-Fi', 'Parking'],
        distance: '3.5km',
        keywords: ['이태원', 'itaewon', '용산구'],
        lat: 37.5347,
        lng: 126.9945
      },
      { 
        name: '명동점', 
        address: '서울특별시 중구 명동길 654',
        phone: '02-5678-9012',
        hours: '07:00 - 22:00',
        features: ['Wi-Fi', 'Parking'],
        distance: '4.8km',
        keywords: ['명동', 'myeongdong', '중구'],
        lat: 37.5636,
        lng: 126.9826
      },
      { 
        name: '잠실점', 
        address: '서울특별시 송파구 올림픽로 987',
        phone: '02-6789-0123',
        hours: '06:30 - 23:00',
        features: ['DT', 'Community', 'Wi-Fi', 'Parking'],
        distance: '5.2km',
        keywords: ['잠실', 'jamsil', '송파구', '올림픽'],
        lat: 37.5133,
        lng: 127.1028
      }
    ];
    
    function initStoreMap() {
      const mapContainer = document.getElementById('storeMap');
      if (!mapContainer) return;
      
      // 지도 초기화 (서울 중심)
      storeMap = L.map('storeMap', {
        center: [37.5665, 126.9780], // 서울시청 좌표
        zoom: 13,
        zoomControl: true,
        scrollWheelZoom: true
      });
      
      // OpenStreetMap 타일 레이어 추가
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19
      }).addTo(storeMap);
      
      // 모든 매장 마커 추가
      allStores.forEach(store => {
        addStoreMarker(store);
      });
      
      // 모든 마커가 보이도록 지도 범위 조정
      if (storeMarkers.length > 0) {
        const group = new L.featureGroup(storeMarkers);
        storeMap.fitBounds(group.getBounds().pad(0.1));
      }
    }
    
    // 매장 마커 추가
    function addStoreMarker(store) {
      if (!storeMap) return;
      
      // 커스텀 아이콘 생성
      const customIcon = L.divIcon({
        className: 'custom-marker',
        html: `<div style="
          width: 30px;
          height: 30px;
          background: #d21f3c;
          border: 3px solid white;
          border-radius: 50%;
          box-shadow: 0 2px 8px rgba(0,0,0,0.3);
          position: relative;
        ">
          <div style="
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 12px;
            height: 12px;
            background: white;
            border-radius: 50%;
          "></div>
        </div>`,
        iconSize: [30, 30],
        iconAnchor: [15, 30],
        popupAnchor: [0, -30]
      });
      
      const marker = L.marker([store.lat, store.lng], { icon: customIcon })
        .addTo(storeMap)
        .bindPopup(`
          <div style="text-align: left;">
            <h3 style="margin: 0 0 8px 0; font-size: 16px; font-weight: bold; color: #333;">${store.name}</h3>
            <p style="margin: 4px 0; font-size: 13px; color: #666;">${store.address || ''}</p>
            ${store.phone ? `<p style="margin: 4px 0; font-size: 13px; color: #666;">${store.phone}</p>` : ''}
            ${store.hours ? `<p style="margin: 4px 0; font-size: 13px; color: #666;">${store.hours}</p>` : ''}
          </div>
        `, {
          maxWidth: 250,
          className: 'custom-popup'
        });
      
      storeMarkers.push(marker);
    }
    
    // 모든 마커 제거
    function clearStoreMarkers() {
      storeMarkers.forEach(marker => {
        storeMap.removeLayer(marker);
      });
      storeMarkers = [];
    }
    
    // ============================================
    // Store Search
    // ============================================
    
    function initStoreSearch() {
      const storeButtons = document.querySelectorAll('.quick .q');
      
      storeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
          const type = btn.getAttribute('data-type');
          const btnText = btn.textContent.trim();
          
          // 같은 버튼을 다시 클릭하면 필터 해제
          if (activeStoreFilter === type) {
            clearStoreFilter();
            return;
          }
          
          // 필터 적용
          applyStoreFilter(type, btnText);
        });
        
        // Keyboard support
        btn.addEventListener('keydown', function(e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            btn.click();
          }
        });
      });
      
      // 매장 검색창 기능
      const storeSearchForm = document.querySelector('#store form[role="search"]');
      if (storeSearchForm) {
        const storeInput = storeSearchForm.querySelector('input[type="search"]');
        const storeButton = storeSearchForm.querySelector('button[type="submit"]');
        
        if (storeInput && storeButton) {
          // 실시간 입력 검증
          let validationTimer;
          storeInput.addEventListener('input', function() {
            clearTimeout(validationTimer);
            const query = storeInput.value.trim();
            
            validationTimer = setTimeout(() => {
              validateStoreSearchInput(storeInput, query);
            }, 300);
            
            storeInput.removeAttribute('aria-invalid');
          });
          
          storeSearchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const query = storeInput.value.trim();
            
            // 검증
            if (!query) {
              storeInput.setAttribute('aria-invalid', 'true');
              showMessage('매장명 또는 위치를 입력해주세요.', 'error');
              storeInput.focus();
              return;
            }
            
            if (query.length < 2) {
              storeInput.setAttribute('aria-invalid', 'true');
              showMessage('검색어는 최소 2자 이상 입력해주세요.', 'error');
              storeInput.focus();
              return;
            }
            
            // 로딩 상태
            setButtonLoading(storeButton, true);
            storeInput.disabled = true;
            
            // 검색 실행
            setTimeout(() => {
              setButtonLoading(storeButton, false);
              storeInput.disabled = false;
              
              const results = performStoreSearch(query);
              
              if (results.length > 0) {
                showStoreSearchResults(query, results);
                // 지도에 검색 결과 마커 표시
                updateStoreMapMarkers(results);
              } else {
                showMessage(`"${query}"에 대한 매장을 찾을 수 없습니다.`, 'info');
              }
            }, 500);
          });
          
          // Enter 키 지원
          storeInput.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
              storeSearchForm.dispatchEvent(new Event('submit'));
            }
            storeInput.removeAttribute('aria-invalid');
          });
          
          // 포커스 아웃 시 검증
          storeInput.addEventListener('blur', function() {
            const query = storeInput.value.trim();
            validateStoreSearchInput(storeInput, query);
          });
        }
      }
    }
    
    // 매장 검색 입력 검증
    function validateStoreSearchInput(input, query) {
      if (!query) {
        input.setAttribute('aria-invalid', 'true');
        return false;
      }
      
      if (query.length < 2) {
        input.setAttribute('aria-invalid', 'true');
        return false;
      }
      
      input.removeAttribute('aria-invalid');
      return true;
    }
    
    // 매장 검색 실행
    function performStoreSearch(query) {
      const searchQuery = query.toLowerCase().trim();
      let searchResults = [];
      
      // 검색어와 매칭되는 매장 찾기
      allStores.forEach(store => {
        const nameMatch = store.name.toLowerCase().includes(searchQuery);
        const addressMatch = store.address.toLowerCase().includes(searchQuery);
        const keywordMatch = store.keywords.some(keyword => keyword.toLowerCase().includes(searchQuery));
        
        if (nameMatch || addressMatch || keywordMatch) {
          searchResults.push(store);
        }
      });
      
      // 활성 필터가 있으면 필터 적용
      if (activeStoreFilter) {
        searchResults = searchResults.filter(store => {
          const storeTypes = getStoreTypes(store);
          return storeTypes.includes(activeStoreFilter);
        });
      }
      
      // 거리순 정렬
      searchResults.sort((a, b) => {
        const distA = parseFloat(a.distance);
        const distB = parseFloat(b.distance);
        return distA - distB;
      });
      
      return searchResults;
    }
    
    // 매장 검색 결과 표시
    function showStoreSearchResults(query, results) {
      // 기존 결과 영역이 있으면 제거
      const existingResults = document.getElementById('storeSearchResults');
      if (existingResults) {
        existingResults.remove();
      }
      
      // 검색 결과 영역 생성
      const resultsContainer = document.createElement('div');
      resultsContainer.id = 'storeSearchResults';
      resultsContainer.className = 'store-search-results';
      resultsContainer.setAttribute('role', 'region');
      resultsContainer.setAttribute('aria-label', '매장 검색 결과');
      
      const resultsHTML = results.map((store, index) => {
        const featuresHTML = store.features.map(feature => 
          `<span class="store-feature">${feature}</span>`
        ).join('');
        
        return `
          <div class="store-result-item card" role="listitem">
            <div class="store-result-header">
              <h3>${highlightMatch(store.name, query)}</h3>
              <span class="store-distance">${store.distance}</span>
            </div>
            <div class="store-result-body">
              <p class="store-address">${highlightMatch(store.address, query)}</p>
              <p class="store-info">
                <span class="store-phone">${store.phone}</span>
                <span class="store-hours">${store.hours}</span>
              </p>
              <div class="store-features">${featuresHTML}</div>
            </div>
            <div class="store-result-actions">
              <button class="btn btn-secondary" type="button" aria-label="길찾기">길찾기</button>
              <button class="btn btn-primary" type="button" aria-label="매장 상세 정보">상세정보</button>
            </div>
          </div>
        `;
      }).join('');
      
      resultsContainer.innerHTML = `
        <div class="store-results-header">
          <h3>"${query}" 검색 결과 (${results.length}개)</h3>
          <button class="store-results-close" aria-label="검색 결과 닫기" type="button">×</button>
        </div>
        <div class="store-results-body">
          ${resultsHTML}
        </div>
      `;
      
      // 검색 폼 다음에 결과 영역 추가
      const storeSearchForm = document.querySelector('#store form[role="search"]');
      if (storeSearchForm && storeSearchForm.parentElement) {
        storeSearchForm.parentElement.appendChild(resultsContainer);
      }
      
      // 닫기 버튼 이벤트
      const closeBtn = resultsContainer.querySelector('.store-results-close');
      if (closeBtn) {
        closeBtn.addEventListener('click', function() {
          resultsContainer.classList.add('closing');
          setTimeout(() => {
            resultsContainer.remove();
          }, 300);
        });
      }
      
      // 애니메이션 표시
      setTimeout(() => {
        resultsContainer.classList.add('show');
      }, 10);
      
      // 스크롤하여 결과 영역 보이게
      resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    
    // 지도에 검색 결과 마커 업데이트
    function updateStoreMapMarkers(stores) {
      if (!storeMap) return;
      
      // 기존 마커 제거
      clearStoreMarkers();
      
      // 검색 결과에 해당하는 매장만 지도에 표시
      stores.forEach(store => {
        if (store.lat && store.lng) {
          addStoreMarker(store);
        }
      });
      
      // 지도 범위 조정 (마커가 모두 보이도록)
      if (stores.length > 0) {
        const bounds = stores
          .filter(store => store.lat && store.lng)
          .map(store => [store.lat, store.lng]);
        
        if (bounds.length > 0) {
          const group = L.featureGroup(
            bounds.map(coord => L.marker(coord))
          );
          storeMap.fitBounds(group.getBounds().pad(0.1));
        }
      }
    }
    
    // ============================================
    // Store Filter Functions
    // ============================================
    
    // 매장의 타입들을 반환 (features 배열에서 추출)
    function getStoreTypes(store) {
      const types = [];
      if (store.features) {
        if (store.features.includes('DT')) types.push('DT');
        if (store.features.includes('Reserve')) types.push('Reserve');
        if (store.features.includes('Community')) types.push('Community');
      }
      return types;
    }
    
    // 타입별 매장 필터링
    function filterStoresByType(type) {
      if (!type) return allStores;
      
      return allStores.filter(store => {
        const storeTypes = getStoreTypes(store);
        return storeTypes.includes(type);
      });
    }
    
    // 필터 적용
    function applyStoreFilter(type, btnText) {
      activeStoreFilter = type;
      
      // 버튼 상태 업데이트
      const storeButtons = document.querySelectorAll('.quick .q');
      storeButtons.forEach(btn => {
        const btnType = btn.getAttribute('data-type');
        if (btnType === type) {
          btn.classList.add('active');
          btn.setAttribute('aria-pressed', 'true');
        } else {
          btn.classList.remove('active');
          btn.setAttribute('aria-pressed', 'false');
        }
      });
      
      // 필터링된 매장 가져오기
      const filteredStores = filterStoresByType(type);
      
      // 지도에 필터링된 매장만 표시
      updateStoreMapMarkers(filteredStores);
      
      // 검색 결과 영역 업데이트
      const existingResults = document.getElementById('storeSearchResults');
      if (existingResults) {
        existingResults.remove();
      }
      
      // 필터링 결과 표시
      if (filteredStores.length > 0) {
        showStoreFilterResults(type, filteredStores);
        showMessage(`${btnText} 매장 ${filteredStores.length}개를 찾았습니다.`, 'success');
      } else {
        showMessage(`${btnText} 매장을 찾을 수 없습니다.`, 'info');
      }
    }
    
    // 필터 해제
    function clearStoreFilter() {
      activeStoreFilter = null;
      
      // 모든 버튼 상태 초기화
      const storeButtons = document.querySelectorAll('.quick .q');
      storeButtons.forEach(btn => {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      });
      
      // 모든 매장 표시
      updateStoreMapMarkers(allStores);
      
      // 검색 결과 영역 제거
      const existingResults = document.getElementById('storeSearchResults');
      if (existingResults) {
        existingResults.remove();
      }
      
      showMessage('필터가 해제되었습니다.', 'info');
    }
    
    // 필터링 결과 표시
    function showStoreFilterResults(type, results) {
      const typeLabels = {
        'DT': 'Drive Thru',
        'Reserve': 'Reserve',
        'Community': 'Community Store'
      };
      
      const typeLabel = typeLabels[type] || type;
      
      // 검색 결과 영역 생성
      const resultsContainer = document.createElement('div');
      resultsContainer.id = 'storeSearchResults';
      resultsContainer.className = 'store-search-results show';
      resultsContainer.setAttribute('role', 'region');
      resultsContainer.setAttribute('aria-label', `${typeLabel} 매장 검색 결과`);
      
      const resultsHTML = results.map((store, index) => {
        const featuresHTML = store.features.map(feature => 
          `<span class="store-feature">${feature}</span>`
        ).join('');
        
        return `
          <div class="store-result-item card" role="listitem">
            <div class="store-result-header">
              <h3>${store.name}</h3>
              <span class="store-distance">${store.distance}</span>
            </div>
            <div class="store-result-body">
              <p class="store-address">${store.address}</p>
              <p class="store-info">
                <span class="store-phone">${store.phone}</span>
                <span class="store-hours">${store.hours}</span>
              </p>
              <div class="store-features">${featuresHTML}</div>
            </div>
            <div class="store-result-actions">
              <button class="btn btn-secondary" type="button" aria-label="길찾기">길찾기</button>
              <button class="btn btn-primary" type="button" aria-label="매장 상세 정보">상세정보</button>
            </div>
          </div>
        `;
      }).join('');
      
      resultsContainer.innerHTML = `
        <div class="store-results-header">
          <h3>${typeLabel} 매장 (${results.length}개)</h3>
          <button class="store-results-close" aria-label="검색 결과 닫기" type="button">×</button>
        </div>
        <div class="store-results-body">
          ${resultsHTML}
        </div>
      `;
      
      // 검색 폼 다음에 결과 영역 추가
      const storeSearchForm = document.querySelector('#store form[role="search"]');
      if (storeSearchForm && storeSearchForm.parentElement) {
        storeSearchForm.parentElement.appendChild(resultsContainer);
      }
      
      // 닫기 버튼 이벤트
      const closeBtn = resultsContainer.querySelector('.store-results-close');
      if (closeBtn) {
        closeBtn.addEventListener('click', function() {
          resultsContainer.classList.add('closing');
          setTimeout(() => {
            resultsContainer.remove();
          }, 300);
        });
      }
      
      // 애니메이션 효과
      setTimeout(() => {
        resultsContainer.classList.add('show');
      }, 10);
    }
  
    // ============================================
    // Scroll Animations (Intersection Observer)
    // ============================================
    
    function initScrollAnimations() {
      const fadeElements = document.querySelectorAll('.fade');
      if (!fadeElements.length) return;
      
      let observer;
      
      function initObserver(rootEl) {
        if (observer) observer.disconnect();
        
        observer = new IntersectionObserver(
          function(entries) {
            entries.forEach(entry => {
              if (entry.isIntersecting) {
                entry.target.classList.add('in');
                observer.unobserve(entry.target);
              }
            });
          },
          {
            threshold: 0.1,
            root: rootEl || null,
            rootMargin: '0px 0px -50px 0px'
          }
        );
        
        fadeElements.forEach(el => {
          if (!el.classList.contains('in')) {
            observer.observe(el);
          }
        });
      }
      
      initObserver(null);
    }
  
    // ============================================
    // Bottom Tab Navigation
    // ============================================
    
    function initBottomTabs() {
      const bottomTab = document.getElementById('bottomTab');
      if (!bottomTab) return;
      
      const anchors = {
        '#top': document.body,
        '#rewards': document.getElementById('rewards'),
        '#menuMd': document.querySelector('[aria-label="메뉴 및 MD 탐색"]'),
        '#store': document.querySelector('[aria-label="매장 찾기"]')
      };
      
      bottomTab.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', function() {
          const target = btn.getAttribute('data-target');
          const el = anchors[target];
          
          if (!el) return;
          
          const isMobilePreview = document.body.classList.contains('mobile-preview');
          const phoneScroll = document.querySelector('.phone-scroll');
          const previewRoot = document.getElementById('previewRoot');
          
          if (isMobilePreview && phoneScroll) {
            const y = target === '#top' ? 0 : (el.offsetTop - 56);
            phoneScroll.scrollTo({ top: y, behavior: 'smooth' });
          } else {
            const top = target === '#top' ? 0 : el.getBoundingClientRect().top + window.scrollY - 56;
            window.scrollTo({ top, behavior: 'smooth' });
          }
          
          // Update active state
          bottomTab.querySelectorAll('button').forEach(b => {
            b.setAttribute('aria-current', null);
          });
          btn.setAttribute('aria-current', 'page');
        });
      });
    }
  
    // ============================================
    // Search Functionality
    // ============================================
    
    function initSearch() {
      const searchForms = document.querySelectorAll('form[role="search"]');
      
      searchForms.forEach(form => {
        const input = form.querySelector('input[type="search"]');
        const button = form.querySelector('button[type="submit"]');
        
        if (!input || !button) return;
        
        // 실시간 입력 검증
        let validationTimer;
        input.addEventListener('input', function() {
          clearTimeout(validationTimer);
          const query = input.value.trim();
          
          // 입력 중일 때는 검증하지 않음
          validationTimer = setTimeout(() => {
            validateSearchInput(input, query);
          }, 300);
          
          // 입력 중 aria-invalid 제거
          input.removeAttribute('aria-invalid');
        });
        
        form.addEventListener('submit', function(e) {
          e.preventDefault();
          
          const query = input.value.trim();
          
          // 클라이언트 사이드 검증
          if (!query) {
            input.setAttribute('aria-invalid', 'true');
            showMessage('검색어를 입력해주세요.', 'error');
            input.focus();
            return;
          }
          
          if (query.length < 2) {
            input.setAttribute('aria-invalid', 'true');
            showMessage('검색어는 최소 2자 이상 입력해주세요.', 'error');
            input.focus();
            return;
          }
          
          // Show loading state
          setButtonLoading(button, true);
          input.disabled = true;
          
          // Perform search
          setTimeout(() => {
            setButtonLoading(button, false);
            input.disabled = false;
            
            // Perform actual search
            const results = performSearch(query);
            
            if (results.length > 0) {
              showSearchResults(query, results);
            } else {
              showMessage(`"${query}"에 대한 검색 결과가 없습니다.`, 'info');
            }
          }, 500);
        });
        
        // Enter key support
        input.addEventListener('keydown', function(e) {
          if (e.key === 'Enter') {
            form.dispatchEvent(new Event('submit'));
          }
          input.removeAttribute('aria-invalid');
        });
        
        // 포커스 아웃 시 검증
        input.addEventListener('blur', function() {
          const query = input.value.trim();
          validateSearchInput(input, query);
        });
      });
    }
    
    // 검색 입력 검증 함수
    function validateSearchInput(input, query) {
      if (!query) {
        input.setAttribute('aria-invalid', 'true');
        return false;
      }
      
      if (query.length < 2) {
        input.setAttribute('aria-invalid', 'true');
        return false;
      }
      
      // 검증 통과
      input.removeAttribute('aria-invalid');
      return true;
    }
    
    // 검색 기능 구현
    function performSearch(query) {
      const searchQuery = query.toLowerCase().trim();
      const results = [];
      
      // 검색 가능한 콘텐츠 데이터
      const searchableContent = [
        // 메뉴
        { type: 'menu', title: '아메리카노', description: '에스프레소와 물로 만든 클래식 커피', link: '#popular', keywords: ['아메리카노', 'americano', '커피', '에스프레소'] },
        { type: 'menu', title: '프라푸치노', description: '시원하고 달콤한 블렌디드 음료', link: '#popular', keywords: ['프라푸치노', 'frappuccino', '블렌디드', '음료'] },
        { type: 'menu', title: '카라멜 마키아토', description: '카라멜과 에스프레소의 조화', link: '#popular', keywords: ['카라멜', '마키아토', 'caramel', 'macchiato'] },
        
        // 리워드
        { type: 'rewards', title: '리워드 프로그램', description: '별 적립 및 다양한 혜택', link: '#rewards', keywords: ['리워드', 'rewards', '별', '적립', '혜택'] },
        { type: 'rewards', title: '별 적립', description: '주문 시 별 적립 및 혜택', link: '#rewards', keywords: ['별', '적립', '별적립', '스타'] },
        { type: 'rewards', title: '첫 구매 감사 쿠폰', description: '첫 구매 감사 혜택', link: '#rewards', keywords: ['쿠폰', '첫구매', '쿠폰', '혜택'] },
        
        // 이벤트
        { type: 'event', title: '리워드 회원 대상 추가 별 적립', description: '카드 충전 시 추가 별 적립 이벤트', link: '#events', keywords: ['이벤트', '별적립', '카드', '충전'] },
        { type: 'event', title: 'e-프리퀀시 시즌 시작', description: '특별한 혜택과 함께하는 새로운 시즌', link: '#events', keywords: ['프리퀀시', '시즌', '이벤트'] },
        
        // 뉴스
        { type: 'news', title: '리저브 매장 한정 원두 출시', description: '프리미엄 원두와 함께하는 특별한 경험', link: '#news', keywords: ['리저브', '원두', '커피', '프리미엄'] },
        { type: 'news', title: '스타벅스 카드 디자인 출시', description: '시즌 한정 디자인 카드로 특별한 선물을', link: '#news', keywords: ['카드', '디자인', '선물'] },
        { type: 'news', title: '새로운 푸드 메뉴 출시', description: '건강하고 맛있는 새로운 선택', link: '#news', keywords: ['푸드', '메뉴', '음식'] },
        
        // 매장
        { type: 'store', title: '매장 찾기', description: '가까운 스타벅스 매장을 찾아보세요', link: '#store', keywords: ['매장', '스토어', 'store', '찾기'] },
        { type: 'store', title: '강남점', description: '서울특별시 강남구 테헤란로 123', link: '#store', keywords: ['강남', 'gangnam', '테헤란로', '강남점'] },
        { type: 'store', title: '홍대입구점', description: '서울특별시 마포구 홍익로 456', link: '#store', keywords: ['홍대', 'hongdae', '홍익로', '마포구', '홍대입구점'] },
        { type: 'store', title: '신촌점', description: '서울특별시 서대문구 연세로 789', link: '#store', keywords: ['신촌', 'sinchon', '연세로', '서대문구', '신촌점'] },
        { type: 'store', title: '이태원점', description: '서울특별시 용산구 이태원로 321', link: '#store', keywords: ['이태원', 'itaewon', '용산구', '이태원점'] },
        { type: 'store', title: '명동점', description: '서울특별시 중구 명동길 654', link: '#store', keywords: ['명동', 'myeongdong', '중구', '명동점'] },
        { type: 'store', title: '잠실점', description: '서울특별시 송파구 올림픽로 987', link: '#store', keywords: ['잠실', 'jamsil', '송파구', '올림픽', '잠실점'] },
      ];
      
      // 검색어와 매칭되는 항목 찾기
      searchableContent.forEach(item => {
        const titleMatch = item.title.toLowerCase().includes(searchQuery);
        const descMatch = item.description.toLowerCase().includes(searchQuery);
        const keywordMatch = item.keywords.some(keyword => keyword.toLowerCase().includes(searchQuery));
        
        if (titleMatch || descMatch || keywordMatch) {
          results.push(item);
        }
      });
      
      return results;
    }
    
    // 검색 결과 표시
    function showSearchResults(query, results) {
      // 기존 검색 결과 모달이 있으면 제거
      const existingModal = document.getElementById('searchResultsModal');
      if (existingModal) {
        existingModal.remove();
      }
      
      // 검색 결과 모달 생성
      const modal = document.createElement('div');
      modal.id = 'searchResultsModal';
      modal.className = 'search-results-modal';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-label', '검색 결과');
      modal.setAttribute('aria-modal', 'true');
      
      const resultsHTML = results.map(result => {
        const typeLabels = {
          'menu': '메뉴',
          'rewards': '리워드',
          'event': '이벤트',
          'news': '뉴스',
          'store': '매장'
        };
        
        return `
          <a href="${result.link}" class="search-result-item" data-type="${result.type}">
            <div class="search-result-type">${typeLabels[result.type] || '기타'}</div>
            <div class="search-result-content">
              <h3>${highlightMatch(result.title, query)}</h3>
              <p>${result.description}</p>
            </div>
            <span class="search-result-arrow">→</span>
          </a>
        `;
      }).join('');
      
      modal.innerHTML = `
        <div class="search-results-modal-content">
          <div class="search-results-header">
            <h2>"${query}" 검색 결과 (${results.length}개)</h2>
            <button class="search-results-close" aria-label="검색 결과 닫기" type="button">×</button>
          </div>
          <div class="search-results-body">
            ${resultsHTML}
          </div>
        </div>
        <div class="search-results-overlay"></div>
      `;
      
      document.body.appendChild(modal);
      
      // 닫기 버튼 이벤트
      const closeBtn = modal.querySelector('.search-results-close');
      const overlay = modal.querySelector('.search-results-overlay');
      
      const closeModal = () => {
        modal.classList.add('closing');
        setTimeout(() => {
          modal.remove();
        }, 300);
      };
      
      closeBtn.addEventListener('click', closeModal);
      overlay.addEventListener('click', closeModal);
      
      // ESC 키로 닫기
      const handleEsc = (e) => {
        if (e.key === 'Escape' && modal.parentNode) {
          closeModal();
          document.removeEventListener('keydown', handleEsc);
        }
      };
      document.addEventListener('keydown', handleEsc);
      
      // 검색 결과 링크 클릭 시 스크롤 효과
      modal.querySelectorAll('.search-result-item').forEach(item => {
        item.addEventListener('click', function(e) {
          e.preventDefault();
          const href = this.getAttribute('href');
          if (href && href.startsWith('#')) {
            closeModal();
            const targetElement = document.querySelector(href);
            if (targetElement) {
              const headerHeight = document.querySelector('header.gnb')?.offsetHeight || 0;
              const rect = targetElement.getBoundingClientRect();
              const targetPosition = rect.top + window.scrollY - headerHeight;
              
              window.scrollTo({
                top: Math.max(0, Math.round(targetPosition)),
                behavior: 'smooth'
              });
              
              // 하이라이트 효과
              document.querySelectorAll('section').forEach(section => {
                section.classList.remove('section-highlight');
              });
              targetElement.classList.add('section-highlight');
              setTimeout(() => {
                targetElement.classList.remove('section-highlight');
              }, 2000);
            }
          }
        });
      });
      
      // 모달 표시 애니메이션
      setTimeout(() => {
        modal.classList.add('show');
      }, 10);
    }
    
    // 검색어 하이라이트
    function highlightMatch(text, query) {
      if (!query) return text;
      const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
      return text.replace(regex, '<mark>$1</mark>');
    }
  
    // ============================================
    // Keyboard Navigation
    // ============================================
    
    function initKeyboardNavigation() {
      // Skip to main content - 기존 링크 사용
      const skipLink = document.querySelector('.skip-link');
      const previewRoot = document.getElementById('previewRoot');
      
      if (skipLink && previewRoot) {
        skipLink.addEventListener('click', function(e) {
          e.preventDefault();
          
          // 스크롤 위치 조정 (헤더 높이만큼 여유 공간)
          const headerHeight = 100;
          const targetPosition = previewRoot.offsetTop - headerHeight;
          
          // 부드럽게 스크롤
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
          
          // 포커스 및 하이라이트
          setTimeout(function() {
            previewRoot.setAttribute('tabindex', '-1');
            previewRoot.focus();
            
            // 하이라이트 애니메이션 트리거
            previewRoot.classList.add('skip-highlight');
            setTimeout(function() {
              previewRoot.classList.remove('skip-highlight');
            }, 2000);
          }, 300);
        });
      }
      
      // Focus trap for mobile menu
      const navToggle = document.getElementById('navToggle');
      const primaryNav = document.getElementById('primaryNav');
      
      if (navToggle && primaryNav) {
        const menuItems = primaryNav.querySelectorAll('a');
        const firstItem = menuItems[0];
        const lastItem = menuItems[menuItems.length - 1];
        
        // Trap focus when menu is open
        document.addEventListener('keydown', function(e) {
          if (primaryNav.classList.contains('open') && e.key === 'Tab') {
            if (e.shiftKey) {
              if (document.activeElement === firstItem || document.activeElement === navToggle) {
                e.preventDefault();
                lastItem.focus();
              }
            } else {
              if (document.activeElement === lastItem) {
                e.preventDefault();
                navToggle.focus();
              }
            }
          }
        });
      }
    }
  
    // ============================================
    // Error Handling & Messages
    // ============================================
    
    function initErrorHandling() {
      // Global error handler
      window.addEventListener('error', function(e) {
        console.error('Global error:', e.error);
        showMessage('오류가 발생했습니다. 페이지를 새로고침해주세요.', 'error');
      });
      
      // Unhandled promise rejection handler
      window.addEventListener('unhandledrejection', function(e) {
        console.error('Unhandled promise rejection:', e.reason);
        showMessage('오류가 발생했습니다. 잠시 후 다시 시도해주세요.', 'error');
      });
    }
    
    function showMessage(message, type) {
      // Remove existing messages
      const existing = document.querySelector('.message-toast');
      if (existing) existing.remove();
      
      const toast = document.createElement('div');
      toast.className = `message-toast message-toast-${type}`;
      toast.setAttribute('role', 'alert');
      toast.setAttribute('aria-live', 'assertive');
      toast.textContent = message;
      
      // Style the toast
      Object.assign(toast.style, {
        position: 'fixed',
        top: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        padding: '12px 24px',
        borderRadius: '8px',
        backgroundColor: type === 'error' ? '#d21f3c' : type === 'success' ? '#006633' : '#333',
        color: '#fff',
        zIndex: '10000',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        animation: 'slideDown 0.3s ease'
      });
      
      document.body.appendChild(toast);
      
      // Auto remove after 3 seconds
      setTimeout(() => {
        toast.style.animation = 'slideUp 0.3s ease';
        setTimeout(() => toast.remove(), 300);
      }, 3000);
    }
    
    // ============================================
    // Coupon Features (D-Day, Barcode)
    // ============================================
    
    function initCouponFeatures() {
      // D-Day 계산 및 업데이트
      initCouponDDay();
      
      // 바코드 모달 초기화
      initBarcodeModal();
      
      // 쿠폰 카드 클릭 이벤트
      const couponCards = document.querySelectorAll('.benefit-coupon, .widget');
      couponCards.forEach(card => {
        card.addEventListener('click', function(e) {
          if (this.closest('.widget')) {
            // 쿠폰 상세 페이지로 이동
            const couponId = this.getAttribute('data-coupon-id') || 'welcome-coupon';
            window.location.href = `welcome-coupon-detail.html?id=${couponId}`;
          }
        });
      });
    }
    
    // 쿠폰 D-Day 계산
    function initCouponDDay() {
      const ddayElements = document.querySelectorAll('[data-expiry-date]');
      
      ddayElements.forEach(element => {
        const expiryDateStr = element.getAttribute('data-expiry-date');
        if (!expiryDateStr) return;
        
        const expiryDate = new Date(expiryDateStr);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        expiryDate.setHours(23, 59, 59, 999);
        
        const diffTime = expiryDate - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays < 0) {
          element.textContent = '만료됨';
          element.classList.add('expired');
        } else if (diffDays === 0) {
          element.textContent = '오늘까지';
          element.classList.add('expiring-today');
        } else {
          element.textContent = `D-${diffDays}`;
          if (diffDays <= 7) {
            element.classList.add('expiring-soon');
          }
        }
        
        // 매일 자정에 업데이트
        const now = new Date();
        const tomorrow = new Date(now);
        tomorrow.setDate(tomorrow.getDate() + 1);
        tomorrow.setHours(0, 0, 0, 0);
        const msUntilMidnight = tomorrow - now;
        
        setTimeout(() => {
          initCouponDDay();
          setInterval(initCouponDDay, 24 * 60 * 60 * 1000);
        }, msUntilMidnight);
      });
    }
    
    // 바코드 모달
    function initBarcodeModal() {
      // 바코드 보기 버튼 이벤트
      const barcodeButtons = document.querySelectorAll('[data-action="show-barcode"]');
      
      barcodeButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
          e.preventDefault();
          const couponId = this.getAttribute('data-coupon-id') || 'welcome-coupon';
          showBarcodeModal(couponId);
        });
      });
      
      // ESC 키로 모달 닫기
      document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
          closeBarcodeModal();
        }
      });
    }
    
    function showBarcodeModal(couponId) {
      // 기존 모달 제거
      const existing = document.getElementById('barcode-modal');
      if (existing) existing.remove();
      
      // 모달 생성
      const modal = document.createElement('div');
      modal.id = 'barcode-modal';
      modal.className = 'barcode-modal';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-labelledby', 'barcode-modal-title');
      
      // 바코드 생성 (간단한 예시 - 실제로는 바코드 라이브러리 사용)
      const barcodeValue = generateBarcode(couponId);
      
      modal.innerHTML = `
        <div class="barcode-modal-overlay" aria-hidden="true"></div>
        <div class="barcode-modal-content">
          <div class="barcode-modal-header">
            <h3 id="barcode-modal-title">쿠폰 바코드</h3>
            <button class="barcode-modal-close" aria-label="모달 닫기" type="button">
              <span aria-hidden="true">×</span>
            </button>
          </div>
          <div class="barcode-modal-body">
            <div class="barcode-display">
              <div class="barcode-image" data-barcode="${barcodeValue}">
                ${generateBarcodeSVG(barcodeValue)}
              </div>
              <div class="barcode-number">${barcodeValue}</div>
            </div>
            <p class="barcode-info">매장에서 이 바코드를 제시하시면 쿠폰을 사용하실 수 있습니다.</p>
          </div>
          <div class="barcode-modal-footer">
            <button class="btn btn-secondary" data-action="close-barcode">닫기</button>
          </div>
        </div>
      `;
      
      document.body.appendChild(modal);
      document.body.style.overflow = 'hidden';
      
      // 닫기 버튼 이벤트
      const closeBtn = modal.querySelector('.barcode-modal-close');
      const overlay = modal.querySelector('.barcode-modal-overlay');
      const footerClose = modal.querySelector('[data-action="close-barcode"]');
      
      [closeBtn, overlay, footerClose].forEach(el => {
        if (el) {
          el.addEventListener('click', closeBarcodeModal);
        }
      });
      
      // 포커스 트랩
      const focusableElements = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      
      if (firstElement) firstElement.focus();
      
      modal.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
          if (e.shiftKey) {
            if (document.activeElement === firstElement) {
              e.preventDefault();
              lastElement.focus();
            }
          } else {
            if (document.activeElement === lastElement) {
              e.preventDefault();
              firstElement.focus();
            }
          }
        }
      });
    }
    
    function closeBarcodeModal() {
      const modal = document.getElementById('barcode-modal');
      if (modal) {
        modal.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => {
          modal.remove();
          document.body.style.overflow = '';
        }, 300);
      }
    }
    
    function generateBarcode(couponId) {
      // 간단한 바코드 번호 생성 (실제로는 서버에서 생성)
      return '1234567890123';
    }
    
    function generateBarcodeSVG(barcodeValue) {
      // 간단한 바코드 SVG 생성 (실제로는 바코드 라이브러리 사용)
      const bars = barcodeValue.split('').map((digit, i) => {
        const height = 40 + (parseInt(digit) * 4);
        const width = 3;
        const x = 20 + (i * 8);
        return `<rect x="${x}" y="10" width="${width}" height="${height}" fill="#000"/>`;
      }).join('');
      
      return `
        <svg width="200" height="80" xmlns="http://www.w3.org/2000/svg">
          ${bars}
        </svg>
      `;
    }
    
    // ============================================
    // Siren Order Integration
    // ============================================
    
    function initSirenOrder() {
      const sirenOrderButtons = document.querySelectorAll('[data-action="siren-order"]');
      
      sirenOrderButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
          e.preventDefault();
          const couponId = this.getAttribute('data-coupon-id');
          openSirenOrder(couponId, e);
        });
      });
    }
    
    function openSirenOrder(couponId, event) {
      // 로딩 상태 표시
      const btn = event ? event.target.closest('[data-action="siren-order"]') : document.querySelector('[data-action="siren-order"]');
      if (btn) {
        btn.classList.add('loading');
        btn.disabled = true;
        const originalText = btn.textContent;
        btn.textContent = '연결 중...';
        
        // 사이렌 오더 앱 또는 웹 연결
        // 실제로는 앱 스킴 또는 웹 URL 사용
        const sirenOrderURL = `https://sirenorder.starbucks.co.kr/?coupon=${couponId || ''}`;
        
        // 모바일에서는 앱 스킴 시도, 데스크톱에서는 웹으로
        const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
        
        if (isMobile) {
          // 앱 스킴 시도
          const appScheme = `starbucks://sirenorder?coupon=${couponId || ''}`;
          window.location.href = appScheme;
          
          // 앱이 없으면 웹으로 폴백
          setTimeout(() => {
            window.location.href = sirenOrderURL;
          }, 500);
        } else {
          // 웹으로 직접 이동
          window.open(sirenOrderURL, '_blank');
          btn.classList.remove('loading');
          btn.disabled = false;
          btn.textContent = originalText;
        }
      }
    }
    
    // ============================================
    // Navigation Menu
    // ============================================
    
    function initNavigation() {
      const menuLinks = document.querySelectorAll('.menu a[href^="#"]');
      
      menuLinks.forEach(link => {
        link.addEventListener('click', function(e) {
          e.preventDefault();
          
          const targetId = this.getAttribute('href');
          if (!targetId || targetId === '#') return;
          
          const targetElement = document.querySelector(targetId);
          if (!targetElement) return;
          
          // Remove active state from all menu items
          menuLinks.forEach(item => {
            item.classList.remove('emph');
            item.removeAttribute('aria-current');
          });
          
          // Add active state to clicked item
          this.classList.add('emph');
          this.setAttribute('aria-current', 'page');
          
          // Smooth scroll to target - more accurate calculation using getBoundingClientRect
          const headerHeight = document.querySelector('header.gnb')?.offsetHeight || 0;
          
          // Use getBoundingClientRect for more accurate positioning
          const rect = targetElement.getBoundingClientRect();
          const currentScrollY = window.scrollY || window.pageYOffset;
          const targetPosition = rect.top + currentScrollY - headerHeight;
          
          // Remove previous highlight from all sections
          document.querySelectorAll('section').forEach(section => {
            section.classList.remove('section-highlight');
          });
          
          // Add highlight effect immediately for instant feedback
          targetElement.classList.add('section-highlight');
          targetElement.style.animation = 'sectionPulse 0.3s ease-out';
          
          // Ensure we scroll to the exact position
          window.scrollTo({
            top: Math.max(0, Math.round(targetPosition)),
            behavior: 'smooth'
          });
          
          // Wait for scroll to complete, then adjust timing
          let scrollTimeout;
          let lastScrollY = window.scrollY;
          let scrollCheckCount = 0;
          const maxScrollChecks = 20; // Reduced from 30 to 20
          
          const checkScrollComplete = () => {
            const currentScrollY = window.scrollY;
            
            // If scroll position hasn't changed, scrolling is complete
            if (Math.abs(currentScrollY - lastScrollY) < 1 || scrollCheckCount >= maxScrollChecks) {
              // Remove highlight after animation completes
              setTimeout(() => {
                targetElement.style.animation = '';
                // Keep the highlight class for visual feedback (increased duration)
                setTimeout(() => {
                  targetElement.classList.remove('section-highlight');
                }, 1200);
              }, 300);
            } else {
              lastScrollY = currentScrollY;
              scrollCheckCount++;
              scrollTimeout = setTimeout(checkScrollComplete, 50); // Reduced from 100ms to 50ms
            }
          };
          
          // Start checking immediately (no delay)
          checkScrollComplete();
          
          // Close mobile menu if open
          const primaryNav = document.getElementById('primaryNav');
          const navToggle = document.getElementById('navToggle');
          if (primaryNav && primaryNav.classList.contains('open')) {
            primaryNav.classList.remove('open');
            if (navToggle) {
              navToggle.setAttribute('aria-expanded', 'false');
              navToggle.setAttribute('aria-label', '메뉴 열기');
            }
          }
        });
      });
      
      // Update active state on scroll
      let scrollTimeout;
      window.addEventListener('scroll', function() {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
          updateActiveMenuOnScroll();
        }, 100);
      }, { passive: true });
    }
    
    function updateActiveMenuOnScroll() {
      const menuLinks = document.querySelectorAll('.menu a[href^="#"]');
      const headerHeight = document.querySelector('header.gnb')?.offsetHeight || 0;
      const scrollPosition = window.scrollY + headerHeight + 50; // Adjust threshold
      
      let activeSection = null;
      let closestDistance = Infinity;
      
      menuLinks.forEach(link => {
        const targetId = link.getAttribute('href');
        if (!targetId || targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (!targetElement) return;
        
        const sectionTop = targetElement.offsetTop;
        const sectionBottom = sectionTop + targetElement.offsetHeight;
        const sectionMiddle = sectionTop + (targetElement.offsetHeight / 2);
        
        // Check if scroll position is within section bounds
        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
          // Calculate distance from scroll position to section middle
          const distance = Math.abs(scrollPosition - sectionMiddle);
          
          // Choose the closest section if multiple sections are in view
          if (distance < closestDistance) {
            closestDistance = distance;
            activeSection = link;
          }
        }
      });
      
      if (activeSection) {
        menuLinks.forEach(item => {
          item.classList.remove('emph');
          item.removeAttribute('aria-current');
        });
        
        activeSection.classList.add('emph');
        activeSection.setAttribute('aria-current', 'page');
      }
    }
    
    // ============================================
    // Header Buttons
    // ============================================
    
    function initHeaderButtons() {
      // My Starbucks button
      const myStarbucksBtn = document.querySelector('[aria-label="My Starbucks 페이지로 이동"]');
      if (myStarbucksBtn) {
        myStarbucksBtn.addEventListener('click', function(e) {
          e.preventDefault();
          const btnLoginState = document.getElementById('btnLoginState');
          const isLoggedIn = btnLoginState && btnLoginState.textContent === 'Member';
          
          if (isLoggedIn) {
            // 로그인 상태: 마이 스타벅스 페이지로 이동
            showMessage('마이 스타벅스 페이지로 이동합니다.', 'info');
            // window.location.href = '/my-starbucks';
          } else {
            // 비로그인 상태: 로그인 페이지로 이동
            showMessage('로그인이 필요합니다.', 'info');
            // window.location.href = '/login';
          }
        });
      }
      
      // Find a Store button
      const findStoreBtn = document.querySelector('[aria-label="매장 찾기 페이지로 이동"]');
      if (findStoreBtn) {
        findStoreBtn.addEventListener('click', function(e) {
          e.preventDefault();
          const storeSection = document.getElementById('store');
          
          if (storeSection) {
            const headerHeight = document.querySelector('header.gnb')?.offsetHeight || 0;
            const targetPosition = storeSection.getBoundingClientRect().top + window.scrollY - headerHeight;
            
            window.scrollTo({
              top: targetPosition,
              behavior: 'smooth'
            });
          } else {
            showMessage('매장 찾기 페이지로 이동합니다.', 'info');
            // window.location.href = '/store';
          }
        });
      }
    }
    
    // ============================================
    // Scroll to Top Button
    // ============================================
    
    function initScrollToTop() {
      const scrollToTopBtn = document.getElementById('scrollToTop');
      if (!scrollToTopBtn) return;
      
      // Show/hide button based on scroll position
      window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
          scrollToTopBtn.hidden = false;
        } else {
          scrollToTopBtn.hidden = true;
        }
      }, { passive: true });
      
      // Scroll to top on click
      scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      });
    }
    
    // ============================================
    // Newsletter Subscription
    // ============================================
    
    function initNewsletter() {
      const newsletterForm = document.querySelector('.newsletter-form');
      if (!newsletterForm) return;
      
      newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const emailInput = document.getElementById('newsletter-email');
        const email = emailInput.value.trim();
        
        if (!email) {
          emailInput.setAttribute('aria-invalid', 'true');
          showMessage('이메일 주소를 입력해주세요.', 'error');
          emailInput.focus();
          return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
          emailInput.setAttribute('aria-invalid', 'true');
          showMessage('올바른 이메일 주소를 입력해주세요.', 'error');
          emailInput.focus();
          return;
        }
        
        // Show loading state
        const submitBtn = newsletterForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = '구독 중...';
        
        // Simulate subscription (in real app, send to API)
        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
          emailInput.value = '';
          emailInput.removeAttribute('aria-invalid');
          showMessage('뉴스레터 구독이 완료되었습니다!', 'success');
        }, 1000);
      });
      
      // Remove error state on input
      const emailInput = document.getElementById('newsletter-email');
      if (emailInput) {
        emailInput.addEventListener('input', function() {
          this.removeAttribute('aria-invalid');
        });
      }
    }
    
    // ============================================
    // Promo Banner
    // ============================================
    
    function initPromoBanner() {
      const promoBanner = document.getElementById('promoBanner');
      const closeButton = document.getElementById('promoBannerClose');
      const bannerLink = document.querySelector('.promo-banner-link');
      
      if (!promoBanner || !closeButton) return;
      
      // Check if banner was previously closed (localStorage with timestamp)
      const bannerClosedData = localStorage.getItem('promoBannerClosed');
      if (bannerClosedData) {
        try {
          const closedData = JSON.parse(bannerClosedData);
          const now = Date.now();
          const closedTime = closedData.timestamp || 0;
          const hoursSinceClosed = (now - closedTime) / (1000 * 60 * 60);
          
          // 24시간이 지나지 않았으면 배너 숨김
          if (hoursSinceClosed < 24) {
            promoBanner.classList.add('hidden');
            return;
          } else {
            // 24시간이 지났으면 localStorage에서 삭제
            localStorage.removeItem('promoBannerClosed');
          }
        } catch (e) {
          // JSON 파싱 실패 시 기존 방식으로 처리
          if (bannerClosedData === 'true') {
            promoBanner.classList.add('hidden');
            return;
          }
        }
      }
      
      // Banner link click handler with smooth scroll and highlight effect
      if (bannerLink) {
        bannerLink.addEventListener('click', function(e) {
          e.preventDefault();
          
          const targetId = this.getAttribute('href');
          if (!targetId || targetId === '#') return;
          
          const targetElement = document.querySelector(targetId);
          if (!targetElement) return;
          
          // Remove previous highlight from all sections
          document.querySelectorAll('section').forEach(section => {
            section.classList.remove('section-highlight');
          });
          
          // Add highlight effect immediately for instant feedback
          targetElement.classList.add('section-highlight');
          targetElement.style.animation = 'sectionPulse 0.3s ease-out';
          
          // Smooth scroll to target - more accurate calculation using getBoundingClientRect
          const headerHeight = document.querySelector('header.gnb')?.offsetHeight || 0;
          
          // Use getBoundingClientRect for more accurate positioning
          const rect = targetElement.getBoundingClientRect();
          const currentScrollY = window.scrollY || window.pageYOffset;
          const targetPosition = rect.top + currentScrollY - headerHeight;
          
          // Ensure we scroll to the exact position
          window.scrollTo({
            top: Math.max(0, Math.round(targetPosition)),
            behavior: 'smooth'
          });
          
          // Wait for scroll to complete, then adjust timing
          let scrollTimeout;
          let lastScrollY = window.scrollY;
          let scrollCheckCount = 0;
          const maxScrollChecks = 20;
          
          const checkScrollComplete = () => {
            const currentScrollY = window.scrollY;
            
            // If scroll position hasn't changed, scrolling is complete
            if (Math.abs(currentScrollY - lastScrollY) < 1 || scrollCheckCount >= maxScrollChecks) {
              // Remove highlight after animation completes
              setTimeout(() => {
                targetElement.style.animation = '';
                // Keep the highlight class for visual feedback
                setTimeout(() => {
                  targetElement.classList.remove('section-highlight');
                }, 1200);
              }, 300);
            } else {
              lastScrollY = currentScrollY;
              scrollCheckCount++;
              scrollTimeout = setTimeout(checkScrollComplete, 50);
            }
          };
          
          // Start checking immediately
          checkScrollComplete();
        });
      }
      
      // Close button click handler
      closeButton.addEventListener('click', function() {
        promoBanner.classList.add('hidden');
        // 현재 시간과 함께 저장 (24시간 후 다시 표시)
        const closedData = {
          timestamp: Date.now(),
          closed: true
        };
        localStorage.setItem('promoBannerClosed', JSON.stringify(closedData));
        
        // Announce to screen readers
        const announcement = document.createElement('div');
        announcement.setAttribute('role', 'status');
        announcement.setAttribute('aria-live', 'polite');
        announcement.className = 'sr-only';
        announcement.textContent = '프로모션 배너가 닫혔습니다.';
        document.body.appendChild(announcement);
        
        setTimeout(() => {
          announcement.remove();
        }, 1000);
      });
      
      // ESC key to close
      document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && document.activeElement === closeButton) {
          closeButton.click();
        }
      });
    }
    
    // Add CSS animations for toast
    const style = document.createElement('style');
    style.textContent = `
      @keyframes slideDown {
        from {
          opacity: 0;
          transform: translateX(-50%) translateY(-20px);
        }
        to {
          opacity: 1;
          transform: translateX(-50%) translateY(0);
        }
      }
      
      @keyframes slideUp {
        from {
          opacity: 1;
          transform: translateX(-50%) translateY(0);
        }
        to {
          opacity: 0;
          transform: translateX(-50%) translateY(-20px);
        }
      }
      
      @keyframes fadeOut {
        from {
          opacity: 1;
        }
        to {
          opacity: 0;
        }
      }
      
      .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border-width: 0;
      }
      
      /* 바코드 모달 스타일 */
      .barcode-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        animation: fadeIn 0.3s ease;
      }
      
      @keyframes fadeIn {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }
      
      .barcode-modal-overlay {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.7);
        backdrop-filter: blur(4px);
      }
      
      .barcode-modal-content {
        position: relative;
        background: white;
        border-radius: 20px;
        max-width: 500px;
        width: 90%;
        max-height: 90vh;
        overflow-y: auto;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        z-index: 1;
      }
      
      .barcode-modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 24px;
        border-bottom: 1px solid #eee;
      }
      
      .barcode-modal-header h3 {
        margin: 0;
        font-size: 20px;
        font-weight: 700;
        color: #006633;
      }
      
      .barcode-modal-close {
        background: none;
        border: none;
        font-size: 32px;
        color: #666;
        cursor: pointer;
        padding: 0;
        width: 32px;
        height: 32px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        transition: all 0.2s;
      }
      
      .barcode-modal-close:hover {
        background: #f5f5f5;
        color: #000;
      }
      
      .barcode-modal-body {
        padding: 32px 24px;
        text-align: center;
      }
      
      .barcode-display {
        margin-bottom: 24px;
      }
      
      .barcode-image {
        margin-bottom: 16px;
        padding: 20px;
        background: white;
        border: 2px solid #eee;
        border-radius: 12px;
      }
      
      .barcode-number {
        font-size: 18px;
        font-weight: 600;
        letter-spacing: 2px;
        color: #333;
        font-family: monospace;
      }
      
      .barcode-info {
        color: #666;
        font-size: 14px;
        line-height: 1.6;
        margin: 0;
      }
      
      .barcode-modal-footer {
        padding: 24px;
        border-top: 1px solid #eee;
        text-align: center;
      }
      
      /* D-Day 스타일 */
      [data-expiry-date] {
        font-weight: 700;
        color: #006633;
      }
      
      [data-expiry-date].expiring-soon {
        color: #d4af37;
      }
      
      [data-expiry-date].expiring-today {
        color: #d21f3c;
      }
      
      [data-expiry-date].expired {
        color: #999;
      }
      
      /* 로딩 상태 */
      .loading {
        opacity: 0.6;
        pointer-events: none;
        position: relative;
      }
      
      .loading::after {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        width: 20px;
        height: 20px;
        margin: -10px 0 0 -10px;
        border: 2px solid rgba(255, 255, 255, 0.3);
        border-top-color: white;
        border-radius: 50%;
        animation: spin 0.6s linear infinite;
      }
      
      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }
    `;
    document.head.appendChild(style);
  })();
  
    // ============================================
    // Theme Toggle (Dark/Light Mode)
    // ============================================
    
    function initThemeToggle() {
      const themeToggle = document.getElementById('themeToggle');
      if (!themeToggle) return;
      
      const themeIcon = themeToggle.querySelector('.theme-icon');
      if (!themeIcon) return;
      
      // 현재 테마 상태 (localStorage에서 가져오거나 기본값 'light')
      let currentTheme = localStorage.getItem('starbucks-theme') || 'light';
      
      // 초기 테마 적용
      applyTheme(currentTheme);
      
      // 테마 토글 버튼 클릭 이벤트
      themeToggle.addEventListener('click', function() {
        currentTheme = currentTheme === 'light' ? 'dark' : 'light';
        applyTheme(currentTheme);
        localStorage.setItem('starbucks-theme', currentTheme);
      });
      
      function applyTheme(theme) {
        if (theme === 'dark') {
          document.documentElement.setAttribute('data-theme', 'dark');
          themeIcon.textContent = '☀️';
          themeToggle.setAttribute('aria-label', '라이트모드로 전환');
        } else {
          document.documentElement.setAttribute('data-theme', 'light');
          themeIcon.textContent = '🌙';
          themeToggle.setAttribute('aria-label', '다크모드로 전환');
        }
      }
    }
    
    // ============================================
    // Language Toggle
    // ============================================
    
    function initLanguageToggle() {
      const languageToggle = document.getElementById('languageToggle');
      if (!languageToggle) return;
      
      // 현재 언어 상태 (localStorage에서 가져오거나 기본값 'ko')
      let currentLang = localStorage.getItem('starbucks-lang') || 'ko';
      
      // 언어 데이터 (전체 텍스트 번역)
      const translations = {
        ko: {
          // 헤더
          'search-placeholder': '메뉴, 매장, 리워드 검색',
          'search-button': '검색',
          'my-starbucks': 'My Starbucks',
          'find-store': 'Find a Store',
          // 네비게이션
          'nav-coffee': 'COFFEE',
          'nav-menu': 'MENU',
          'nav-store': 'STORE',
          'nav-esg': 'ESG',
          'nav-rewards': 'REWARDS',
          'nav-whats-new': "WHAT'S NEW",
          // Hero
          'hero-title': '새로운 시즌, 향기로 시작하세요',
          'hero-subtitle': '시즌 한정 메뉴와 함께 더 깊어진 커피 경험을.',
          'hero-cta': '자세히 보기',
          'hero-benefit': '리워드 회원 대상 추가 혜택 제공',
          // Promo Banner
          'promo-title': '리워드 회원 대상 추가 별 적립 이벤트 진행 중!',
          'promo-subtitle': '카드 충전 시 추가 별 적립 혜택을 받아보세요.',
          'promo-link': '자세히 보기',
          // Rewards
          'rewards-title': 'My Rewards',
          'star-dashboard-title': '나의 별 적립 진행 현황',
          'stars-text': 'Stars',
          'level-text': '레벨까지',
          'remaining-text': '개 별 남음',
          'progress-text': '진행률:',
          'e-coupon': 'e-쿠폰',
          'card-balance': '카드 잔액',
          'other-benefits': '기타 혜택',
          'coupons-unit': '장',
          'gold-level': '골드',
          'silver-level': '실버',
          'green-level': '그린',
          'my-starbucks-cta': '마이 스타벅스: 쿠폰 사용 및 별 내역 관리',
          'rewards-terms': '리워드 프로그램 이용 약관 보기',
          'star-rewards': '별 적립',
          'star-rewards-desc': '주문 시 별 적립 및 혜택',
          'welcome-coupon': '첫 구매 감사 쿠폰',
          'welcome-coupon-desc': '첫 구매 감사 혜택',
          'birthday-gift': '생일 축하 무료 음료',
          'birthday-gift-desc': '생일 무료 음료 쿠폰',
          'signup-cta': '회원가입하고 리워드 받기',
          // Menu & MD
          'menu-md-title': 'Explore Menu & MD',
          'beverages': '음료',
          'beverages-desc': '에스프레소, 브루드 커피, 프라푸치노 등',
          'food': '푸드',
          'food-desc': '베이커리, 샌드위치, 디저트',
          'md': 'MD (Merchandise)',
          'md-desc': '텀블러, 머그, 원두 및 액세서리',
          // Store
          'store-title': 'Find a Store',
          'store-search-placeholder': '현재 위치 또는 매장명으로 검색',
          'store-search-button': '검색',
          'dt-link': 'Drive Thru (DT) 바로가기',
          'reserve-link': 'Reserve 바로가기',
          'community-link': 'Community Store 바로가기',
          // ESG
          'esg-title': 'Sustainability & ESG',
          'environment': '친환경 활동',
          'environment-desc': '일회용품 감축과 리유저블 컵 캠페인',
          'social': '사회공헌',
          'social-desc': '지역사회와 함께하는 지속 가능한 가치',
          'ethical-sourcing': '윤리적 소싱',
          'ethical-sourcing-desc': '공정한 거래로 커피 농부를 지원하고 지속가능한 농업을 실천합니다',
          // Popular Menu
          'popular-title': '인기 메뉴',
          'popular-badge': '인기',
          'recommended-badge': '추천',
          'season-badge': '시즌',
          'order-button': '주문하기',
          'americano': '아메리카노',
          'frappuccino': '프라푸치노',
          'caramel-macchiato': '카라멜 마키아토',
          'rating': '평점',
          'reviews': '리뷰',
          // Events
          'events-title': '이벤트 & 프로모션',
          'event-dday': 'D-',
          'event-detail': '자세히 보기',
          'event-ongoing': '진행중',
          'event-new': '신규',
          'event-reward-title': '리워드 회원 대상 추가 별 적립',
          'event-reward-desc': '카드 충전 시 추가 별 적립 이벤트',
          'event-freq-title': 'e-프리퀀시 시즌 시작',
          'event-freq-desc': '특별한 혜택과 함께하는 새로운 시즌',
          // News
          'news-title': "What's New",
          'news-detail': '자세히 보기',
          'news-reserve-title': '리저브 매장 한정 원두 출시',
          'news-reserve-desc': '프리미엄 원두와 함께하는 특별한 경험',
          'news-card-title': '스타벅스 카드 디자인 출시',
          'news-card-desc': '시즌 한정 디자인 카드로 특별한 선물을',
          'news-food-title': '새로운 푸드 메뉴 출시',
          'news-food-desc': '건강하고 맛있는 새로운 선택',
          // Footer
          'footer-customer-service': '고객센터',
          'footer-phone': '전화:',
          'footer-hours': '운영시간:',
          'footer-quick-links': '빠른 링크',
          'footer-privacy': '개인정보처리방침',
          'footer-terms': '이용약관',
          'footer-contact': '고객센터',
          'footer-faq': 'FAQ',
          'footer-social': '소셜 미디어',
          'footer-newsletter': '뉴스레터 구독',
          'footer-newsletter-placeholder': '이메일 주소 입력',
          'footer-subscribe': '구독',
          'footer-copyright': '© 2024 Starbucks Coffee Korea. 본 페이지는 리디자인 기본틀 데모입니다.',
          // Bottom Tab
          'bottom-tab-home': '홈',
          'bottom-tab-rewards': '리워드',
          'bottom-tab-menu': '메뉴',
          'bottom-tab-store': '매장',
          // Scroll to Top
          'scroll-to-top': '페이지 상단으로 이동',
          // 기타
          'guest': 'Guest',
          'language': '한국어'
        },
        en: {
          // Header
          'search-placeholder': 'Search menu, stores, rewards',
          'search-button': 'Search',
          'my-starbucks': 'My Starbucks',
          'find-store': 'Find a Store',
          // Navigation
          'nav-coffee': 'COFFEE',
          'nav-menu': 'MENU',
          'nav-store': 'STORE',
          'nav-esg': 'ESG',
          'nav-rewards': 'REWARDS',
          'nav-whats-new': "WHAT'S NEW",
          // Hero
          'hero-title': 'Start the new season with aroma',
          'hero-subtitle': 'Experience deeper coffee with seasonal limited menus.',
          'hero-cta': 'Learn More',
          'hero-benefit': 'Additional benefits for Rewards members',
          // Promo Banner
          'promo-title': 'Additional Star Rewards Event for Members!',
          'promo-subtitle': 'Get additional star rewards when you recharge your card.',
          'promo-link': 'Learn More',
          // Rewards
          'rewards-title': 'My Rewards',
          'star-dashboard-title': 'My Star Rewards Progress',
          'stars-text': 'Stars',
          'level-text': 'level with',
          'remaining-text': 'stars remaining',
          'progress-text': 'Progress:',
          'e-coupon': 'e-Coupon',
          'card-balance': 'Card Balance',
          'other-benefits': 'Other Benefits',
          'coupons-unit': 'pcs',
          'gold-level': 'Gold',
          'silver-level': 'Silver',
          'green-level': 'Green',
          'my-starbucks-cta': 'My Starbucks: Manage Coupons & Star History',
          'rewards-terms': 'Rewards Program Terms & Conditions',
          'star-rewards': 'Star Rewards',
          'star-rewards-desc': 'Earn stars and benefits with every order',
          'welcome-coupon': 'Welcome Coupon',
          'welcome-coupon-desc': 'Thank you gift for your first purchase',
          'birthday-gift': 'Birthday Free Drink',
          'birthday-gift-desc': 'Birthday free drink coupon',
          'signup-cta': 'Sign Up & Get Rewards',
          // Menu & MD
          'menu-md-title': 'Explore Menu & MD',
          'beverages': 'Beverages',
          'beverages-desc': 'Espresso, Brewed Coffee, Frappuccino and more',
          'food': 'Food',
          'food-desc': 'Bakery, Sandwiches, Desserts',
          'md': 'MD (Merchandise)',
          'md-desc': 'Tumblers, Mugs, Coffee Beans & Accessories',
          // Store
          'store-title': 'Find a Store',
          'store-search-placeholder': 'Search by location or store name',
          'store-search-button': 'Search',
          'dt-link': 'Drive Thru (DT)',
          'reserve-link': 'Reserve',
          'community-link': 'Community Store',
          // ESG
          'esg-title': 'Sustainability & ESG',
          'environment': 'Environmental',
          'environment-desc': 'Reducing single-use items and reusable cup campaigns',
          'social': 'Social Contribution',
          'social-desc': 'Sustainable value with local communities',
          'ethical-sourcing': 'Ethical Sourcing',
          'ethical-sourcing-desc': 'Supporting coffee farmers through fair trade and sustainable agriculture',
          // Popular Menu
          'popular-title': 'Popular Menu',
          'popular-badge': 'Popular',
          'recommended-badge': 'Recommended',
          'season-badge': 'Season',
          'order-button': 'Order',
          'americano': 'Americano',
          'frappuccino': 'Frappuccino',
          'caramel-macchiato': 'Caramel Macchiato',
          'rating': 'Rating',
          'reviews': 'Reviews',
          // Events
          'events-title': 'Events & Promotions',
          'event-dday': 'D-',
          'event-detail': 'Learn More',
          'event-ongoing': 'Ongoing',
          'event-new': 'New',
          'event-reward-title': 'Additional Star Rewards for Members',
          'event-reward-desc': 'Get additional star rewards when you recharge your card',
          'event-freq-title': 'e-Frequency Season Start',
          'event-freq-desc': 'New season with special benefits',
          // News
          'news-title': "What's New",
          'news-detail': 'Learn More',
          'news-reserve-title': 'Reserve Store Exclusive Coffee Beans',
          'news-reserve-desc': 'Special experience with premium coffee beans',
          'news-card-title': 'Starbucks Card Design Launch',
          'news-card-desc': 'Special gift with seasonal limited design cards',
          'news-food-title': 'New Food Menu Launch',
          'news-food-desc': 'Healthy and delicious new choices',
          // Footer
          'footer-customer-service': 'Customer Service',
          'footer-phone': 'Phone:',
          'footer-hours': 'Hours:',
          'footer-quick-links': 'Quick Links',
          'footer-privacy': 'Privacy Policy',
          'footer-terms': 'Terms of Use',
          'footer-contact': 'Customer Service',
          'footer-faq': 'FAQ',
          'footer-social': 'Social Media',
          'footer-newsletter': 'Newsletter',
          'footer-newsletter-placeholder': 'Enter email address',
          'footer-subscribe': 'Subscribe',
          'footer-copyright': '© 2024 Starbucks Coffee Korea. This page is a redesign template demo.',
          // Bottom Tab
          'bottom-tab-home': 'Home',
          'bottom-tab-rewards': 'Rewards',
          'bottom-tab-menu': 'Menu',
          'bottom-tab-store': 'Store',
          // Scroll to Top
          'scroll-to-top': 'Scroll to top',
          // 기타
          'guest': 'Guest',
          'language': 'English'
        }
      };
      
      // 언어 변경 함수 (전체 페이지 번역)
      function changeLanguage(lang) {
        currentLang = lang;
        localStorage.setItem('starbucks-lang', lang);
        
        const t = translations[lang];
        const currentText = lang === 'ko' ? '한국어' : 'English';
        
        // 언어 버튼 텍스트 업데이트
        const currentSpan = languageToggle.querySelector('.language-current');
        if (currentSpan) {
          currentSpan.textContent = currentText;
        }
        
        // 드롭다운에서 active 클래스 업데이트
        const dropdown = languageToggle.querySelector('.language-dropdown');
        if (dropdown) {
          dropdown.querySelectorAll('.language-option').forEach(option => {
            option.classList.remove('active');
            if (option.dataset.lang === lang) {
              option.classList.add('active');
            }
          });
        }
        
        // 헤더 번역
        const searchInput = document.querySelector('#main-search');
        if (searchInput) {
          searchInput.placeholder = t['search-placeholder'];
        }
        
        const searchButton = document.querySelector('form[role="search"] button[type="submit"]');
        if (searchButton) {
          searchButton.textContent = t['search-button'];
        }
        
        // Hero 섹션 번역
        const heroTitle = document.querySelector('.hero-content h1');
        if (heroTitle) heroTitle.textContent = t['hero-title'];
        
        const heroSubtitle = document.querySelector('.hero-content p');
        if (heroSubtitle) heroSubtitle.textContent = t['hero-subtitle'];
        
        const heroCta = document.querySelector('.hero-content .cta');
        if (heroCta) heroCta.textContent = t['hero-cta'];
        
        const heroBenefit = document.querySelector('.hero-benefit');
        if (heroBenefit) heroBenefit.textContent = t['hero-benefit'];
        
        // Promo Banner 번역
        const promoTitle = document.querySelector('.promo-banner-text strong');
        if (promoTitle) promoTitle.textContent = t['promo-title'];
        
        const promoSubtitle = document.querySelector('.promo-banner-text span');
        if (promoSubtitle) promoSubtitle.textContent = t['promo-subtitle'];
        
        const promoLink = document.querySelector('.promo-banner-link');
        if (promoLink) promoLink.textContent = t['promo-link'] + ' →';
        
        // Rewards 섹션 번역
        const rewardsTitle = document.querySelector('#rewards .section-title');
        if (rewardsTitle) rewardsTitle.textContent = t['rewards-title'];
        
        const starDashboardTitle = document.querySelector('.star-dashboard-title');
        if (starDashboardTitle) starDashboardTitle.textContent = t['star-dashboard-title'];
        
        const starsText = document.querySelector('.star-value-large');
        if (starsText) {
          const stars = starsText.querySelector('strong')?.textContent || '0';
          starsText.innerHTML = `<strong>${stars}</strong> ${t['stars-text']}`;
        }
        
        const levelInfo = document.querySelector('.star-level-info');
        if (levelInfo) {
          const levelElement = levelInfo.querySelector('#current-level');
          const remainingElement = levelInfo.querySelector('#remaining-stars');
          const currentLevel = levelElement?.textContent || '골드';
          const remaining = remainingElement?.textContent || '100';
          
          // 레벨 번역 (골드 -> Gold 등)
          let translatedLevel = currentLevel;
          if (lang === 'en') {
            if (currentLevel === '골드' || currentLevel === 'Gold') translatedLevel = t['gold-level'];
            else if (currentLevel === '실버' || currentLevel === 'Silver') translatedLevel = t['silver-level'];
            else if (currentLevel === '그린' || currentLevel === 'Green') translatedLevel = t['green-level'];
          } else {
            if (currentLevel === 'Gold' || currentLevel === '골드') translatedLevel = t['gold-level'];
            else if (currentLevel === 'Silver' || currentLevel === '실버') translatedLevel = t['silver-level'];
            else if (currentLevel === 'Green' || currentLevel === '그린') translatedLevel = t['green-level'];
          }
          
          if (lang === 'ko') {
            levelInfo.innerHTML = `<span id="current-level">${translatedLevel}</span> ${t['level-text']} <span id="remaining-stars">${remaining}</span>${t['remaining-text']}`;
          } else {
            levelInfo.innerHTML = `<span id="current-level">${translatedLevel}</span> ${t['level-text']} <span id="remaining-stars">${remaining}</span> ${t['remaining-text']}`;
          }
        }
        
        // Rewards 섹션 추가 번역
        const eCoupon = document.querySelector('.reward-dashboard .widget:first-of-type h4');
        if (eCoupon) eCoupon.textContent = t['e-coupon'];
        
        const eCouponUnit = document.querySelector('.reward-dashboard .widget:first-of-type div:last-of-type');
        if (eCouponUnit && eCouponUnit.textContent.includes('장')) {
          const count = eCouponUnit.querySelector('strong')?.textContent || '0';
          eCouponUnit.innerHTML = `<strong id="coupons">${count}</strong> ${t['coupons-unit']}`;
        }
        
        const cardBalance = document.querySelector('.reward-dashboard .widget:nth-of-type(2) h4');
        if (cardBalance) cardBalance.textContent = t['card-balance'];
        
        const otherBenefits = document.querySelector('.reward-dashboard .widget:last-of-type h4');
        if (otherBenefits) otherBenefits.textContent = t['other-benefits'];
        
        // 진행률 텍스트 번역
        const progressText = document.querySelector('.progress-text');
        if (progressText) {
          const current = progressText.querySelector('#current-stars')?.textContent || '0';
          const next = progressText.querySelector('#next-level')?.textContent || '100';
          progressText.innerHTML = `${t['progress-text']} <span id="current-stars">${current}</span>/<span id="next-level">${next}</span>`;
        }
        
        const myStarbucksCta = document.querySelector('.reward-cta .btn-large');
        if (myStarbucksCta) {
          const span = myStarbucksCta.querySelector('span[aria-hidden="true"]');
          myStarbucksCta.innerHTML = t['my-starbucks-cta'] + (span ? `<span aria-hidden="true">→</span>` : '');
        }
        
        const rewardsTerms = document.querySelector('.rewards-terms-button .btn-large');
        if (rewardsTerms) {
          const span = rewardsTerms.querySelector('span[aria-hidden="true"]');
          rewardsTerms.innerHTML = t['rewards-terms'] + (span ? `<span aria-hidden="true">→</span>` : '');
        }
        
        // Guest 상태 번역
        const starRewards = document.querySelector('.benefit-star strong');
        if (starRewards) starRewards.textContent = t['star-rewards'];
        
        const starRewardsDesc = document.querySelector('.benefit-star div');
        if (starRewardsDesc) starRewardsDesc.textContent = t['star-rewards-desc'];
        
        const welcomeCoupon = document.querySelector('.benefit-coupon strong');
        if (welcomeCoupon) welcomeCoupon.textContent = t['welcome-coupon'];
        
        const welcomeCouponDesc = document.querySelector('.benefit-coupon div');
        if (welcomeCouponDesc) welcomeCouponDesc.textContent = t['welcome-coupon-desc'];
        
        const birthdayGift = document.querySelector('.benefit-standard strong');
        if (birthdayGift) birthdayGift.textContent = t['birthday-gift'];
        
        const birthdayGiftDesc = document.querySelector('.benefit-standard div');
        if (birthdayGiftDesc) birthdayGiftDesc.textContent = t['birthday-gift-desc'];
        
        const signupCta = document.querySelector('.guest-cta .btn-large');
        if (signupCta) {
          const span = signupCta.querySelector('span[aria-hidden="true"]');
          signupCta.innerHTML = t['signup-cta'] + (span ? `<span aria-hidden="true">→</span>` : '');
        }
        
        // Menu & MD 섹션 번역
        const menuMdTitle = document.querySelector('#menuMd .section-title');
        if (menuMdTitle) menuMdTitle.textContent = t['menu-md-title'];
        
        const beveragesTitle = document.querySelector('#menuMd .tile:first-of-type .tile-body h3');
        const beveragesDesc = document.querySelector('#menuMd .tile:first-of-type .tile-body p');
        const beveragesTileTitle = document.querySelector('#menuMd .tile:first-of-type .tile-title');
        if (beveragesTitle) beveragesTitle.textContent = t['beverages'];
        if (beveragesDesc) beveragesDesc.textContent = t['beverages-desc'];
        if (beveragesTileTitle) beveragesTileTitle.textContent = t['beverages'];
        
        const foodTitle = document.querySelector('#menuMd .tile:nth-of-type(2) .tile-body h3');
        const foodDesc = document.querySelector('#menuMd .tile:nth-of-type(2) .tile-body p');
        const foodTileTitle = document.querySelector('#menuMd .tile:nth-of-type(2) .tile-title');
        if (foodTitle) foodTitle.textContent = t['food'];
        if (foodDesc) foodDesc.textContent = t['food-desc'];
        if (foodTileTitle) foodTileTitle.textContent = t['food'];
        
        const mdTitle = document.querySelector('#menuMd .tile:last-of-type .tile-body h3');
        const mdDesc = document.querySelector('#menuMd .tile:last-of-type .tile-body p');
        const mdTileTitle = document.querySelector('#menuMd .tile:last-of-type .tile-title');
        if (mdTitle) mdTitle.textContent = t['md'];
        if (mdDesc) mdDesc.textContent = t['md-desc'];
        if (mdTileTitle) mdTileTitle.textContent = 'MD';
        
        // Store 섹션 번역
        const storeTitle = document.querySelector('#store .section-title');
        if (storeTitle) storeTitle.textContent = t['store-title'];
        
        const storeSearchInput = document.querySelector('#store-search');
        if (storeSearchInput) storeSearchInput.placeholder = t['store-search-placeholder'];
        
        const storeSearchButton = document.querySelector('#store form button[type="submit"]');
        if (storeSearchButton) storeSearchButton.textContent = t['store-search-button'];
        
        const dtLink = document.querySelector('#store .quick .q[data-type="DT"]');
        if (dtLink) dtLink.innerHTML = t['dt-link'] + ' <span aria-hidden="true">→</span>';
        
        const reserveLink = document.querySelector('#store .quick .q[data-type="Reserve"]');
        if (reserveLink) reserveLink.innerHTML = t['reserve-link'] + ' <span aria-hidden="true">→</span>';
        
        const communityLink = document.querySelector('#store .quick .q[data-type="Community"]');
        if (communityLink) communityLink.innerHTML = t['community-link'] + ' <span aria-hidden="true">→</span>';
        
        // ESG 섹션 번역
        const esgTitle = document.querySelector('#esg .section-title');
        if (esgTitle) esgTitle.textContent = t['esg-title'];
        
        const environmentTile = document.querySelector('#esg .tile:first-of-type .tile-title');
        const environmentDesc = document.querySelector('#esg .tile:first-of-type .tile-body p');
        if (environmentTile) environmentTile.textContent = t['environment'];
        if (environmentDesc) environmentDesc.textContent = t['environment-desc'];
        
        const socialTile = document.querySelector('#esg .tile:nth-of-type(2) .tile-title');
        const socialDesc = document.querySelector('#esg .tile:nth-of-type(2) .tile-body p');
        if (socialTile) socialTile.textContent = t['social'];
        if (socialDesc) socialDesc.textContent = t['social-desc'];
        
        const ethicalTile = document.querySelector('#esg .tile:last-of-type .tile-title');
        const ethicalDesc = document.querySelector('#esg .tile:last-of-type .tile-body p');
        if (ethicalTile) ethicalTile.textContent = t['ethical-sourcing'];
        if (ethicalDesc) ethicalDesc.textContent = t['ethical-sourcing-desc'];
        
        // Popular Menu 섹션 번역
        const popularTitle = document.querySelector('#popular .section-title');
        if (popularTitle) popularTitle.textContent = t['popular-title'];
        
        const popularBadges = document.querySelectorAll('.popular-badge');
        popularBadges.forEach((badge, index) => {
          if (index === 0) badge.textContent = t['popular-badge'];
          else if (index === 1) badge.textContent = t['recommended-badge'];
          else if (index === 2) badge.textContent = t['season-badge'];
        });
        
        const popularMenuItems = document.querySelectorAll('.popular-card h3');
        if (popularMenuItems[0]) popularMenuItems[0].textContent = t['americano'];
        if (popularMenuItems[1]) popularMenuItems[1].textContent = t['frappuccino'];
        if (popularMenuItems[2]) popularMenuItems[2].textContent = t['caramel-macchiato'];
        
        const orderButtons = document.querySelectorAll('.popular-card .btn-primary');
        orderButtons.forEach(btn => {
          if (btn.textContent.includes('주문하기') || btn.textContent.includes('Order')) {
            btn.textContent = t['order-button'];
          }
        });
        
        // Events 섹션 번역
        const eventsTitle = document.querySelector('#events .section-title');
        if (eventsTitle) eventsTitle.textContent = t['events-title'];
        
        const eventBadges = document.querySelectorAll('.event-badge');
        if (eventBadges[0]) eventBadges[0].textContent = t['event-ongoing'];
        if (eventBadges[1]) eventBadges[1].textContent = t['event-new'];
        
        const eventTitles = document.querySelectorAll('.event-card h3');
        if (eventTitles[0]) eventTitles[0].textContent = t['event-reward-title'];
        if (eventTitles[1]) eventTitles[1].textContent = t['event-freq-title'];
        
        const eventDescs = document.querySelectorAll('.event-content p');
        if (eventDescs[0]) eventDescs[0].textContent = t['event-reward-desc'];
        if (eventDescs[1]) eventDescs[1].textContent = t['event-freq-desc'];
        
        const eventDetailLinks = document.querySelectorAll('.event-content .btn');
        eventDetailLinks.forEach(link => {
          if (link.textContent.includes('자세히 보기') || link.textContent.includes('Learn More')) {
            link.textContent = t['event-detail'];
          }
        });
        
        // News 섹션 번역
        const newsTitle = document.querySelector('#news .section-title');
        if (newsTitle) newsTitle.textContent = t['news-title'];
        
        const newsTitles = document.querySelectorAll('.news-card h3');
        if (newsTitles[0]) newsTitles[0].textContent = t['news-reserve-title'];
        if (newsTitles[1]) newsTitles[1].textContent = t['news-card-title'];
        if (newsTitles[2]) newsTitles[2].textContent = t['news-food-title'];
        
        const newsDescs = document.querySelectorAll('.news-card p');
        if (newsDescs[0]) newsDescs[0].textContent = t['news-reserve-desc'];
        if (newsDescs[1]) newsDescs[1].textContent = t['news-card-desc'];
        if (newsDescs[2]) newsDescs[2].textContent = t['news-food-desc'];
        
        const newsLinks = document.querySelectorAll('.news-link');
        newsLinks.forEach(link => {
          if (link.textContent.includes('자세히 보기') || link.textContent.includes('Learn More')) {
            link.textContent = t['news-detail'] + ' →';
          }
        });
        
        // Footer 번역
        const footerSections = document.querySelectorAll('.footer-section h3');
        footerSections.forEach((section, index) => {
          if (index === 0 && section.textContent.includes('고객센터')) {
            section.textContent = t['footer-customer-service'];
            const phoneLabel = section.nextElementSibling?.querySelector('strong');
            const hoursLabel = section.nextElementSibling?.querySelector('strong:last-of-type');
            if (phoneLabel && phoneLabel.textContent.includes('전화')) phoneLabel.textContent = t['footer-phone'];
            if (hoursLabel && hoursLabel.textContent.includes('운영시간')) hoursLabel.textContent = t['footer-hours'];
          } else if (index === 1 && section.textContent.includes('빠른 링크')) {
            section.textContent = t['footer-quick-links'];
          } else if (index === 2 && section.textContent.includes('소셜 미디어')) {
            section.textContent = t['footer-social'];
          } else if (index === 3 && section.textContent.includes('뉴스레터')) {
            section.textContent = t['footer-newsletter'];
            const newsletterInput = section.parentElement.querySelector('input[type="email"]');
            if (newsletterInput) newsletterInput.placeholder = t['footer-newsletter-placeholder'];
            const newsletterButton = section.parentElement.querySelector('button[type="submit"]');
            if (newsletterButton) newsletterButton.textContent = t['footer-subscribe'];
          }
        });
        
        const footerLinks = document.querySelectorAll('.footer-links a');
        footerLinks.forEach(link => {
          if (link.textContent.includes('개인정보처리방침')) link.textContent = t['footer-privacy'];
          else if (link.textContent.includes('이용약관')) link.textContent = t['footer-terms'];
          else if (link.textContent.includes('고객센터')) link.textContent = t['footer-contact'];
          else if (link.textContent.includes('FAQ')) link.textContent = t['footer-faq'];
        });
        
        const footerCopyright = document.querySelector('.footer-bottom p');
        if (footerCopyright) footerCopyright.textContent = t['footer-copyright'];
        
        // Bottom Tab 번역
        const bottomTabButtons = document.querySelectorAll('.bottom-tab button');
        bottomTabButtons.forEach((btn, index) => {
          if (index === 0) btn.textContent = t['bottom-tab-home'];
          else if (index === 1) btn.textContent = t['bottom-tab-rewards'];
          else if (index === 2) btn.textContent = t['bottom-tab-menu'];
          else if (index === 3) btn.textContent = t['bottom-tab-store'];
        });
        
        // Scroll to Top 버튼 번역
        const scrollToTopBtn = document.querySelector('#scrollToTop');
        if (scrollToTopBtn) {
          scrollToTopBtn.setAttribute('aria-label', t['scroll-to-top']);
        }
        
        // 문서 언어 속성 변경
        document.documentElement.lang = lang;
        
        // 페이지 전체에 data-lang 속성 추가 (추가 스타일링용)
        document.body.setAttribute('data-lang', lang);
      }
      
      // 드롭다운 생성
      const dropdown = document.createElement('div');
      dropdown.className = 'language-dropdown';
      dropdown.innerHTML = `
        <button class="language-option ${currentLang === 'ko' ? 'active' : ''}" data-lang="ko" type="button">한국어</button>
        <button class="language-option ${currentLang === 'en' ? 'active' : ''}" data-lang="en" type="button">English</button>
      `;
      languageToggle.appendChild(dropdown);
      
      // 토글 클릭 이벤트
      languageToggle.addEventListener('click', function(e) {
        e.stopPropagation();
        languageToggle.classList.toggle('active');
        dropdown.classList.toggle('show');
      });
      
      // 드롭다운 옵션 클릭 이벤트
      dropdown.querySelectorAll('.language-option').forEach(option => {
        option.addEventListener('click', function(e) {
          e.stopPropagation();
          const lang = this.dataset.lang;
          changeLanguage(lang);
          dropdown.classList.remove('show');
          languageToggle.classList.remove('active');
        });
      });
      
      // 외부 클릭 시 드롭다운 닫기
      document.addEventListener('click', function(e) {
        if (!languageToggle.contains(e.target)) {
          dropdown.classList.remove('show');
          languageToggle.classList.remove('active');
        }
      });
      
      // ESC 키로 닫기
      document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && dropdown.classList.contains('show')) {
          dropdown.classList.remove('show');
          languageToggle.classList.remove('active');
        }
      });
      
      // 초기 언어 적용
      changeLanguage(currentLang);
    }
그