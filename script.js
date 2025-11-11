let istatus = document.querySelector("h5");
let but = document.querySelector("button");
let addFriend = document.querySelector("#add");
let check = 0;
addFriend.addEventListener("click", function () {
  if (check == 0) {
    istatus.innerHTML = "Friends";
    istatus.style.color = "green";
    but.innerHTML = "Following";
    check = 1;
  } else {
    istatus.innerHTML = "Stranger";
    istatus.style.color = "red";
    but.innerHTML = "Add Friend";
    // but.style.color = "yellow"
    // but.style.backgroundColor = "black"
    check = 0;
  }
});

let con = document.querySelector("#container");
let love = document.querySelector("i");
con.addEventListener("dblclick", function () {
  love.style.transform = "translate(-50%, -50%)scale(1)";
  love.style.opacity = 0.8;
  love.style.color = " black";
  setTimeout(function () {
    love.style.opacity = 0;
  }, 1000);
  setTimeout(function () {
    love.style.transform = "translate(-50%, -50%)scale(0)";
  }, 2000);
});

let main = document.querySelector("body");
let crsr = document.querySelector(".cursor");
main.addEventListener("mousemove", function (dets) {
  crsr.style.left = dets.x + "px";
  crsr.style.top = dets.y + "px";
});

let elems = document.querySelectorAll(".elem");

elems.forEach(function (val) {
  // Select the image inside the current .elem
  let elemImage = val.querySelector("img");

  // Show image on hover
  val.addEventListener("mouseenter", function () {
    elemImage.style.opacity = 1;
  });

  // Hide image when mouse leaves
  val.addEventListener("mouseleave", function () {
    elemImage.style.opacity = 0;
  });

  // Move image along with the mouse — but only within the element
  val.addEventListener("mousemove", function (dets) {
    let rect = val.getBoundingClientRect(); // current element position
    let x = dets.clientX - rect.left; // mouse X inside .elem
    let y = dets.clientY - rect.top;  // mouse Y inside .elem

    elemImage.style.left = x + "px";
    elemImage.style.top = y + "px";
  });
});


let arr = [
  {dp:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=764", story:"https://images.unsplash.com/photo-1642449687587-d9daf4c17c06?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDN8fHxlbnwwfHx8fHw%3D&auto=format&fit=crop&q=60&w=500"},
  {dp:"https://plus.unsplash.com/premium_photo-1661775820832-f971657b13f6?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fG1vZGVsfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500", story:"https://images.unsplash.com/photo-1562572159-4efc207f5aff?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fG1vZGVsfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500"},
  {dp:"https://images.unsplash.com/photo-1524502397800-2eeaad7c3fe5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjJ8fG1vZGVsfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500", story:"https://images.unsplash.com/photo-1614786269829-d24616faf56d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjN8fG1vZGVsfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500"},
  {dp:"https://images.unsplash.com/photo-1469460340997-2f854421e72f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDJ8fG1vZGVsfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500", story:"https://images.unsplash.com/photo-1563993297290-609c9406efcd?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDN8fG1vZGVsfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500"},
]
let storiyan = document.querySelector("#storiyan")
let clutter =""
arr.forEach(function(elem,idx){
  clutter += `<div class="story">
                <img id="${idx}" src="${elem.dp}" alt="">
            </div>`
})
storiyan.innerHTML = clutter
storiyan.addEventListener("click", function(dets){
  document.querySelector("#full-screen").style.display = "block"
  document.querySelector("#full-screen").style.backgroundImage =`url(${arr[dets.target.id].story})`
  setTimeout(function(){
    document.querySelector("#full-screen").style.display = "none"
  }, 3000)
})
