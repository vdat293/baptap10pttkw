$(function () {
    const userData = JSON.parse(localStorage.getItem('userData'));

    if (userData) {
        const html = `
            <div class="info-row"><span class="label">Họ và tên:</span> ${userData.fullname}</div>
            <div class="info-row"><span class="label">Tên đăng nhập:</span> ${userData.username}</div>
            <div class="info-row"><span class="label">Ngày sinh:</span> ${userData.day}/${userData.month}/${userData.year}</div>
            <div class="info-row"><span class="label">Điện thoại:</span> ${userData.phone || 'Chưa cung cấp'}</div>
            <div class="info-row"><span class="label">Địa chỉ:</span> ${userData.address || 'Chưa cung cấp'}</div>
            <div class="info-row"><span class="label">Email:</span> ${userData.email || 'Chưa cung cấp'}</div>
            <div class="info-row"><span class="label">Sở thích:</span> ${userData.hobby}</div>
        `;
        $('#userInfo').html(html);
    } else {
        $('#userInfo').html('<p>Không có thông tin đăng ký</p>');
    }
});
