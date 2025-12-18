document.addEventListener('DOMContentLoaded', () => {

    // --------------------------
    // 탭 기능
    // --------------------------
    const tabs = document.querySelectorAll('.de2 ul li');
    const boxes = document.querySelectorAll('.de2 .debox');

    tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            boxes.forEach(box => box.style.display = 'none');
            if (boxes[index]) boxes[index].style.display = 'flex';
        });
    });

    // --------------------------
    // 팝업 & 이미지 슬라이드
    // --------------------------
    const deBoxes = document.querySelectorAll('.de-box');
    let currentIndex = 0;
    let currentBox = null;

    deBoxes.forEach((box, index) => {
        const img = box.querySelector('img');

        // info-panel 만들기
        let panel = box.querySelector('.info-panel');
        if (!panel) {
            panel = document.createElement('div');
            panel.classList.add('info-panel');
            panel.innerHTML = `
                <div class="panel-content">
                    <span class="close">&times;</span>
                    <img src="${img.src}" alt="">
                    <h3 class="panel-title">제목</h3>
                    <p class="panel-desc">설명</p>
                    <span class="prev">&#10094;</span>
                    <span class="next">&#10095;</span>
                </div>
            `;
            box.appendChild(panel);
        }

        img.addEventListener('click', e => {
            e.stopPropagation();
            currentIndex = index;
            currentBox = box;
            openPanel(panel);
        });

        const closeBtn = panel.querySelector('.close');
        const prevBtn = panel.querySelector('.prev');
        const nextBtn = panel.querySelector('.next');
        const panelImg = panel.querySelector('img');

        closeBtn.addEventListener('click', () => panel.classList.remove('active'));
        prevBtn.addEventListener('click', e => {
            e.stopPropagation();
            currentIndex = (currentIndex - 1 + deBoxes.length) % deBoxes.length;
            updatePanel();
        });
        nextBtn.addEventListener('click', e => {
            e.stopPropagation();
            currentIndex = (currentIndex + 1) % deBoxes.length;
            updatePanel();
        });

        function openPanel(panel) {
            panel.classList.add('active');
            updatePanel();
        }

        function updatePanel() {
            const targetBox = deBoxes[currentIndex];
            const targetImg = targetBox.querySelector('img');
            panelImg.src = targetImg.src;
        }

        // 패널 자체 클릭 막기
        panel.querySelector('.panel-content').addEventListener('click', e => e.stopPropagation());
    });

    // 빈 곳 클릭 시 닫기
    document.addEventListener('click', () => {
        document.querySelectorAll('.info-panel.active').forEach(panel => {
            panel.classList.remove('active');
        });
    });

});
