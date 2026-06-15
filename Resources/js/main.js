/**
 * MobiWash Online Booking System - Core Module
 * Handles login validation and index dashboard sidebar toggling
 */

document.addEventListener('DOMContentLoaded', () => {
    // === DOM ELEMENT SELECTORS ===
    const loginForm = document.getElementById('login-form');
    const usernameInput = document.getElementById('uname');
    const passwordInput = document.getElementById('pwd');
    const errorModal = document.querySelector('.modal');
    
    // Index Page Elements
    const sidebar = document.querySelector('.nav-sidebar');
    const sidebarList = document.querySelector('.nav-sidebar ul');
    const sidebarToggleBtn = document.querySelector('.btn-toggle-nav');
    const sidebarLinks = document.querySelectorAll('.nav-sidebar ul li');

    // === MOCK AUTHENTICATION DATABASE ===
    const VALID_CREDENTIALS = {
        username: 'admin',
        password: 'password123'
    };

    // ==========================================
    // 1. INDEX NAVIGATION TOGGLE FUNCTIONALITY
    // ==========================================

    /**
     * Triggered by the inline onclick="toggleNav()" on your index menu button
     */
    window.toggleNav = function() {
        if (!sidebar) return;

        // Check if the sidebar is already expanded (defaulting to false if style isn't set)
        const isOpen = sidebar.style.width === '272px';

        if (isOpen) {
            // Collapse the sidebar to mini width
            sidebar.style.width = '50px';

            if (sidebarList) {
                sidebarList.style.visibility = 'hidden';
            }
            
            // Reset the toggle button rotation if applicable
            if (sidebarToggleBtn) {
                sidebarToggleBtn.style.transform = 'rotate(0deg)';
            }
            
            // Smoothly hide the navigation text and lists
            sidebarLinks.forEach(link => {
                link.style.opacity = '0';
                link.style.visibility = 'hidden';
                link.style.transition = 'opacity 0.2s ease, visibility 0.2s';
            });
        } else {
            // Expand the sidebar to full width
            sidebar.style.width = '272px';

            if (sidebarList) {
                sidebarList.style.visibility = 'visible';
            }
            
            // Rotate the toggle button 90 degrees as requested
            if (sidebarToggleBtn) {
                sidebarToggleBtn.style.transform = 'rotate(90deg)';
            }
            
            // Smoothly fade in the navigation text items
            sidebarLinks.forEach(link => {
                link.style.visibility = 'visible';
                link.style.opacity = '1';
                link.style.transition = 'opacity 0.3s ease 0.1s, visibility 0.3s';
            });
        }
    };

    // ==========================================
    // 2. LOGIN AUTHENTICATION & FORM VALIDATION
    // ==========================================

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
        });
    }
    
    window.validateLogin = function() {
        const enteredUsername = usernameInput?.value.trim();
        const enteredPassword = passwordInput?.value.trim();

        if (enteredUsername === VALID_CREDENTIALS.username && 
            enteredPassword === VALID_CREDENTIALS.password) {
            window.location.href = 'index.html';
        } else {
            showModal();
        }
    };

    function showModal() {
        if (errorModal) errorModal.style.display = 'block';
    }

    window.dismissModal = function() {
        if (errorModal) errorModal.style.display = 'none';
    };
});

