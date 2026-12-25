
// ===================================
// DATA PRODUK BLUEWEAR STORE
// ===================================

const products = [
    {
        id: 1,
        name: "Basic Oversize T-Shirt",
        category: "Kaos",
        price: 85000,
        description: "Kaos oversize dengan bahan cotton combed.",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
    },
    {
        id: 2,
        name: "Classic White Shirt",
        category: "Kemeja",
        price: 125000,
        description: "Kemeja casual untuk gaya sehari-hari.",
        image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600"
    },
    {
        id: 3,
        name: "Premium Blue Hoodie",
        category: "Hoodie",
        price: 175000,
        description: "Hoodie nyaman dengan desain minimalis.",
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600"
    },
    {
        id: 4,
        name: "Casual Black Pants",
        category: "Celana",
        price: 145000,
        description: "Celana casual cocok untuk berbagai aktivitas.",
        image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600"
    },
    {
        id: 5,
        name: "Premium Black T-Shirt",
        category: "Kaos",
        price: 95000,
        description: "Kaos hitam dengan bahan premium.",
        image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=600"
    },
    {
        id: 6,
        name: "Casual Blue Shirt",
        category: "Kemeja",
        price: 135000,
        description: "Kemeja biru dengan tampilan elegan.",
        image: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=600"
    },
    {
        id: 7,
        name: "Essential Hoodie",
        category: "Hoodie",
        price: 185000,
        description: "Hoodie simpel untuk gaya modern.",
        image: "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=600"
    },
    {
        id: 8,
        name: "Relaxed Fit Pants",
        category: "Celana",
        price: 155000,
        description: "Celana relaxed fit yang nyaman.",
        image: "https://images.unsplash.com/photo-1517438476312-10d79c077509?w=600"
    }
];


// ===================================
// PENGATURAN WHATSAPP
// ===================================

// Ganti dengan nomor WhatsApp toko kamu.
// Gunakan kode negara Indonesia 62.
// Jangan gunakan angka 0 di awal nomor.

const whatsappNumber = "6281234567890";


// ===================================
// MENAMPILKAN PRODUK
// ===================================

const productList = document.getElementById("productList");

function displayProducts(productData) {

    productList.innerHTML = "";

    const emptyMessage = document.getElementById("emptyMessage");

    emptyMessage.hidden = productData.length !== 0;

    productData.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <img
                src="${product.image}"
                alt="${product.name}"
                loading="lazy"
            >

            <div class="product-info">

                <span class="product-category">
                    ${product.category}
                </span>

                <h3>${product.name}</h3>

                <p class="product-description">
                    ${product.description}
                </p>

                <div class="product-price">
                    ${formatRupiah(product.price)}
                </div>

                <button
                    class="order-button"
                    onclick="orderProduct(${product.id})"
                >
                    Pesan Sekarang
                </button>

            </div>
        `;

        productList.appendChild(card);

    });

}


// ===================================
// FORMAT HARGA RUPIAH
// ===================================

function formatRupiah(price) {

    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(price);

}


// ===================================
// PENCARIAN PRODUK
// ===================================

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function() {

    const keyword = this.value.toLowerCase();

    const filteredProducts = products.filter(product => {

        return product.name.toLowerCase().includes(keyword) ||
               product.category.toLowerCase().includes(keyword);

    });

    displayProducts(filteredProducts);

});


// ===================================
// FILTER KATEGORI
// ===================================

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        // Menghapus status aktif dari semua tombol
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Memberikan status aktif pada tombol pilihan
        this.classList.add("active");

        const category = this.dataset.category;

        // Reset pencarian
        searchInput.value = "";

        if (category === "Semua") {

            displayProducts(products);

        } else {

            const filteredProducts = products.filter(product => {
                return product.category === category;
            });

            displayProducts(filteredProducts);

        }

    });

});


// ===================================
// PESAN PRODUK MELALUI WHATSAPP
// ===================================

function orderProduct(productId) {

    const product = products.find(item => item.id === productId);

    if (!product) {
        return;
    }

    const message = `
Halo BLUEWEAR STORE!

Saya ingin memesan produk berikut:

Nama Produk: ${product.name}
Kategori: ${product.category}
Harga: ${formatRupiah(product.price)}

Apakah produk ini masih tersedia?

Terima kasih.
    `;

    const whatsappURL =
        "https://wa.me/message/TN4BOVKTGLEJA1" +
        whatsappNumber +
        "?text=" +
        encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

}


// ===================================
// MENAMPILKAN PRODUK SAAT WEBSITE DIBUKA
// ===================================

displayProducts(products);
