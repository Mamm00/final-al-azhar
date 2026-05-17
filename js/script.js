/* ============================================
   Al Azhar Tex — External JavaScript
   Vercel-Ready Static Website with Admin Panel
   Pure vanilla JavaScript, no dependencies
   Data stored in localStorage (client-side only)
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

    // ═══════════════════════════════════════════
    //  GLOBAL STATE
    // ═══════════════════════════════════════════
    const STORAGE_KEY = 'alazhartex_products';
    const DEFAULT_PRODUCTS = [
        {
            id: 'prod_1',
            name: 'Pirlanta Collection',
            category: 'Classic',
            description: 'Premium Egyptian cotton blend with natural luster',
            image: 'images/collection-classic.jpg',
            price: 'Contact for pricing',
            createdAt: Date.now()
        },
        {
            id: 'prod_2',
            name: 'Armani Weave',
            category: 'Premium',
            description: 'High-tensile yarn with micron-level precision',
            image: 'images/collection-premium.jpg',
            price: 'Contact for pricing',
            createdAt: Date.now() - 1000
        },
        {
            id: 'prod_3',
            name: 'Chiffon Series',
            category: 'Specialty',
            description: 'Lightweight, sheer fabric for elegant garments',
            image: 'images/collection-specialty.jpg',
            price: 'Contact for pricing',
            createdAt: Date.now() - 2000
        }
    ];

    // ═══════════════════════════════════════════
    //  DATA MANAGEMENT (localStorage)
    // ═══════════════════════════════════════════

    function getProducts() {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) {
                return JSON.parse(stored);
            }
        } catch (e) {
            console.warn('localStorage unavailable, using defaults');
        }
        return [...DEFAULT_PRODUCTS];
    }

    function saveProducts(products) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
        } catch (e) {
            console.warn('localStorage save failed');
        }
    }

    function generateId() {
        return 'prod_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6);
    }

    // ═══════════════════════════════════════════
    //  UI HELPERS
    // ═══════════════════════════════════════════

    function showToast(message, type = 'success') {
        const container = document.getElementById('toastContainer');
        const toast = document.createElement('div');
        toast.className = 'toast ' + type;
        toast.innerHTML = '<span>' + (type === 'success' ? '✓' : type === 'error' ? '✕' : '⚠') + '</span> ' + message;
        container.appendChild(toast);

        setTimeout(() => {
            toast.classList.add('toast-out');
            setTimeout(() => toast.remove(), 400);
        }, 3000);
    }

    // ═══════════════════════════════════════════
    //  NAVBAR SCROLL
    // ═══════════════════════════════════════════

    const navbar = document.getElementById('navbar');
    const navLogo = document.getElementById('navLogo');

    function handleNavbarScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
            if (navLogo) navLogo.src = 'images/logo-nav-light.jpg';
        } else {
            navbar.classList.remove('scrolled');
            if (navLogo) navLogo.src = 'images/logo-nav-dark.jpg';
        }
    }

    window.addEventListener('scroll', handleNavbarScroll);
    handleNavbarScroll();

    // ═══════════════════════════════════════════
    //  MOBILE MENU
    // ═══════════════════════════════════════════

    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNav');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function () {
            mobileMenuBtn.classList.toggle('active');
            mobileNav.classList.toggle('active');
            document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
        });
    }

    window.closeMenu = function () {
        if (mobileMenuBtn) mobileMenuBtn.classList.remove('active');
        if (mobileNav) mobileNav.classList.remove('active');
        document.body.style.overflow = '';
    };

    // ═══════════════════════════════════════════
    //  SCROLL REVEAL
    // ═══════════════════════════════════════════

    const reveals = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    reveals.forEach(function (el) {
        revealObserver.observe(el);
    });

    // ═══════════════════════════════════════════
    //  HERO PARALLAX
    // ═══════════════════════════════════════════

    const heroBg = document.getElementById('heroBg');
    window.addEventListener('scroll', function () {
        const scrolled = window.pageYOffset;
        if (heroBg && scrolled < window.innerHeight) {
            heroBg.style.transform = 'scale(1.05) translateY(' + (scrolled * 0.4) + 'px)';
        }
    });

    // ═══════════════════════════════════════════
    //  SMOOTH SCROLL
    // ═══════════════════════════════════════════

    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
            }
        });
    });

    // ═══════════════════════════════════════════
    //  ADMIN PANEL
    // ═══════════════════════════════════════════

    const adminToggle = document.getElementById('adminToggle');
    const adminPanel = document.getElementById('adminPanel');
    const adminOverlay = document.getElementById('adminOverlay');
    const adminClose = document.getElementById('adminClose');

    function openAdmin() {
        adminPanel.classList.add('active');
        adminOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        renderProductList();
        updateExportArea();
    }

    function closeAdmin() {
        adminPanel.classList.remove('active');
        adminOverlay.classList.remove('active');
        document.body.style.overflow = '';
        resetForm();
    }

    if (adminToggle) adminToggle.addEventListener('click', openAdmin);
    if (adminClose) adminClose.addEventListener('click', closeAdmin);
    if (adminOverlay) adminOverlay.addEventListener('click', closeAdmin);

    // ─── Admin Tabs ───
    const adminTabs = document.querySelectorAll('.admin-tab');
    const adminSections = document.querySelectorAll('.admin-section');

    adminTabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
            const target = this.dataset.tab;
            adminTabs.forEach(function (t) { t.classList.remove('active'); });
            adminSections.forEach(function (s) { s.classList.remove('active'); });
            this.classList.add('active');
            document.getElementById(target).classList.add('active');
        });
    });

    // ═══════════════════════════════════════════
    //  PRODUCT FORM (Add / Edit)
    // ═══════════════════════════════════════════

    const productForm = document.getElementById('productForm');
    const formTitle = document.getElementById('formTitle');
    const submitBtn = document.getElementById('submitBtn');
    const cancelEditBtn = document.getElementById('cancelEdit');
    const imageInput = document.getElementById('productImage');
    const imagePreview = document.getElementById('imagePreview');
    const imageUrlInput = document.getElementById('imageUrl');
    let editingId = null;

    // Image preview from file upload
    if (imageInput) {
        imageInput.addEventListener('change', function (e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function (event) {
                    imagePreview.innerHTML = '<img src="' + event.target.result + '" alt="Preview">';
                    imagePreview.classList.add('has-image');
                    imageUrlInput.value = event.target.result;
                };
                reader.readAsDataURL(file);
            }
        });
    }

    // Image preview from URL
    if (imageUrlInput) {
        imageUrlInput.addEventListener('input', function () {
            const url = this.value.trim();
            if (url) {
                imagePreview.innerHTML = '<img src="' + url + '" alt="Preview" onerror="this.parentElement.innerHTML='<span>Invalid image URL</span>';this.parentElement.classList.remove('has-image')">';
                imagePreview.classList.add('has-image');
            } else {
                imagePreview.innerHTML = '<span>Image preview will appear here</span>';
                imagePreview.classList.remove('has-image');
            }
        });
    }

    function resetForm() {
        productForm.reset();
        imagePreview.innerHTML = '<span>Image preview will appear here</span>';
        imagePreview.classList.remove('has-image');
        editingId = null;
        formTitle.textContent = 'Add New Product';
        submitBtn.innerHTML = '<span>+</span> Add Product';
        submitBtn.className = 'btn btn-success';
        cancelEditBtn.classList.add('hidden');
    }

    if (cancelEditBtn) {
        cancelEditBtn.addEventListener('click', resetForm);
    }

    if (productForm) {
        productForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const name = document.getElementById('productName').value.trim();
            const category = document.getElementById('productCategory').value;
            const description = document.getElementById('productDesc').value.trim();
            const image = document.getElementById('imageUrl').value.trim() || 'images/collection-classic.jpg';
            const price = document.getElementById('productPrice').value.trim() || 'Contact for pricing';

            if (!name) {
                showToast('Product name is required', 'error');
                return;
            }

            const products = getProducts();

            if (editingId) {
                // Edit existing
                const index = products.findIndex(function (p) { return p.id === editingId; });
                if (index !== -1) {
                    products[index] = {
                        ...products[index],
                        name: name,
                        category: category,
                        description: description,
                        image: image,
                        price: price,
                        updatedAt: Date.now()
                    };
                    showToast('Product updated successfully');
                }
            } else {
                // Add new
                products.push({
                    id: generateId(),
                    name: name,
                    category: category,
                    description: description,
                    image: image,
                    price: price,
                    createdAt: Date.now()
                });
                showToast('Product added successfully');
            }

            saveProducts(products);
            renderProductList();
            updateExportArea();
            resetForm();

            // Switch to list tab
            adminTabs.forEach(function (t) { t.classList.remove('active'); });
            adminSections.forEach(function (s) { s.classList.remove('active'); });
            document.querySelector('[data-tab="listSection"]').classList.add('active');
            document.getElementById('listSection').classList.add('active');
        });
    }

    // ═══════════════════════════════════════════
    //  PRODUCT LIST (Read / Delete / Edit)
    // ═══════════════════════════════════════════

    function renderProductList() {
        const listContainer = document.getElementById('productList');
        const products = getProducts();

        if (products.length === 0) {
            listContainer.innerHTML = '<div class="empty-state"><div class="icon">&#128230;</div><p>No products yet. Add your first product in the "Add Product" tab.</p></div>';
            return;
        }

        listContainer.innerHTML = products.map(function (product) {
            return '<div class="product-item" data-id="' + product.id + '">' +
                '<img src="' + product.image + '" alt="' + product.name + '" class="product-thumb" onerror="this.src='images/collection-classic.jpg'">' +
                '<div class="product-info">' +
                    '<h4>' + escapeHtml(product.name) + '</h4>' +
                    '<p>' + escapeHtml(product.category) + ' — ' + escapeHtml(product.description.substring(0, 50)) + (product.description.length > 50 ? '...' : '') + '</p>' +
                '</div>' +
                '<div class="product-actions">' +
                    '<button class="btn-edit" onclick="editProduct('' + product.id + '')" title="Edit">&#9998;</button>' +
                    '<button class="btn-delete" onclick="deleteProduct('' + product.id + '')" title="Delete">&#128465;</button>' +
                '</div>' +
            '</div>';
        }).join('');
    }

    window.deleteProduct = function (id) {
        if (!confirm('Are you sure you want to delete this product?')) return;

        let products = getProducts();
        products = products.filter(function (p) { return p.id !== id; });
        saveProducts(products);
        renderProductList();
        updateExportArea();
        showToast('Product deleted');
    };

    window.editProduct = function (id) {
        const products = getProducts();
        const product = products.find(function (p) { return p.id === id; });
        if (!product) return;

        editingId = id;
        document.getElementById('productName').value = product.name;
        document.getElementById('productCategory').value = product.category;
        document.getElementById('productDesc').value = product.description;
        document.getElementById('imageUrl').value = product.image;
        document.getElementById('productPrice').value = product.price;

        imagePreview.innerHTML = '<img src="' + product.image + '" alt="Preview" onerror="this.parentElement.innerHTML='<span>Invalid image URL</span>';this.parentElement.classList.remove('has-image')">';
        imagePreview.classList.add('has-image');

        formTitle.textContent = 'Edit Product';
        submitBtn.innerHTML = '<span>&#9998;</span> Update Product';
        submitBtn.className = 'btn btn-primary';
        cancelEditBtn.classList.remove('hidden');

        // Switch to add tab
        adminTabs.forEach(function (t) { t.classList.remove('active'); });
        adminSections.forEach(function (s) { s.classList.remove('active'); });
        document.querySelector('[data-tab="addSection"]').classList.add('active');
        document.getElementById('addSection').classList.add('active');
    };

    // ═══════════════════════════════════════════
    //  EXPORT / IMPORT
    // ═══════════════════════════════════════════

    function updateExportArea() {
        const exportArea = document.getElementById('exportArea');
        if (exportArea) {
            exportArea.value = JSON.stringify(getProducts(), null, 2);
        }
    }

    const importBtn = document.getElementById('importBtn');
    if (importBtn) {
        importBtn.addEventListener('click', function () {
            const exportArea = document.getElementById('exportArea');
            try {
                const data = JSON.parse(exportArea.value);
                if (Array.isArray(data)) {
                    saveProducts(data);
                    renderProductList();
                    updateExportArea();
                    showToast('Data imported successfully');
                } else {
                    showToast('Invalid data format', 'error');
                }
            } catch (e) {
                showToast('Invalid JSON format', 'error');
            }
        });
    }

    const clearAllBtn = document.getElementById('clearAllBtn');
    if (clearAllBtn) {
        clearAllBtn.addEventListener('click', function () {
            if (!confirm('WARNING: This will delete ALL products. Are you sure?')) return;
            saveProducts([]);
            renderProductList();
            updateExportArea();
            showToast('All products cleared');
        });
    }

    // ═══════════════════════════════════════════
    //  RENDER PRODUCTS ON HOMEPAGE
    // ═══════════════════════════════════════════

    function renderHomepageProducts() {
        const grid = document.getElementById('dynamicCollectionsGrid');
        if (!grid) return;

        const products = getProducts();
        if (products.length === 0) {
            grid.innerHTML = '<div class="text-center" style="grid-column: 1/-1; padding: 40px; color: var(--text-muted);">' +
                '<p>No products added yet. Use the admin panel (bottom-right button) to add products.</p></div>';
            return;
        }

        grid.innerHTML = products.map(function (product) {
            return '<article class="collection-card reveal">' +
                '<img src="' + product.image + '" alt="' + escapeHtml(product.name) + '" class="collection-img" loading="lazy" onerror="this.src='images/collection-classic.jpg'">' +
                '<div class="collection-overlay">' +
                    '<h3>' + escapeHtml(product.name) + '</h3>' +
                    '<span>' + escapeHtml(product.category) + ' — ' + escapeHtml(product.price) + '</span>' +
                '</div>' +
            '</article>';
        }).join('');
    }

    // ═══════════════════════════════════════════
    //  UTILITY: HTML ESCAPE
    // ═══════════════════════════════════════════

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // ═══════════════════════════════════════════
    //  INITIALIZATION
    // ═══════════════════════════════════════════

    renderHomepageProducts();
    renderProductList();
    updateExportArea();

    // Console welcome
    console.log('%c Al Azhar Tex ', 'background: #1a2744; color: #c9a96e; font-size: 16px; font-weight: bold; padding: 8px 16px; border-radius: 8px;');
    console.log('%c Admin Panel: Click the bottom-right button to manage products ', 'color: #6b6b6b; font-size: 12px;');
    console.log('%c Data stored in localStorage (client-side only) ', 'color: #9a9a9a; font-size: 11px;');

});
