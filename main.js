var colorbox = document.getElementById("colorbox")
var changeBtn = document.getElementById("changeBtn")
var copyBtn = document.getElementById("copyBtn")

function getRandomcolor() {
    return "#" + Math.floor(Math.random() * 16777215) .toString(16)
}

//add event click
changeBtn.addEventListener("click", function(){
    var randomcolor = getRandomcolor()
    colorbox.style.backgroundColor = randomcolor;
    colorbox.innerHTML = randomcolor;
    colorbox.style.boxShadow = "0px 4px 24px" + randomcolor
})

//add event on loading
document.addEventListener("DOMContentLoaded", function() {
    var randomcolor = getRandomcolor();
    colorbox.style.backgroundColor = randomcolor;
    colorbox.innerHTML = randomcolor;
    colorbox.style.boxShadow = "0px 4px 24px" + randomcolor;
});

//copy color code
copyBtn.addEventListener("click", function () {
  var colorText = colorbox.innerHTML;
  navigator.clipboard
    .writeText(colorText)
    .then(function () {
      // Set message dynamically
      document.getElementById("toastBody").textContent =
        "Color copied: " + colorText;

      // Initialize and show toast
      var toastElement = document.getElementById("copyToast");
      var toast = new bootstrap.Toast(toastElement);
  toast.show();
    })
    .catch(function (err) {
      console.error("Failed to copy: ", err);
    });
});