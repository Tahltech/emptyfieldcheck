const form = document.querySelector("#signupform");


// console.log(form);

//listen to the submit event on the form

form.addEventListener('submit', function(event){

    event.preventDefault(); //prevents the form from submitting
    //get input field
    // const firstNameField = document.querySelector("#firstName");
    // const firstNameError = document.querySelector("#firstNameError");
    // const firstNameErrorIcon = document.querySelector("#firstNameError + .error-icon");

    const fields = [
        {
            name:"firstName",
            field:document.querySelector("#firstName"),
            error_area:document.querySelector("#firstNameError"),
            error_icon:document.querySelector("#firstNameError + .error-icon")
        },
         {
            name:"lastName",
            field:document.querySelector("#lastName"),
            error_area:document.querySelector("#lastNameError"),
            error_icon:document.querySelector("#lastNameError + .error-icon")
        },
         {
            name:"email",
            field:document.querySelector("#email"),
            error_area:document.querySelector("#emailError"),
            error_icon:document.querySelector("#emailError + .error-icon")
        },

         {
            name:"password",
            field:document.querySelector("#password"),
            error_area:document.querySelector("#passwordError"),
            error_icon:document.querySelector("#passwordError + .error-icon")
        }
    ];

    fields.forEach(function(input){
        if(input["field"].value === ""){
            input["field"].classList.add('invalid');

            input["error_area"].classList.remove('hidden');

            input["error_icon"].classList.remove('hidden');

            if(input["name"] ==="firstName"){
                input["error_area"].innerText = "Firstname cannot be empty";
            }
            if(input["name"] ==="lastName"){
                input["error_area"].innerText = "Lastname cannot be empty";
            }
            if(input["name"] ==="email"){
                input["error_area"].innerText = "Email cannot be empty";
            }
            if(input["name"] ==="password"){
                input["error_area"].innerText = "password cannot be empty";
            }
        }
        else{
            input["field"].classList.remove('invalid');
            input["error_area"].classList.add('hidden');
            input["error_icon"].classList.add('hidden');
        }
    });

    
});