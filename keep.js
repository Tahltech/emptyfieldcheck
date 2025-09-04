if(firstNameField.value === ""){
    //add the ivalid clas to the first name
        firstNameField.classList.add('invalid');
        //unhide the error message
        firstNameError.classList.remove('hidden');

        //unhidding icons
        firstNameErrorIcon.classList.remove('hidden');
        
        firstNameError.innerText ="first name field cannot be empty";
    }
