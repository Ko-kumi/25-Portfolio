document.addEventListener('DOMContentLoaded', function() {
    // 1. 네비게이션 메뉴 클릭 이벤트 예시
    const navLinks = document.querySelectorAll('.main-nav a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // e.preventDefault(); // 실제 페이지 이동을 막고 테스트를 위해 주석 처리
            console.log(`[네비게이션 클릭] ${this.textContent} 페이지로 이동합니다. (실제 이동은 HTML의 href 속성에 따릅니다)`);
            // 여기에 메뉴 클릭 시 특정 섹션으로 스크롤 이동하는 기능 등을 추가할 수 있습니다.
        });
    });

    // 2. '문의하기' 버튼 클릭 이벤트 예시
    const actionBtn = document.querySelector('.action-btn');
    if (actionBtn) {
        actionBtn.addEventListener('click', function() {
            console.log('[메인 문의하기] 버튼 클릭됨. 견적 문의 페이지로 이동 등의 로직을 구현합니다.');
        });
    }

    // 3. '배송 조회' 버튼 클릭 이벤트 예시
    const deliveryBtn = document.querySelector('.delivery-btn');
    if (deliveryBtn) {
        deliveryBtn.addEventListener('click', function() {
            console.log('[배송 조회] 버튼 클릭됨. 배송 조회 팝업 또는 페이지 이동 등의 로직을 구현합니다.');
        });
    }

    // 실제 웹사이트 구현 시, 여기서 슬라이드/캐러셀, 팝업, 폼 유효성 검사 등의 동적 기능을 추가합니다.
});