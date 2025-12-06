const reels = [
  {
    username: "travel_with_aarav",
    likeCount: 15423,
    isLiked: false,
    commentCount: 342,
    caption: "Lost in mountains again 🌄✨",
    video: "../reels/videos1.mp4",
    userprofile: "https://randomuser.me/api/portraits/men/32.jpg",
    shareCount: 128,
    isFollowed: false,
  },
  {
    username: "foodie_kritika",
    likeCount: 9821,
    isLiked: true,
    commentCount: 210,
    caption: "Best pasta ever! 😍🍝",
    video: "../reels/videos2.mp4",
    userprofile: "https://randomuser.me/api/portraits/women/68.jpg",
    shareCount: 76,
    isFollowed: true,
  },
  {
    username: "coding_sam",
    likeCount: 21200,
    isLiked: false,
    commentCount: 450,
    caption: "Day 50 of learning React ⚛️",
    video: "../reels/videos3.mp4",
    userprofile: "https://randomuser.me/api/portraits/men/11.jpg",
    shareCount: 134,
    isFollowed: true,
  },
  {
    username: "fit_with_ria",
    likeCount: 33410,
    isLiked: true,
    commentCount: 690,
    caption: "Full body workout 🔥",
    video: "../reels/videos4.mp4",
    userprofile: "https://randomuser.me/api/portraits/women/22.jpg",
    shareCount: 205,
    isFollowed: false,
  },
  {
    username: "dj_vik",
    likeCount: 45210,
    isLiked: false,
    commentCount: 520,
    caption: "Weekend vibes 🎧🎶",
    video: "../reels/videos5.mp4",
    userprofile: "https://randomuser.me/api/portraits/men/45.jpg",
    shareCount: 310,
    isFollowed: false,
  },
  {
    username: "art_by_megha",
    likeCount: 12890,
    isLiked: true,
    commentCount: 180,
    caption: "Trying watercolor after months 🎨💙",
    video: "../reels/videos6.mp4",
    userprofile: "https://randomuser.me/api/portraits/women/12.jpg",
    shareCount: 60,
    isFollowed: true,
  },
  {
    username: "tech_guru",
    likeCount: 52500,
    isLiked: false,
    commentCount: 880,
    caption: "This gadget is insane 🔥🤯",
    video: "../reels/videos7.mp4",
    userprofile: "https://randomuser.me/api/portraits/men/65.jpg",
    shareCount: 400,
    isFollowed: false,
  },
  {
    username: "dancewithsona",
    likeCount: 27410,
    isLiked: true,
    commentCount: 510,
    caption: "New choreo! 💃❤️",
    video: "../reels/videos8.mp4",
    userprofile: "https://randomuser.me/api/portraits/women/47.jpg",
    shareCount: 155,
    isFollowed: true,
  },
  {
    username: "gaming_arjun",
    likeCount: 39005,
    isLiked: false,
    commentCount: 720,
    caption: "Winning this clutch 😎🎮",
    video: "../reels/videos9.mp4",
    userprofile: "https://randomuser.me/api/portraits/men/28.jpg",
    shareCount: 244,
    isFollowed: false,
  },
  {
    username: "lifestyle_priya",
    likeCount: 18750,
    isLiked: true,
    commentCount: 320,
    caption: "Morning routine ☀️✨",
    video: "../reels/videos10.mp4",
    userprofile: "https://randomuser.me/api/portraits/women/80.jpg",
    shareCount: 92,
    isFollowed: true,
  },
];

let Allreels = document.querySelector(".all-reels");

function addData() {
  var sum = "";

  reels.forEach(function (elem, idx) {
    sum =
      sum +
      `<div class="reel">
            <video autoplay loop muted src=${elem.video}></video>
            <div class="bottom">
              <div class="user">
                <img
                  src=${elem.userprofile}
                  alt=""
                />
                <h4>${elem.username}</h4>
                <button>${elem.isFollowed ? "Unfollow" : "Follow"}</button>
              </div>
              <h3>${elem.caption}</h3>
            </div>
            <div class="right">
              <div id=${idx} class="like">
                <h4 class="like-icon icon">${
                  elem.isLiked
                    ? '<i class="love ri-heart-3-fill"></i>'
                    : '<i class="ri-heart-3-line"></i>'
                }</i></h4>
                <h6>${elem.likeCount}</h6>
              </div>
              <div class="comment">
                <h4 class="comment-icon icon">
                  <i class="ri-chat-3-line"></i>
                </h4>
                <h6>${elem.commentCount}</h6>
              </div>
              <div class="share">
                <h4 class="share-icon icon">
                  <i class="ri-share-forward-fill"></i>
                </h4>
                <h6>${elem.shareCount}</h6>
              </div>
              <div class="menu">
                <h4 class="menu-icon icon"><i class="ri-more-2-fill"></i></h4>
              </div>
            </div>
          </div>`;
  });

  Allreels.innerHTML = sum;
}
addData();

Allreels.addEventListener("click", function (dets) {
  if (!reels[dets.target.id].isLiked) {
    reels[dets.target.id].likeCount++;
    reels[dets.target.id].isLiked = true;
  } else {
    reels[dets.target.id].likeCount--;
    reels[dets.target.id].isLiked = false;
  }

  addData();
});
