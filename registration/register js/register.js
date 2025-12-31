let registerForm = document.querySelector(".registerForm");

registerForm.onsubmit = (e) => {
    e.preventDefault();

    if(registerForm['inpFirstName'].value == "Kamol" && registerForm['inpLastName'].value == "Shaikhov" && registerForm['inpEmail'].value == "kamol@gmail.com" && registerForm['inpPassword'].value == "123456"){
        window.location.href = "http://127.0.0.1:5500/administration/admin.html"
    }
    else{
        alert("Fill the form correctly")
    }
}