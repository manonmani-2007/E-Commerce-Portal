
document.getElementById("registerForm")?.addEventListener("submit", function(e) {
  e.preventDefault();
  const username = document.getElementById("username").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (password.length < 6) {
    document.getElementById("regMessage").innerText = "Password must be at least 6 characters!";
  } else {
    document.getElementById("regMessage").innerText = "Registration Successful!";
  }
});

document.getElementById("loginForm")?.addEventListener("submit", function(e) {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  if (email === "" || password === "") {
    document.getElementById("loginMessage").innerText = "All fields are required!";
  } else {
    document.getElementById("loginMessage").innerText = "Login Successful!";
  }
});