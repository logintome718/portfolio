$(function () {

  //ページ内スクロール
  var navHeight = $(".header").outerHeight();

  $('a[href*="#"]').on("click", function () {
    var href = $(this).attr("href");
    var target = $(href == "#" || href == "" ? "html" : href);
    var position = target.offset().top - navHeight;
    $("html, body").animate({ scrollTop: position, }, 300, "swing");
    return false;
  });
  
  });

  //ページトップ
  $("#js-page-top").on("click", function () {
    $("body,html").animate({ scrollTop: 0, }, 300);
    return false;
  });

    // ハンバーガーメニュー
  const hamburger = document.getElementById("hamburger");
  const navList = document.getElementById("navList");

  hamburger.addEventListener("click", function () {
    this.classList.toggle("active");   // アイコンを ☰ ⇄ × に変化
    navList.classList.toggle("active"); // メニュー表示切替
  });

  const navLinks = document.querySelectorAll(".gnav-item a");
navLinks.forEach(link => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navList.classList.remove("active");
  });

});
