$(function () {
    const $thumbnail = $('.thumbnail');
    const SCROLL_STEP = 100;

    const scrollBy = (direction) => {
        const target = Math.max(0, $thumbnail.scrollLeft() + direction);
        $thumbnail.stop().animate({ scrollLeft: target }, 200);
    };

    $('.Navigation .previous').on('click', function () {
        scrollBy(-SCROLL_STEP);
    });

    $('.Navigation .next').on('click', function () {
        scrollBy(SCROLL_STEP);
    });
});
