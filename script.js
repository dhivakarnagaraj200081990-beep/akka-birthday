function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");
}


// ==================================
// LOGIN SYSTEM
// ==================================

document.getElementById("loginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("username").value.trim().toLowerCase();
    const password = document.getElementById("password").value;

    if (name === "akka" && password === "ILOVEYOU") {

        showPage("birthdayPage");
        startConfetti();

    } else {

        document.getElementById("loginMessage").innerText =
        "Wrong Details! Try Again ❤️";

    }

});


// ==================================
// BIRTHDAY CONFETTI ANIMATION
// ==================================

function startConfetti() {

    const container = document.getElementById("confetti");

    const symbols = ["❤️", "✨", "🎉", "💗", "⭐", "🎊"];

    container.innerHTML = "";

    for (let i = 0; i < 60; i++) {

        const piece = document.createElement("span");

        piece.className = "confetti-piece";

        piece.innerText =
        symbols[Math.floor(Math.random() * symbols.length)];

        piece.style.left = Math.random() * 100 + "%";

        piece.style.animationDelay = Math.random() * 3 + "s";

        container.appendChild(piece);

    }

    setTimeout(() => {
        container.innerHTML = "";
    }, 8000);

}


// ==================================
// OPEN MAGICAL UNIVERSE
// ==================================

function openUniverse() {

    showPage("universePage");

}


// ==================================
// SIX STARS CONTENT
// ==================================

function showStar(number) {

    showPage("surprisePage");

    const content = document.getElementById("starContent");

    let surprise = "";

    switch(number) {

        // STAR 1
        case 1:

            surprise = `
                <h1>🌸 என் அன்பு அக்காவிற்கு 🌸</h1>

                <p>
                இந்த அழகான உலகத்திற்கு உன்னை
                அன்புடன் வரவேற்கிறேன்!

                உனக்காகவே இந்தச் சிறிய உலகத்தை
                உருவாக்கியிருக்கிறேன்.

                இதில் இருக்கும் ஒவ்வொரு நட்சத்திரமும்
                உனக்கான ஒரு அழகான ஆச்சரியம்.

                ஒவ்வொன்றாகத் திறந்து பார்!

                உன் முகத்தில் ஒரு சின்ன சிரிப்பு வந்தால்
                அதுவே எனக்குப் பெரிய மகிழ்ச்சி! ❤️
                </p>
            `;

            break;


        // STAR 2
        case 2:

            surprise = `
                <h1>❤️ நம் பாசமான உறவு ❤️</h1>

                <p>
                அக்கா என்ற உறவு மிகவும் அழகானது.

                சில நேரங்களில் சண்டை வரும்,
                சில நேரங்களில் கோபம் வரும்.

                ஆனால் எதுவாக இருந்தாலும்
                நம் பாசம் மட்டும் மாறாது.

                என்னுடைய வாழ்க்கையில்
                உன்னைப் போன்ற ஒரு அக்கா கிடைத்தது
                எனக்குக் கிடைத்த மிகப்பெரிய வரம்.

                என்றும் இப்படியே நம் பாசம் தொடரட்டும்! ❤️
                </p>
            `;

            break;


        // STAR 3
        case 3:

            surprise = `
                <h1>🎂 உனக்கான பிறந்தநாள் வாழ்த்துகள் 🎂</h1>

                <p>
                உன் வாழ்க்கையில் ஒவ்வொரு நாளும்
                மகிழ்ச்சியாக அமையட்டும்.

                நீ நினைக்கும் கனவுகள் அனைத்தும்
                நிஜமாகட்டும்.

                உன் முயற்சிகள் அனைத்திலும்
                வெற்றி கிடைக்கட்டும்.

                கவலைகள் மறைந்து,
                சந்தோஷங்கள் நிறையட்டும்.

                நீ எப்போதும் சிரித்துக்கொண்டே இருக்க வேண்டும்!

                இனிய பிறந்தநாள் வாழ்த்துகள் அக்கா! 💐
                </p>
            `;

            break;


        // STAR 4
        case 4:

            surprise = `
                <h1>🎁 உனக்கான ரகசியப் பரிசு 🎁</h1>

                <p>
                இந்தப் பரிசுக்குள் என்ன இருக்கிறது என்று
                உனக்குத் தெரியுமா?

                அதைத் திறந்து பார்த்துத் தெரிந்துகொள்!
                </p>

                <div class="gift" onclick="openGift()">
                    🎁
                </div>

                <p id="giftMessage">
                பரிசுப் பெட்டியைத் தொடு அக்கா!
                </p>
            `;

            break;


        // STAR 5
        case 5:

            surprise = `
                <div class="letter">

                    <h2>💌 என் அன்பு அக்காவிற்கு...</h2>

                    <p>
                    அன்புள்ள அக்காவிற்கு,

                    உனக்கு இனிய பிறந்தநாள் வாழ்த்துகள்!

                    என்னுடைய வாழ்க்கையில் நீ மிகவும்
                    முக்கியமான ஒருவர்.

                    உன்னுடைய அன்பு, அக்கறை,
                    பாசம் எல்லாமே எனக்கு மிகவும் சிறப்பானவை.

                    சில நேரங்களில் உன்னிடம் என் அன்பை
                    வார்த்தைகளால் சொல்ல முடியாமல் போகலாம்.

                    ஆனால் உன் மீது நான் வைத்திருக்கும்
                    பாசம் என்றும் குறையாது.

                    உன்னுடைய வாழ்க்கையில் எப்போதும்
                    மகிழ்ச்சியும், ஆரோக்கியமும்,
                    வெற்றியும் நிறைந்திருக்க வேண்டும்.

                    நீ ஆசைப்படும் அனைத்தும்
                    உனக்குக் கிடைக்க வேண்டும்.

                    எத்தனை வருடங்கள் ஆனாலும்
                    நம் பாசம் இப்படியே தொடர வேண்டும்.

                    என்றும் உன் அன்பான தம்பி! ❤️

                    இப்படிக்கு,
                    உன் செல்லத் தம்பி.
                    </p>

                </div>
            `;

            break;


        // STAR 6 - PHOTO GALLERY
        case 6:

            surprise = `
                <h1>📸 நம் அழகான நினைவுகள் 📸</h1>

                <p>
                இந்தப் புகைப்படங்கள் வெறும் படங்கள் அல்ல.

                நம் வாழ்க்கையில் மறக்க முடியாத
                அழகான தருணங்கள்!

                ஒவ்வொரு புகைப்படத்திலும்
                ஒரு கதை இருக்கிறது.

                இந்த நினைவுகள் என்றும் நம் மனதில்
                அழியாமல் இருக்கட்டும்! ❤️
                </p>

                <div class="gallery">

                    <img src="image/photo1.jpg.jpeg"
                    alt="நினைவு 1">

                    <img src="image/photo2.jpg.jpeg"
                    alt="நினைவு 2">

                    <img src="image/photo3.jpg.jpeg"
                    alt="நினைவு 3">

                </div>

                <p>
                நினைவுகள் என்றும் தொடரட்டும்! ❤️
                </p>
            `;

            break;


        default:

            surprise = "<h1>ஆச்சரியம் காத்திருக்கிறது! ❤️</h1>";

    }

    content.innerHTML = surprise;

}


// ==================================
// STAR 4 - GIFT OPENING
// ==================================

function openGift() {

    document.getElementById("giftMessage").innerHTML = `
        🎉 ஆச்சரியம்! 🎉

        இந்த உலகத்தில் எனக்குக் கிடைத்த
        மிகப்பெரிய பரிசு நீதான் அக்கா!

        என்றும் உன் தம்பியின் அன்பு உனக்காக! ❤️
    `;

    document.querySelector(".gift").innerHTML = "💝";

}


// ==================================
// BACK TO MAGICAL UNIVERSE
// ==================================

function backToUniverse() {

    showPage("universePage");

}


// ==================================
// END OF PROGRAM
// ==================================