// get all elements we need
let usernamefield = document.getElementById('username');
let signupform = document.getElementById('formsignup');
let passwordfield = document.getElementById('pass');

document.addEventListener('DOMContentLoaded', function(){
    // focus on first input field
    let firstinput = document.querySelector('input');
    if(firstinput) {
        firstinput.focus();
    }
});


if(usernamefield){
    usernamefield.addEventListener('input', function(){
        // only allow letters, numbers, dot and underscore
        this.value = this.value.replace(/[^a-za-z0-9._]/g, '');
    });
}

if(signupform){
    signupform.addEventListener('submit', function(e){
        if(passwordfield.value.length < 6){
            e.preventDefault();
            alert('password must be at least 6 characters');
        }
    });
}