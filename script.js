document.addEventListener("DOMContentLoaded", function () {

  let leaveForm = document.getElementById("leaveForm");
  if (leaveForm) {
    leaveForm.addEventListener("submit", function (e) {
      e.preventDefault();
      document.getElementById("leaveMsg").innerText = "Leave Submitted";
    });
  }

  let loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();

      let user = document.getElementById("user").value;
      let pass = document.getElementById("pass").value;

      if (user === "admin" && pass === "1234")
        document.getElementById("loginMsg").innerText = "Login Success";
      else
        document.getElementById("loginMsg").innerText = "Invalid";
    });
  }

});