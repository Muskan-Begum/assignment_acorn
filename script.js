document.addEventListener('DOMContentLoaded', () => {
    console.log('Dashboard loaded');

    // --- MOBILE SIDEBAR TOGGLE ---
    const toggleBtn = document.getElementById('menu-toggle');
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.getElementById('main-content');

    // Create and append overlay
    const overlay = document.createElement('div');
    overlay.className = 'sidebar-overlay';
    document.body.appendChild(overlay);

    function toggleMobileSidebar() {
        const isOpen = sidebar.classList.contains('open');
        
        if (isOpen) {
            sidebar.classList.remove('open');
            overlay.classList.remove('active');
        } else {
            sidebar.classList.add('open');
            overlay.classList.add('active');
        }

        // Icon switch
        if (sidebar.classList.contains('open')) {
            toggleBtn.innerHTML = '<svg class="icon" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';
        } else {
            toggleBtn.innerHTML = '<svg class="icon" viewBox="0 0 24 24"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
        }
    }

    if (toggleBtn) {
        toggleBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleMobileSidebar();
        });
        
        overlay.addEventListener('click', (e) => {
            e.stopPropagation();
            if (sidebar.classList.contains('open')) {
                toggleMobileSidebar();
            }
        });
    }

    // --- DESKTOP SIDEBAR COLLAPSE/EXPAND ---
    const desktopToggle = document.getElementById('sidebar-toggle');
    
    function toggleDesktopSidebar() {
        sidebar.classList.toggle('collapsed');
        mainContent.classList.toggle('sidebar-collapsed');
    }

    if (desktopToggle) {
        desktopToggle.addEventListener('click', toggleDesktopSidebar);
    }

    // --- SIDEBAR SUBMENU COLLAPSE/EXPAND ---
    const navItems = document.querySelectorAll('.nav-item');

    navItems.forEach(item => {
        const nextSibling = item.nextElementSibling;

        if (nextSibling && nextSibling.classList.contains('nav-tree-indicator')) {
            item.style.cursor = 'pointer';

            // Add visual indicator
            const badge = item.querySelector('.badge');
            if (badge) {
                badge.style.transition = 'transform 0.3s';
            }

            // Add expand/collapse arrow if not present
            if (!item.querySelector('.expand-arrow')) {
                const arrow = document.createElement('span');
                arrow.className = 'expand-arrow';
                arrow.innerHTML = '▼';
                arrow.style.marginLeft = 'auto';
                arrow.style.fontSize = '10px';
                arrow.style.transition = 'transform 0.3s';
                item.appendChild(arrow);
            }

            item.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();

                const isCollapsed = nextSibling.classList.contains('collapsed');
                const arrow = item.querySelector('.expand-arrow');

                if (isCollapsed) {
                    nextSibling.classList.remove('collapsed');
                    item.classList.remove('collapsed-parent');
                    if (badge) badge.style.transform = 'rotate(0deg)';
                    if (arrow) arrow.style.transform = 'rotate(0deg)';
                } else {
                    nextSibling.classList.add('collapsed');
                    item.classList.add('collapsed-parent');
                    if (badge) badge.style.transform = 'rotate(180deg)';
                    if (arrow) arrow.style.transform = 'rotate(-90deg)';
                }
            });
        }
    });

    // --- ACTIVE STATE MANAGEMENT ---
    const allNavItems = document.querySelectorAll('.nav-item, .nav-subitem');
    allNavItems.forEach(item => {
        item.addEventListener('click', (e) => {
            if (!item.nextElementSibling || !item.nextElementSibling.classList.contains('nav-tree-indicator')) {
                allNavItems.forEach(n => n.classList.remove('active'));
                item.classList.add('active');

                // On mobile, close sidebar when a link is clicked
                if (window.innerWidth <= 768) {
                    toggleMobileSidebar();
                }
            }
        });
    });

    // --- RESPONSIVE BEHAVIOR ---
    function handleResize() {
        if (window.innerWidth > 768) {
            // Desktop mode
            sidebar.classList.remove('open');
            overlay.classList.remove('active');
        }
    }

    window.addEventListener('resize', handleResize);

    // Toggle switch interaction (Timeframe)
    const timeToggle = document.getElementById('timeframe-toggle');
    if (timeToggle) {
        timeToggle.addEventListener('change', (e) => {
            console.log('Timeframe toggled:', e.target.checked);
        });
    }
});
