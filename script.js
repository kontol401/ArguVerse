const firebaseConfig = {
  apiKey: "AIzaSyBjwLmuh7eG6YUCVkhQ7LbT63-e0hZBtDg",
  authDomain: "arguverse-13b50.firebaseapp.com",
  databaseURL: "https://arguverse-13b50-default-rtdb.firebaseio.com",
  projectId: "arguverse-13b50"
};

firebase.initializeApp(firebaseConfig);

const db = firebase.database().ref("posts");
const feed = document.getElementById("feed");

function post() {
  const user = document.getElementById("username").value || "Anon";
  const text = document.getElementById("content").value.trim();

  if (text === "") return;

  db.push({
    user: user,
    text: text,
    time: Date.now()
  });

  document.getElementById("content").value = "";
}

db.limitToLast(50).on("child_added", snap => {
  const p = snap.val();

  const div = document.createElement("div");
  div.className = "post";

  const time = new Date(p.time).toLocaleString();

  div.innerHTML = `
    <div class="post-user">${p.user}</div>
    <div class="post-time">${time}</div>
    <div class="post-text">${p.text}</div>
  `;

  feed.prepend(div);
});