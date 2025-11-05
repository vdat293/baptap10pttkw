$(function () {
    function calculateTotal() {
        let total = 0;

        $('.quantity-input').each(function () {
            const quantity = parseInt($(this).val(), 10) || 0;
            const price = parseInt($(this).data('price'), 10);
            total += quantity * price;
        });

        return total;
    }

    function formatMoney(amount) {
        return amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }

    function showMessage(text, type) {
        const $message = $('#message');
        $message.removeClass('success error');
        $message.addClass(type);
        $message.text(text);
        $message.fadeIn();

        setTimeout(function () {
            $message.fadeOut();
        }, 3000);
    }

    function updateTotal() {
        const total = calculateTotal();
        $('#totalAmount').text(formatMoney(total));
    }

    $('#calculateBtn').on('click', function () {
        updateTotal();
        const total = calculateTotal();
        showMessage('Đã tính tổng thành công! Tổng tiền: ' + formatMoney(total) + ' VNĐ', 'success');
    });

    $('#resetBtn').on('click', function () {
        $('.quantity-input').val(0);
        updateTotal();
        showMessage('Đã làm mới form thành công!', 'success');
    });

    $('.quantity-input').on('input', function () {
        const value = parseInt($(this).val(), 10);
        if (value < 0 || Number.isNaN(value)) {
            $(this).val(0);
            showMessage('Số lượng không được nhỏ hơn 0!', 'error');
        }

        updateTotal();
    });

    $('.quantity-input').on('keydown', function (e) {
        if (e.key === '-' || e.key === 'e' || e.key === '+') {
            e.preventDefault();
        }
    });

    updateTotal();
});
