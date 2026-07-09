/* ==========================
   Current Date & Time
========================== */

function updateDateTime(){

    let now = new Date();

    let options = {
        weekday:'long',
        year:'numeric',
        month:'long',
        day:'numeric',
        hour:'2-digit',
        minute:'2-digit',
        second:'2-digit'
    };

    let dateTime = now.toLocaleString('en-US', options);

    let display = document.getElementById("datetime");

    if(display){
        display.innerHTML = dateTime;
    }
}

setInterval(updateDateTime,1000);

/* ==========================
   Reservation Popup
========================== */

document.addEventListener("DOMContentLoaded", function(){

    let reservationForm =
    document.getElementById("reservationForm");

    if(reservationForm){

        reservationForm.addEventListener(
            "submit",
            function(e){

                e.preventDefault();

                alert(
                    "Reservation Successful!\nThank you for booking a table."
                );

                reservationForm.reset();
            }
        );
    }

});

/* ==========================
   Signup Success Message
========================== */

document.addEventListener("DOMContentLoaded", function(){

    let signupForm =
    document.getElementById("signupForm");

    if(signupForm){

        signupForm.addEventListener(
            "submit",
            function(e){

                e.preventDefault();

                alert(
                    "Registration Completed Successfully!"
                );

                signupForm.reset();
            }
        );
    }

});

/* ==========================
   Login Success Message
========================== */

document.addEventListener("DOMContentLoaded", function(){

    let loginForm =
    document.getElementById("loginForm");

    if(loginForm){

        loginForm.addEventListener(
            "submit",
            function(e){

                e.preventDefault();

                alert("Login Successful!");

            }
        );
    }

});