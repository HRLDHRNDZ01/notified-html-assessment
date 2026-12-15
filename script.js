var form = document.getElementById("alerts-form");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  var email = document.getElementById("alert-email").value.trim();
  var agree = document.getElementById("alert-agree").checked;

  if (email === "") {
    alert("Please enter your email.");
    return;
  }

  if (!agree) {
    alert("Please check Agree to continue.");
    return;
  }

  alert("Thank you! You are subscribed.");
  form.reset();
});
