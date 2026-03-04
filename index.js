function toggleSecurity() {
    const log = document.getElementById('logContent');
    const status = document.getElementById('securityStatus');
    
    log.innerHTML = "Initializing security scan...";
    status.innerText = "Scanning...";
    status.style.color = "#e67e22";

    setTimeout(() => {
        log.innerHTML += "<br>> Protocols verified.";
        log.innerHTML += "<br>> Encryption layers active.";
        log.innerHTML += "<br>> System Secure.";
        status.innerText = "Protected";
        status.style.color = "#27ae60";
    }, 2000);
}

document.getElementById('logoutBtn').addEventListener('click', () => {
    alert("Confidential session closed. Redirecting to secure login.");
});