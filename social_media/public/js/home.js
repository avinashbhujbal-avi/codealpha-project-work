document.addEventListener('DOMContentLoaded', function() {
    // hide alert after some time
    let alert = document.getElementById('alertbox');
    if (alert) {
        setTimeout(() => {
            alert.style.opacity = '0';
            setTimeout(() => {
                if (alert.parentNode) {
                    alert.remove();
                }
            }, 500);
        }, 4000);
    }
});

// like post 
async function heartpost(postid, btn) {
    try {
        let result = await fetch('/posts/' + postid + '/like', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            }
        });

        let info = await result.json();

        if (info.success) {
            let heartelement = document.getElementById('hearts' + postid);
            heartelement.textContent = info.likes + ' likes';

            if (info.hasLiked) {
                btn.classList.add('hearted');
            } else {
                btn.classList.remove('hearted');
            }
        } else {
            alert(info.error || 'Could not heart post');
        }
    } catch (error) {
        console.log('Error:', error);
        alert('Failed to heart post');
    }
}

//post id 
async function sendreply(postid) {
    let box = document.getElementById('reply' + postid);
    let words = box.value.trim();

    if (!words) return;

    try {
        let result = await fetch('/posts/' + postid + '/comment', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ text: words })
        });

        let info = await result.json();

        if (info.success) {
            box.value = '';
            location.reload();
        } else {
            alert(info.error || 'Could not send reply');
        }
    } catch (error) {
        console.log('Error:', error);
        alert('Failed to send reply');
    }
}

// comment 
function opencomment(postid) {
    let box = document.getElementById('reply' + postid);
    box.focus();
}