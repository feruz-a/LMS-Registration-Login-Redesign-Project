window.onload = function () {
    const savedName = localStorage.getItem('userName');
    if (savedName) {
        // Update user name in sidebar
        const sidebarName = document.getElementById('userName');
        if (sidebarName) sidebarName.textContent = savedName;

        // Update welcome heading
        const welcomeHeading = document.getElementById('welcomeHeading');
        if (welcomeHeading) welcomeHeading.textContent = `Hi ${savedName},`;

        // Update avatar initials
        const avatar = document.getElementById('userAvatar');
        if (avatar) {
            const names = savedName.split(' ');
            let initials = '';
            if (names.length >= 2) {
                initials = names[0][0].toUpperCase() + names[1][0].toUpperCase();
            } else if (names.length === 1) {
                initials = names[0][0].toUpperCase() + (names[0][1] ? names[0][1].toUpperCase() : '');
            }
            if (initials) avatar.textContent = initials;
        }
    }
}
