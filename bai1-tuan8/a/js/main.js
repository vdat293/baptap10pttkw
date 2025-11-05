$(function () {
    function clearErrors() {
        $('.error-message').text('');
        $('input').removeClass('error-input');
    }

    function showError(fieldId, message) {
        $('#' + fieldId + '-error').text(message);
        $('#' + fieldId).addClass('error-input');
    }

    function validateUsername(username) {
        if (username === '') {
            showError('username', '* bắt buộc');
            return false;
        }

        if (!/^[a-zA-Z]/.test(username)) {
            showError('username', 'Tên đăng nhập phải bắt đầu bằng chữ cái');
            return false;
        }

        if (/\d/.test(username)) {
            showError('username', 'Tên đăng nhập không được chứa số');
            return false;
        }

        if (!/^[a-zA-Z]+$/.test(username)) {
            showError('username', 'Tên đăng nhập không được chứa ký tự đặc biệt');
            return false;
        }

        if (/\s/.test(username)) {
            showError('username', 'Tên đăng nhập không được chứa khoảng trắng');
            return false;
        }

        return true;
    }

    function validatePassword(password) {
        if (password === '') {
            showError('password', '* bắt buộc');
            return false;
        }

        if (password.length < 8) {
            showError('password', 'Mật khẩu phải có ít nhất 8 ký tự');
            return false;
        }

        if (!/\d/.test(password)) {
            showError('password', 'Mật khẩu phải có ít nhất 1 chữ số');
            return false;
        }

        if (!/[A-Z]/.test(password)) {
            showError('password', 'Mật khẩu phải có ít nhất 1 chữ in hoa');
            return false;
        }

        if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
            showError('password', 'Mật khẩu phải có ít nhất 1 ký tự đặc biệt');
            return false;
        }

        return true;
    }

    function validateConfirmPassword(password, confirmPassword) {
        if (confirmPassword === '') {
            showError('confirm-password', '* bắt buộc');
            return false;
        }

        if (password !== confirmPassword) {
            showError('confirm-password', 'Mật khẩu nhập lại không khớp');
            return false;
        }

        return true;
    }

    function validateFullname(fullname) {
        if (fullname === '') {
            showError('fullname', '* bắt buộc');
            return false;
        }

        const nameParts = fullname.trim().split(/\s+/);

        if (nameParts.length < 2) {
            showError('fullname', 'Phải có ít nhất Họ và Tên');
            return false;
        }

        for (const part of nameParts) {
            if (part.length === 0) {
                continue;
            }
            if (part[0] !== part[0].toUpperCase() || part[0] === part[0].toLowerCase()) {
                showError('fullname', 'Ký tự đầu của mỗi từ phải viết hoa');
                return false;
            }
        }

        return true;
    }

    function validateBirthdate(birthdate) {
        if (birthdate === '') {
            showError('birthdate', '* bắt buộc');
            return false;
        }

        const today = new Date();
        const birth = new Date(birthdate);
        let age = today.getFullYear() - birth.getFullYear();
        const monthDiff = today.getMonth() - birth.getMonth();

        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
            age--;
        }

        if (age < 16) {
            showError('birthdate', 'Phải trên 16 tuổi');
            return false;
        }

        return true;
    }

    function validateAddress(address) {
        if (address.trim() !== '' && address.trim().length < 1) {
            showError('address', 'Địa chỉ không được để trống');
            return false;
        }
        return true;
    }

    function validatePhone(phone) {
        if (phone === '') {
            showError('phone', '* bắt buộc');
            return false;
        }

        if (!/^\d+$/.test(phone)) {
            showError('phone', 'Điện thoại phải là số');
            return false;
        }

        if (phone.length !== 10) {
            showError('phone', 'Số điện thoại phải có 10 chữ số');
            return false;
        }

        const validPrefixes = ['09', '03', '07', '06', '05', '04'];
        const prefix = phone.substring(0, 2);

        if (!validPrefixes.includes(prefix)) {
            showError('phone', 'Số điện thoại phải bắt đầu bằng 09, 03, 07, 06, 05, 04');
            return false;
        }

        return true;
    }

    function validateEmail(email) {
        if (email === '') {
            showError('email', '* bắt buộc');
            return false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            showError('email', 'Nhập đúng định dạng email');
            return false;
        }

        return true;
    }

    $('#registerForm').on('submit', function (e) {
        e.preventDefault();
        clearErrors();

        const username = $('#username').val().trim();
        const password = $('#password').val();
        const confirmPassword = $('#confirm-password').val();
        const fullname = $('#fullname').val().trim();
        const birthdate = $('#birthdate').val();
        const address = $('#address').val().trim();
        const phone = $('#phone').val().trim();
        const email = $('#email').val().trim();
        const gender = $('input[name="gender"]:checked').val();

        let isValid = true;

        if (!validateUsername(username)) isValid = false;
        if (!validatePassword(password)) isValid = false;
        if (!validateConfirmPassword(password, confirmPassword)) isValid = false;
        if (!validateFullname(fullname)) isValid = false;
        if (!validateBirthdate(birthdate)) isValid = false;
        if (!validateAddress(address)) isValid = false;
        if (!validatePhone(phone)) isValid = false;
        if (!validateEmail(email)) isValid = false;

        if (isValid) {
            const formData = {
                username: username,
                fullname: fullname,
                birthdate: birthdate,
                gender: gender,
                address: address,
                phone: phone,
                email: email
            };

            localStorage.setItem('registerData', JSON.stringify(formData));

            $('#successMessage').text('Đăng ký thành công!').fadeIn();

            setTimeout(function () {
                $('#registerForm')[0].reset();
                $('#successMessage').fadeOut();
            }, 2000);
        }
    });

    $('#cancelBtn').on('click', function () {
        $('#registerForm')[0].reset();
        clearErrors();
    });

    $('input').on('input', function () {
        const fieldId = $(this).attr('id');
        $('#' + fieldId + '-error').text('');
        $(this).removeClass('error-input');
    });
});
