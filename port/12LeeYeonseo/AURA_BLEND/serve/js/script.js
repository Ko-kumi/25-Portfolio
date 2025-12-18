// Toggle more content for About section
function toggleMoreContent(event) {
    event.preventDefault();
    const moreContent = document.getElementById('moreContent');
    const viewMoreLink = document.querySelector('.view-more');
    
    if (moreContent.classList.contains('show')) {
        // VIEW LESS - 배경 애니메이션
        moreContent.classList.remove('show');
        moreContent.classList.add('fadeOut');
        
        setTimeout(() => {
            moreContent.classList.remove('fadeOut');
            viewMoreLink.style.display = 'inline-block';
        }, 500);
    } else {
        // VIEW MORE - 기존 애니메이션
        viewMoreLink.style.display = 'none';
        moreContent.style.display = 'block';
        moreContent.classList.add('show');
    }
}

// Product option selection
document.addEventListener('DOMContentLoaded', function() {
    const optionItems = document.querySelectorAll('.option-item');
    const mainProductImage = document.getElementById('mainProductImage');
    
    optionItems.forEach(item => {
        item.addEventListener('click', function() {
            // Remove active class from all items
            optionItems.forEach(opt => opt.classList.remove('active'));
            
            // Add active class to clicked item
            this.classList.add('active');
            
            // Change main product image
            const newImage = this.getAttribute('data-image');
            if (newImage) {
                mainProductImage.src = newImage;
            }
        });
    });
});

// Toggle detail sections
function toggleDetail(sectionName) {
    const content = document.getElementById(sectionName + 'Detail');
    const toggle = document.getElementById(sectionName + 'Toggle');
    
    if (content.classList.contains('show')) {
        content.classList.remove('show');
        toggle.textContent = '+';
    } else {
        content.classList.add('show');
        toggle.textContent = '-';
    }
}
