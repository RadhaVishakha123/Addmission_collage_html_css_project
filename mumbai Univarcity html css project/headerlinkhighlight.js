
fetch("header.html")
  .then(response => response.text())
  .then(data => {document.getElementById("header").innerHTML = data;
    const currentPage = window.location.pathname.split("/").pop();
    const links = document.querySelectorAll(".main-header nav a");
    console.log("data",links);

    links.forEach(link => {
      if (link.getAttribute("href") === currentPage) {
        link.classList.add("active1");
      }
    });

  });



  function showSignup() {
    document.getElementById("loginForm").classList.add("hidden");
    document.getElementById("signupForm").classList.remove("hidden");
  }

  function showLogin() {
    document.getElementById("signupForm").classList.add("hidden");
    document.getElementById("loginForm").classList.remove("hidden");
  }
  function loginfun(){
    document.getElementById("signupForm").classList.add("hidden");
    document.getElementById("loginForm").classList.remove("hidden");
    document.getElementById("Userform").classList.add("active-form");
  }
  function signupfun(){
    document.getElementById("loginForm").classList.add("hidden");
    document.getElementById("signupForm").classList.remove("hidden");
    document.getElementById("Userform").classList.add("active-form");
  }
fetch("footer.html")
  .then(response => response.text())
  .then(data => document.getElementById("footer").innerHTML = data);