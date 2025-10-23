const parallax_ele = document.querySelectorAll(".parallax");

let xVal = 0,
  yVal = 0;
window.addEventListener("mousemove", (e) => {
  xVal = e.clientX - window.innerWidth / 2;
  yVal = e.clientY - window.innerHeight / 2;

  parallax_ele.forEach((ele) => {
    let speedx = ele.dataset.speedx;
    let speedy = ele.dataset.speedy;

    ele.style.transform = `translateX(calc(-50% + ${
      -xVal * speedx
    }px)) translateY(calc(-50% + ${yVal * speedy}px))`;
  });
});
