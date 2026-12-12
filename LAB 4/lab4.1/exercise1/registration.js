var user = {
    name: "",
    email: "",
    password: "",
    confirmPassword: "",


    validateName: function () {
        if (this.name.trim()=="") {
            return "Please enter your name!";
        }
         return "";
    },

    validateEmail: function () {
        var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!pattern.test(this.email)) {
            return "Your email is incorrect!";
        }
        return "";
    },

    validatePassword:  function () {
        if(this.password.length < 8) {
            return "Your password must be atleast 8 characters";
        }
        return "";
    },

    validateConfirmPassword: function () {
        if(this.confirmPassword !== this.password) {
            return "Password does not match";
        }
        return "";
    }
};

var form = document.getElementById("registrationForm");

form.addEventListener("submit", function (event) {

    user.name = document.getElementById("name").value;
    user.email = document.getElementById("email").value;
    user.password = document.getElementById("password").value;
    user.confirmPassword = document.getElementById("confirmPassword").value;

    var errors = [];
    var results = [
        user.validateName(),
        user.validateEmail(),
        user.validatePassword(),
        user.validateConfirmPassword()
    ];

    for (var i = 0; i < results.length; i++) {
        if (results[i] !=="") {
            errors.push(results[i]);
        }
    }

    if (errors.length > 0) {
        alert("Please fix the following:\n- " + errors.join("\n- "));
    } else {
        alert("Registration successfull!");
        form.submit();
    }
});


