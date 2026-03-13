// ============================================================
// Certificate Gallery — Drag-to-scroll with tilt & glow
// Works with local file:// AND http:// — no WebGL needed
// ============================================================

(function () {
  'use strict';

  const CERT_ITEMS = [
    { image: 'images/AWS GEN AI_page-0001.jpg',         title: 'AWS Generative AI',          org: 'Amazon Web Services' },
    { image: 'images/AWS MACHINCE LEARN_page-0001.jpg', title: 'AWS Machine Learning',        org: 'Amazon Web Services' },
    { image: 'images/AWS TRAINING_page-0001.jpg',       title: 'AWS Cloud Training',          org: 'Amazon Web Services' },
    { image: 'images/NVIDIA GET START AI.jpg',          title: 'Getting Started with AI',     org: 'NVIDIA' },
    { image: 'images/NVIDIA_page-0001.jpg',             title: 'NVIDIA Deep Learning',        org: 'NVIDIA' },
    { image: 'images/MICROSOFT_page-0001.jpg',          title: 'Microsoft Certificate I',     org: 'Microsoft' },
    { image: 'images/MICROSOFT_page-0002.jpg',          title: 'Microsoft Certificate II',    org: 'Microsoft' },
    { image: 'images/ORACLE_page-0001.jpg',             title: 'Oracle Certification',        org: 'Oracle' },
    { image: 'images/INFOSYS_page-0001.jpg',            title: 'Infosys Certificate',         org: 'Infosys' },
    { image: 'images/INFOSYS-PYTHON_page-0001.jpg',     title: 'Python Programming',          org: 'Infosys' },
    { image: 'images/EDUNET_page-0001.jpg',             title: 'Edunet Foundation',           org: 'Edunet' },
    { image: 'images/EY_page-0001.jpg',                 title: 'EY Certificate',              org: 'Ernst & Young' },
    { image: 'images/GLOBAL AI AWARENESS.jpg',          title: 'Global AI Awareness',         org: 'AI Initiative' },
    { image: 'images/CYBER SECURITY.jpg',               title: 'Cyber Security',              org: 'Online Course' },
    { image: 'images/DATA ANALYTICS.jpg',               title: 'Data Analytics',              org: 'Online Course' },
    { image: 'images/DRONE.jpg',                        title: 'Drone Technology',            org: 'Workshop' },
    { image: 'images/Design Workshop Sachin.jpg.jpeg',  title: 'Design Workshop',             org: 'Workshop' },
    { image: 'images/CSI-1(BUGHUNT).jpg',               title: 'CSI Bug Hunt',                org: 'CSI' },
    { image: 'images/CSI-2(UI VERSE).jpg',              title: 'CSI UI Verse',                org: 'CSI' },
    { image: 'images/IN-PLANT TRAINING.jpg',            title: 'In-Plant Training',           org: 'Industrial Training' },
    { image: 'images/INETERN.jpg',                      title: 'Internship',                  org: 'Internship Program' },
    { image: 'images/NEXT WAVE.jpg',                    title: 'Next Wave',                   org: 'Program' },
    { image: 'images/POSTER DESIGNER.jpg',              title: 'Poster Designer',             org: 'Design' },
    { image: 'images/SRM.jpg',                          title: 'SRM Certificate',             org: 'SRM' },
    { image: 'images/Sachin Ar Vr.png',                 title: 'AR / VR',                     org: 'Workshop' },
    { image: 'images/TN-EBPL_page-0001.jpg',            title: 'TN-EBPL',                     org: 'Government' },
    { image: 'images/VEI-IOT.jpg',                      title: 'VEI IoT',                     org: 'IoT Workshop' },
  ];

  document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('cert-gallery');
    if (!container) return;

    // Build HTML
    container.innerHTML = '';
    const track = document.createElement('div');
    track.className = 'cg-track';

    CERT_ITEMS.forEach((item, i) => {
      const card = document.createElement('div');
      card.className = 'cg-card';
      card.innerHTML = `
        <div class="cg-img-wrap">
          <img src="${item.image}" alt="${item.title}" loading="lazy" draggable="false" />
          <div class="cg-overlay">
            <span class="cg-org">${item.org}</span>
          </div>
        </div>
        <div class="cg-info">
          <p class="cg-title">${item.title}</p>
        </div>
      `;
      track.appendChild(card);

      // 3D tilt on hover
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width - 0.5) * 20;
        const y = ((e.clientY - r.top) / r.height - 0.5) * 20;
        card.style.transform = `perspective(600px) rotateY(${x}deg) rotateX(${-y}deg) scale(1.04)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });

    container.appendChild(track);

    // ── Drag to scroll ──────────────────────────────────
    let isDown = false;
    let startX = 0;
    let scrollStart = 0;
    let velocity = 0;
    let lastX = 0;
    let animFrame = null;

    container.addEventListener('mousedown', e => {
      isDown = true;
      startX = e.clientX;
      scrollStart = container.scrollLeft;
      lastX = e.clientX;
      velocity = 0;
      container.style.cursor = 'grabbing';
      cancelAnimationFrame(animFrame);
    });

    window.addEventListener('mousemove', e => {
      if (!isDown) return;
      const dx = startX - e.clientX;
      container.scrollLeft = scrollStart + dx;
      velocity = e.clientX - lastX;
      lastX = e.clientX;
    });

    window.addEventListener('mouseup', () => {
      if (!isDown) return;
      isDown = false;
      container.style.cursor = 'grab';
      // Momentum
      (function momentum() {
        if (Math.abs(velocity) > 0.5) {
          container.scrollLeft -= velocity * 0.6;
          velocity *= 0.9;
          animFrame = requestAnimationFrame(momentum);
        }
      })();
    });

    // Touch support
    let touchStartX = 0;
    let touchScrollStart = 0;
    container.addEventListener('touchstart', e => {
      touchStartX = e.touches[0].clientX;
      touchScrollStart = container.scrollLeft;
    }, { passive: true });
    container.addEventListener('touchmove', e => {
      const dx = touchStartX - e.touches[0].clientX;
      container.scrollLeft = touchScrollStart + dx;
    }, { passive: true });
  });

})();
