console.log('login-btn');

document.getElementById("login-btn").addEventListener("click", function () {
    // console.log('Button cnfirm');

    // 1- get the Number
    const numberInput = document.getElementById("input-number");
    const contactNumber = numberInput.value;
    console.log(contactNumber);

    //2- get the Pin
    const pinInput = document.getElementById("input-pin");
    const pin = pinInput.value;
    console.log(pin);

    // 3-1::
    if (contactNumber === '01234567890' && pin === "1234") {
        alert("Login Succesfull");
        console.log("user okay");
        // window.location.replace("/home.html"); // this replace value forget before history
        window.location.assign("/home.html"); 
    }
    else{
        alert("Login Failed");

    }
});


/**
 * we are do this work some stage of throgh
 *  1. get the numbr
 *  2. get the pin
 *  3. Match the number & Pin with 01234567890, 1234
 *  3-1:::>> if mach > alert succes > go to homepage
 *  3-2:::>> of dont match > alert failed > return
 * 
 */