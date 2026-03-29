document.addEventListener('DOMContentLoaded', () => {

    // 1. Mobile Menu Toggling
    const mobileToggles = document.querySelectorAll('[data-mobile-toggle]');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenu && mobileToggles.length > 0) {
        mobileToggles.forEach(toggle => {
            toggle.addEventListener('click', () => {
                const isOpen = !mobileMenu.classList.contains('hidden');
                
                if (isOpen) {
                    mobileMenu.classList.add('hidden');
                    // update icons in this toggle
                    const openIcon = toggle.querySelector('.mobile-icon-open');
                    const closeIcon = toggle.querySelector('.mobile-icon-close');
                    if(openIcon) { openIcon.classList.remove('hidden'); openIcon.classList.add('block'); }
                    if(closeIcon) { closeIcon.classList.remove('block'); closeIcon.classList.add('hidden'); }
                } else {
                    mobileMenu.classList.remove('hidden');
                    // update icons in this toggle
                    const openIcon = toggle.querySelector('.mobile-icon-open');
                    const closeIcon = toggle.querySelector('.mobile-icon-close');
                    if(openIcon) { openIcon.classList.remove('block'); openIcon.classList.add('hidden'); }
                    if(closeIcon) { closeIcon.classList.remove('hidden'); closeIcon.classList.add('block'); }
                }
            });
        });
    }

    // 2. Shop Filter Toggling
    const filterToggle = document.querySelector('[data-filter-toggle]');
    const sidebarFilters = document.getElementById('sidebar-filters');
    if (filterToggle && sidebarFilters) {
        filterToggle.addEventListener('click', () => {
            if (sidebarFilters.classList.contains('hidden')) {
                sidebarFilters.classList.remove('hidden');
                sidebarFilters.classList.add('block');
            } else {
                sidebarFilters.classList.add('hidden');
                sidebarFilters.classList.remove('block');
            }
        });
    }

    // 3. Checkout Actions
    const paymentCard = document.getElementById('radio-card');
    const paymentPaypal = document.getElementById('radio-paypal');
    const labelCard = document.getElementById('label-card');
    const labelPaypal = document.getElementById('label-paypal');
    const formCard = document.getElementById('form-card');
    const formPaypal = document.getElementById('form-paypal');

    const updatePaymentUI = () => {
        if (!paymentCard || !paymentPaypal) return;
        
        const activeClasses = ['border-zinc-900', 'bg-zinc-100'];
        const inactiveClasses = ['border-slate-200', 'hover:bg-slate-50'];

        if (paymentCard.checked) {
            labelCard.classList.remove(...inactiveClasses);
            labelCard.classList.add(...activeClasses);
            labelPaypal.classList.remove(...activeClasses);
            labelPaypal.classList.add(...inactiveClasses);
            
            formCard.classList.remove('hidden');
            formPaypal.classList.add('hidden');
        } else {
            labelPaypal.classList.remove(...inactiveClasses);
            labelPaypal.classList.add(...activeClasses);
            labelCard.classList.remove(...activeClasses);
            labelCard.classList.add(...inactiveClasses);
            
            formPaypal.classList.remove('hidden');
            formCard.classList.add('hidden');
        }
    };

    if (paymentCard) paymentCard.addEventListener('change', updatePaymentUI);
    if (paymentPaypal) paymentPaypal.addEventListener('change', updatePaymentUI);

    // 4. Product Page Gallery
    const galleryThumbs = document.querySelectorAll('.gallery-thumb');
    const mainImage = document.getElementById('main-product-image');
    
    if (galleryThumbs.length > 0 && mainImage) {
        galleryThumbs.forEach(thumb => {
            thumb.addEventListener('click', function() {
                // Update main image
                const imgSrc = this.querySelector('img').src;
                mainImage.src = imgSrc;
                
                // Update styling
                galleryThumbs.forEach(t => {
                    t.classList.remove('border-zinc-900');
                    t.classList.add('border-transparent', 'opacity-60');
                });
                this.classList.remove('border-transparent', 'opacity-60');
                this.classList.add('border-zinc-900');
            });
        });
    }

    // 5. Product Page Size Selector
    const sizeBtns = document.querySelectorAll('.size-btn');
    if (sizeBtns.length > 0) {
        sizeBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                // Adjusting the classes manually rather than activeClasses variables
                // for simpler refactor. Using standard borders.
                sizeBtns.forEach(b => {
                    b.classList.remove('border-zinc-900', 'bg-zinc-900', 'text-white', 'shadow-md');
                    b.classList.add('border-slate-200', 'hover:border-zinc-700', 'text-slate-600');
                });
                
                this.classList.remove('border-slate-200', 'hover:border-zinc-700', 'text-slate-600');
                this.classList.add('border-zinc-900', 'bg-zinc-900', 'text-white', 'shadow-md');
            });
        });
    }

    // 6. Product Quantity
    const qtyMinus = document.getElementById('qty-minus');
    const qtyPlus = document.getElementById('qty-plus');
    const qtyInput = document.getElementById('qty-input');
    
    if (qtyMinus && qtyPlus && qtyInput) {
        qtyMinus.addEventListener('click', () => {
            let val = parseInt(qtyInput.value) || 1;
            if (val > 1) qtyInput.value = val - 1;
        });
        qtyPlus.addEventListener('click', () => {
            let val = parseInt(qtyInput.value) || 1;
            qtyInput.value = val + 1;
        });
    }

    // 7. Product Tabs
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    if (tabBtns.length > 0 && tabContents.length > 0) {
        tabBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const targetId = this.getAttribute('data-tab-target');
                
                // Update buttons
                const activeClasses = ['text-zinc-900', 'border-b-2', 'border-zinc-900'];
                const inactiveClasses = ['text-slate-500', 'hover:text-slate-700'];
                
                tabBtns.forEach(b => {
                    b.classList.remove(...activeClasses);
                    b.classList.add(...inactiveClasses);
                });
                
                this.classList.remove(...inactiveClasses);
                this.classList.add(...activeClasses);
                
                // Show content
                tabContents.forEach(content => {
                    content.classList.add('hidden');
                });
                document.getElementById('tab-' + targetId).classList.remove('hidden');
            });
        });
    }
    // 8. Account Tabs
    const accountBtns = document.querySelectorAll('.account-btn');
    const accountContents = document.querySelectorAll('.account-content');

    if (accountBtns.length > 0 && accountContents.length > 0) {
        accountBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const targetId = this.getAttribute('data-account-target');
                if (!targetId) return;

                // Update buttons styling
                const activeClasses = ['bg-zinc-900', 'text-white'];
                const inactiveClasses = ['text-zinc-600', 'hover:bg-zinc-50', 'hover:text-zinc-900'];

                accountBtns.forEach(b => {
                    b.classList.remove(...activeClasses);
                    b.classList.add(...inactiveClasses);
                });

                this.classList.remove(...inactiveClasses);
                this.classList.add(...activeClasses);

                // Show content
                accountContents.forEach(content => {
                    content.classList.add('hidden');
                    content.classList.remove('block');
                });
                
                const targetEl = document.getElementById('account-' + targetId);
                if(targetEl) {
                    targetEl.classList.remove('hidden');
                    targetEl.classList.add('block');
                }
            });
        });
    }
});
