let increasebtn = document.getElementById("increase");
let decreasebtn = document.getElementById("decrease");
let resetbtn = document.getElementById("reset");
let show = document.getElementById("show");
let savedCount = localStorage.getItem("count");
let count = savedCount ? Number(savedCount) : 0;
show.textContent = count;

increasebtn.addEventListener("click", function (e) {
  count++;
  show.textContent = count;
  localStorage.setItem("count", count);
});

decreasebtn.addEventListener("click", function (e) {
  count--;
  show.textContent = count;
  localStorage.setItem("count", count);
});

resetbtn.addEventListener("click", function (e) {
  count = 0;
  show.textContent = count;
  localStorage.removeItem("count");
});
