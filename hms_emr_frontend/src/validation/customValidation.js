export const isValidFullName = (value, error, key) => {
    value = value?.trim();
    if (!value) {
        error[key] = 'Please Enter Full Name';
    } else if (!/^[A-Za-z ]{3,50}$/.test(value)) {
        error[key] = 'Full Name should contain only alphabets and spaces (3-50 characters)';
    }
};

export const isValidEmail = (value, error, key) => {
    value = value?.trim();
    if (!value) {
        error[key] = 'Please Enter Email';
    } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(value)) {
        error[key] = 'Invalid Email Address';
    }
};

export const isValidPhoneNumber = (value, error, key) => {
    value = value?.trim();
    if (!value) {
        error[key] = 'Please Enter Phone Number';
    } else if (!/^\d{10}$/.test(value)) {
        error[key] = 'Phone Number must be exactly 10 digits';
    }
};

export const isValidGender = (value, error, key) => {
    value = value?.trim();
    if (!value) {
        error[key] = 'Please Select Gender';
    }
};

export const isValidAddress = (value, error, key) => {
    value = value?.trim();
    if (!value) {
        error[key] = 'Please Enter Address';
    }
};

export const isValidDOB = (value, error, key) => {
    if (!value) {
        error[key] = 'Please Enter Date of Birth';
    } else if (!/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}:\d{2}\.\d{3}Z)?$/.test(value)) {
        error[key] = 'Please Enter Valid DOB';
    }
};
