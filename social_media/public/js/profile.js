// when page loads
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

// follow or unfollow user
async function followuser(userid) {
    try {
        let response = await fetch('/users/' + userid + '/follow', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
        });

        let data = await response.json();

        if (!data.success) {
            alert(data.error || 'Failed to follow user');
            return;
        }

        let followbtn = document.getElementById('followbtn');
        let followerscount = document.getElementById('followerscount');

        // update followers count
        followerscount.textContent = data.followers;

        // update button text and style
        if (data.isFollowing) {
            followbtn.textContent = 'Following';
            followbtn.classList.add('following');
        } else {
            followbtn.textContent = 'Follow';
            followbtn.classList.remove('following');
        }
    } catch (error) {
        console.log('Error following user:', error);
        alert('Failed to follow user');
    }
}

// view post
function viewpost(postid) {
    alert('Post details would open here. Post ID: ' + postid);
}