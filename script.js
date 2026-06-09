document.addEventListener("DOMContentLoaded", function () {
  
  /* =========================================
     1. LOVE BUTTON (WISHLIST)
  ========================================= */
  const hearts = document.querySelectorAll(".love");

  hearts.forEach((heart) => {
    heart.addEventListener("click", function (e) {
      // Menghentikan bubbling agar card tidak ikut ter-klik
      e.preventDefault();
      e.stopPropagation();

      // Toggle class icon fontawesome
      this.classList.toggle("fa-regular");
      this.classList.toggle("fa-solid");

      // Mengubah warna dengan transisi visual yang baik
      if (this.classList.contains("fa-solid")) {
        this.style.color = "#ff3c00";
      } else {
        this.style.color = "#111";
      }
    });
  });

  /* =========================================
     2. PRODUCT CARD CLICK (DETAIL NAVIGATION)
  ========================================= */
  const productCards = document.querySelectorAll(".card");

  productCards.forEach((card) => {
    card.addEventListener("click", function (e) {
      // Supaya jika mengklik tombol beli atau ikon love, link utama halaman tidak kepicu otomatis
      if (!e.target.classList.contains("love") && !e.target.classList.contains("buy-btn")) {
        const targetLink = this.getAttribute("data-link");
        if (targetLink) {
          window.location.href = targetLink;
        }
      }
    });
  });

  /* =========================================
     3. INTERAKTIF TOOLBAR: ADD TO CART SYSTEM
  ========================================= */
  let cartCount = 0;
  const cartBadge = document.getElementById("cartBadge");
  const buyButtons = document.querySelectorAll(".buy-btn");

  buyButtons.forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.stopPropagation(); // Mencegah card memicu link
      
      cartCount++;
      if (cartBadge) {
        cartBadge.innerText = cartCount;
        
        // Animasi pop-up mini saat toolbar bertambah nilainya
        cartBadge.style.transform = "scale(1.3)";
        setTimeout(() => {
          cartBadge.style.transform = "scale(1)";
        }, 200);
      }
      
      // Ambil nama produk terdekat
      const productTitle = this.parentElement.querySelector("h4").innerText;
      alert(`🎉 ${productTitle} berhasil ditambahkan ke keranjang!`);
    });
  });

  /* =========================================
     4. HELP CENTER CHAT
  ========================================= */
  const helpBtn = document.getElementById("helpBtn");
  const chatBox = document.getElementById("chatBox");
  const closeChat = document.getElementById("closeChat");

  if (helpBtn && chatBox && closeChat) {
    // Buka / Tutup Chat saat tombol mengambang diklik
    helpBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (chatBox.style.display === "flex") {
        chatBox.style.display = "none";
      } else {
        chatBox.style.display = "flex";
      }
    });

    // Tutup Chat lewat icon silang
    closeChat.addEventListener("click", function (e) {
      e.stopPropagation();
      chatBox.style.display = "none";
    });

    // Menutup box apabila pengguna mengklik area luar layar chat
    document.addEventListener("click", function (e) {
      if (!chatBox.contains(e.target) && !helpBtn.contains(e.target)) {
        chatBox.style.display = "none";
      }
    });
  }

  /* =========================================
     5. LIVE SEARCH FILTER (REALTIME)
  ========================================= */
  const searchInput = document.querySelector(".search-box input");

  if (searchInput) {
    searchInput.addEventListener("keyup", function () {
      const keyword = this.value.toLowerCase().trim();

      productCards.forEach((card) => {
        const title = card.querySelector("h4").innerText.toLowerCase();

        // Menyembunyikan atau menampilkan produk secara halus berdasarkan keyword input
        if (title.includes(keyword)) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  }
});