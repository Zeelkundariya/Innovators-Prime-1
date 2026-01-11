// Session Management
document.addEventListener('DOMContentLoaded', () => {
    // Check for user object
    let user = null;
    try {
        user = JSON.parse(localStorage.getItem('learnsmart-user'));
    } catch (e) {
        console.error('Error parsing user data', e);
    }

    // Redirect if not logged in (skip for landing page)
    if (!user && !window.location.href.includes('landing.html')) {
        window.location.href = 'landing.html';
        return;
    }

    // Update UI elements if they exist
    // Update UI elements if they exist
    if (user) {
        // Try IDs first (for index.html specifics)
        const displayUserName = document.getElementById('displayUserName');
        const userAvatar = document.getElementById('userAvatar');
        const welcomeMessage = document.getElementById('welcomeMessage');

        if (displayUserName) displayUserName.textContent = user.name;
        if (userAvatar) userAvatar.textContent = user.avatar || user.name.substring(0, 2).toUpperCase();
        if (welcomeMessage) welcomeMessage.textContent = `Welcome back, ${user.name}`;

        // Try Classes (for other pages like assignments.html, resources.html)
        const userNameElements = document.querySelectorAll('.user-name');
        const avatarElements = document.querySelectorAll('.avatar');

        userNameElements.forEach(el => {
            if (el.id !== 'displayUserName') el.textContent = user.name;
        });

        avatarElements.forEach(el => {
            if (el.id !== 'userAvatar') el.textContent = user.avatar || user.name.substring(0, 2).toUpperCase();
        });
    }
});
