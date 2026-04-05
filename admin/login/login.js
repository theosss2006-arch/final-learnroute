window.addEventListener('DOMContentLoaded', function () {
    if (window.AdminCommon.isAdminAuthenticated()) {
        window.location.href = '../dashboard/index.html';
        return;
    }

    const form = document.getElementById('adminLoginForm');
    const errorNode = document.getElementById('adminLoginError');
    const emailInput = document.getElementById('adminEmail');
    const passwordInput = document.getElementById('adminPassword');
    const togglePasswordBtn = document.getElementById('toggleAdminPassword');

    // Set up form submission
    form.addEventListener('submit', function (event) {
        event.preventDefault();
        errorNode.textContent = '';
        errorNode.classList.remove('show');

        const result = window.AdminCommon.loginAdmin(emailInput.value, passwordInput.value);
        if (!result.success) {
            errorNode.textContent = result.message;
            errorNode.classList.add('show');
            return;
        }

        window.location.href = '../dashboard/index.html';
    });

    // Set up password toggle
    if (togglePasswordBtn) {
        togglePasswordBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            passwordInput.setAttribute('type', type);
            const eyeIcon = this.querySelector('.eye-icon');
            if (eyeIcon) {
                eyeIcon.textContent = type === 'password' ? '👁' : '👁‍🗨';
            }
        });
    }
});
