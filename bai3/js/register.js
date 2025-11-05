$(function () {
    function populateSelect(selector, start, end) {
        const $select = $(selector);
        $select.empty();

        const step = start <= end ? 1 : -1;
        for (let value = start; step > 0 ? value <= end : value >= end; value += step) {
            $select.append(`<option value="${value}">${value}</option>`);
        }
    }

    populateSelect('#day', 1, 31);
    populateSelect('#month', 1, 12);
    const currentYear = new Date().getFullYear();
    populateSelect('#year', 1940, currentYear);

    const today = new Date();
    $('#day').val(today.getDate().toString());
    $('#month').val((today.getMonth() + 1).toString());
    $('#year').val(today.getFullYear().toString());

    function clearErrors() {
        $('.error').text('');
    }

    $('#registerForm').on('submit', function (e) {
        e.preventDefault();
        clearErrors();

        let isValid = true;

        const fullname = $('#fullname').val().trim();
        const username = $('#username').val().trim();
        const password = $('#password').val().trim();
        const confirmPassword = $('#confirm-password').val().trim();

        if (fullname === '') {
            $('#fullname-error').text('Họ và tên là bắt buộc');
            isValid = false;
        }

        if (username === '') {
            $('#username-error').text('Tên đăng nhập là bắt buộc');
            isValid = false;
        }

        if (password === '') {
            $('#password-error').text('Mật khẩu là bắt buộc');
            isValid = false;
        }

        if (confirmPassword === '') {
            $('#confirm-password-error').text('Xác nhận mật khẩu là bắt buộc');
            isValid = false;
        }

        if (username !== '' && username.length < 6) {
            $('#username-error').text('Tên đăng nhập phải có ít nhất 6 ký tự');
            isValid = false;
        }

        const phone = $('#phone').val().trim();
        if (phone !== '' && !/^\d+$/.test(phone)) {
            $('#phone-error').text('Điện thoại phải là số');
            isValid = false;
        }

        const email = $('#email').val().trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email !== '' && !emailPattern.test(email)) {
            $('#email-error').text('Email không đúng định dạng');
            isValid = false;
        }

        if (password !== '' && confirmPassword !== '' && password !== confirmPassword) {
            $('#confirm-password-error').text('Mật khẩu xác nhận không khớp');
            isValid = false;
        }

        if (isValid) {
            const formData = {
                fullname: fullname,
                username: username,
                day: $('#day').val(),
                month: $('#month').val(),
                year: $('#year').val(),
                phone: phone,
                address: $('#address').val().trim(),
                email: email,
                hobby: $('#hobby').val()
            };

            localStorage.setItem('userData', JSON.stringify(formData));
            window.location.href = 'thongtin.html';
        }
    });

    $('#cancelBtn').on('click', function () {
        $('#registerForm')[0].reset();
        clearErrors();
    });
});
