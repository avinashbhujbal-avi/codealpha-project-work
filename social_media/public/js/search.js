let searchtimeout;
let searchinput = document.getElementById('searchinput');

function searchusers(query) {
    clearTimeout(searchtimeout);
    searchtimeout = setTimeout(() => {
        if (query.trim().length > 0) {
            window.location.href = '/users/search?q=' + encodeURIComponent(query.trim());
        } else {
            window.location.href = '/users/search';
        }
    }, 500);
}

document.addEventListener('DOMContentLoaded', function() {
    searchinput.focus();
    if (searchinput.value) {
        searchinput.select();
    }
});

document.addEventListener('keydown', function(e) {
    if (e.key === '/' && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        searchinput.focus();
    }
});