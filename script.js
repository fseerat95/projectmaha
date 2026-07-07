/* ==========================================================
   PROJECT MAHA 🌸
   Version 2.0
   PART 1D.1
========================================================== */

/* ==========================================================
   ELEMENTS
========================================================== */

const loadingScreen = document.getElementById("loading-screen");
const beginButton = document.getElementById("begin-btn");

/* ==========================================================
   LOADING SCREEN
========================================================== */

window.addEventListener("load", () => {

    setTimeout(() => {

        loadingScreen.style.opacity = "0";
        loadingScreen.style.visibility = "hidden";

    }, 3400);

});

/* ==========================================================
   BEGIN BUTTON
========================================================== */

beginButton.addEventListener("click", () => {

    const chapterTwo = document.getElementById("chapter-two");

    chapterTwo.scrollIntoView({

        behavior: "smooth"

    });

});
/* ==========================================================
   FALLING CHERRY BLOSSOMS
========================================================== */

const petalsContainer = document.getElementById("petals");

function createPetal(){

    const petal = document.createElement("div");

    petal.classList.add("petal");

    petal.innerHTML = "🌸";

    petal.style.left = Math.random() * window.innerWidth + "px";

    petal.style.animationDuration =
        (8 + Math.random() * 6) + "s";

    petal.style.fontSize =
        (14 + Math.random() * 18) + "px";

    petal.style.opacity =
        0.5 + Math.random() * 0.5;

    petalsContainer.appendChild(petal);

    setTimeout(()=>{

        petal.remove();

    },15000);

}

setInterval(createPetal,450);
/* ==========================================================
   CURSOR MAGIC
========================================================== */

const cursor = document.getElementById("cursor");

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

let cursorX = mouseX;
let cursorY = mouseY;

document.addEventListener("mousemove",(event)=>{

    mouseX = event.clientX;
    mouseY = event.clientY;

    createStar(event.clientX,event.clientY);

});

/* ==========================================================
   SMOOTH FOLLOW
========================================================== */

function animateCursor(){

    cursorX += (mouseX - cursorX) * 0.18;
    cursorY += (mouseY - cursorY) * 0.18;

    cursor.style.left = cursorX + "px";
    cursor.style.top = cursorY + "px";

    requestAnimationFrame(animateCursor);

}

animateCursor();

/* ==========================================================
   STAR TRAIL
========================================================== */

function createStar(x,y){

    if(Math.random()>.35) return;

    const star = document.createElement("div");

    star.className="cursor-star";

    const icons=[
        "✨",
        "⭐",
        "💖"
    ];

    star.innerHTML =
        icons[Math.floor(Math.random()*icons.length)];

    star.style.left=x+"px";
    star.style.top=y+"px";

    star.style.fontSize=
        (10+Math.random()*10)+"px";

    document.body.appendChild(star);

    setTimeout(()=>{

        star.remove();

    },900);

}
/* ==========================================================
   MEMORY BOOK
========================================================== */

const pages = document.querySelectorAll(".memory-page");

const nextBtn = document.getElementById("next-page");
const prevBtn = document.getElementById("prev-page");
const pageNumber = document.getElementById("page-number");

let currentPage = 0;

function updateBook(){

    pages.forEach(page => page.classList.remove("active"));

    pages[currentPage].classList.add("active");

    pageNumber.textContent = `Page ${currentPage + 1} of ${pages.length}`;

    prevBtn.disabled = currentPage === 0;
    nextBtn.disabled = currentPage === pages.length - 1;

}

nextBtn.addEventListener("click",()=>{

    if(currentPage < pages.length - 1){

        currentPage++;

        updateBook();

    }

});

prevBtn.addEventListener("click",()=>{

    if(currentPage > 0){

        currentPage--;

        updateBook();

    }

});

updateBook();
/* ==========================================
   MEMORY POPUP
========================================== */

const popup = document.getElementById("memoryPopup");
const popupTitle = document.getElementById("memoryTitle");
const popupText = document.getElementById("memoryText");
const closePopup = document.getElementById("closePopup");

const polaroids = document.querySelectorAll(".polaroid");

polaroids.forEach(photo => {

    photo.addEventListener("click", () => {

        popupTitle.textContent = photo.dataset.title;

        popupText.textContent = photo.dataset.memory;

        popup.classList.add("show");

    });

});

closePopup.addEventListener("click", () => {

    popup.classList.remove("show");

});

popup.addEventListener("click",(e)=>{

    if(e.target === popup){

        popup.classList.remove("show");

    }

});
/* ==========================================
   OPEN LETTERS
========================================== */

/* ==========================================
   SCROLL REVEAL
========================================== */

const hiddenElements = document.querySelectorAll(".hidden");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:.15
});

hiddenElements.forEach(el=>{

    observer.observe(el);

});
/* ==========================================
   FINAL LETTER
========================================== */

const openLetter = document.getElementById("openLetter");
const letterPopup = document.getElementById("letterPopup");
const closeLetter = document.getElementById("closeLetter");

openLetter.addEventListener("click", () => {

    letterPopup.style.display = "flex";

});
    const endingOverlay = document.getElementById("endingOverlay");

function showLine(id, text, delay){

    setTimeout(()=>{

        const line = document.getElementById(id);

        line.textContent = text;

        line.style.opacity = "1";

    }, delay);

}

closeLetter.addEventListener("click", () => {

    letterPopup.style.display = "none";

    endingOverlay.style.display = "flex";

    showLine("line1","Thirteen years.",600);

    showLine("line2","Thousands of memories.",2200);

    showLine("line3","One forever best friend.",3800);

    showLine("line4","See you soon, InSha'Allah. 🌸",6000);

    showLine(
        "line5",
`Love,

Your forever neighbour ❤️

P.S.
You're never getting rid of me...

...and meri ammi k haath ki macroni. 🍝😂`,
8500);

});






letterPopup.addEventListener("click", (e) => {

    if(e.target === letterPopup){

        letterPopup.style.display = "none";

    }

});
/* ===================================
   OPEN WHEN LETTERS
=================================== */

const openPopup = document.getElementById("openWhenPopup");
const openPopupTitle = document.getElementById("popupTitle");
const openPopupText = document.getElementById("popupText");
const closeOpenPopup = document.getElementById("closeOpenWhen");

const letters = {

    1: {
        title: "When you miss me ❤️",
        text: `Hi baby, there is no doubt I miss you a lot to I miss everything we did together paglon ki tarha in your apartment after maghrib, that one time we both wanted to see chotay chotay kittens aur jb hum neechay wo aik pani k tank ki lid pe baith kr trauma dump krte thay, that one time you made chowmein aur Anna aur main knife pe lar rahay thay listening to songs on your TV I miss it all I miss you too I miss the hugs you gave when we met and maar khana over some stupid shit I did playing TV time coco and eye eye (jisme aik namoona koi lait kr pakarta tha) I miss laying and you are bad eating your brain and your food playing chocolate chocolate all oh and Ali and your fights playing hops scotch inshallah we will recreate those days very soon don't worry and I will bring you flowers like always I know you miss me and I miss you more but we will get to see each other very soon then we can do awaragrdi together we will buy a tab of ice cream and we will watch a sad movie while eating it or a horror one that's up to you to decide we will probably need to share the bad when you come aur Anna ko zameen pe sula dain ge😝`
    },

    2: {
        title: "When you can't sleep 🌙",
        text: `Hey hey heyyyyyy so I had someone having trouble with sleeping don't worry it's okay aap ki best friend hainaaa sbse pehlay you can just call me you know but if you are not in the mood to that's okay that's why I am writing you this virtual letter I want to make sure you know that I am here for you no matter what I want you to know that I will wait for you is long as it takes to provide you everything a drop of love that you deserve because that's what friends are for I know think that should get heavy but no that's I will always be there for you when things where you down if anyone hurts you and you kill them you know I'll be the biggest support I will literally proved the murder right and well deserved if you kill someone I will always support you in everyti session that you make and I will love you for who you are I always have  `
    },

    3: {
        title: "When you're bored ☁️",
        text: `Hi hi hi
I heard you're bored so, list of things I love about you, remember when and think we will try when you come home 
Here is the key to it 
~remember when 
• things we will try when you come 
× things that I love about you 

•night walks
× the way you guide me when I am being stupid 
~the first time we met 
• burns road ka street food 
~ giving zero fucks about my tuition teacher scolding us when we played 
×the way you support me 
~ the way you used to get mad at me for going for cycling 
• Eat a  whole cake together 
× your pyaray pyaray baal
~ sumbol se mehendi lagwana
× your dressing sense 
• matching jewellery 
~making Eid cards for each other 
× that one cherry centred body mist you apply 
• baking 
~ calling me a lesbian when I looked up at you while putting on mascara 
× your nailsss
• watch a movie together 
× the way you greet people is so sweet 
~ racing home and screaming "winner" every time in the evening 

There is a lot more than this but I hope you enjoyed it 💖`
    },

    4: {
        title: "When you finish highschool 🌸",
        text: `So proud of my baby I hope you know I mean it when I say how proud I am of you you are an absolute insane and only and I mean that in the best way you have defeated many hours babe and I see you I mean look at yourself you put and so much work so much effort and you achieve so much I couldn't be any happier for you you really inspire me with the way you do things the way you've come so for in life even with so many things in your way I generally I'm so proud of you locate you all run up finished high school the same get who I met when she was in primary school niddy glasses a baby my baby you come so far but don't stop don't ever stop moving forward okay and if anyone or anything else in the way remember and just a phone call away and I will literally put those things on fire that stop you once again I'm sooo sooo sooo proud of you 
I love you so much`
    },

    5: {
        title: "When you're sad ",
        text: `You're sad
Hi baby, 
I heard your sad what happened call me I text me if you want or if you need to it's okay if you don't you will be okay you can so strong my heart you inspire so many people you had turns of shit to go through and look at you you face it all I know you would walk through hell and still come out on the other side the huge smil on your face or laughing that's how strong you are look around you there are so many people love you your sisters your friend your family my family me we all love you so so much and we all look up to you you are the sweetest person I have no and definitely the song whatever facing right now will sown be over inshallah I'll pray for you I always do be a little strong, you've got this`
    },

    6: {
        title: "Read this anytime ❤️",
        text: `I don’t even know where to start, because words will never be enough to explain how much you mean to me. You are truly the most beautiful part of my life, and I honestly can’t imagine my world without you in it. You’re not just my best friend — you are my safe place, my happiness, my biggest supporter, and the person who makes life feel lighter, brighter, and a lot less scary You’ve seen me at my worst, when I felt broken, and instead of walking away, you held me tighter and reminded me that I was never alone. You’ve laughed with me on my happiest days and wiped my tears on the hardest ones. That’s the kind of love and friendship people pray for, and I’m so lucky that I found it in you. Every moment with you — whether it’s crazy fun, endless talks, or even comfortable silence is a memory I’ll always hold close to my heart What I love the most is that with you, I can just be me. No pretending, no masks — just the real me, and you love me anyway. That’s rare, and that’s why you’re irreplaceable You’re my person — the one I can trust with my secrets, my laughter, my dreams, and even my fears. And I promise you, no matter what happens, I’ll always be by your side, just like you’ve always been by mine.Thank you, Maha, for every little thing you do — the way you listen, the way you care, the way you love without conditions. I hope you know that you’re one of the greatest blessings in my life, and I’ll never stop being grateful for you. I love you endlessly, more than words, more than distance, more than time. You’ll always be my forever friend, my sweetest memory, and my favorite human in the whole world. `
    }

};

document.querySelectorAll(".letter-card").forEach(card => {

    card.addEventListener("click", () => {

        const letter = letters[card.dataset.id];

        openPopupTitle.textContent = letter.title;

        openPopupText.innerHTML = letter.text.replace(/\n/g, "<br><br>");

        openPopup.style.display = "flex";

    });

});

    closeOpenPopup.addEventListener("click", () => {

    openPopup.style.display = "none";

    });
openPopup.addEventListener("click", (e) => {

    if(e.target===openPopup) {

       openPopup.style.display="none";

    }

});
/* ===================================
   SURPRISE LETTER
=================================== */

const surpriseEnvelope = document.getElementById("surpriseEnvelope");
const surprisePopup = document.getElementById("surprisePopup");
const closeSurprise = document.getElementById("closeSurprise");

surpriseEnvelope.addEventListener("click", () => {

    surprisePopup.style.display = "flex";

});

closeSurprise.addEventListener("click", () => {

    surprisePopup.style.display = "none";

});

surprisePopup.addEventListener("click", (e) => {

    if (e.target === surprisePopup) {

        surprisePopup.style.display = "none";

    }

});