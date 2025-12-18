const projectData = {
    design: [
         {
            name: 'CGV 리디자인',
            desc: '<a href="https://www.figma.com/proto/JY12m0MHa7HYCueSfPax3S/CGV%EB%A6%AC%EB%94%94%EC%9E%90%EC%9D%B8?node-id=1-2&p=f&t=Wfivh4IpGLnjVlWl-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A2&show-proto-sidebar=1" target="_blank">CGV 리디자인 보러가기</a>',
            phoneImage: 'images/cgv_ph_main.png',
            monitorImage: 'images/cgv_cm_main.png',
            type: 'both',
            mediaType: 'image'
         },
         {
            name: '컴퓨존 리디자인',
            desc: '<a href="https://www.figma.com/proto/WUop8gKmnHdBkb6jgElFvn/%EC%BB%B4%ED%93%A8%ED%84%B0_%ED%82%A4%EB%B3%B4%EB%93%9C--1-?node-id=8-4&p=f&t=dBDhnaLRtiNzKISV-1&scaling=min-zoom&content-scaling=fixed&page-id=8%3A3&starting-point-node-id=8%3A4&show-proto-sidebar=1" target="_blank">컴퓨존 리디자인 보러가기</a>',
            phoneImage: 'images/compuzon_ph.png',
            monitorImage: 'images/compuzon_cm.png',
            type: 'both',
            mediaType: 'image'
         },
         {
            name: 'Rivox',
            desc: '<a href="https://www.figma.com/proto/F5LTr0lREeb1EzeMUosxqJ/Rivox?node-id=1-2&p=f&t=AgotijOBHZlQ8bCr-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A2" target="_blank">Rivox 보러가기</a>',
            phoneImage: 'images/Rivox.png',
            monitorImage: 'images/cgv_cm_main.png',
            type: 'phone',
            mediaType: 'image'
         }
    ],
    web: [
         {
            name: 'Randomplay',
            desc: '<a href="pr/index.html" target="_blank">RandomPlay 보러가기</a>',
            monitorImage: 'images/RandomPlay.png',
            type: 'monitor',
            mediaType: 'image'
        },
    ],
    upcoming: [
        {
            name: '유니티 슈팅 게임',
            desc: '유니티를 활용해 만든 간단한 슈팅게임',
            monitorVideo: 'videos/project1.mp4',
            type: 'monitor',
            mediaType: 'video'
        },
        {
            name: '나 돌아갈레',
            desc: '유니티를 활용해 만든 간단한 러닝 액션게임',
            monitorVideo: 'videos/project2.mp4',
            type: 'monitor',
            mediaType: 'video'
        },
    ]
};

let currentCategory = null;
let currentIndex = 0;
let currentProjects = [];


// 프로젝트 카드 클릭 이벤트
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('click', function() {
        const category = this.getAttribute('data-category');
        
        // upcoming 카테고리도 이제 열 수 있도록 수정
        openProjectViewer(category, 0); 
    });
});

// 프로젝트 뷰어 열기
function openProjectViewer(category, startIndex = 0) {
    currentCategory = category;
    currentProjects = projectData[category];
    
    // 만약 프로젝트가 없다면 아무것도 하지 않습니다.
    if (!currentProjects || currentProjects.length === 0) return;
    
    currentIndex = startIndex;
    showProject(startIndex);
    document.getElementById('projectModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

// 프로젝트 표시
function showProject(index) {
    const project = currentProjects[index];
    const devicesContainer = document.getElementById('devicesContainer');
    
    // 이전에 있던 요소들을 제거하여 애니메이션을 다시 적용하도록 합니다.
    devicesContainer.innerHTML = ''; 

    // 디바이스 HTML 생성
    let html = '';

    if (project.type === 'both' || project.type === 'phone') {
        html += `
             <div class="phone">
                 <div class="screen">
                     <div class="content-area">`;
        
        // 비디오 또는 이미지 선택
        if (project.mediaType === 'video') {
            html += `<video src="${project.phoneVideo}" class="actual-video" autoplay loop muted playsinline></video>`;
        } else {
            html += `<img src="${project.phoneImage}" alt="${project.name} Mobile" class="actual-image">`;
        }
        
        html += `
                     </div>
                 </div>
             </div>
        `;
    }

    if (project.type === 'both' || project.type === 'monitor') {
        html += `
             <div class="monitor-wrapper" style="position: relative;">
                 <div class="monitor">
                     <div class="monitor-screen">
                         <div class="monitor-content">`;
        
        // 비디오 또는 이미지 선택
        if (project.mediaType === 'video') {
            html += `<video src="${project.monitorVideo}" class="monitor-video" autoplay loop muted playsinline></video>`;
        } else {
            html += `<img src="${project.monitorImage}" alt="${project.name} Desktop" class="monitor-image">`;
        }
        
        html += `
                         </div>
                     </div>
                 </div>
                 <div class="monitor-stand">
                     <div class="monitor-neck"></div>
                     <div class="monitor-base"></div>
                 </div>
             </div>
        `;
    }

    // 디바이스를 컨테이너에 삽입
    devicesContainer.innerHTML = html;

    // 프로젝트 정보 업데이트
    document.getElementById('projectName').textContent = project.name;
    document.getElementById('projectDesc').innerHTML = project.desc;
    document.getElementById('projectCounter').textContent = `${index + 1} / ${currentProjects.length}`;

    // 버튼 상태 업데이트
    document.getElementById('prevBtn').disabled = index === 0;
    document.getElementById('nextBtn').disabled = index === currentProjects.length - 1;
}


// 이전 프로젝트
function prevProject() {
    if (currentIndex > 0) {
        currentIndex--;
        showProject(currentIndex);
    }
}

// 다음 프로젝트
function nextProject() {
    if (currentIndex < currentProjects.length - 1) {
        currentIndex++;
        showProject(currentIndex);
    }
}

// 모달 닫기
function closeModal() {
    document.getElementById('projectModal').classList.remove('active');
    document.body.style.overflow = 'auto';
    currentCategory = null;
    currentIndex = 0;
}

// ESC 키로 모달 닫기
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && document.getElementById('projectModal').classList.contains('active')) {
        closeModal();
    }
    // 화살표 키로 네비게이션
    if (document.getElementById('projectModal').classList.contains('active')) {
        if (e.key === 'ArrowLeft') {
            prevProject();
        } else if (e.key === 'ArrowRight') {
            nextProject();
        }
    }
});

// 모달 배경 클릭시 닫기
document.getElementById('projectModal').addEventListener('click', function(e) {
    // 클릭된 요소가 모달 배경(자신)이고, 버튼 영역이 아닌 경우 닫기
    if (e.target.id === 'projectModal' || e.target.classList.contains('modal-wrapper')) {
        closeModal();
    }
});

// 스무스 스크롤
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

function copyEmail() {
    const email = 'juwonhyeong@gmail.com';
    
    // 클립보드에 복사
    navigator.clipboard.writeText(email).then(() => {
        // 복사 완료 알림 표시
        showCopyNotification();
    }).catch(err => {
        // 구형 브라우저 대응
        fallbackCopyEmail(email);
    });
}

function showCopyNotification() {
    // 기존 알림이 있으면 제거
    const existing = document.querySelector('.copy-notification');
    if (existing) {
        existing.remove();
    }
    
    // 새 알림 생성
    const notification = document.createElement('div');
    notification.className = 'copy-notification';
    notification.innerHTML = '<i class="fas fa-check"></i> 이메일이 복사되었습니다!';
    document.body.appendChild(notification);
    
    // 3초 후 제거
    setTimeout(() => {
        notification.style.animation = 'slideInUp 0.3s reverse';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

function fallbackCopyEmail(email) {
    // 구형 브라우저용 복사 방법
    const textArea = document.createElement('textarea');
    textArea.value = email;
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';
    document.body.appendChild(textArea);
    textArea.select();
    
    try {
        document.execCommand('copy');
        showCopyNotification();
    } catch (err) {
        alert('복사 실패: ' + email);
    }
    
    document.body.removeChild(textArea);
}