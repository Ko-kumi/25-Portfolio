
<script>

function openBannerModal() {
  var modal = document.getElementById('bannerModal');
  if (!modal) return;
  modal.style.display = 'flex';
  modal.style.justifyContent = 'center';
  modal.style.alignItems = 'center';
  document.body.style.overflow = 'hidden'; // 모달 열릴 때 백그라운드 스크롤 방지
}
function closeBannerModal() {
  var modal = document.getElementById('bannerModal');
  if (!modal) return;
  modal.style.display = 'none';
  document.body.style.overflow = 'auto';
}

/* 키보드로도 닫기 (ESC) */
document.addEventListener('keydown', function(e){
  if(e.key === 'Escape') closeBannerModal();
});



    window.instance = new TypeIt("#typing1", {
        speed: 200//속도,
      })
        .type("")
        .go();
</script>