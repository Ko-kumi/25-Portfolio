const CASE_SECTION_INDEX = Array.from(
    document.querySelectorAll('#fullpage .section')
).findIndex(function (section) {
    return section.classList.contains('case-study-section');
});

function padSlideNumber(value) {
    var stringValue = String(value);
    return stringValue.length < 2 ? '0' + stringValue : stringValue;
}

function syncCaseProgress(activeIndex) {
    var totalSlides = document.querySelectorAll(
        '#fullpage .case-study-section .slide'
    ).length;
    if (!totalSlides) return;
    var normalizedIndex = Math.max(0, Math.min(activeIndex, totalSlides - 1));
    var percentage = ((normalizedIndex + 1) / totalSlides) * 100;

    $('.case-progress-fill').css('width', percentage + '%');
    $('.case-progress-index').text(
        padSlideNumber(normalizedIndex + 1) +
            ' / ' +
            padSlideNumber(totalSlides)
    );
}

function resetVideoPlayers() {
    $('.popup-modal.popup-video-1 video, .popup-modal.popup-video-2 video').each(
        function () {
            this.pause();
            this.currentTime = 0;
        }
    );

    $('.popup-modal.popup-video-1 iframe, .popup-modal.popup-video-2 iframe').each(
        function () {
            var $iframe = $(this);
            if ($iframe.attr('src')) {
                $iframe.attr('src', '');
            }
        }
    );

    $('.popup-modal.popup-video-1 [data-role="popup-image"], .popup-modal.popup-video-2 [data-role="popup-image"]').each(
        function () {
            var $image = $(this);
            var defaultSrc = $image.data('default-src');
            if (defaultSrc) {
                $image.attr('src', defaultSrc);
            }
        }
    );
}

$(document).ready(function () {
    // ===== TOGGLE MENU FUNCTIONALITY =====
    $('.toggle').on('click', function () {
        var overlay = $('.overlay');
        var toggle = $('.toggle');
        var gnb = $('.gnb');

        toggle.toggleClass('active');
        overlay.toggleClass('active');
        gnb.toggleClass('active');
    });

    // GNB 메뉴 클릭 시 닫기
    $('.gnb a').click(function (e) {
        e.preventDefault();
        var target = $(this).attr('href');
        $('.toggle, .overlay, .gnb').removeClass('active');

        // fullPage.js 연동
        var sectionIndex = parseInt(target.replace('#', ''));
        fullpage_api.moveTo(sectionIndex, 0);
    });

    // ===== TOP BUTTON FUNCTIONALITY =====
    $('#top').click(function () {
        fullpage_api.moveTo(1, 0);
    });

    // 키보드 좌우 화살표 키 지원
    $(document).keydown(function (event) {
        if (event.keyCode == 37) {
            // 왼쪽 화살표
            fullpage_api.moveSlideLeft();
        } else if (event.keyCode == 39) {
            // 오른쪽 화살표
            fullpage_api.moveSlideRight();
        }
    });

    // ===== Case Study Slide Controls =====
    syncCaseProgress(0);

    $('.case-nav.case-prev').on('click', function () {
        fullpage_api.moveSlideLeft();
    });

    $('.case-nav.case-next').on('click', function () {
        fullpage_api.moveSlideRight();
    });

    // ===== 동영상 디자인 팝업 기능 =====
    $('.video-card').on('click', function (e) {
        e.stopPropagation();
        var popupId = $(this).data('popup');
        var videoUrl = $(this).data('video-url');
        var imageUrl = $(this).data('image-url');

        resetVideoPlayers();
        // 모든 팝업 비활성화
        $('body').removeClass(
            'popup-1-active popup-2-active popup-mockup-1-active popup-mockup-2-active popup-mockup-3-active popup-mockup-4-active popup-mockup-5-active popup-mockup-6-active popup-video-1-active popup-video-2-active popup-active'
        );

        // 해당 팝업 활성화
        $('body').addClass('popup-' + popupId + '-active popup-active');

        if (videoUrl) {
            var autoplayUrl =
                videoUrl.indexOf('?') > -1
                    ? videoUrl + '&autoplay=1'
                    : videoUrl + '?autoplay=1';
            var $targetIframe = $(
                '.popup-modal.popup-' + popupId + ' iframe'
            );
            if ($targetIframe.length) {
                $targetIframe.attr('src', autoplayUrl);
            }
        } else if (imageUrl) {
            var $targetImage = $(
                '.popup-modal.popup-' + popupId + ' [data-role="popup-image"]'
            );
            if ($targetImage.length) {
                $targetImage.attr('src', imageUrl);
            }
        }
    });

    // 배경 클릭 시 동영상 팝업 닫기
    $(document).on('click', function (e) {
        if (
            $('body').hasClass('popup-video-1-active') ||
            $('body').hasClass('popup-video-2-active')
        ) {
            var isClickedOnPopup = $(e.target).closest('.popup-modal').length > 0;
            var isClickedOnVideo = $(e.target).closest('.video-card').length > 0;

            // 팝업 모달 외부를 클릭했을 때만 닫기
            if (!isClickedOnPopup && !isClickedOnVideo) {
                resetVideoPlayers();
                $('body').removeClass(
                    'popup-video-1-active popup-video-2-active popup-active'
                );
            }
        }
    });

    // ESC 키로 동영상 팝업 닫기
    $(document).on('keydown', function (e) {
        if (e.key === 'Escape') {
            if (
                $('body').hasClass('popup-video-1-active') ||
                $('body').hasClass('popup-video-2-active')
            ) {
                resetVideoPlayers();
                $('body').removeClass(
                    'popup-video-1-active popup-video-2-active popup-active'
                );
            }
        }
    });

    // ===== 목업 디자인 팝업 기능 =====
    $('.mockup-card').on('click', function (e) {
        e.stopPropagation();
        var popupId = $(this).data('popup');

        // 모든 팝업 비활성화
        $('body').removeClass(
            'popup-1-active popup-2-active popup-mockup-1-active popup-mockup-2-active popup-mockup-3-active popup-mockup-4-active popup-mockup-5-active popup-mockup-6-active popup-active'
        );

        // 해당 팝업 활성화
        $('body').addClass('popup-' + popupId + '-active popup-active');
    });

    // 목업 팝업 닫기 버튼
    $('.popup-modal .popup-close').on('click', function (e) {
        e.stopPropagation();
        $('body').removeClass(
            'popup-1-active popup-2-active popup-mockup-1-active popup-mockup-2-active popup-mockup-3-active popup-mockup-4-active popup-mockup-5-active popup-mockup-6-active popup-active'
        );
    });

    // 배경 클릭 시 목업 팝업 닫기
    $(document).on('click', function (e) {
        if (
            $('body').hasClass('popup-mockup-1-active') ||
            $('body').hasClass('popup-mockup-2-active') ||
            $('body').hasClass('popup-mockup-3-active') ||
            $('body').hasClass('popup-mockup-4-active') ||
            $('body').hasClass('popup-mockup-5-active') ||
            $('body').hasClass('popup-mockup-6-active')
        ) {
            var isClickedOnPopup = $(e.target).closest('.popup-modal').length > 0;
            var isClickedOnMockup = $(e.target).closest('.mockup-card').length > 0;

            // 팝업 모달 외부를 클릭했을 때만 닫기
            if (!isClickedOnPopup && !isClickedOnMockup) {
                $('body').removeClass(
                    'popup-mockup-1-active popup-mockup-2-active popup-mockup-3-active popup-mockup-4-active popup-mockup-5-active popup-mockup-6-active popup-active'
                );
            }
        }
    });

    // ESC 키로 목업 팝업 닫기
    $(document).on('keydown', function (e) {
        if (e.key === 'Escape') {
            $('body').removeClass(
                'popup-mockup-1-active popup-mockup-2-active popup-mockup-3-active popup-mockup-4-active popup-mockup-5-active popup-mockup-6-active popup-active'
            );
        }
    });
});

const fullpage_api = new fullpage('#fullpage', {
    navigation: true,
    showActiveTooltip: true,
    onSlideLeave: function (section, origin, destination) {
        if (section.index === CASE_SECTION_INDEX && destination) {
            syncCaseProgress(destination.index);
        }
    },
    afterSlideLoad: function (section, origin, destination) {
        if (section.index === CASE_SECTION_INDEX) {
            syncCaseProgress(destination.index);
        }
    },
    onLeave: function (origin, destination) {
        // 첫 페이지가 아닐 때 올라가기 버튼 보이기
        if (destination.index === 0) {
            $('body').removeClass('show-top-button');
        } else {
            $('body').addClass('show-top-button');
        }

        // 2번째 섹션(인덱스 1)으로 이동할 때 파란색으로 변경
        if (destination.index === 1) {
            $('body').addClass('section-blue');
        } else {
            $('body').removeClass('section-blue');
        }

        // 4번째 섹션(인덱스 3)일 때 토글 버튼 색상 변경
        if (destination.index === 3) {
            $('body').addClass('section-uxui');
        } else {
            $('body').removeClass('section-uxui');
        }

        // 5번째 섹션(인덱스 4)일 때 동영상 섹션 클래스 추가
        if (destination.index === 4) {
            $('body').addClass('section-video');
        } else {
            $('body').removeClass('section-video');
        }

        // 6번째 섹션(인덱스 5)일 때 목업 섹션 클래스 추가
        if (destination.index === 5) {
            $('body').addClass('section-mockup');
        } else {
            $('body').removeClass('section-mockup');
        }
    },
    afterLoad: function (origin, destination) {
        // 첫 페이지가 아닐 때 올라가기 버튼 보이기
        if (destination.index === 0) {
            $('body').removeClass('show-top-button');
        } else {
            $('body').addClass('show-top-button');
        }

        // 페이지 로드 시에도 확인
        if (destination.index === 1) {
            $('body').addClass('section-blue');
        } else {
            $('body').removeClass('section-blue');
        }

        // 4번째 섹션(인덱스 3)일 때 토글 버튼 색상 변경
        if (destination.index === 3) {
            $('body').addClass('section-uxui');
        } else {
            $('body').removeClass('section-uxui');
        }

        // 5번째 섹션(인덱스 4)일 때 동영상 섹션 클래스 추가
        if (destination.index === 4) {
            $('body').addClass('section-video');
        } else {
            $('body').removeClass('section-video');
        }

        // 6번째 섹션(인덱스 5)일 때 목업 섹션 클래스 추가
        if (destination.index === 5) {
            $('body').addClass('section-mockup');
        } else {
            $('body').removeClass('section-mockup');
        }

        if (destination.index === CASE_SECTION_INDEX) {
            var activeSlide = fullpage_api.getActiveSlide();
            var slideIndex = activeSlide ? activeSlide.index : 0;
            syncCaseProgress(slideIndex);
        }
    }
});

// 마우스 휠 이벤트 직접 감지
$(window).on('wheel', function () {
    setTimeout(function () {
        var activeSection = fullpage_api.getActiveSection();
        if (activeSection) {
            // 첫 페이지가 아닐 때 올라가기 버튼 보이기
            if (activeSection.index === 0) {
                $('body').removeClass('show-top-button');
            } else {
                $('body').addClass('show-top-button');
            }

            // 2번째 섹션일 때 파란색으로 변경
            if (activeSection.index === 1) {
                $('body').addClass('section-blue');
            } else {
                $('body').removeClass('section-blue');
            }

            // 4번째 섹션일 때 토글 버튼 색상 변경
            if (activeSection.index === 3) {
                $('body').addClass('section-uxui');
            } else {
                $('body').removeClass('section-uxui');
            }

            // 6번째 섹션일 때 목업 섹션 클래스 추가
            if (activeSection.index === 5) {
                $('body').addClass('section-mockup');
            } else {
                $('body').removeClass('section-mockup');
            }
        }
    }, 100);
});

