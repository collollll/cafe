// 헤더
let lastScroll = 0;

$(window).on("scroll", function () {
  let currentScroll = $(this).scrollTop();

  if (currentScroll <= 0) {
    // 최상단이면 무조건 보이기
    $("header").css({ display: "block" });
  } else if (currentScroll > lastScroll) {
    // 스크롤 내릴 때 - header 숨기기
    $("header").css({ display: "none" });
  } else {
    // 스크롤 올릴 때 - header 보이기
    $("header").slideDown(500);
  }

  lastScroll = currentScroll;
});

$("header .bar").on("click", function () {
  $(this).css({ display: "none" });
  $("header .headClose").css({ display: "block" });
  $("header .wid").css({ display: "block" });
});
$("header .headClose").on("click", function () {
  $(this).css({ display: "none" });
  $("header .bar").css({ display: "block" });
  $("header .wid").css({ display: "none" });
});

// 비주얼_가맹문의
$("#visual .click").on("click", function () {
  $("#visual .inquiry").css({ display: "block" });
});
$("#visual .inquiry .close").on("click", function () {
  $("#visual .inquiry").css({ display: "none" });
});

// con1_시즌 메뉴
$(".con1 .title li").on("click", function () {
  $(".con1 .title li").removeClass("on");
  $(this).addClass("on");

  let i = $(this).index();

  $(".con1 .menu li").removeClass("show");
  $(".con1 .menu li img").removeClass("show");
  $(".con1 .menu li").eq(i).addClass("show");

  setTimeout(function () {
    $(".con1 .menu li img:nth-child(1)").eq(i).addClass("show");
  }, 10);

  setTimeout(function () {
    $(".con1 .menu li img:nth-child(2)").eq(i).addClass("show");
  }, 500);
});

// con2_탭메뉴
$(".con2 .tabTitle li").on("click", function () {
  $(".con2 .tabTitle li").removeClass("on");
  $(this).addClass("on");

  let i = $(this).index();

  $(".con2 > div ul").removeClass("show");
  $(".con2 > div ul").eq(i).addClass("show");
});

// con4
let con4 = document.querySelector(".con4");
let con4Boxes = document.querySelectorAll(".con4 .wid > *");

let setCon4 = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        con4Boxes.forEach((box, index) => {
          if (box.tagName === "UL") {
            let lis = box.querySelectorAll("li");
            lis.forEach((li, liIndex) => {
              setTimeout(() => {
                li.classList.add("show");
              }, index * 500 + liIndex * 150);
            });
          }
          setTimeout(() => {
            box.classList.add("show");
          }, index * 500); // 150ms 간격으로 순차 등장
        });
        // setCon4.unobserve(con4); // 한 번만 실행
      }
    });
  },
  {
    threshold: 0.5,
  }
);
setCon4.observe(con4);

// con5
let con5 = document.querySelector(".con5");
let con5Boxes = document.querySelectorAll(".con5 > *");

let setCon5 = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        con5Boxes.forEach((box, index) => {
          if (box.tagName === "UL") {
            let lis = box.querySelectorAll("li");
            lis.forEach((li, liIndex) => {
              setTimeout(() => {
                li.classList.add("show");
              }, index * 500 + liIndex * 150);
            });
          }
          setTimeout(() => {
            box.classList.add("show");
          }, index * 500);
        });
      }
    });
  },
  {
    threshold: 0.4,
  }
);
setCon5.observe(con5);

// 푸터
let up = document.querySelector("footer .up");
let footerLi = document.querySelectorAll("footer > ul li");

up.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

up.addEventListener("mouseenter", function () {
  footerLi.forEach((li) => {
    li.classList.add("show");
  });
});
up.addEventListener("mouseleave", function () {
  footerLi.forEach((li) => {
    li.classList.remove("show");
  });
});
