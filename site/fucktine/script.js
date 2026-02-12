document.addEventListener('DOMContentLoaded', function() {
    const yesButton = document.getElementById('yesButton');
    const noButton = document.getElementById('noButton');
    const valentineImage = document.querySelector('.valentine-image');
    let noCount = 0;

    const yesSound = new Audio('assert/run.mp3');
    yesSound.loop = true;

    const Sound = new Audio('assert/cupid.mp3');
    Sound.loop = true;
    Sound.play();

    const noGifs = [
        "https://media.tenor.com/nkCsX1ctiO8AAAAi/ayame-nakiri.gif",
        "https://cdn.discordapp.com/emojis/1201960250291523675.gif",
        "https://media1.tenor.com/m/ZFp8DdKPY6EAAAAd/kok-cat.gif",
        "https://media.discordapp.net/attachments/697932824027594795/1151143887872720937/segs_alram.gif",
        "https://media1.tenor.com/m/cuA4azACK_MAAAAC/guinaifen-sex.gif",
        "https://media.discordapp.net/attachments/717498714259980378/1121451411880825002/aff34f36121c240939843e4a352b7444723874d79a582add81177158838cc148_1.gif",
        "https://cdn.discordapp.com/attachments/1090225420248567948/1094001273302429737/AAB1ABB9-0A13-4B84-85C0-1C8B93CE4FEF.gif?ex=65cfca95&is=65bd5595&hm=5beec963b94a786a27d1f4201337e77916d7d0fb8acc72d32616fd998463f8ff&",
        "https://cdn.discordapp.com/emojis/790145848306040852.gif",
        "https://cdn.discordapp.com/emojis/1014256301141926060.gif",
        "https://media1.tenor.com/m/mRL3o0cIymAAAAAd/gnome-yeahilift.gif",
        "https://media.discordapp.net/attachments/772892497579868210/1059782488773378098/6E83B059-3FC1-4767-AE1E-770C7D61593A.gif?ex=65cb465b&is=65b8d15b&hm=441cb08b8fcb06c2f8727591203ac5fdba0d1fc369c8971a6489db479bdb8b51&",
        "https://cdn.discordapp.com/emojis/886420126465929258.gif",
        "https://media.discordapp.net/attachments/929046900253032508/1064953876912025630/Arona_seq.gif?ex=65cba196&is=65b92c96&hm=565288c2fd99d0c8f6c89ff9fce810a9750b7ebebf22386a01fffac66affcd6b&",
        "https://cdn.discordapp.com/emojis/880479933858721842.gif",
        "https://cdn.discordapp.com/emojis/696327393626947604.gif",
        "https://cdn.discordapp.com/emojis/892924732553457745.gif",
        "https://media1.tenor.com/m/MK0yh5_iiYgAAAAC/fap-cartoon.gif",
        "https://c.tenor.com/cbLR_3SZjp0AAAAM/girl-loli.gif",
        "https://cdn.discordapp.com/emojis/865667001686163508.gif",
    ];

    const yesGifs = [
        "https://cdn.discordapp.com/emojis/1096961646053826700.gif",
        "https://cdn.discordapp.com/emojis/708324291371991061.gif",
    ];

    noButton.addEventListener('click', function() {
        noCount++;
        const phrases = [
            "Non",
            "Es-tu sûr ?",
            "Vraiment sûr ?",
            "Réfléchis encore !",
            "Dernière chance !",
            "Certainement pas ?",
            "Tu en es vraiment sûr ?",
            "Ça pourrait être une erreur !",
            "As-tu vraiment un cœur ?",
            "Réfléchis encore une fois !",
            "Ne sois pas si dur !",
            "As-tu changé d'avis ?",
            "Voudrais-tu réfléchir de nouveau ?",
            "Est-ce ta réponse finale ?",
            "Tu me brises le cœur ;(",
            "Et moi je vais te briser le cul",
        ];
        
        const phraseIndex = noCount % phrases.length;
        noButton.innerText = phrases[phraseIndex];
        const randomNoGifIndex = Math.floor(Math.random() * noGifs.length);
        valentineImage.src = noGifs[randomNoGifIndex]
        

        yesButton.style.fontSize = (noCount * 20 + 16) + 'px';
        Sound.play();
    });
    
    yesButton.addEventListener('click', function() {
        Sound.pause();
        Sound.currentTime = 0;
        const randomYesGifIndex = Math.floor(Math.random() * yesGifs.length);
        valentineImage.src = yesGifs[randomYesGifIndex];
        valentineImage.classList.add('valentine-image');
        document.querySelector('h1').innerText = "~~ RUN ~~";
        
        yesButton.style.display = 'none';
        noButton.style.display = 'none';
        yesSound.play();
    });
});