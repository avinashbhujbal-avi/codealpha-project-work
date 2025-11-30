// get form and fields
let loginform = document.querySelector('.loginform');
let emailfield = document.querySelector('.inputfield[type="email"]');
let passfield = document.querySelector('.inputfield[type="password"]');

// when page loads
document.addEventListener('DOMContentLoaded', function(){
    // focus on email field
    if(emailfield) {
        emailfield.focus();
    }
});

// check form before submit
if(loginform){
    loginform.addEventListener('submit', function(e){
        if(passfield.value.length < 4){
            e.preventDefault();
            alert('password too short');
        }
    });
}