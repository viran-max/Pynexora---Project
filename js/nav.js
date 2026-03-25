const links = document.querySelectorAll(".nav-links a");

links.forEach(link => {
  if(link.href === window.location.href){
    link.classList.add("active");
  }
});
const toggleBtn = document.getElementById("toggle-btn");
const sidebar = document.getElementById("sidebar");

// load state
if(localStorage.getItem("sidebar") === "closed"){
  sidebar.classList.add("collapsed");
}

toggleBtn.addEventListener("click", () => {
  sidebar.classList.toggle("collapsed");

  if(sidebar.classList.contains("collapsed")){
    localStorage.setItem("sidebar", "closed");
  } else {
    localStorage.setItem("sidebar", "open");
  }
});

