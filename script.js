$(document).ready(function () {

  console.log("Page loaded");

  // Slick Slider (ye aapka slider wala part hai)
  $('.company-logo-icon-box').slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    speed: 30000,
    autoplay: true,
    autoplaySpeed: 0,
    cssEase: 'linear',
    infinite: true,
    arrows: false,
    dots: false,
  });
  console.log("Slider initialized");

  // Sidebar open
  $('.toggle-btn').on('click', function () {
    $('#sidebar').addClass('active');
    console.log("Sidebar opened");
  });

  // Sidebar close
  $('.close-btn').on('click', function () {
    $('#sidebar').removeClass('active');
    console.log("Sidebar closed");
  });

  // Tabs initialization
  $('.course-tab-inner').hide();
  $('.course-tab-inner').eq(0).css('display', 'flex');
  $('.btn--tab').removeClass('active');
  $('.course-tab').eq(0).find('.btn--tab').addClass('active');
  console.log("First tab opened by default");

  // Tab click handler
  $('.course-tab').each(function (index) {
    console.log("Tab initialized: " + index);

    $(this).on('click', function () {
      console.log("Clicked on tab: " + index);

      if ($('.course-tab-inner').eq(index).css('display') === 'flex') {
        console.log("Tab already open, doing nothing");
        return;
      }

      $('.course-tab-inner').hide();
      $('.btn--tab').removeClass('active');
      console.log("All tabs closed");

      $('.course-tab-inner').eq(index).css('display', 'flex');
      $(this).find('.btn--tab').addClass('active');
      console.log("Opened tab: " + index);
    });
  });

  // Side-show-box toggle functionality (CLEAN VERSION)
  $('#toggleBtn').on('click', function () {
    console.log("Side-show-box clicked");

    let tabBox = $('#tabBox');

    if (!tabBox.hasClass('active')) {
      tabBox.addClass('active').show();
      console.log("Tab box shown");
    } else {
      tabBox.removeClass('active');
      setTimeout(function () {
        tabBox.hide();
        console.log("Tab box hidden");
      }, 300);
    }
  });

});
