document.addEventListener('DOMContentLoaded', function() {
    const yesButton = document.getElementById('yesButton');
    const noButton = document.getElementById('noButton');
    const valentineImage = document.querySelector('.valentine-image');
    let noCount = 0;

    const yesSound = new Audio('assert/chipi.mp3');
    yesSound.loop = true;

    const Sound = new Audio('assert/cupid.mp3');
    Sound.loop = true;
    Sound.play();

    const noGifs = [
        "https://media.tenor.com/Zl7oQQJGmC0AAAAj/menhera-chibi.gif",
        "https://media.tenor.com/1gO3RRZTkp8AAAAj/menhera-chan-stare.gif",
        "https://media.tenor.com/SfGucRkTtTUAAAAj/menhera.gif",
        "https://media.tenor.com/jsIerQKVQaUAAAAj/slap-table.gif",
        "https://media.tenor.com/RY9NX67klacAAAAj/sad-cute.gif",
        "https://media.tenor.com/5PXePpXKpnAAAAAj/love-happy.gif",
        "https://media.tenor.com/f8-9UL5OveIAAAAj/box-cute.gif",
        "https://media.tenor.com/rSVRBdjzROsAAAAj/menhera-chan-stare.gif",
        "https://media.tenor.com/H_JYeRrkZgAAAAAj/menhera.gif",
        "https://media.tenor.com/ruV-40RIAJQAAAAj/peek-menhera.gif",
        "https://media.tenor.com/Wv6QofU2fLQAAAAj/jinx-flipzflops.gif",
        "https://media.tenor.com/y-5Cz6bL8U4AAAAj/cry-floor.gif",
        "https://media.tenor.com/JGTZSAdXdpIAAAAj/dios.gif",
        "https://media.tenor.com/vaT2JVJm1OkAAAAj/menhera-chan.gif",
        "https://media.tenor.com/CwFHlBxIzr8AAAAj/menhera-goofy.gif",
        "https://media.tenor.com/9g4-bg6B82sAAAAj/menhera-chan.gif",
        "https://media.tenor.com/bxxmqORsFmYAAAAj/button-smash.gif",
        "https://media.tenor.com/PsqSjsWBQgkAAAAj/yaay-anime.gif",
        "https://media.tenor.com/irtqtTnC7W8AAAAj/menhera-kun-cuspindo.gif",
        "https://media.tenor.com/vvjlY-_iFFoAAAAM/menhera-chan.gif",

    ];

    const yesGifs = [
        "https://media.tenor.com/dQPuxEM_gxkAAAAM/menherachan-in-love.gif",
        "https://media.tenor.com/TuFX-xkyz4sAAAAj/run-happy.gif",
        "https://media.tenor.com/gDFrYK5sYSEAAAAj/menhera-chan.gif",
        "https://media.tenor.com/FMR75MjeyWsAAAAj/deredere-anime.gif",
        "https://media.tenor.com/SNFT77OOWlwAAAAj/menhera-chan.gif",
        "https://media.tenor.com/Ibg6SK4rLUQAAAAj/ok-menhera.gif",
        "https://media.tenor.com/Hvr9YKGXPyoAAAAM/music-instrument.gif",
        "https://media.tenor.com/v1y8i3QG4foAAAAj/white-heart.gif",
        "https://media.tenor.com/dLyUHPL976UAAAAj/love-in-love.gif",
        "https://media.tenor.com/uPqAeCeFDkkAAAAj/%E5%B9%B8%E7%A6%8F%E7%88%B1%E5%BF%83-happy.gif",
    ];

    noButton.addEventListener('click', function() {
        noCount++;
        const phrases = [
            "Non",
            "Es-tu sûre ?",
            "Vraiment sûre ?",
            "Réfléchis encore !",
            "Dernière chance !",
            "Certainement pas ?",
            "Tu en es vraiment sûre ?",
            "Ça pourrait être une erreur !",
            "As-tu vraiment un cœur ?",
            "Réfléchis encore une fois !",
            "Ne sois pas si dure !",
            "As-tu changé d'avis ?",
            "Voudrais-tu réfléchir de nouveau ?",
            "Est-ce ta réponse finale ?",
            "Tu me brises le cœur ;(",
        ];
        
        const phraseIndex = noCount % phrases.length;
        noButton.innerText = phrases[phraseIndex];
        const randomNoGifIndex = Math.floor(Math.random() * noGifs.length);
        valentineImage.src = noGifs[randomNoGifIndex];

        yesButton.style.fontSize = (noCount * 20 + 16) + 'px';
        Sound.play();
    });
    
    yesButton.addEventListener('click', function() {
        Sound.pause();
        Sound.currentTime = 0;
        const randomYesGifIndex = Math.floor(Math.random() * yesGifs.length);
        valentineImage.src = yesGifs[randomYesGifIndex];
        valentineImage.classList.add('valentine-image');
        const newText = `
            Chipi chipi chapa chapa
            Dubi dubi daba daba
            Mágico mi dubi dubi
            Bum, bum, bum, bum
            Chipi chipi chapa chapa
            Dubi dubi daba daba
            Mágico mi dubi dubi
        `;
        document.querySelector('h1').innerText = newText;
        
        yesButton.style.display = 'none';
        noButton.style.display = 'none';
        yesSound.play();
    });
});