// ../js/common.js

document.addEventListener('DOMContentLoaded', () => {
    // Menu dropdown
    const hasSubmenus = document.querySelectorAll('.has-submenu');
    hasSubmenus.forEach(item => {
        item.addEventListener('mouseover', () => {
            item.querySelector('.submenu').style.display = 'block';
        });
        item.addEventListener('mouseout', () => {
            item.querySelector('.submenu').style.display = 'none';
        });
    });

    // Search box (demo: alert query)
    const searchButton = document.querySelector('.search-box button') || document.querySelector('.top-bar button');
    if (searchButton) {
        searchButton.addEventListener('click', () => {
            const query = document.querySelector('input[placeholder="Tìm kiếm"]').value;
            alert(`Tìm kiếm: ${query}`);
            // Có thể redirect hoặc AJAX nếu có backend
        });
    }
});