$(document).ready(function(){
    
    // [1] 외부 햄버거 메뉴 클릭 이벤트 (토글 기능)
    // 왼쪽 햄버거 버튼이 메뉴 열기와 닫기(X로 변환)를 모두 수행합니다.
    $('.hamburger-menu').on('click', function() {
        var $menu = $('.all-category-menu');
        var $icon = $(this).find('i'); // 외부 햄버거 아이콘
        
        // 메뉴 상태를 토글합니다.
        $menu.toggleClass('active');

        // 아이콘을 전환합니다.
        if ($menu.hasClass('active')) {
            // 메뉴가 열렸을 때 (X 아이콘)
            $icon.removeClass('fa-bars').addClass('fa-xmark'); 
        } else {
            // 메뉴가 닫혔을 때 (햄버거 아이콘)
            $icon.removeClass('fa-xmark').addClass('fa-bars'); 
        }
    });

    // 서브 네비게이션 탭 활성화
    $('.sub-nav ul li a').on('click', function(e) {
        e.preventDefault(); 
        $('.sub-nav ul li a').removeClass('active-tab');
        $(this).addClass('active-tab');
    });

    $('.sub-sb ul li a').on('click', function(e) {
        e.preventDefault(); 
        $('.sub-sb ul li a').removeClass('active-tab');
        $(this).addClass('active-tab');
    });

    // 메인 이미지 슬라이드 기능
    var $sliderWrapper = $('.slider-wrapper'); 
    var $slides = $('.slide'); 
    var $dots = $('.dot'); 
    var slideCount = $slides.length; 
    var currentIndex = 0; 
    var slideInterval; 

    // 슬라이더 위치와 활성 네비게이션을 업데이트하는 핵심 함수 
    function updateSlider() {
        var newPosition = -currentIndex * 100 / slideCount; 
        $sliderWrapper.css('transform', 'translateX(' + newPosition + '%)');
        $dots.removeClass('active');
        $dots.eq(currentIndex).addClass('active');
    }

    // 다음 슬라이드로 이동 (자동 이동 시 사용)
    function nextSlide() {
        currentIndex = (currentIndex + 1) % slideCount; 
        updateSlider();
    }

    // 자동 슬라이드 시작 및 리셋 함수 (10초 간격으로 변경)
    function startAutoSlide() {
        if (slideInterval) clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, 6000); 
    }

    // 네비게이션 점 클릭 이벤트 
    $dots.on('click', function() {
        currentIndex = $(this).index();
        updateSlider();
        startAutoSlide();
    });

    // 마우스 호버 시 자동 슬라이드 일시 정지 기능 
    $('.image-slider-container').hover(function() {
        clearInterval(slideInterval); 
    }, function() {
        startAutoSlide(); 
    });

    // 페이지 로드 완료 시 자동 슬라이드 시작 
    startAutoSlide();

    // 1. HTML 요소 가져오기 (jQuery 방식)
    const $toggleButton = $('#wishlist-toggle');

    // 2. 버튼 클릭 이벤트 리스너 추가 (jQuery 방식)
    $toggleButton.on('click', function() {

        // 3. 버튼 컨테이너의 '.active' 클래스를 토글 (jQuery의 toggleClass 사용)
        $(this).toggleClass('active');

        // 4. '.active' 클래스의 존재 여부에 따라 아이콘과 텍스트를 업데이트
        if ($(this).hasClass('active')) {
            // 찜하기 상태 (채워진 하트 + 텍스트)
            // .html()을 사용하여 아이콘 클래스와 텍스트를 한 번에 설정
            $(this).html('<i class="fa-solid fa-heart"></i>');
        } else {
            // 찜 취소 상태 (빈 하트 + 텍스트)
            $(this).html('<i class="fa-regular fa-heart"></i>');
        }

        // 참고: 기존 코드와 달리, 아이콘 클래스만 따로 토글할 필요 없이
        // 상태에 따라 버튼의 전체 HTML을 변경하는 방식으로 구현하여 코드가 더 간결해졌습니다.
    });

});