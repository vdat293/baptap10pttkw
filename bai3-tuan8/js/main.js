$(function () {
    $('#studentName').focus();

    function validateName(name) {
        if (name === '') {
            return {
                isValid: false,
                message: 'Họ tên là bắt buộc nhập'
            };
        }

        const words = name.trim().split(/\s+/);
        for (const word of words) {
            if (word.length > 0) {
                if (word[0] !== word[0].toUpperCase() || word[0] === word[0].toLowerCase()) {
                    return {
                        isValid: false,
                        message: 'Họ tên phải viết hoa chữ cái đầu mỗi từ'
                    };
                }
            }
        }

        return {
            isValid: true,
            message: ''
        };
    }

    function showError(fieldId, message) {
        $('#' + fieldId).addClass('error');
        $('#' + fieldId + '-error').text(message).addClass('show');
    }

    function clearErrors() {
        $('.error-message').removeClass('show').text('');
        $('input').removeClass('error');
    }

    function showSuccessMessage(name) {
        $('#successMessage')
            .text('Đăng ký thành công cho sinh viên: ' + name)
            .addClass('show');

        setTimeout(function () {
            $('#successMessage').removeClass('show');
        }, 3000);
    }

    function ensurePlaceholderRow() {
        if ($('#tableBody tr').length === 0) {
            $('#tableBody').append('<tr class="empty-row"><td colspan="5"></td></tr>');
        }
    }

    function addToTable(name, className, subject, courseType) {
        $('.empty-row').remove();

        const row = `
            <tr>
                <td>${name}</td>
                <td>${className}</td>
                <td>${subject}</td>
                <td>${courseType}</td>
                <td><button type="button" class="btn-delete">Xóa</button></td>
            </tr>
        `;

        $('#tableBody').append(row);
    }

    $('#studentName').on('input', function () {
        clearErrors();
    });

    $('#registerForm').on('submit', function (e) {
        e.preventDefault();
        clearErrors();

        const name = $('#studentName').val().trim();
        const className = $('#className').val();
        const subject = $('#subject').val();
        const courseType = $('input[name="courseType"]:checked').val();

        const validation = validateName(name);

        if (!validation.isValid) {
            showError('studentName', validation.message);
            $('#studentName').focus();
            return;
        }

        addToTable(name, className, subject, courseType);
        showSuccessMessage(name);

        $('#registerForm')[0].reset();
        $('#studentName').focus();
    });

    $('#registrationTable').on('click', '.btn-delete', function () {
        if (confirm('Bạn có chắc chắn muốn xóa đăng ký này?')) {
            $(this).closest('tr').remove();
            ensurePlaceholderRow();
        }
    });

    ensurePlaceholderRow();
});
