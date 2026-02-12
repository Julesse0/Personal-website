const $ = mdui.$;

//varible
var audioList = [];  // will be loaded later

let firstSquish = true;
//end varible

//language support
const LANGUAGES = {
    "_": { fallbackLanguage: "en" },
    "en": {
        audioList: [
            "audio/minato1.mp3",
            "audio/minato2.mp3",
            "audio/minato3.mp3",
            "audio/minato4.mp3",
            "audio/minato5.mp3",
            "audio/minato6.mp3",
            "audio/minato7.mp3",
            "audio/minato8.mp3",
            "audio/minato9.mp3",
            "audio/minato10.mp3",
            "audio/minato11.mp3",
            "audio/minato12.mp3",
            "audio/minato13.mp3",
            "audio/minato14.mp3",
            "audio/minato15.mp3",
            "audio/minato16.mp3",
            "audio/minato17.mp3",
            "audio/minato18.mp3",
            "audio/minato19.mp3",
            "audio/minato20.mp3",
            "audio/minato21.mp3",
            "audio/minato22.mp3",
            "audio/minato23.mp3",
            "audio/minato24.mp3",
            "audio/minato25.mp3",
            "audio/minato26.mp3",
            "audio/minato27.mp3",
            "audio/minato28.mp3",
        ],
        texts: {
            "page-title": "Welcome to : aqua clicker~",
            "doc-title": "minato aqua~",
            "page-descriptions": "The website for aqua, the cutest <del>maid</del> in the hololive universe.",
            "counter-descriptions": ["Aqua~ has been squished for", "Aqua has been aqua~ed for"],
            "counter-unit": "times",
            "counter-button": ["Squish the Aqua~!", "Aqua sama~!"],
        },
        cardImage: "img/card_aqua.jpg"
    }, "fr": {
        audioList: [
            "audio/minato1.mp3",
            "audio/minato2.mp3",
            "audio/minato3.mp3",
            "audio/minato4.mp3",
            "audio/minato5.mp3",
            "audio/minato6.mp3",
            "audio/minato7.mp3",
            "audio/minato8.mp3",
            "audio/minato9.mp3",
            "audio/minato10.mp3",
            "audio/minato11.mp3",
            "audio/minato12.mp3",
            "audio/minato13.mp3",
            "audio/minato14.mp3",
            "audio/minato15.mp3",
            "audio/minato16.mp3",
            "audio/minato17.mp3",
            "audio/minato18.mp3",
            "audio/minato19.mp3",
            "audio/minato20.mp3",
            "audio/minato21.mp3",
            "audio/minato22.mp3",
            "audio/minato23.mp3",
            "audio/minato24.mp3",
            "audio/minato25.mp3",
            "audio/minato26.mp3",
            "audio/minato27.mp3",
            "audio/minato28.mp3",
        ],
        texts: {
            "page-title": "Bienvenue sur : aqua clicker~",
            "doc-title": "minato aqua~",
            "page-descriptions": "Le site web pour aqua, <del>la maid</del> la plus mignonne de l'univers hololive.",
            "counter-descriptions": ["Aqua~ a été écrasé pour la", "Aqua a été aqua~ed pour la"],
            "counter-unit": "fois",
            "counter-button": ["Ecrase Aqua~!", "Aqua sama~!"],
        },
        cardImage: "img/card_aqua.jpg"
    }
};

var current_language = localStorage.getItem("lang") || "en";
if (current_language != "en") {
    document.getElementById("language-selector").value = current_language;
};

function multiLangMutation() {
    let curLang = LANGUAGES[current_language];
    let localTexts = curLang.texts;
    Object.entries(localTexts).forEach(([textId, value]) => {
        if (!(value instanceof Array))
            if (document.getElementById(textId) != undefined)
                document.getElementById(textId).innerHTML = value;
    });
    refreshDynamicTexts()
    document.getElementById("herta-card").src = curLang.cardImage;
};

multiLangMutation()
document.getElementById("language-selector").addEventListener("change", (ev) => {
    current_language = ev.target.value;
    localStorage.setItem("lang", ev.target.value);
    multiLangMutation();
});

function getLocalAudioList() {
    return LANGUAGES[current_language].audioList;
};
//end language support

const getTimestamp = () => Date.parse(new Date());

const globalCounter = document.querySelector('#global-counter');
const localCounter = document.querySelector('#local-counter');
let globalCount = 0;
let localCount = localStorage.getItem('count-v2') || 0;
// stores counts from clicks until 5 seconds have passed without a click
let heldCount = 0;

function getGlobalCount(duration = null, callback = null) {
    // duration: in milliseconds, how long will it take to animate the numbers, in total.
    fetch('https://kuru-kuru-count-api.onrender.com/sync', { method: 'GET' })
        .then((response) => response.json())
        .then((data) => {
            globalCount = data.count;
            // animate counter starting from current value to the updated value
            const startingCount = parseInt(globalCounter.textContent.replace(/,/g, ''));
            (animateCounter = () => {
                const k = 5;
                var currentCount = parseInt(globalCounter.textContent.replace(/,/g, ''));
                const step = (globalCount - startingCount) * 1.0 / (duration || 200) * k;  // how many numbers it'll fly through, in 1ms
                console.log(duration, step)
                if (currentCount < globalCount) {
                    currentCount += step;
                    globalCounter.textContent = Math.ceil(currentCount).toLocaleString('en-US');
                    setTimeout(animateCounter, k);
                } else {
                    globalCounter.textContent = globalCount.toLocaleString('en-US');
                    if (callback != null) {
                        callback();
                    }
                }
            })();
        })
        .catch((err) => console.error(err));
};
// initialize counters
localCounter.textContent = localCount.toLocaleString('en-US');

let prevTime = 0;
// update global count every 10 seconds when tab is visible
const UPDATE_INTERVAL = 10000;
function updateGlobalCount(first = false) {
    if ((getTimestamp() - prevTime > UPDATE_INTERVAL) || first) {
        getGlobalCount(first ? 200 : UPDATE_INTERVAL, () => {
            updateGlobalCount();
        });
    } else {
        setTimeout(updateGlobalCount, 1000);  // check it 1sec later
    }
};

updateGlobalCount(true);

function update(e, resetCount = true) {
    // update global count
    const data = {
        count: heldCount,
        e: e // check if request is triggered by event
    };

    fetch('https://kuru-kuru-count-api.onrender.com/update', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    })
        .then(() => {
            // update local count
            localStorage.setItem('count-v2', localCount);
            if (resetCount) heldCount = 0;
        })
        .catch((err) => console.error(err));
};

let timer;

//counter button
const counterButton = document.querySelector('#counter-button');
counterButton.addEventListener('click', (e) => {
    prevTime = getTimestamp();

    heldCount++;
    localCount++;
    globalCount++;

    if (heldCount === 10) {
        // update on 10 counts
        update(e, false);
        heldCount -= 10;
    } else {
        // update 5 seconds after last click
        clearTimeout(timer);
        timer = setTimeout(() => update(e), 5000);
    }

    localCounter.textContent = localCount.toLocaleString('en-US');
    globalCounter.textContent = globalCount.toLocaleString('en-US');

    triggerRipple(e);

    playKuru();
    animateHerta();
    refreshDynamicTexts();
});

var cachedObjects = {};

function tryCacheUrl(origUrl) {
    // check if the object is already cached
    if (cachedObjects[origUrl]) {
        return cachedObjects[origUrl];
    } else {
        // start caching it
        setTimeout(() => {
            fetch(origUrl)
                .then((response) => response.blob())
                .then((blob) => {
                    // Create a blob URL for the object
                    const blobUrl = URL.createObjectURL(blob);
                    // get the object cached by storing the blob URL in the cachedObjects object
                    cachedObjects[origUrl] = blobUrl;
                })
                .catch((error) => {
                    console.error(`Error caching object from ${origUrl}: ${error}`);
                });
        }, 1);
        return origUrl;
    }
};


tryCacheUrl("img/aqua1.gif");
tryCacheUrl("img/aqua2.gif");
tryCacheUrl("img/aqua3.gif");
tryCacheUrl("img/aqua4.gif");
tryCacheUrl("img/aqua5.gif");
tryCacheUrl("img/aqua6.gif");
tryCacheUrl("img/aqua7.gif");
tryCacheUrl("img/aqua8.gif");

function randomChoice(myArr) {
    const randomIndex = Math.floor(Math.random() * myArr.length);
    const randomItem = myArr[randomIndex];
    return randomItem;
};

function getRandomAudioUrl() {
    var localAudioList = getLocalAudioList()
    if (current_language == "en" || current_language == "fr") {
        const randomIndex = Math.floor(Math.random() * 27) + 1; //kuruto audio only play once at first squish
        const randomItem = localAudioList[randomIndex];
        return randomItem;
    }
    const randomIndex = Math.floor(Math.random() * localAudioList.length);
    const randomItem = localAudioList[randomIndex];
    return randomItem;
};

function playKuru() {
    let audioUrl;

    if (firstSquish) {
        firstSquish = false;
        audioUrl = getLocalAudioList()[0]; //get kuruto audio at first squish, then never again
    } else {
        audioUrl = getRandomAudioUrl();
    }

    let audio = new Audio(tryCacheUrl(audioUrl));

    audio.play();

    audio.addEventListener("ended", function () {
        this.remove();
    });
};

function animateHerta() {
    let id = null;

    const random = Math.floor(Math.random() * 8) + 1;
    const elem = document.createElement("img");
    elem.src = tryCacheUrl(`img/aqua${random}.gif`);
    elem.style.position = "absolute";
    elem.style.right = "-500px";
    elem.style.top = counterButton.getClientRects()[0].bottom + scrollY - 430 + "px"
    elem.style.zIndex = "-10";
    document.body.appendChild(elem);

    let pos = -500;
    const limit = window.innerWidth + 500;
    clearInterval(id);
    id = setInterval(() => {
        if (pos >= limit) {
            clearInterval(id);
            elem.remove()
        } else {
            pos += 20;
            elem.style.right = pos + 'px';
        }
    }, 12);
};

function triggerRipple(e) {
    let ripple = document.createElement("span");

    ripple.classList.add("ripple");

    const counter_button = document.getElementById("counter-button");
    counter_button.appendChild(ripple);

    let x = e.clientX - e.target.offsetLeft;
    let y = e.clientY - e.target.offsetTop;

    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;

    setTimeout(() => {
        ripple.remove();
    }, 300);
};
//end counter button

function refreshDynamicTexts() {
    let curLang = LANGUAGES[current_language];
    let localTexts = curLang.texts;
    Object.entries(localTexts).forEach(([textId, value]) => {
        if (value instanceof Array)
            if (document.getElementById(textId) != undefined)
                document.getElementById(textId).innerHTML = randomChoice(value);
    });
};

// CN mirror check
if (location.hostname == "herta.ft2.ltd" || location.hostname == "hertakuru.netlify.app") {
    document.getElementById("access-via-tip-parent").innerHTML = "<p id='access-via-mirror'>Congratulations! You are using a mirror site, which should speed up access within China (Mainland) and some regions. Click here to <a href='https://duiqt.github.io/herta_kuru/'>visit the source site on GitHub Pages</a>.</p>";
    multiLangMutation();
} else {
    document.getElementById("access-via-tip-parent").innerHTML = "<p id='access-via-pages'>You're currently accessing via GitHub Pages. For users in China (Mainland) or some regions, click <a href='https://duiqt.github.io/herta_kuru/'>here to access the mirror on Netlify</a>.</p>";
    multiLangMutation();
}

// document.getElementById("credits-dialog").style.display = "none";
// fetch("credits.json").then(response => response.json()).then((data) => {
//     for (let i = 0; i < data.contributors.length; i++) {
//         var current = data.contributors[i];
//         document.getElementById("credits-dialog").innerHTML += `<div class="credit"><img src="${current.icon}" class="credits-head-img" /><div class="credit-usr-info"><p></p></div></div>`;
//     }
// });
function show_credits() {
    let myDialog = document.getElementById('credits-dialog');

    myDialog.showModal();
}