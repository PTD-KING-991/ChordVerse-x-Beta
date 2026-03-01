
    function toggleTheme() {
      document.body.classList.toggle('light');
      const icon = document.querySelector('.toggle');
      icon.textContent = document.body.classList.contains('light') ? '☀️' : '🌙';
    }

    // show full song name on click
    document.addEventListener('DOMContentLoaded', () => {
      const titleEl = document.getElementById('song-title');
      if (titleEl) {
        titleEl.style.cursor = 'pointer';
        titleEl.addEventListener('click', () => {
          alert(titleEl.textContent.trim());
        });
      }
    });
