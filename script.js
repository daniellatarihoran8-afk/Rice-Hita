const productsData = [
    { 
        id: 'p001', 
        name: 'Beras Putih Harum', 
        category: 'putih', 
        price: 12000,
        desc: 'Pulen, wangi alami, cocok untuk segala hidangan keluarga.',
        image: 'beras_putih.jpeg', 
        isFeatured: true 
    },

    { 
        id: 'p002', 
        name: 'Beras Pandan', 
        category: 'merah', 
        price: 15000,
        desc: 'Kaya serat, pilihan tepat untuk pola hidup sehat dan diet.',
        image: 'beras_pandan.jpeg', 
        isFeatured: true 
    },

    { 
        id: 'p003', 
        name: 'Beras Organik Pangaribuan', 
        category: 'organik', 
        price: 18000,
        desc: 'Ditanam tanpa pestisida, murni, dan aman untuk konsumsi harian.',
        image: 'beras_organik.jpg', 
        isFeatured: false 
    },

    { 
        id: 'p004', 
        name: 'Beras Pulen Biasa', 
        category: 'putih', 
        price: 10000,
        desc: 'Beras putih standar dengan kualitas pulen dan harga terjangkau.',
        image: 'beras_pulen.jpeg', 
        isFeatured: false 
    },

    { 
        id: 'p005', 
        name: 'Beras Merah Premium', 
        category: 'merah', 
        price: 17000,
        desc: 'Kualitas premium dengan proses penggilingan terbaik.',
        image: 'beras_merah.jpg', 
        isFeatured: false 
    }
];
// --- Data Simulasi Pengguna & Pesanan ---
let userProfile = {
    name: 'Parmonangan Manurung',
    email: 'parmonangan.manurung@gmail.com',
    phone: '0812xxxx5678',
    address: 'Jl. Balige No. 15, Tarutung, Tapanuli Utara'
};

const userOrders = [
    { id: 'RH-20250101', date: '01 Jan 2025', total: 50000, status: 'Dikirim', items: [{name: 'Beras Putih Harum', qty: 2}] },
    { id: 'RH-20250115', date: '15 Jan 2025', total: 37500, status: 'Selesai', items: [{name: 'Beras Merah Super', qty: 1}, {name: 'Beras Pulen Biasa', qty: 2}] },
    { id: 'RH-20250201', date: '01 Feb 2025', total: 12500, status: 'Menunggu Pembayaran', items: [{name: 'Beras Putih Harum', qty: 1}] }
];

// --- Variabel Global DOM Elements ---
let cart = []; 
const productListContainer = document.getElementById('product-list-container');
const unggulanListContainer = document.getElementById('unggulan-list-container');
const cartCountElement = document.getElementById('cart-count');
const toastElement = document.getElementById('toast-notification');
const cartModal = document.getElementById('cart-modal');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartTotalItemsElement = document.getElementById('cart-total-items');
const cartTotalPriceElement = document.getElementById('cart-total-price');
const profileContentContainer = document.querySelector('#akun .profile-content');
const checkoutModal = document.getElementById('checkout-modal');
const checkoutFormContainer = document.getElementById('checkout-form-container');
const confirmOrderButton = document.getElementById('confirm-order-button');


// --- Fungsi Helper ---
function formatPrice(price) {
    return `Rp ${price.toLocaleString('id-ID')}`;
}

function showToast(message) {
    toastElement.textContent = message;
    toastElement.classList.add('show');
    
    setTimeout(function(){ 
        toastElement.classList.remove('show'); 
    }, 3000);
}


// ===================================================================
// --- Fungsionalitas PROFIL PENGGUNA ---
// ===================================================================

function renderProfileDefault() {
     // Menghapus status 'active' dari semua link profile
    document.querySelectorAll('.profile-menu .profile-link').forEach(l => l.classList.remove('active'));

     // Menampilkan riwayat pesanan singkat dan peringatan
     profileContentContainer.innerHTML = `
        <h3>Riwayat Pesanan Saya</h3>
        ${userOrders.slice(0, 2).map(order => `
            <div class="order-item">
                <strong>Nomor Pesanan: ${order.id}</strong><br>
                Tanggal Order: ${order.date} | Total Harga: ${formatPrice(order.total)}<br>
                Status Pesanan: <span style="color: ${order.status === 'Dikirim' ? 'blue' : order.status === 'Selesai' ? 'green' : 'orange'}; font-weight: bold;">${order.status}</span>
            </div>
        `).join('')}

        <p class="warning-box">
            **Perhatian:** Alamat Pengiriman Anda: **${userProfile.address}**<br>
            <a href="#" onclick="editProfile(event)" style="color: #FF9800;">[Klik di sini untuk Edit Data Diri]</a>
        </p>
    `;
    // Memperbarui header profil menu
    const menuHeader = document.querySelector('.profile-menu h3');
    if (menuHeader) menuHeader.textContent = `Selamat Datang, ${userProfile.name.split(' ')[0]}!`;
}

function viewOrderList(e) {
    if (e) {
        document.querySelectorAll('.profile-menu .profile-link').forEach(l => l.classList.remove('active'));
        e.currentTarget.classList.add('active');
    }
    
    profileContentContainer.innerHTML = `
        <h3>Daftar Riwayat Pesanan (${userOrders.length} Total)</h3>
        <button onclick="renderProfileDefault()" style="background-color: #9E9E9E; color: white; border: none; padding: 5px 10px; border-radius: 5px; cursor: pointer; margin-bottom: 15px;">
            &larr; Kembali ke Ringkasan
        </button>
        ${userOrders.map(order => `
            <div class="order-item" style="border-left: 5px solid ${order.status === 'Selesai' ? '#4CAF50' : '#FF9800'};">
                <strong>Nomor Pesanan: ${order.id}</strong><br>
                Tanggal Order: ${order.date} | Total Harga: ${formatPrice(order.total)}<br>
                <p style="margin: 5px 0; font-size: 0.9em;">Item: ${order.items.map(i => `${i.qty}x ${i.name}`).join(', ')}</p>
                Status Pesanan: <span style="color: ${order.status === 'Dikirim' ? 'blue' : order.status === 'Selesai' ? 'green' : 'orange'}; font-weight: bold;">${order.status}</span>
            </div>
        `).join('')}
    `;
}

function editProfile(e) {
    if (e) {
        document.querySelectorAll('.profile-menu .profile-link').forEach(l => l.classList.remove('active'));
        // Mencari link yang tepat jika dipanggil dari link [Ubah Alamat]
        const editLink = document.querySelector('.profile-menu a:nth-child(2)'); 
        if (editLink) editLink.classList.add('active');
    }

    profileContentContainer.innerHTML = `
        <h3>Edit Data Diri</h3>
        <p style="color: #666;">Perbarui informasi pribadi dan alamat pengiriman Anda.</p>
        <form id="edit-profile-form">
            <label for="edit-name">Nama Lengkap:</label>
            <input type="text" id="edit-name" value="${userProfile.name}" required style="width: 100%; padding: 10px; margin-bottom: 10px; border: 1px solid #ccc; border-radius: 4px;"><br>
            
            <label for="edit-phone">Nomor HP:</label>
            <input type="tel" id="edit-phone" value="${userProfile.phone}" required style="width: 100%; padding: 10px; margin-bottom: 10px; border: 1px solid #ccc; border-radius: 4px;"><br>
            
            <label for="edit-address">Alamat Pengiriman:</label>
            <textarea id="edit-address" rows="3" required style="width: 100%; padding: 10px; margin-bottom: 20px; border: 1px solid #ccc; border-radius: 4px;">${userProfile.address}</textarea><br>
            
            <button type="submit" style="background-color: #FF9800; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer;">Simpan Perubahan</button>
            <button type="button" onclick="renderProfileDefault()" style="background-color: #9E9E9E; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer; margin-left: 10px;">Batal</button>
        </form>
    `;

    document.getElementById('edit-profile-form').addEventListener('submit', (ev) => {
        ev.preventDefault();
        userProfile.name = document.getElementById('edit-name').value;
        userProfile.phone = document.getElementById('edit-phone').value;
        userProfile.address = document.getElementById('edit-address').value;
        showToast('Data diri berhasil diperbarui!');
        renderProfileDefault();
    });
}

function changePassword(e) {
    if (e) {
        document.querySelectorAll('.profile-menu .profile-link').forEach(l => l.classList.remove('active'));
        e.currentTarget.classList.add('active');
    }
    
    profileContentContainer.innerHTML = `
        <h3>Ganti Password</h3>
        <p style="color: #666;">Silakan masukkan kata sandi baru Anda.</p>
        <form id="change-password-form">
            <label for="old-password">Password Lama:</label>
            <input type="password" id="old-password" required style="width: 100%; padding: 10px; margin-bottom: 10px; border: 1px solid #ccc; border-radius: 4px;"><br>
            
            <label for="new-password">Password Baru:</label>
            <input type="password" id="new-password" required style="width: 100%; padding: 10px; margin-bottom: 10px; border: 1px solid #ccc; border-radius: 4px;"><br>
            
            <label for="confirm-password">Konfirmasi Password Baru:</label>
            <input type="password" id="confirm-password" required style="width: 100%; padding: 10px; margin-bottom: 20px; border: 1px solid #ccc; border-radius: 4px;"><br>
            
            <button type="submit" style="background-color: #FF9800; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer;">Simpan Password Baru</button>
            <button type="button" onclick="renderProfileDefault()" style="background-color: #9E9E9E; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer; margin-left: 10px;">Batal</button>
        </form>
    `;
    
    document.getElementById('change-password-form').addEventListener('submit', (ev) => {
        ev.preventDefault();
        const newPass = document.getElementById('new-password').value;
        const confPass = document.getElementById('confirm-password').value;

        if (newPass !== confPass) {
            alert('Konfirmasi password tidak cocok!');
            return;
        }
        if (newPass.length < 6) {
             alert('Password minimal 6 karakter!');
             return;
        }

        showToast('Password berhasil diganti!');
        renderProfileDefault();
    });
}


// ===================================================================
// --- Fungsionalitas CHECKOUT ---
// ===================================================================

function openCheckoutPage() {
    if (cart.length === 0) {
        showToast('Keranjang kosong! Silakan tambah produk terlebih dahulu.');
        closeCartModal();
        return;
    }
    
    closeCartModal(); // Tutup modal keranjang

    // Hitung total
    let subtotal = 0;
    const checkoutItems = cart.map(item => {
        const product = productsData.find(p => p.id === item.id);
        const itemSubtotal = product.price * item.quantity;
        subtotal += itemSubtotal;
        return { ...product, quantity: item.quantity, subtotal: itemSubtotal };
    });
    
    // Simulasi Biaya Kirim
    const shippingFee = 10000;
    const grandTotal = subtotal + shippingFee;

    checkoutFormContainer.innerHTML = `
        <div style="margin-bottom: 20px; padding: 15px; border: 1px solid #4CAF50; border-radius: 5px; background-color: #e8f5e9;">
            <h4 style="color: #388E3C; margin-top: 0;">Alamat Pengiriman</h4>
            <p><strong>Penerima:</strong> ${userProfile.name}</p>
            <p><strong>No. HP:</strong> ${userProfile.phone}</p>
            <p><strong>Alamat:</strong> ${userProfile.address}</p>
            <a href="#" onclick="closeCheckoutModal(); openTab(event, 'akun'); editProfile()" style="color: #FF9800;">[Ubah Alamat]</a>
        </div>

        <h4 style="color: #333; border-bottom: 1px solid #ddd; padding-bottom: 5px;">Ringkasan Pesanan (${cart.reduce((sum, item) => sum + item.quantity, 0)} Item)</h4>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 15px;">
            ${checkoutItems.map(item => `
                <tr style="border-bottom: 1px dashed #eee;">
                    <td style="padding: 8px 0; font-size: 0.9em;">${item.name} x ${item.quantity} Kg</td>
                    <td style="text-align: right; font-size: 0.9em;">${formatPrice(item.subtotal)}</td>
                </tr>
            `).join('')}
        </table>
        
        <div style="text-align: right; font-size: 1.1em;">
            <p>Subtotal Produk: ${formatPrice(subtotal)}</p>
            <p>Biaya Kirim: ${formatPrice(shippingFee)}</p>
            <h3 style="color: #D32F2F;">Total Bayar: ${formatPrice(grandTotal)}</h3>
        </div>
        
        <h4 style="color: #333; border-bottom: 1px solid #ddd; padding-top: 15px;">Metode Pembayaran</h4>
        <select style="width: 100%; padding: 10px; border: 1px solid #ccc; border-radius: 4px; margin-bottom: 20px;">
            <option>Transfer Bank (BCA)</option>
            <option>Transfer Bank (Mandiri)</option>
            <option>Bayar di Tempat (COD)</option>
        </select>
    `;

    // Binding fungsi konfirmasi pesanan
    confirmOrderButton.onclick = () => {
        closeCheckoutModal();
        
        // Simulasikan penambahan pesanan baru ke daftar riwayat
        userOrders.unshift({ 
            id: 'RH-' + Math.floor(Math.random() * 1000000), 
            date: new Date().toLocaleDateString('id-ID', {day:'2-digit', month:'short', year:'numeric'}), 
            total: grandTotal, 
            status: 'Diproses', 
            items: cart.map(item => ({name: productsData.find(p => p.id === item.id).name, qty: item.quantity}))
        });
        
        cart = []; // Kosongkan keranjang
        cartCountElement.textContent = 0;
        showToast(`Pesanan Anda berhasil dikonfirmasi! Total ${formatPrice(grandTotal)}. Cek detail di Daftar Pesanan.`);
        
        // Arahkan ke tab Akun dan tampilkan daftar pesanan
        document.querySelector('.tab-button.active').classList.remove('active');
        document.getElementById('beranda').style.display = 'none'; 
        document.getElementById('produk').style.display = 'none';
        document.getElementById('akun').style.display = 'block';
        document.querySelector('button[onclick*="akun"]').classList.add('active');
        viewOrderList();
    };

    checkoutModal.style.display = 'block';
}

function closeCheckoutModal() {
    checkoutModal.style.display = 'none';
}


// ===================================================================
// --- Fungsionalitas KERANJANG & PRODUK (Dari sebelumnya) ---
// ===================================================================

function openCartModal() {
    renderCart(); 
    cartModal.style.display = 'block';
}

function closeCartModal() {
    cartModal.style.display = 'none';
}

function renderCart() {
    cartItemsContainer.innerHTML = ''; 
    let totalItems = 0;
    let totalPrice = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align: center; padding: 20px; color: #666;">Keranjang Anda masih kosong.</p>';
    } else {
        cart.forEach(item => {
            const product = productsData.find(p => p.id === item.id);
            if (product) {
                const subtotal = product.price * item.quantity;
                totalItems += item.quantity;
                totalPrice += subtotal;

                const cartItem = document.createElement('div');
                cartItem.classList.add('cart-item');
                cartItem.innerHTML = `
                    <img src="${product.image}" alt="${product.name}" class="cart-item-image">
                    <div class="cart-item-details">
                        <h4>${product.name}</h4>
                        <p>${formatPrice(product.price)} / Kg</p>
                    </div>
                    <div class="quantity-control">
                        <button onclick="changeQuantity('${item.id}', -1)">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="changeQuantity('${item.id}', 1)">+</button>
                    </div>
                    <p style="font-weight: bold; width: 100px; text-align: right;">${formatPrice(subtotal)}</p>
                    <button class="remove-button" onclick="removeItem('${item.id}')"><i class='bx bx-trash'></i></button>
                `;
                cartItemsContainer.appendChild(cartItem);
            }
        });
    }

    cartTotalItemsElement.textContent = totalItems;
    cartTotalPriceElement.textContent = formatPrice(totalPrice);
    cartCountElement.textContent = totalItems;
}

function addToCart(productId) {
    const existingItem = cart.find(item => item.id === productId);
    const product = productsData.find(p => p.id === productId);
    
    if (!product) return;

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id: productId, quantity: 1 });
    }

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElement.textContent = totalItems;
    showToast(`"${product.name}" ditambahkan ke keranjang.`);
}

function changeQuantity(productId, delta) {
    const itemIndex = cart.findIndex(item => item.id === productId);
    
    if (itemIndex > -1) {
        cart[itemIndex].quantity += delta;
        
        if (cart[itemIndex].quantity <= 0) {
            removeItem(productId); 
        } else {
            renderCart(); 
        }
    }
}

function removeItem(productId) {
    const product = productsData.find(p => p.id === productId);
    cart = cart.filter(item => item.id !== productId);
    
    if (product) {
        showToast(`"${product.name}" dihapus dari keranjang.`);
    }
    
    renderCart(); 
}

function renderProducts(container, productsToDisplay) {
    container.innerHTML = ''; 
    
     if (productsToDisplay.length === 0) {
        container.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; color: #666;">Produk tidak ditemukan.</p>';
        return;
    }

    productsToDisplay.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p class="price">${formatPrice(product.price)} / Kg</p>
            <p class="description">${product.desc}</p>
            <button class="add-cart-button" data-product-id="${product.id}">
                <i class='bx bx-cart-add'></i> Tambah ke Keranjang
            </button>
        `;
        
        container.appendChild(productCard);
    });

    container.querySelectorAll('.add-cart-button').forEach(button => {
        button.addEventListener('click', (event) => {
            const productId = event.currentTarget.getAttribute('data-product-id');
            addToCart(productId);
        });
    });
}

function openTab(evt, tabName) {
    var i, tabcontent, tablinks;
    
    tabcontent = document.getElementsByClassName("tab-content");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
    }
    
    tablinks = document.getElementsByClassName("tab-button");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].classList.remove("active");
    }
    
    document.getElementById(tabName).style.display = "block";
    evt.currentTarget.classList.add("active");
    
    if (tabName === 'produk') {
        applyFiltersAndRender();
    }
    
    if (tabName === 'akun') {
        renderProfileDefault();
    }
}

function applyFiltersAndRender() {
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    const category = document.getElementById('category-filter').value;
    
    const filteredProducts = productsData.filter(product => {
        const matchesCategory = category === 'all' || product.category === category;
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) || product.desc.toLowerCase().includes(searchTerm);
        return matchesCategory && matchesSearch;
    });

    renderProducts(productListContainer, filteredProducts);
}


// --- Inisialisasi Aplikasi ---
document.addEventListener('DOMContentLoaded', () => {
    // 1. Atur tab Beranda sebagai default aktif
    document.getElementById('beranda').style.display = 'block';

    // 2. Render produk unggulan di halaman Beranda
    const featuredProducts = productsData.filter(p => p.isFeatured);
    renderProducts(unggulanListContainer, featuredProducts);
    
    // 3. Tambahkan event listener untuk filter dan pencarian
    const searchInput = document.getElementById('search-input');
    const categoryFilter = document.getElementById('category-filter');
    if(searchInput) searchInput.addEventListener('input', applyFiltersAndRender);
    if(categoryFilter) categoryFilter.addEventListener('change', applyFiltersAndRender);
    
    // 4. Inisialisasi tampilan default profil
    renderProfileDefault();

    // 5. Menghubungkan tombol Checkout di modal Keranjang
    const checkoutButtonInCart = document.querySelector('#cart-modal .checkout-button');
    if (checkoutButtonInCart) {
        checkoutButtonInCart.onclick = openCheckoutPage;
    }

    // 6. Menghubungkan link navigasi di Profil Pengguna
    document.querySelectorAll('.profile-menu .profile-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Hapus kelas 'active' dari semua link di menu profil
            document.querySelectorAll('.profile-menu .profile-link').forEach(l => l.classList.remove('active'));
            // Tambahkan kelas 'active' ke link yang diklik
            e.currentTarget.classList.add('active');
            
            const text = e.currentTarget.textContent.trim();
            
            if (text === 'Daftar Pesanan') {
                viewOrderList(e);
            } else if (text === 'Edit Data Diri') {
                editProfile(e);
            } else if (text === 'Ganti Password') {
                changePassword(e);
            }
        });
    });
    
    document.querySelector('.logout-button').addEventListener('click', () => {
        alert('Anda telah keluar dari akun. Sampai jumpa!');
    });
    
    // 7. Tutup modal ketika mengklik di luar modal
    window.addEventListener('click', (event) => {
        if (event.target === cartModal) {
            closeCartModal();
        }
        if (event.target === checkoutModal) {
            closeCheckoutModal();
        }
    });
});

// Expose functions to global scope for HTML event handlers (onclick)
window.openTab = openTab;
window.changeQuantity = changeQuantity;
window.removeItem = removeItem;
window.openCartModal = openCartModal;
window.closeCartModal = closeCartModal;
window.openCheckoutPage = openCheckoutPage;
window.closeCheckoutModal = closeCheckoutModal;
window.editProfile = editProfile; 
window.viewOrderList = viewOrderList; 
window.changePassword = changePassword;
 