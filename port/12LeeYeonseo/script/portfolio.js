(function () {
  function initTypeIt() {
    if (typeof TypeIt !== 'function') return;
    const target = document.querySelector('#typing1');
    if (!target) return;

    window.instance = new TypeIt('#typing1', {
      speed: 200,
    })
      .type('')
      .go();
  }

  function initAOS() {
    if (typeof AOS === 'undefined') return;
    AOS.init();
  }

  function initPortfolioSlider() {
    const slider = document.querySelector('.portfolio-slider');
    if (!slider) return;

    const track = slider.querySelector('.slider-track');
    const slides = Array.from(slider.querySelectorAll('.slider-card'));
    const prevBtn = slider.querySelector('.slider-btn.prev');
    const nextBtn = slider.querySelector('.slider-btn.next');
    const dots = Array.from(slider.querySelectorAll('.slider-dots .dot'));
    const total = slides.length;
    const getBgColor = (index) => slides[index]?.dataset.bgColor || 'rgba(0,0,0,0)';
    const getBgImage = (index) => slides[index]?.dataset.bgImage || '';
    let current = 0;

    const update = () => {
      if (track) {
        track.style.transform = `translateX(-${current * 100}%)`;
      }
      dots.forEach((dot, idx) => dot.classList.toggle('active', idx === current));
      if (prevBtn) prevBtn.disabled = current === 0;
      if (nextBtn) nextBtn.disabled = current === total - 1;
      slider.style.setProperty('--slider-bg-color', getBgColor(current));
      const bgImage = getBgImage(current);
      slider.style.setProperty('--slider-bg-image', bgImage ? `url("${bgImage}")` : 'none');
    };

    const goTo = (index) => {
      const clamped = Math.max(0, Math.min(index, total - 1));
      if (clamped === current) {
        update();
        return;
      }
      window.dispatchEvent(new CustomEvent('slider:change'));
      current = clamped;
      update();
    };

    prevBtn?.addEventListener('click', () => {
      if (current > 0) goTo(current - 1);
    });

    nextBtn?.addEventListener('click', () => {
      if (current < total - 1) goTo(current + 1);
    });

    dots.forEach((dot, idx) => {
      dot.addEventListener('click', () => goTo(idx));
    });

    update();
  }

  function initIphonePreview() {
    const triggers = Array.from(document.querySelectorAll('.js-iphone-trigger'));
    if (!triggers.length) return;

    const buildImageSourceList = (trigger) => {
      const sources = [];
      const primary = (trigger.getAttribute('data-image') || '').trim();
      if (primary) sources.push(primary);

      const listAttr = (trigger.getAttribute('data-images') || '')
        .split(',')
        .map((src) => src.trim())
        .filter(Boolean);

      listAttr.forEach((src) => {
        if (!sources.includes(src)) {
          sources.push(src);
        }
      });

      return sources;
    };

    const closeAllPreviews = () => {
      triggers.forEach((trigger) => trigger._closePreview?.());
    };

    const setDisplay = (element, display) => {
      if (element) {
        element.style.display = display;
      }
    };

    const resetIframe = (iframe) => {
      if (!iframe) return;
      iframe.src = '';
      setDisplay(iframe, 'none');
    };

    const resetImage = (image) => {
      if (!image) return;
      image.src = '';
      setDisplay(image, 'none');
    };

    const showIframe = (iframe, source) => {
      if (!iframe || !source) return false;
      iframe.src = source;
      setDisplay(iframe, 'block');
      return true;
    };

    triggers.forEach((trigger) => {
      const card = trigger.closest('.slider-card');
      if (!card) return;

      let preview = null;
      let currentImageIndex = 0;
      const imageSources = buildImageSourceList(trigger);
      const iframeSource = (trigger.getAttribute('data-iframe') || '').trim();
      const hasImages = imageSources.length > 0;
      const previewBg = (trigger.getAttribute('data-preview-bg') || '').trim();

      const buildPreview = () => {
        if (preview) return preview;
        const template = `
          <div class="iphone-preview" aria-hidden="true">
            <div class="iphone-preview__frame">
              <div class="iphone-preview__inner">
                <div class="iphone-preview__notch"></div>
                <div class="iphone-preview__screen">
                  <iframe class="iphone-preview__iframe" src="" title="프로젝트 미리보기" allowfullscreen></iframe>
                  <img class="iphone-preview__image" src="" alt="프로젝트 미리보기" />
                </div>
                <div class="iphone-preview__home"></div>
              </div>
            </div>
          </div>
        `;
        card.insertAdjacentHTML('afterbegin', template);
        preview = card.querySelector('.iphone-preview');
        return preview;
      };

      const closePreview = () => {
        if (!preview) return;
        const iframe = preview.querySelector('.iphone-preview__iframe');
        const image = preview.querySelector('.iphone-preview__image');
        resetIframe(iframe);
        resetImage(image);

        preview.classList.remove('active');
        preview.setAttribute('aria-hidden', 'true');
        card.classList.remove('has-preview');
        if (previewBg) {
          card.style.removeProperty('--preview-bg');
        }
        currentImageIndex = 0;
      };

      const showImage = (image) => {
        if (!hasImages || !image) return false;
        currentImageIndex = currentImageIndex % imageSources.length;
        image.src = imageSources[currentImageIndex];
        setDisplay(image, 'block');

        if (imageSources.length > 1 && !image.dataset.cycleAttached) {
          image.addEventListener('click', () => {
            currentImageIndex = (currentImageIndex + 1) % imageSources.length;
            image.src = imageSources[currentImageIndex];
          });
          image.dataset.cycleAttached = 'true';
        }

        return true;
      };

      const openPreview = () => {
        const built = buildPreview();
        if (!built) return;
        const iframe = built.querySelector('.iphone-preview__iframe');
        const image = built.querySelector('.iphone-preview__image');
        const usingImages = showImage(image);

        if (usingImages) {
          resetIframe(iframe);
        } else if (showIframe(iframe, iframeSource)) {
          resetImage(image);
        } else {
          return;
        }

        built.classList.add('active');
        built.setAttribute('aria-hidden', 'false');
        card.classList.add('has-preview');
        if (previewBg) {
          card.style.setProperty('--preview-bg', previewBg);
        }
      };

      trigger.addEventListener('click', (event) => {
        event.preventDefault();
        if (card.classList.contains('has-preview')) {
          closePreview();
        } else {
          closeAllPreviews();
          openPreview();
        }
      });

      trigger._closePreview = closePreview;
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeAllPreviews();
      }
    });

    window.addEventListener('slider:change', closeAllPreviews);
  }

  function initPortfolioLightbox() {
    const overlay = document.getElementById('portfolioLightbox');
    const items = Array.from(document.querySelectorAll('.portfolio-item'));
    if (!overlay || !items.length) return;

    const mediaEl = overlay.querySelector('.portfolio-lightbox__media');
    const imgEl = overlay.querySelector('.portfolio-lightbox__img');
    const gridEl = overlay.querySelector('.portfolio-lightbox__grid');
    const pairEl = overlay.querySelector('.portfolio-lightbox__pair');
    const pairImgs = pairEl ? Array.from(pairEl.querySelectorAll('.portfolio-lightbox__pair-img')) : [];
    const titleEl = overlay.querySelector('.portfolio-lightbox__title');
    const descEl = overlay.querySelector('.portfolio-lightbox__desc');
    const closeBtn = overlay.querySelector('.portfolio-lightbox__close');
    const prevBtn = overlay.querySelector('.portfolio-lightbox__media-nav--prev');
    const nextBtn = overlay.querySelector('.portfolio-lightbox__media-nav--next');

    let gallery = [];
    let current = 0;
    let savedOverflow = '';
    let mode = 'slideshow';
    let gridImageCount = 0;
    let gridPages = 1;
    let gridPage = 0;
    const SCROLL_CLASS = 'portfolio-lightbox--scroll';
    const GRID_CLASS = 'portfolio-lightbox--grid';
    const BOLD_LABELS = ['- 주요 특징:', '- 핵심 목적:'];

    const setDescription = (text = '') => {
      if (!descEl) return;
      descEl.textContent = text || '';

      if (!text) return;

      const wrapLabelInNode = (node, label) => {
        if (node.nodeType !== Node.TEXT_NODE) return;
        let content = node.textContent;
        let index = content.indexOf(label);

        while (index !== -1) {
          const before = content.slice(0, index);
          const after = content.slice(index + label.length);

          if (before) {
            node.parentNode.insertBefore(document.createTextNode(before), node);
          }

          const strong = document.createElement('strong');
          strong.textContent = label;
          node.parentNode.insertBefore(strong, node);

          content = after;
          index = content.indexOf(label);
        }

        node.textContent = content;
        if (!node.textContent) {
          node.remove();
        }
      };

      BOLD_LABELS.forEach((label) => {
        if (!text.includes(label)) return;
        const nodes = Array.from(descEl.childNodes);
        nodes.forEach((node) => wrapLabelInNode(node, label));
      });

      descEl.normalize();
    };

    const updateButtons = () => {
      const effectiveGridCount = Math.max(0, Math.min(gridImageCount, gallery.length));
      const totalGridItems = effectiveGridCount * gridPages;
      const hasSlidesBeyondGrid = gallery.length > totalGridItems;
      const showPrev =
        mode === 'grid'
          ? gridPage > 0
          : current > (totalGridItems ? totalGridItems - 1 : 0);
      const showNext =
        mode === 'grid'
          ? gridPage < gridPages - 1 || hasSlidesBeyondGrid
          : current < gallery.length - 1;

      if (prevBtn) {
        prevBtn.style.display = showPrev ? 'flex' : 'none';
        prevBtn.disabled = !showPrev;
      }

      if (nextBtn) {
        nextBtn.style.display = showNext ? 'flex' : 'none';
        nextBtn.disabled = !showNext;
      }
    };

    const updateOverlayMode = () => {
      overlay.classList.toggle(SCROLL_CLASS, mode === 'scroll');
      overlay.classList.toggle(GRID_CLASS, mode === 'grid');
    };

    const render = () => {
      if (!gallery.length) return;

      if (mode === 'grid') {
        const effectiveGridCount = Math.max(0, Math.min(gridImageCount || gallery.length, gallery.length));
        const pageStart = gridPage * effectiveGridCount;
        let gridImages = gallery.slice(pageStart, pageStart + effectiveGridCount);

        if (!gridImages.length) {
          gridImages = gallery.slice(0, effectiveGridCount || gallery.length);
        } else if (gridImages.length < effectiveGridCount) {
          const fallback = gallery.slice(0, effectiveGridCount || gallery.length);
          gridImages = gridImages.concat(
            fallback.slice(0, Math.max(0, effectiveGridCount - gridImages.length))
          );
        }

        if (gridEl) {
          gridEl.innerHTML = gridImages
            .map((src, idx) => {
              const label = titleEl.textContent ? `${titleEl.textContent.trim()} 썸네일 ${idx + 1}` : `Portfolio thumbnail ${idx + 1}`;
              return `<img src="${src}" alt="${label}">`;
            })
            .join('');
          gridEl.hidden = false;
        }
        if (imgEl) {
          imgEl.removeAttribute('src');
          imgEl.removeAttribute('alt');
          imgEl.style.display = 'none';
        }
        if (pairEl) {
          pairEl.hidden = true;
          pairImgs.forEach((img) => {
            img.removeAttribute('src');
            img.removeAttribute('alt');
            img.hidden = false;
          });
        }
        updateButtons();
        return;
      }

      if (gridEl) {
        gridEl.innerHTML = '';
        gridEl.hidden = true;
      }

      const source = gallery[current];
      const isPair = typeof source === 'string' && source.includes('|');

      if (pairEl) {
        if (isPair) {
          const parts = source
            .split('|')
            .map((src) => src.trim())
            .filter(Boolean)
            .slice(0, pairImgs.length);

          pairEl.hidden = false;
          pairImgs.forEach((img, idx) => {
            if (parts[idx]) {
              img.hidden = false;
              img.src = parts[idx];
              img.alt = titleEl.textContent ? `${titleEl.textContent.trim()} 보조 이미지 ${idx + 1}` : `Portfolio sub image ${idx + 1}`;
            } else {
              img.hidden = true;
              img.removeAttribute('src');
              img.removeAttribute('alt');
            }
          });
        } else {
          pairEl.hidden = true;
          pairImgs.forEach((img) => {
            img.hidden = false;
            img.removeAttribute('src');
            img.removeAttribute('alt');
          });
        }
      }

      if (imgEl) {
        if (isPair) {
          imgEl.style.display = 'none';
          imgEl.removeAttribute('src');
          imgEl.removeAttribute('alt');
        } else {
          imgEl.style.display = 'block';
          imgEl.src = source;
          imgEl.alt = titleEl.textContent ? `${titleEl.textContent.trim()} 이미지 ${current + 1}` : 'Portfolio image';
        }
      }

      updateButtons();
    };

    const open = (images, title, desc, selectedMode, gridCount = 0, gridPageCount = 1) => {
      if (!images.length) return;
      gallery = images;
      gridImageCount = Math.max(0, Math.min(gridCount, gallery.length));
      gridPages = Math.max(1, gridPageCount);
      gridPage = 0;
      mode = selectedMode || 'slideshow';
      const totalGridItems = gridImageCount * gridPages;
      const hasGridRemainder = mode === 'grid' && totalGridItems < gallery.length;
      current = hasGridRemainder ? totalGridItems : 0;
      if (titleEl) titleEl.textContent = title || '';
      setDescription(desc || '');
      savedOverflow = document.body.style.overflow || '';
      document.body.style.overflow = 'hidden';
      overlay.hidden = false;
      overlay.classList.add('is-active');
      updateOverlayMode();
      if (mediaEl) mediaEl.scrollTop = 0;
      if (pairEl) {
        pairEl.hidden = true;
        pairImgs.forEach((img) => {
          img.hidden = false;
          img.removeAttribute('src');
          img.removeAttribute('alt');
        });
      }
      render();
    };

    const close = () => {
      overlay.classList.remove('is-active');
      overlay.hidden = true;
      document.body.style.overflow = savedOverflow;
      if (imgEl) {
        imgEl.removeAttribute('src');
        imgEl.removeAttribute('alt');
      }
      if (pairEl) {
        pairEl.hidden = true;
        pairImgs.forEach((img) => {
          img.hidden = false;
          img.removeAttribute('src');
          img.removeAttribute('alt');
        });
      }
      if (titleEl) titleEl.textContent = '';
      setDescription('');
      gallery = [];
      current = 0;
      mode = 'slideshow';
      gridImageCount = 0;
      gridPages = 1;
      gridPage = 0;
      overlay.classList.remove(SCROLL_CLASS);
      overlay.classList.remove(GRID_CLASS);
      if (gridEl) {
        gridEl.innerHTML = '';
        gridEl.hidden = true;
      }
      if (mediaEl) mediaEl.scrollTop = 0;
    };

    const enterGridMode = (page = gridPages - 1) => {
      mode = 'grid';
      gridPage = Math.max(0, Math.min(page, gridPages - 1));
      updateOverlayMode();
      render();
    };

    const enterSlideshowMode = (startIndex) => {
      mode = 'slideshow';
      updateOverlayMode();
      const totalGridItems = Math.max(0, gridImageCount * gridPages);
      const minIndex = totalGridItems ? totalGridItems : 0;
      current = Math.max(minIndex, Math.min(startIndex, gallery.length - 1));
      render();
    };

    const change = (step) => {
      if (!gallery.length || !step) return;
      const totalGridItems = Math.max(0, gridImageCount * gridPages);

      if (mode === 'grid') {
        if (step > 0) {
          if (gridPage < gridPages - 1) {
            gridPage += 1;
            render();
          } else if (gallery.length > totalGridItems) {
            enterSlideshowMode(Math.max(totalGridItems, 0));
          }
        } else if (gridPage > 0) {
          gridPage -= 1;
          render();
        }
        return;
      }

      const target = current + step;
      if (totalGridItems && target < totalGridItems) {
        enterGridMode(gridPages - 1);
        return;
      }

      const clamped = Math.max(totalGridItems ? totalGridItems : 0, Math.min(target, gallery.length - 1));
      if (clamped === current) return;
      current = clamped;
      render();
    };

    const parseImages = (item) => {
      const fromData = (item.dataset.gallery || '')
        .split(',')
        .map((src) => src.trim())
        .filter(Boolean);
      if (fromData.length) return fromData;
      const thumb = item.querySelector('img');
      return thumb ? [thumb.src] : [];
    };

    items.forEach((item) => {
      item.addEventListener('click', () => {
        const images = parseImages(item);
        if (!images.length) return;
        const title = item.dataset.title || item.querySelector('.portfolio-content h3')?.textContent?.trim();
        const desc = item.dataset.desc || '';
        const selectedMode = item.dataset.lightboxMode || 'slideshow';
        const gridCount = parseInt(item.dataset.gridCount || '0', 10) || 0;
        const gridPageCount = parseInt(item.dataset.gridPages || '1', 10) || 1;
        open(images, title, desc, selectedMode, gridCount, gridPageCount);
      });
    });

    prevBtn?.addEventListener('click', () => change(-1));
    nextBtn?.addEventListener('click', () => change(1));
    closeBtn?.addEventListener('click', close);
    overlay.addEventListener('click', (event) => {
      if (event.target === overlay) close();
    });
    document.addEventListener('keydown', (event) => {
      if (!overlay.classList.contains('is-active')) return;
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowLeft') change(-1);
      if (event.key === 'ArrowRight') change(1);
    });
  }

  function toggleCert(event, id) {
    event.preventDefault();
    const details = document.getElementById(id);
    if (!details) return;
    details.classList.toggle('active');
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTypeIt();
    initAOS();
    initPortfolioSlider();
    initIphonePreview();
    initPortfolioLightbox();
  });

  window.toggleCert = toggleCert;
})();

