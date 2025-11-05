$(function () {
    function clearErrors() {
        $('.error-message').removeClass('show').text('');
        $('input').removeClass('error');
        $('#successMessage').removeClass('show');
    }

    function showError(fieldId, message) {
        $('#' + fieldId).addClass('error');
        $('#' + fieldId + '-error').text(message).addClass('show');
    }

    function validateFirstName(value) {
        if (value === '') {
            showError('firstName', 'Họ là bắt buộc');
            return false;
        }

        if (value[0] !== value[0].toUpperCase()) {
            showError('firstName', 'Họ phải bắt đầu bằng ký tự in hoa');
            return false;
        }

        return true;
    }

    function validateLastName(value) {
        if (value === '') {
            showError('lastName', 'Tên là bắt buộc');
            return false;
        }

        if (value[0] !== value[0].toUpperCase()) {
            showError('lastName', 'Tên phải bắt đầu bằng ký tự in hoa');
            return false;
        }

        return true;
    }

    function validateEmail(value) {
        if (value === '') {
            showError('email', 'Email là bắt buộc');
            return false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            showError('email', 'Email phải đúng định dạng');
            return false;
        }

        return true;
    }

    function validateConfirmEmail(email, confirmEmail) {
        if (confirmEmail === '') {
            showError('confirmEmail', 'Nhập lại email là bắt buộc');
            return false;
        }

        if (email !== confirmEmail) {
            showError('confirmEmail', 'Nhập lại email phải trùng khớp với email đã nhập');
            return false;
        }

        return true;
    }

    function validatePassword(value) {
        if (value === '') {
            showError('password', 'Mật khẩu là bắt buộc');
            return false;
        }

        if (value.length < 6) {
            showError('password', 'Mật khẩu phải có ít nhất 6 ký tự');
            return false;
        }

        if (!/[a-zA-Z]/.test(value)) {
            showError('password', 'Mật khẩu phải có ký tự chữ');
            return false;
        }

        if (!/\d/.test(value)) {
            showError('password', 'Mật khẩu phải có ký tự số');
            return false;
        }

        return true;
    }

    function validateBirthYear(value) {
        if (value === '') {
            showError('birthYear', 'Năm sinh là bắt buộc');
            return false;
        }

        const year = parseInt(value, 10);
        const currentYear = new Date().getFullYear();

        if (Number.isNaN(year)) {
            showError('birthYear', 'Năm sinh phải là số');
            return false;
        }

        if (year >= 2002) {
            showError('birthYear', 'Năm sinh phải < 2002');
            return false;
        }

        if (year < 1900 || year > currentYear) {
            showError('birthYear', 'Năm sinh không hợp lý');
            return false;
        }

        return true;
    }

    $('#registerForm').on('submit', function (e) {
        e.preventDefault();
        clearErrors();

        const firstName = $('#firstName').val().trim();
        const lastName = $('#lastName').val().trim();
        const email = $('#email').val().trim();
        const confirmEmail = $('#confirmEmail').val().trim();
        const password = $('#password').val();
        const birthYear = $('#birthYear').val();

        let isValid = true;

        if (!validateFirstName(firstName)) isValid = false;
        if (!validateLastName(lastName)) isValid = false;
        if (!validateEmail(email)) isValid = false;
        if (!validateConfirmEmail(email, confirmEmail)) isValid = false;
        if (!validatePassword(password)) isValid = false;
        if (!validateBirthYear(birthYear)) isValid = false;

        if (isValid) {
            $('#successMessage').addClass('show');

            const userData = {
                firstName: firstName,
                lastName: lastName,
                email: email,
                birthYear: birthYear
            };
            localStorage.setItem('fbUserData', JSON.stringify(userData));

            setTimeout(function () {
                $('#registerForm')[0].reset();
                $('#successMessage').removeClass('show');
            }, 3000);
        }
    });

    $('input').on('input', function () {
        const fieldId = $(this).attr('id');
        $(this).removeClass('error');
        $('#' + fieldId + '-error').removeClass('show');
    });
});
