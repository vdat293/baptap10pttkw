$(function () {
    // Đặt focus vào trường mua vào và disable nút State khi mới tải trang
    $('#buy-price').focus();
    $('#btn-state').prop('disabled', true);

    // Kiểm tra giá nhập vào khi rời khỏi ô mua vào
    $('#buy-price').on('blur', function () {
        const buyValue = $(this).val().trim();
        const isValid = buyValue !== '' && !isNaN(buyValue) && parseFloat(buyValue) > 0;
        $('#btn-state').prop('disabled', !isValid);
    });

    // Xử lý thay đổi loại xe
    $('#car-type').on('change', function () {
        const selectedValue = $(this).val();

        if (selectedValue) {
            const [imagePath, price] = selectedValue.split(';');
            $('#car-image').attr('src', imagePath).addClass('is-visible');
            $('#car-price').text('Giá: ' + price + ' USD').addClass('is-visible');
        } else {
            $('#car-image').removeClass('is-visible').removeAttr('src');
            $('#car-price').removeClass('is-visible').text('');
        }
    });

    // Xử lý nút Update
    $('#btn-update').on('click', function () {
        const buyPrice = $('#buy-price').val().trim();
        const sellPrice = $('#sell-price').val().trim();
        const selectedCurrency = $('input[name="currency"]:checked').val();

        if (!selectedCurrency) {
            alert('Vui lòng chọn loại cập nhật (Vàng hoặc USD)');
            return;
        }

        if (buyPrice === '' || sellPrice === '') {
            alert('Vui lòng nhập đầy đủ giá mua vào và bán ra');
            return;
        }

        if (isNaN(buyPrice) || isNaN(sellPrice)) {
            alert('Giá trị phải là số');
            return;
        }

        if (selectedCurrency === '1') {
            $('#gold-buy').html(buyPrice);
            $('#gold-sell').html(sellPrice);
        } else {
            $('#usd-buy').html(buyPrice);
            $('#usd-sell').html(sellPrice);
        }

        alert('Cập nhật thành công!');
    });

    // Xử lý nút State
    $('#btn-state').on('click', function () {
        if (!$(this).prop('disabled')) {
            alert('Trạng thái: Đã kiểm tra giá mua vào hợp lệ');
        }
    });
});
