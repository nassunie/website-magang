const galleryCards = document.querySelectorAll('.galleryp-card');

    galleryCards.forEach(card => {
        const imageContainer = card.querySelector('.cardp-image-container');
        const images = imageContainer.querySelectorAll('.cardp-image');
        let currentIndex = 0;

        card.addEventListener('click', () => {
            // Sembunyikan gambar saat ini
            images.forEach(img => img.classList.remove('active'));

            // Pindah ke index berikutnya, kembali ke 0 jika sudah di akhir
            currentIndex = (currentIndex + 1) % images.length;

            // Tampilkan gambar berikutnya
            images.item(currentIndex).classList.add('active');
        });
    });


    const tabButtons = document.querySelectorAll('.tab-btn');
    const contentPanels = document.querySelectorAll('.content-panel');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Ambil target konten dari atribut data-tab
            const targetId = button.dataset.tab;
            const targetPanel = document.getElementById(targetId);

            // 1. Nonaktifin semua tombol dan sembunyiin semua panel
            tabButtons.forEach(btn => btn.classList.remove('active'));
            contentPanels.forEach(panel => panel.classList.remove('active'));

            // 2. Aktifin tombol yang di-klik dan tampilin panel targetnya
            button.classList.add('active');
            targetPanel.classList.add('active');
        });
    });
