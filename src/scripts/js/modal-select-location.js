const modalSelectLocation = document.querySelector(".modal-select-location");
modalSelectLocation.addEventListener("click", function () {
  const modalBox = document.querySelector(".modal-box");
  modalBox.style.display = "block";
});

const modalBoxClose = document.querySelector(".modal-box-close");
modalBoxClose.addEventListener("click", function () {
  const modalBox = document.querySelector(".modal-box");
  modalBox.style.display = "none";
});
