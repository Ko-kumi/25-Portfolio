document.addEventListener('DOMContentLoaded', function() {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');

    // 탭 버튼 클릭 이벤트 처리
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 1. 모든 버튼에서 'active' 클래스 제거
            tabButtons.forEach(btn => btn.classList.remove('active'));

            // 2. 클릭된 버튼에 'active' 클래스 추가
            this.classList.add('active');

            // 3. 모든 콘텐츠 숨기기
            tabContents.forEach(content => content.classList.remove('active'));
            
            // 4. 클릭된 버튼의 data-tab 값 가져오기
            const targetTab = this.getAttribute('data-tab');

            // 5. 해당하는 콘텐츠 찾아서 표시
            const targetContent = document.querySelector(`.tab-content[data-content="${targetTab}"]`);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
});



document.addEventListener('DOMContentLoaded', function() {
    // DIVEIN 섹션 탭 로직 (기존 코드)
    const diveinTabButtons = document.querySelectorAll('.divein-tabs-modified .tab-button');
    const diveinTabContents = document.querySelectorAll('.divein-products-container-modified .tab-content');

    diveinTabButtons.forEach(button => {
        button.addEventListener('click', function() {
            diveinTabButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            const targetTab = this.getAttribute('data-tab');
            diveinTabContents.forEach(content => content.classList.remove('active'));
            
            const targetContent = document.querySelector(`.tab-content[data-content="${targetTab}"]`);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });


    // 💡 추천 상품 섹션 탭 로직 (새로운 코드)
    const recTabButtons = document.querySelectorAll('.product-tabs .rec-tab-button');
    const recTabContents = document.querySelectorAll('.recommended-products .tab-content');

    recTabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 1. 버튼 활성화/비활성화
            recTabButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // 2. 콘텐츠 전환
            const targetRecTab = this.getAttribute('data-rec-tab');
            
            recTabContents.forEach(content => {
                content.classList.remove('active');
            });
            
            const targetRecContent = document.querySelector(`.tab-content[data-rec-content="${targetRecTab}"]`);
            if (targetRecContent) {
                targetRecContent.classList.add('active');
            }
        });
    });
});

document.addEventListener('DOMContentLoaded', function() {
    // ... (기존 DIVEIN 섹션 및 추천 상품 섹션 탭 로직 유지) ...

    // 💡 찜하기 (좋아요) 기능 로직 추가
    const heartIcons = document.querySelectorAll('.heart-icon');

    heartIcons.forEach(icon => {
        icon.addEventListener('click', function(event) {
            // 이벤트 버블링 방지 (상품 카드 클릭 이벤트가 있다면)
            event.stopPropagation();

            // 'liked' 클래스를 토글하여 CSS로 상태 변경
            this.classList.toggle('liked');

            // data 속성을 업데이트하여 상태를 저장할 수도 있습니다.
            // const isLiked = this.classList.contains('liked');
            // this.setAttribute('data-liked', isLiked);

            console.log('상품 찜 상태 변경됨:', this.classList.contains('liked'));
        });
    });
});


document.addEventListener('DOMContentLoaded', function() {
    // --- DIVEIN 섹션 세로 탭 기능 ---
    const diveinTabs = document.querySelectorAll('.divein-tabs-vertical .tab-button');
    const diveinContents = document.querySelectorAll('.divein-right-content-modified .tab-content');

    // 탭 버튼에 이벤트 리스너 추가
    diveinTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // 현재 활성화된 탭 및 콘텐츠 비활성화
            diveinTabs.forEach(t => t.classList.remove('active'));
            diveinContents.forEach(c => c.classList.remove('active'));

            // 클릭된 탭 활성화
            this.classList.add('active');

            // data-tab 속성 값 가져오기
            const target = this.getAttribute('data-tab');

            // 해당 콘텐츠 활성화
            const targetContent = document.querySelector(`.divein-right-content-modified .tab-content[data-content="${target}"]`);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });

    // --- (이 밖에 다른 섹션의 JavaScript 코드 유지) ---
    // 예를 들어, 추천 상품 탭 기능 (Best/New)
    // const recTabs = document.querySelectorAll('.rec-tab-button');
    // ...
    
    // 예를 들어, 하트(찜하기) 기능
    // const heartIcons = document.querySelectorAll('.heart-icon');
    // ...
});