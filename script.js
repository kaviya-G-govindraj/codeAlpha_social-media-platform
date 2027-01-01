let posts = [
  {name:"kaviya.g", img:"https://i.pravatar.cc/100?img=47", text:"Completed my Simple E-commerce Store project! 🛒✨ #CodeAlpha", photo:"https://picsum.photos/seed/code/800/600", likes:128, liked:false, saved:false, comments:[{user:"priya.sharma",text:"Super work! 👏"}]},
  {name:"priya.sharma", img:"https://i.pravatar.cc/100?img=32", text:"Nature is the best therapy 🌿", photo:"https://picsum.photos/seed/nature/800/600", likes:342, liked:false, saved:false, comments:[{user:"divya.r",text:"Beautiful! 😍"}]},
  {name:"arun.kumar", img:"https://i.pravatar.cc/100?img=12", text:"Learning JavaScript every day 💻", photo:"https://picsum.photos/seed/js/800/600", likes:96, liked:false, saved:false, comments:[]}
];

let selectedPhoto = "https://picsum.photos/seed/newpost/700/500";
let chats = {
  "priya.sharma":["Hi Kaviya! 👋","Your e-commerce project looks super!"],
  "arun.kumar":["Hi!","JavaScript practice panniya?"],
  "divya.r":["Hello Kaviya ✨"]
};
let currentChat = "priya.sharma";

function showPage(pageId, btn) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active-page"));
  document.getElementById(pageId).classList.add("active-page");
  document.querySelectorAll(".menu").forEach(m => m.classList.remove("active"));
  btn.classList.add("active");
  window.scrollTo(0,0);
}

function showStories() {
  let users = [["Your story",47],["priya",32],["arun",12],["divya",45],["karthik",68],["meera",44],["rahul",15]];
  document.getElementById("stories").innerHTML = users.map(u =>
    `<div class="story" onclick="alert('${u[0]} story')"><img src="https://i.pravatar.cc/100?img=${u[1]}"><p>${u[0]}</p></div>`
  ).join("");
}

function showPosts() {
  document.getElementById("feed").innerHTML = posts.map((post,i) => `
    <article class="post">
      <div class="post-head">
        <img src="${post.img}">
        <div><b>${post.name}</b><small>Original audio</small></div>
      </div>
      <img class="post-img" src="${post.photo}" ondblclick="likePost(${i},true)">
      <div class="actions">
        <i class="${post.liked ? "fa-solid fa-heart red" : "fa-regular fa-heart"}" onclick="likePost(${i})"></i>
        <i class="fa-regular fa-comment" onclick="document.getElementById('comment${i}').focus()"></i>
        <i class="fa-regular fa-paper-plane" onclick="alert('Post shared!')"></i>
        <i class="${post.saved ? "fa-solid" : "fa-regular"} fa-bookmark save" onclick="savePost(${i})"></i>
      </div>
      <p class="likes">${post.likes} likes</p>
      <p class="caption"><b>${post.name}</b> ${post.text}</p>
      <div class="comments">${post.comments.map(c => `<p><b>${c.user}</b> ${c.text}</p>`).join("")}</div>
      <div class="comment-box">
        <input id="comment${i}" placeholder="Add a comment..." onkeydown="if(event.key=='Enter')addComment(${i})">
        <button onclick="addComment(${i})">Post</button>
      </div>
    </article>
  `).join("");
}

function likePost(i, onlyLike=false) {
  if (onlyLike && posts[i].liked) return;
  posts[i].liked = !posts[i].liked;
  posts[i].likes += posts[i].liked ? 1 : -1;
  showPosts();
}

function savePost(i) {
  posts[i].saved = !posts[i].saved;
  showPosts();
}

function addComment(i) {
  let input = document.getElementById("comment" + i);
  if (!input.value.trim()) return;
  posts[i].comments.push({user:"kaviya.g", text:input.value});
  showPosts();
}

function selectPhoto(src) {
  selectedPhoto = src;
  document.getElementById("previewImg").src = src;
}

function publishPost() {
  let caption = document.getElementById("captionInput").value.trim() || "New post ✨";
  posts.unshift({name:"kaviya.g", img:"https://i.pravatar.cc/100?img=47", text:caption, photo:selectedPhoto, likes:0, liked:false, saved:false, comments:[]});
  document.getElementById("captionInput").value = "";
  showPosts();
  showProfileGrid();
  document.querySelectorAll(".menu")[0].click();
  alert("Your post has been shared!");
}

function openChat(name, img, element) {
  currentChat = name;
  document.getElementById("chatName").innerText = name;
  document.getElementById("chatImg").src = "https://i.pravatar.cc/100?img=" + img;
  document.querySelectorAll(".chat-user").forEach(u => u.classList.remove("active-user"));
  element.classList.add("active-user");
  showChat();
}

function showChat() {
  document.getElementById("chatMessages").innerHTML =
    chats[currentChat].map((msg,i) => `<div class="msg ${msg.startsWith("Me:") ? "mine" : ""}">${msg.replace("Me:","")}</div>`).join("");
}

function sendMessage() {
  let input = document.getElementById("messageInput");
  if (!input.value.trim()) return;
  chats[currentChat].push("Me:" + input.value);
  input.value = "";
  showChat();
  setTimeout(() => {
    chats[currentChat].push("Super! 😊");
    showChat();
  }, 800);
}

let following = false;
function followUser() {
  following = !following;
  let btn = document.getElementById("followBtn");
  btn.innerText = following ? "Following" : "Follow";
  btn.style.background = following ? "#efefef" : "#0095f6";
  btn.style.color = following ? "#111" : "white";
  document.getElementById("followers").innerText = following ? 501 : 500;
}

function showProfileGrid() {
  let photos = posts.map(p => p.photo).concat([
    "https://picsum.photos/seed/a/500/500",
    "https://picsum.photos/seed/b/500/500",
    "https://picsum.photos/seed/c/500/500",
    "https://picsum.photos/seed/d/500/500",
    "https://picsum.photos/seed/e/500/500",
    "https://picsum.photos/seed/f/500/500"
  ]);
  document.getElementById("profileGrid").innerHTML =
    photos.map(src => `<img src="${src}">`).join("");
}

showStories();
showPosts();
showChat();
showProfileGrid();