/* ==============================
   TEXTO DA CARTA
============================== */

const message = `Meu amor, queria poder te dar um abraço daqueles bem demorados, te fazer carinho no cabelo e deixar você descansar um pouquinho de tudo que te cansa. Queria que, quando os dias fossem difíceis, você encontrasse em mim um lugar onde pudesse ficar tranquila, sem precisar esconder o que sente ou fingir que está tudo bem. Eu gosto de cuidar de você, de me preocupar se você chegou bem, se comeu, se está descansando e de querer fazer seu dia um pouquinho melhor, mesmo que seja com coisas pequenas. Você merece muito carinho, muita paciência e alguém que saiba cuidar do seu coração com delicadeza. E eu queria ser esse alguém pra você. Queria que você se sentisse segura nos meus braços, que nunca faltasse aconchego quando precisasse e que, nos dias em que tudo parecer pesado, você lembrasse que não precisa enfrentar tudo sozinha. Eu queria cuidar de você nos detalhes, nos dias bons e principalmente nos difíceis.`;


/* ==============================
   ELEMENTOS
============================== */

const letter = document.getElementById("letter");
const typedText = document.getElementById("typedText");
const giftButton = document.getElementById("giftButton");
const hint = document.querySelector(".hint");

const bouquetScene = document.getElementById("bouquetScene");
const bouquetMessage = document.getElementById("bouquetMessage");
const replayButton = document.getElementById("replayButton");

const canvas = document.getElementById("bouquetCanvas");
const ctx = canvas.getContext("2d");

const stars = document.getElementById("stars");


/* ==============================
   DIGITAÇÃO
============================== */

let typingIndex = 0;
let typingTimer = null;
let opened = false;

function typeLetter() {

    if (typingIndex < message.length) {

        typedText.textContent += message.charAt(typingIndex);

        typingIndex++;

        typingTimer = setTimeout(typeLetter, 34);

    } else {

        finishLetter();

    }
}

function finishLetter() {

    clearTimeout(typingTimer);

    giftButton.classList.add("visible");
    hint.classList.add("visible");
}

function startLetter() {

    clearTimeout(typingTimer);

    typingIndex = 0;
    opened = false;

    typedText.textContent = "";

    giftButton.classList.remove("visible");
    hint.classList.remove("visible");

    letter.style.display = "flex";
    letter.style.opacity = "1";
    letter.style.transform = "translateY(0)";

    bouquetScene.style.display = "none";

    bouquetMessage.classList.remove("visible");
    replayButton.classList.remove("visible");

    typeLetter();
}


/* ==============================
   ESTRELAS
============================== */

function createStars() {

    stars.innerHTML = "";

    for (let i = 0; i < 100; i++) {

        const star = document.createElement("span");

        star.className = "star";

        star.style.left = Math.random() * 100 + "%";
        star.style.top = Math.random() * 100 + "%";

        star.style.animationDelay =
            Math.random() * 5 + "s";

        star.style.animationDuration =
            2 + Math.random() * 5 + "s";

        const size = Math.random() * 2 + 1;

        star.style.width = size + "px";
        star.style.height = size + "px";

        stars.appendChild(star);
    }
}


/* ==============================
   CANVAS
============================== */

let particles = [];
let animationFrame;
let bouquetVisible = false;

const ART_WIDTH = 600;
const ART_HEIGHT = 800;

let scaleFactor = 1;
let offsetX = 0;
let offsetY = 0;


/* ==============================
   CRIAR DESENHO BASE
   O BUQUÊ SERÁ DESENHADO
   E TRANSFORMADO EM PARTÍCULAS
============================== */

function createArtwork() {

    const art = document.createElement("canvas");

    art.width = ART_WIDTH;
    art.height = ART_HEIGHT;

    const a = art.getContext("2d");

    a.clearRect(0, 0, ART_WIDTH, ART_HEIGHT);

    /* CAULES */

    function stem(x1, y1, x2, y2, color = "#287c43") {

        a.beginPath();

        a.moveTo(x1, y1);
        a.quadraticCurveTo(
            (x1 + x2) / 2 + 20,
            (y1 + y2) / 2,
            x2,
            y2
        );

        a.strokeStyle = color;
        a.lineWidth = 10;
        a.lineCap = "round";

        a.stroke();
    }

    stem(300, 350, 300, 625);
    stem(230, 320, 275, 625);
    stem(370, 320, 325, 625);
    stem(160, 350, 260, 625);
    stem(440, 350, 340, 625);

    /* FOLHAS */

    function leaf(x, y, width, height, rotation, color) {

        a.save();

        a.translate(x, y);
        a.rotate(rotation);

        const gradient = a.createLinearGradient(
            -width / 2,
            0,
            width / 2,
            0
        );

        gradient.addColorStop(0, "#124526");
        gradient.addColorStop(0.5, color);
        gradient.addColorStop(1, "#082d18");

        a.fillStyle = gradient;

        a.beginPath();

        a.moveTo(0, 0);

        a.bezierCurveTo(
            width * 0.35,
            -height * 0.5,
            width,
            -height * 0.5,
            width,
            0
        );

        a.bezierCurveTo(
            width,
            height * 0.5,
            width * 0.35,
            height * 0.5,
            0,
            0
        );

        a.fill();

        a.beginPath();

        a.moveTo(0, 0);
        a.lineTo(width, 0);

        a.strokeStyle = "rgba(140,220,140,0.4)";
        a.lineWidth = 2;

        a.stroke();

        a.restore();
    }

    leaf(190, 440, 150, 55, -0.5, "#3d9854");
    leaf(410, 440, 150, 55, 3.5, "#3d9854");

    leaf(225, 520, 130, 48, -0.4, "#38914e");
    leaf(375, 520, 130, 48, 3.5, "#38914e");

    leaf(160, 390, 120, 42, -0.7, "#368b4c");
    leaf(440, 390, 120, 42, 3.7, "#368b4c");

    leaf(280, 565, 110, 40, -0.2, "#4ca35c");
    leaf(330, 580, 110, 40, 3.3, "#4ca35c");


    /* =========================
       ROSAS
    ========================= */

    function rose(cx, cy, radius, seed) {

        a.save();

        a.translate(cx, cy);

        /* Base da rosa */

        const base = a.createRadialGradient(
            0, 0, radius * 0.1,
            0, 0, radius
        );

        base.addColorStop(0, "#ff647d");
        base.addColorStop(0.4, "#b80c36");
        base.addColorStop(1, "#54051c");

        a.fillStyle = base;

        a.beginPath();
        a.arc(0, 0, radius, 0, Math.PI * 2);
        a.fill();


        /* Pétalas externas */

        for (let i = 0; i < 9; i++) {

            const angle =
                (Math.PI * 2 / 9) * i + seed;

            a.save();

            a.rotate(angle);

            a.beginPath();

            a.ellipse(
                0,
                -radius * 0.48,
                radius * 0.45,
                radius * 0.62,
                0,
                0,
                Math.PI * 2
            );

            const petalGradient =
                a.createRadialGradient(
                    0,
                    -radius * 0.5,
                    2,
                    0,
                    -radius * 0.5,
                    radius
                );

            petalGradient.addColorStop(0, "#ff8296");
            petalGradient.addColorStop(0.5, "#d92650");
            petalGradient.addColorStop(1, "#7e092b");

            a.fillStyle = petalGradient;
            a.fill();

            a.restore();
        }


        /* Pétalas internas */

        for (let i = 0; i < 7; i++) {

            const angle =
                (Math.PI * 2 / 7) * i + seed + 0.4;

            a.save();

            a.rotate(angle);

            a.beginPath();

            a.ellipse(
                0,
                -radius * 0.22,
                radius * 0.3,
                radius * 0.42,
                0,
                0,
                Math.PI * 2
            );

            a.fillStyle =
                i % 2 === 0
                    ? "#ff536f"
                    : "#c91b44";

            a.fill();

            a.restore();
        }


        /* Centro da rosa */

        const centerGradient =
            a.createRadialGradient(
                0, 0, 2,
                0, 0, radius * 0.3
            );

        centerGradient.addColorStop(0, "#ff9c9f");
        centerGradient.addColorStop(0.4, "#ed3459");
        centerGradient.addColorStop(1, "#8c092b");

        a.beginPath();

        a.arc(
            0,
            0,
            radius * 0.3,
            0,
            Math.PI * 2
        );

        a.fillStyle = centerGradient;
        a.fill();


        /* Espiral interna */

        a.beginPath();

        for (let t = 0; t < 5 * Math.PI; t += 0.05) {

            const r = t * radius * 0.018;

            const x = Math.cos(t) * r;
            const y = Math.sin(t) * r;

            if (t === 0) {
                a.moveTo(x, y);
            } else {
                a.lineTo(x, y);
            }
        }

        a.strokeStyle = "#ffb0bb";
        a.lineWidth = 2.5;
        a.stroke();

        a.restore();
    }


    /* POSIÇÃO DAS ROSAS */

    rose(205, 285, 82, 0.2);
    rose(300, 225, 95, 1.1);
    rose(395, 285, 82, 2.2);

    rose(245, 365, 78, 0.8);
    rose(355, 365, 78, 1.7);


    /* =========================
       EMBRULHO
    ========================= */

    a.beginPath();

    a.moveTo(165, 390);
    a.lineTo(435, 390);

    a.lineTo(350, 640);
    a.lineTo(250, 640);

    a.closePath();

    const wrapperGradient =
        a.createLinearGradient(150, 390, 450, 640);

    wrapperGradient.addColorStop(0, "#d8a84f");
    wrapperGradient.addColorStop(0.3, "#fff0bd");
    wrapperGradient.addColorStop(0.6, "#b47b25");
    wrapperGradient.addColorStop(1, "#f1cc79");

    a.fillStyle = wrapperGradient;
    a.fill();


    /* LATERAIS DO PAPEL */

    a.beginPath();

    a.moveTo(165, 390);
    a.lineTo(250, 640);
    a.lineTo(210, 610);
    a.lineTo(135, 420);

    a.closePath();

    a.fillStyle = "#a66d28";
    a.fill();


    a.beginPath();

    a.moveTo(435, 390);
    a.lineTo(350, 640);
    a.lineTo(390, 610);
    a.lineTo(465, 420);

    a.closePath();

    a.fillStyle = "#d5a444";
    a.fill();


    /* PONTAS */

    a.beginPath();

    a.moveTo(250, 640);
    a.lineTo(270, 685);
    a.lineTo(300, 650);
    a.lineTo(330, 685);
    a.lineTo(350, 640);

    a.closePath();

    a.fillStyle = "#d8a84f";
    a.fill();


    /* =========================
       LAÇO
    ========================= */

    a.beginPath();

    a.ellipse(
        260,
        580,
        55,
        25,
        -0.5,
        0,
        Math.PI * 2
    );

    a.ellipse(
        340,
        580,
        55,
        25,
        0.5,
        0,
        Math.PI * 2
    );

    a.fillStyle = "#ffe09a";
    a.fill();


    a.beginPath();

    a.arc(300, 580, 23, 0, Math.PI * 2);

    a.fillStyle = "#e4b34d";
    a.fill();


    /* FITAS */

    a.beginPath();

    a.moveTo(285, 595);
    a.lineTo(260, 630);
    a.lineTo(290, 625);
    a.lineTo(300, 645);

    a.closePath();

    a.fillStyle = "#f5d178";
    a.fill();


    a.beginPath();

    a.moveTo(315, 595);
    a.lineTo(340, 630);
    a.lineTo(310, 625);
    a.lineTo(300, 645);

    a.closePath();

    a.fillStyle = "#d4a64a";
    a.fill();


    return art;
}


/* ==============================
   TRANSFORMAR DESENHO
   EM PARTÍCULAS
============================== */

function createParticles(art) {

    const artCtx = art.getContext("2d");

    const imageData = artCtx.getImageData(
        0,
        0,
        ART_WIDTH,
        ART_HEIGHT
    );

    const data = imageData.data;

    particles = [];

    const step = 5;

    for (let y = 0; y < ART_HEIGHT; y += step) {

        for (let x = 0; x < ART_WIDTH; x += step) {

            const index =
                (y * ART_WIDTH + x) * 4;

            const alpha = data[index + 3];

            if (alpha > 100) {

                const color =
                    `rgb(
                        ${data[index]},
                        ${data[index + 1]},
                        ${data[index + 2]}
                    )`;

                particles.push({

                    targetX: x - ART_WIDTH / 2,
                    targetY: y - ART_HEIGHT / 2,

                    x: (Math.random() - 0.5) * 900,
                    y: (Math.random() - 0.5) * 900,

                    vx: 0,
                    vy: 0,

                    color: color,

                    size: 1 + Math.random() * 1.4,

                    delay: Math.random() * 0.6

                });
            }
        }
    }
}


/* ==============================
   RESPONSIVIDADE
============================== */

function resizeCanvas() {

    const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
    );

    canvas.width =
        window.innerWidth * dpr;

    canvas.height =
        window.innerHeight * dpr;

    canvas.style.width =
        window.innerWidth + "px";

    canvas.style.height =
        window.innerHeight + "px";

    ctx.setTransform(
        dpr,
        0,
        0,
        dpr,
        0,
        0
    );

    const width = window.innerWidth;
    const height = window.innerHeight;

    scaleFactor = Math.min(
        width / 650,
        height / 850
    );

    scaleFactor = Math.min(scaleFactor, 1.1);

    offsetX = width / 2;
    offsetY = height * 0.43;
}


/* ==============================
   ANIMAÇÃO DAS PARTÍCULAS
============================== */

function animateBouquet() {

    cancelAnimationFrame(animationFrame);

    const width = window.innerWidth;
    const height = window.innerHeight;

    ctx.clearRect(0, 0, width, height);

    ctx.save();

    ctx.translate(offsetX, offsetY);
    ctx.scale(scaleFactor, scaleFactor);


    /* BRILHO */

    const glow = ctx.createRadialGradient(
        0, 0, 20,
        0, 0, 350
    );

    glow.addColorStop(
        0,
        "rgba(170,30,75,0.13)"
    );

    glow.addColorStop(
        1,
        "rgba(0,0,0,0)"
    );

    ctx.fillStyle = glow;

    ctx.beginPath();

    ctx.arc(
        0,
        0,
        350,
        0,
        Math.PI * 2
    );

    ctx.fill();


    /* PARTÍCULAS */

    for (const p of particles) {

        if (!bouquetVisible) {

            /* ESPALHADAS */

            p.x += p.vx;
            p.y += p.vy;

        } else {

            /* SE JUNTANDO */

            const dx = p.targetX - p.x;
            const dy = p.targetY - p.y;

            p.vx += dx * 0.018;
            p.vy += dy * 0.018;

            p.vx *= 0.88;
            p.vy *= 0.88;

            p.x += p.vx;
            p.y += p.vy;

        }

        ctx.beginPath();

        ctx.arc(
            p.x,
            p.y,
            p.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = p.color;

        ctx.shadowBlur = bouquetVisible ? 4 : 0;
        ctx.shadowColor = p.color;

        ctx.fill();
    }

    ctx.restore();

    animationFrame =
        requestAnimationFrame(animateBouquet);
}


/* ==============================
   REVELAR BUQUÊ
============================== */

function revealBouquet() {

    if (opened) return;

    opened = true;

    clearTimeout(typingTimer);

    letter.style.opacity = "0";
    letter.style.transform = "translateY(-20px)";

    setTimeout(() => {

        letter.style.display = "none";

        bouquetScene.style.display = "flex";

        resizeCanvas();

        bouquetScene.classList.add("show");

        bouquetVisible = true;

        animateBouquet();

        /* TEXTO FINAL */

        setTimeout(() => {
            bouquetMessage.classList.add("visible");
        }, 4500);

        /* BOTÃO DE RECOMEÇAR */

        setTimeout(() => {
            replayButton.classList.add("visible");
        }, 6500);

    }, 800);
}


/* ==============================
   RECOMEÇAR
============================== */

function replay() {

    bouquetVisible = false;

    cancelAnimationFrame(animationFrame);

    bouquetScene.classList.remove("show");

    bouquetMessage.classList.remove("visible");
    replayButton.classList.remove("visible");

    setTimeout(() => {

        bouquetScene.style.display = "none";

        startLetter();

    }, 800);
}


/* ==============================
   EVENTOS
============================== */

giftButton.addEventListener(
    "click",
    revealBouquet
);

replayButton.addEventListener(
    "click",
    replay
);

window.addEventListener(
    "resize",
    resizeCanvas
);


/* ==============================
   INICIALIZAÇÃO
============================== */

createStars();

const artwork = createArtwork();

createParticles(artwork);

resizeCanvas();

startLetter();
