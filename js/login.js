// console.log('button clicking file addeded');


// step 1
document.getElementById('button-login')
    // step 2
    .addEventListener('click', function (event) {
        event.preventDefault();
        console.log('Login button clicked')

        // step3
        const phoneNumber = document.getElementById('phone-number').value;
        
        console.log(phoneNumber);
    })