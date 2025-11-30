let timeleft = 10;
let countdowntext = document.getElementById('countdowntext');

document.addEventListener('DOMContentLoaded', function() {
    let timer = setInterval(function() {
        timeleft--;
        countdowntext.textContent = 'Going home in ' + timeleft + ' seconds...';
        
        if (timeleft <= 0) {
            clearInterval(timer);
            window.location.href = '/';
        }
    }, 1000);
});