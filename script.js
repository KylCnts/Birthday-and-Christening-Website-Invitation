let currentImages = [];
let currentIndex = 0;

// ==============================
// MILESTONE GALLERY
// ==============================

const galleryData = {

    month1: {

        title: "1st Month Journey",

        images: [

            "images/month1/1.jpg",
            "images/month1/2.jpg"

        ],

        videos: [

            "videos/month1/video1.mp4"

        ]

    },

    month2: {

        title: "2nd Month Journey",

        images: [

            "images/month2/1.jpg",
            "images/month2/2.jpg"

        ],

        videos: [

            "videos/month2/video1.mp4"

        ]

    },

    month3: {

        title: "3rd Month Journey",

        images: [

            "images/month3/1.jpg",
            "images/month3/2.jpg"

        ],

        videos: [

            "videos/month3/video1.mp4"

        ]

    },

    month4: {

        title: "4th Month Journey",

        images: [

            "images/month4/1.jpg",
            "images/month4/2.jpg"

        ],

        videos: [

            "videos/month4/video1.mp4"

        ]

    },

    month5: {

        title: "5th Month Journey",

        images: [

            "images/month5/1.jpg",
            "images/month5/2.jpg"

        ],

        videos: [

            "https://res.cloudinary.com/abedvuqc/video/upload/v1784094989/video1_hxtm3k.mp4"

        ]

    },

    month6: {

        title: "6th Month Journey",

        images: [

            "images/month6/1.jpg",
            "images/month6/2.jpg",
            "images/month6/3.jpg",
            "images/month6/4.jpg",

        ],

        videos: [

            "https://res.cloudinary.com/abedvuqc/video/upload/v1784094972/video1_yqq5r5.mp4"

        ]

    },

    month7: {

        title: "7th Month Journey",

        images: [

            "images/month7/1.jpg",
            "images/month7/2.jpg",
            "images/month7/3.jpg",
            "images/month7/4.jpg",

        ],

        videos: [

            "https://res.cloudinary.com/abedvuqc/video/upload/v1784094940/video5_r8kjyr.mp4",
            "https://res.cloudinary.com/abedvuqc/video/upload/v1784094850/video7_otdpqn.mp4",
            "https://res.cloudinary.com/abedvuqc/video/upload/v1784094847/video6_cdlyjl.mp4",
            "https://res.cloudinary.com/abedvuqc/video/upload/v1784094816/video1_zjap1i.mp4",
            "https://res.cloudinary.com/abedvuqc/video/upload/v1784094799/video4_qdadpz.mp4",
            "https://res.cloudinary.com/abedvuqc/video/upload/v1784094809/video2_vubgia.mp4",
            "https://res.cloudinary.com/abedvuqc/video/upload/v1784094810/video3_zeiue7.mp4"

        ]

    },

    month8: {

        title: "8th Month Journey",

        images: [

            "images/month8/1.jpg",
            "images/month8/2.jpg"

        ],

        videos: [

            "https://res.cloudinary.com/abedvuqc/video/upload/v1784094764/video1_rvlvsx.mp4"

        ]

    },

    month9: {

        title: "9th Month Journey",

        images: [

            "images/month9/1.jpg",
            "images/month9/2.jpg"

        ],

        videos: [

            "https://res.cloudinary.com/abedvuqc/video/upload/v1784094748/video4_sv7mmi.mp4",
            "https://res.cloudinary.com/abedvuqc/video/upload/v1784094745/video3_kcta4z.mp4",
            "https://res.cloudinary.com/abedvuqc/video/upload/v1784094744/video1_uez4ot.mp4",
            "https://res.cloudinary.com/abedvuqc/video/upload/v1784094738/video2_w8snl1.mp4"

        ]

    },

    month10: {

        title: "10th Month Journey",

        images: [

            "images/month10/1.jpg",
            "images/month10/2.jpg"

        ],

        videos: [

            "https://res.cloudinary.com/abedvuqc/video/upload/v1784094719/video3_k3i15f.mp4",
            "https://res.cloudinary.com/abedvuqc/video/upload/v1784094718/video2_pvgnkn.mp4",
            "https://res.cloudinary.com/abedvuqc/video/upload/v1784094717/video1_sp51ei.mp4"

        ]

    },

    month11: {

        title: "11th Month Journey",

        images: [

            "images/month11/1.jpg",
            "images/month11/2.jpg"

        ],

        videos: [

            "https://res.cloudinary.com/abedvuqc/video/upload/v1784094673/video1_kmxels.mp4",
            "https://res.cloudinary.com/abedvuqc/video/upload/v1784094676/video6_jvfxqd.mp4",
            "https://res.cloudinary.com/abedvuqc/video/upload/v1784094679/video2_a51pbw.mp4",
            "https://res.cloudinary.com/abedvuqc/video/upload/v1784094680/video4_zsvhma.mp4",
            "https://res.cloudinary.com/abedvuqc/video/upload/v1784094687/video5_xyufdc.mp4",
            "https://res.cloudinary.com/abedvuqc/video/upload/v1784094709/video3_cjrtl2.mp4"

        ]

    },

    month12: {

        title: "12th Month Journey",

        images: [

            "images/month12/1.jpg",
            "images/month12/2.jpg",
            "images/month12/3.jpg",
            "images/month12/4.jpg",
            "images/month12/5.jpg",
            "images/month12/6.jpg"

        ],

        videos: [

            "https://res.cloudinary.com/abedvuqc/video/upload/v1784094453/video1_nfrbxw.mp4",
            "https://res.cloudinary.com/abedvuqc/video/upload/v1784094461/video2_b9lxi7.mp4",
            "https://res.cloudinary.com/abedvuqc/video/upload/v1784094453/video3_kxaeaw.mp4",
            "https://res.cloudinary.com/abedvuqc/video/upload/v1784094464/video4_rsykun.mp4",
            "https://res.cloudinary.com/abedvuqc/video/upload/v1784094475/video5_gdujx3.mp4",
            "https://res.cloudinary.com/abedvuqc/video/upload/v1784094458/video6_gt4gkf.mp4",
            

        ]

    }

};

function openGallery(month){

    const modal = document.getElementById("galleryModal");

    const title = document.getElementById("galleryTitle");

    const content = document.getElementById("galleryContent");

    const data = galleryData[month];

    if (!data) return;

    title.textContent = data.title;

    content.innerHTML = "";

    currentImages = data.images;

    data.images.forEach((image,index)=>{

        content.innerHTML += `
            <img src="${image}"
                onclick="openLightbox(${index})">
        `;

    });

    data.videos.forEach(video=>{

        content.innerHTML += `
            <video controls>
                <source src="${video}" type="video/mp4">
            </video>
        `;

    });

    modal.style.display="flex";

}

function closeGallery(){

    document.getElementById("galleryModal").style.display="none";

}

function openLightbox(index){

    currentIndex = index;

    document.getElementById("lightbox").style.display="flex";

    document.getElementById("lightboxImage").src=currentImages[currentIndex];

}

function closeLightbox(){

    document.getElementById("lightbox").style.display="none";

}

function changeImage(direction){

    currentIndex += direction;

    if(currentIndex < 0){

        currentIndex = currentImages.length - 1;

    }

    if(currentIndex >= currentImages.length){

        currentIndex = 0;

    }

    document.getElementById("lightboxImage").src=currentImages[currentIndex];

}

const lightbox = document.getElementById("lightbox");

if (lightbox) {
    lightbox.addEventListener("click", function (e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });
}

// ==============================
// COUNTDOWN TIMER
// ==============================

const eventDate = new Date("July 18, 2026 08:00:00").getTime();

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

const countdown = setInterval(function () {

    const now = new Date().getTime();
    const distance = eventDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    if (daysEl) daysEl.textContent = days;
    if (hoursEl) hoursEl.textContent = hours;
    if (minutesEl) minutesEl.textContent = minutes;
    if (secondsEl) secondsEl.textContent = seconds;

    if (distance < 0) {

        clearInterval(countdown);

        const timer = document.getElementById("timer");

        if (timer) {
            timer.innerHTML = "<h3>The Celebration Has Started!</h3>";
        }

    }

}, 1000);

// ==============================
// BACKGROUND MUSIC
// ==============================

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

if (music && musicBtn) {

    musicBtn.addEventListener("click", function () {

        if (music.paused) {

            music.play();
            musicBtn.innerHTML = "⏸ Pause Music";

        } else {

            music.pause();
            musicBtn.innerHTML = "▶ Play Music";

        }

    });

}


// ==============================
// SHARE BUTTON
// ==============================

const shareBtn = document.getElementById("shareBtn");

if (shareBtn) {

    shareBtn.addEventListener("click", async () => {

        if (navigator.share) {

            try {

                await navigator.share({
                    title: "Birthday & Christening Invitation",
                    text: "You're invited to celebrate with us!",
                    url: window.location.href
                });

            } catch (err) {

                console.error("Share failed:", err);

            }

        } else {

            navigator.clipboard.writeText(window.location.href);

            alert("Invitation link copied to clipboard!");

        }

    });

}

// ==============================
// SMOOTH SCROLL
// ==============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({

            behavior: "smooth"

        });

    });

});

window.onclick = function(event){

    const modal = document.getElementById("galleryModal");

    if(event.target == modal){

        closeGallery();

    }

}

// ==============================
// LOADER (TEST)
// ==============================

const loader = document.getElementById("loader");

setTimeout(() => {

    if (loader) {
        loader.style.opacity = "0";

        setTimeout(() => {
            loader.style.display = "none";
        }, 500);
    }

}, 2000);

// ==============================
// SCROLL ANIMATION
// ==============================

const sections = document.querySelectorAll(".animate-section");

const observer=new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:.15
});

sections.forEach(section=>{

    observer.observe(section);

});

// ==============================
// CURSOR SPARKLES
// ==============================

document.addEventListener("mousemove", function(e){

    const sparkle = document.createElement("div");

    sparkle.className = "sparkle";

    sparkle.style.left = e.clientX + "px";

    sparkle.style.top = e.clientY + "px";

    document.getElementById("sparkle-container").appendChild(sparkle);

    setTimeout(()=>{

        sparkle.remove();

    },800);

});

// ==============================
// CURSOR BUTTERFLY
// ==============================

document.addEventListener("DOMContentLoaded", () => {

    const butterfly = document.getElementById("cursorButterfly");

    if(!butterfly) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    let butterflyX = mouseX;
    let butterflyY = mouseY;

    document.addEventListener("mousemove",(e)=>{

        mouseX = e.clientX;
        mouseY = e.clientY;

    });

    function animate(){

        butterflyX += (mouseX - butterflyX) * 0.12;
        butterflyY += (mouseY - butterflyY) * 0.12;

        butterfly.style.left = butterflyX + "px";
        butterfly.style.top = butterflyY + "px";

        requestAnimationFrame(animate);

    }

    animate();

});