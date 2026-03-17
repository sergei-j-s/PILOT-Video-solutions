const VIDEO_ID = 'vAo-T1foVeA';

document.addEventListener('heroSlideChanged', () => {
  const activeVideos = document.querySelectorAll('.hero__video.is-active');
  if (!activeVideos.length) return;
  activeVideos.forEach((videoBlock) => {
    videoBlock.querySelector('iframe')?.remove();
    videoBlock.classList.remove('is-active');
    videoBlock.closest('.hero__laptop').querySelector('.hero__video-btn').style.display = '';
  });
  document.dispatchEvent(new CustomEvent('heroVideoStopped'));
});

document.querySelectorAll('.hero__video-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const videoBlock = btn.closest('.hero__laptop').querySelector('.hero__video');
    if (!videoBlock || videoBlock.classList.contains('is-active')) return;

    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&rel=0`;
    iframe.title = 'YouTube video';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    iframe.allowFullscreen = true;
    videoBlock.appendChild(iframe);
    videoBlock.classList.add('is-active');
    btn.style.display = 'none';
    document.dispatchEvent(new CustomEvent('heroVideoStarted'));
  });
});
