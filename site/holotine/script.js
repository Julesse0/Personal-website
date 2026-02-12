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
        "https://media1.tenor.com/m/GLZZKZJyJAEAAAAd/dance-dancing-duck.gif",
        "https://media1.tenor.com/m/ftIdGu_3lZ4AAAAd/shuba-shuba-shuba-dance.gif",
        "https://media.tenor.com/PsaTQ6REOI4AAAAi/amelia-amelia-watson.gif",
        "https://media.tenor.com/XjPaXRC4BmUAAAAi/amelia-watson-hololive.gif",
        "https://media.tenor.com/FuG658V-9s4AAAAi/inugami-korone-hololive.gif",
        "https://cdn.discordapp.com/emojis/879827478338764830.gif",
        "https://cdn.discordapp.com/emojis/821072645016649738.gif",
        "https://cdn.discordapp.com/emojis/815693082866876477.gif",
        "https://cdn.discordapp.com/emojis/790145848306040852.gif",
        "https://media.discordapp.net/attachments/1026445486577688617/1164494332519272488/suba_loli_gif.gif",
        "https://cdn.discordapp.com/emojis/1203047560072273991.gif",
        "https://cdn.discordapp.com/emojis/1203038728139051079.gif",
        "https://cdn.discordapp.com/emojis/1190323073010913410.gif",
        "https://cdn.discordapp.com/emojis/1155303603687399434.gif",
        "https://cdn.discordapp.com/emojis/1162961860732125245.gif",
        "https://cdn.discordapp.com/emojis/1190564730000125972.gif",
        "https://cdn.discordapp.com/emojis/1190565089573601301.gif",
        "https://cdn.discordapp.com/emojis/1203038728139051079.gif",
        "https://cdn.discordapp.com/emojis/1136736168399097919.gif",
        "https://cdn.discordapp.com/emojis/1203039886433587250.gif",
        "https://cdn.discordapp.com/emojis/1203036449155584060.gif",
        "https://cdn.discordapp.com/emojis/1203041146998095932.gif",
        "https://cdn.discordapp.com/emojis/1203031912411562044.gif",
        "https://cdn.discordapp.com/emojis/1190565352376107050.gif",
        "https://cdn.discordapp.com/emojis/1190565374115205121.gif",
        "https://cdn.discordapp.com/emojis/1203033466514440212.gif",
        "https://cdn.discordapp.com/emojis/1203035994333511710.gif",
        "https://cdn.discordapp.com/emojis/811797007835594784.gif",
        "https://cdn.discordapp.com/emojis/1003668088597790730.gif",
        "https://cdn.discordapp.com/emojis/855375731893993482.gif",
        "https://cdn.discordapp.com/emojis/794225852581675029.gif",
        "https://cdn.discordapp.com/emojis/834364303091302400.gif",
        "https://media.discordapp.net/attachments/709314570161750070/949527638756716544/01-Good.gif",
        "https://cdn.discordapp.com/emojis/815293344531480596.gif",
        "https://cdn.discordapp.com/emojis/850634823276953610.gif",
        "https://cdn.discordapp.com/emojis/859795908962156544.gif",
        "https://cdn.discordapp.com/emojis/858744224710000640.gif",
        "https://cdn.discordapp.com/emojis/830006840682610688.gif",
        "https://cdn.discordapp.com/emojis/830438373603934239.gif",
        "https://cdn.discordapp.com/emojis/756863495630225428.gif",
        "https://cdn.discordapp.com/emojis/807349568332103752.gif",
        "https://cdn.discordapp.com/emojis/827470487323803688.gif",
        "https://cdn.discordapp.com/emojis/833498017029685289.gif",
        "https://cdn.discordapp.com/emojis/829152157613817857.gif",
        "https://cdn.discordapp.com/emojis/847820831967281202.gif",
        "https://cdn.discordapp.com/emojis/882040518828228668.gif",
        "https://cdn.discordapp.com/emojis/866807790931410974.gif",
        "https://cdn.discordapp.com/emojis/777961430887694336.gif",
    ];

    const yesGifs = [
        "https://cdn.discordapp.com/emojis/1030986864024367124.gif",
        "https://cdn.discordapp.com/emojis/1030986864024367124.gif",
        "https://cdn.discordapp.com/emojis/1080406938849906779.gif",
        "https://cdn.discordapp.com/emojis/1047467794951839835.gif",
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