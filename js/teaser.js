window.addEventListener('load', function onload() {
  (function () {
    const DURATION = 7; // seconds
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function openUrl(url) {
      window.open(
          url,
          '_blank',
          'noopener'
      );
    }

    document.querySelectorAll(".teaser").forEach(container => {
      const video = container.querySelector("video");
      const playBtn = container.querySelector(".teaser__playBtn");
      const replayBtn = container.querySelector(".teaser__replay");
      const overlay = container.querySelector(".teaser__overlay");
      const link = container.querySelector(".teaser__btn");

      link.addEventListener('click', (e) => {
          e.preventDefault();
      });

      overlay.addEventListener('click', () => {
        console.info('overlay is clicked');
        if (container.classList.contains('is-ended')) {
            openUrl(link.href);
        }
      });

      video.addEventListener('click', () => {
        if (container.classList.contains('is-paused')) {
            video.play();
            container.classList.remove('is-paused');
            container.classList.add('is-playing');
        }
        else if (container.classList.contains('is-playing')) {
            video.pause();
            container.classList.remove('is-playing');
            container.classList.add('is-paused');
            openUrl(link.href);
        }
      });

      playBtn.addEventListener('click', () => {
        playBtn.style.display = 'none';
        video.play();
        container.classList.add('is-playing');
      });

      video.addEventListener('timeupdate', () => {
        if (video.currentTime > DURATION) {
          video.pause();
          container.classList.add('is-ended');
          container.classList.remove('is-playing');
        }
      });

      if (prefersReduced) {
        container.classList.add("is-ended");
        return;
      }

    });
  })();
});
