// ============================================================
// LA CARRERA INTERMINABLE - Elige tu propia aventura
// Phaser 3 - Turismo Carretera argentino años 60
// ============================================================

const ANCHO_JUEGO = 960;
const ALTO_JUEGO = 540;
let resizeRegistrado = false;

// ----- FUNCIONES AUXILIARES -----

function registrarResize() {
    ajustarCanvas();
    if (!resizeRegistrado) {
        window.addEventListener('resize', ajustarCanvas);
        resizeRegistrado = true;
    }
}

function ajustarCanvas() {
    const canvas = document.querySelector('canvas');
    if (!canvas) return;
    const escala = Math.min(window.innerWidth / ANCHO_JUEGO, window.innerHeight / ALTO_JUEGO);
    canvas.style.width = Math.floor(ANCHO_JUEGO * escala) + 'px';
    canvas.style.height = Math.floor(ALTO_JUEGO * escala) + 'px';
}

function crearFondo(scene, textura) {
    scene.add.image(ANCHO_JUEGO / 2, ALTO_JUEGO / 2, textura).setDisplaySize(ANCHO_JUEGO, ALTO_JUEGO);
}

function crearTextoNarrativo(scene, texto) {
    scene.add.rectangle(ANCHO_JUEGO / 2, 50, 880, 72, 0x000000, 0.65)
        .setStrokeStyle(2, 0xffffff, 0.18);
    scene.add.text(ANCHO_JUEGO / 2, 50, texto, {
        fontFamily: 'Trebuchet MS, Arial, sans-serif',
        fontSize: '22px',
        fontStyle: 'bold',
        color: '#ffffff',
        align: 'center',
        wordWrap: { width: 840 }
    }).setOrigin(0.5);
}

function crearBotonOpcion(scene, x, y, texto, destino) {
    var fondo = scene.add.rectangle(x, y, 320, 56, 0x1d4ed8, 0.88)
        .setStrokeStyle(3, 0xffffff, 0.35)
        .setInteractive({ useHandCursor: true });

    scene.add.text(x, y, texto, {
        fontFamily: 'Trebuchet MS, Arial, sans-serif',
        fontSize: '20px',
        fontStyle: 'bold',
        color: '#ffffff',
        align: 'center'
    }).setOrigin(0.5);

    fondo.on('pointerover', function () {
        fondo.setFillStyle(0x2563eb, 1);
        fondo.setStrokeStyle(3, 0xffffff, 0.8);
    });
    fondo.on('pointerout', function () {
        fondo.setFillStyle(0x1d4ed8, 0.88);
        fondo.setStrokeStyle(3, 0xffffff, 0.35);
    });
    fondo.on('pointerdown', function () {
        scene.cameras.main.fadeOut(400, 0, 0, 0);
        scene.time.delayedCall(400, function () {
            scene.scene.start(destino);
        });
    });
}

function crearBotonReinicio(scene) {
    var fondo = scene.add.rectangle(ANCHO_JUEGO / 2, 480, 340, 58, 0x991b1b, 0.9)
        .setStrokeStyle(3, 0xffffff, 0.4)
        .setInteractive({ useHandCursor: true });

    scene.add.text(ANCHO_JUEGO / 2, 480, 'VOLVER AL INICIO', {
        fontFamily: 'Trebuchet MS, Arial, sans-serif',
        fontSize: '22px',
        fontStyle: 'bold',
        color: '#ffffff'
    }).setOrigin(0.5);

    fondo.on('pointerover', function () {
        fondo.setFillStyle(0xb91c1c, 1);
    });
    fondo.on('pointerout', function () {
        fondo.setFillStyle(0x991b1b, 0.9);
    });
    fondo.on('pointerdown', function () {
        scene.cameras.main.fadeOut(400, 0, 0, 0);
        scene.time.delayedCall(400, function () {
            scene.scene.start('EscenaA');
        });
    });
}

function crearPie(scene, texto) {
    scene.add.rectangle(ANCHO_JUEGO / 2, ALTO_JUEGO - 20, 880, 36, 0x000000, 0.5)
        .setStrokeStyle(1, 0xffffff, 0.12);
    scene.add.text(ANCHO_JUEGO / 2, ALTO_JUEGO - 20, texto, {
        fontFamily: 'Trebuchet MS, Arial, sans-serif',
        fontSize: '15px',
        color: '#d1d5db',
        align: 'center'
    }).setOrigin(0.5);
}

// ============================================================
// ESCENA: CARGA DE ASSETS
// ============================================================
class EscenaCarga extends Phaser.Scene {
    constructor() {
        super({ key: 'EscenaCarga' });
    }

    preload() {
        registrarResize();

        // Barra de carga
        var barraFondo = this.add.rectangle(ANCHO_JUEGO / 2, ALTO_JUEGO / 2, 400, 30, 0x333333);
        var barraProgreso = this.add.rectangle(ANCHO_JUEGO / 2 - 198, ALTO_JUEGO / 2, 0, 26, 0x1d4ed8);
        barraProgreso.setOrigin(0, 0.5);

        this.add.text(ANCHO_JUEGO / 2, ALTO_JUEGO / 2 - 40, 'Cargando...', {
            fontFamily: 'Trebuchet MS, Arial, sans-serif',
            fontSize: '20px',
            color: '#ffffff'
        }).setOrigin(0.5);

        this.load.on('progress', function (valor) {
            barraProgreso.width = 396 * valor;
        });

        // Cargar todas las imágenes
        this.load.image('portada', 'img/PORTADA.png');
        this.load.image('pantallaA', 'img/PANTALLA_A.png');
        this.load.image('pantallaB', 'img/PANTALLA_B.png');
        this.load.image('pantallaC', 'img/PANTALLA_C.png');
        this.load.image('pantallaD', 'img/PANTALLA_D.png');
        this.load.image('pantallaE', 'img/PANTALLA_E.png');
        this.load.image('pantallaF', 'img/PANTALLA_F.png');
        this.load.image('pantallaG', 'img/PANTALLA_G.png');
        this.load.image('pantallaH', 'img/PANTALLA_H.png');
        this.load.image('pantallaI', 'img/PANTALLA_I.png');
        this.load.image('pantallaJ', 'img/PANTALLA_J.png');
        this.load.image('pantallaK', 'img/PANTALLA_K.png');
    }

    create() {
        this.scene.start('Portada');
    }
}

// ============================================================
// ESCENA: PORTADA
// ============================================================
class Portada extends Phaser.Scene {
    constructor() {
        super({ key: 'Portada' });
    }

    create() {
        this.cameras.main.fadeIn(500, 0, 0, 0);
        crearFondo(this, 'portada');

        this.add.rectangle(ANCHO_JUEGO / 2, 70, 700, 80, 0x000000, 0.6)
            .setStrokeStyle(2, 0xffffff, 0.2);
        this.add.text(ANCHO_JUEGO / 2, 55, 'LA CARRERA INTERMINABLE', {
            fontFamily: 'Trebuchet MS, Arial, sans-serif',
            fontSize: '36px',
            fontStyle: 'bold',
            color: '#ffffff',
            align: 'center'
        }).setOrigin(0.5);
        this.add.text(ANCHO_JUEGO / 2, 88, 'Basado en la obra de R. A. Montgomery', {
            fontFamily: 'Trebuchet MS, Arial, sans-serif',
            fontSize: '14px',
            color: '#d1d5db',
            align: 'center'
        }).setOrigin(0.5);

        var boton = this.add.rectangle(ANCHO_JUEGO / 2, 460, 300, 58, 0x16a34a, 0.9)
            .setStrokeStyle(3, 0xffffff, 0.4)
            .setInteractive({ useHandCursor: true });

        this.add.text(ANCHO_JUEGO / 2, 460, 'COMENZAR', {
            fontFamily: 'Trebuchet MS, Arial, sans-serif',
            fontSize: '24px',
            fontStyle: 'bold',
            color: '#ffffff'
        }).setOrigin(0.5);

        var scene = this;
        boton.on('pointerover', function () { boton.setFillStyle(0x22c55e, 1); });
        boton.on('pointerout', function () { boton.setFillStyle(0x16a34a, 0.9); });
        boton.on('pointerdown', function () {
            scene.cameras.main.fadeOut(500, 0, 0, 0);
            scene.time.delayedCall(500, function () {
                scene.scene.start('EscenaA');
            });
        });
    }
}

// ============================================================
// ESCENA A - Inicio de la carrera
// ============================================================
class EscenaA extends Phaser.Scene {
    constructor() {
        super({ key: 'EscenaA' });
    }

    create() {
        this.cameras.main.fadeIn(400, 0, 0, 0);
        crearFondo(this, 'pantallaA');
        crearTextoNarrativo(this, 'La carrera comienza… ¿qué camino eliges?');
        crearBotonOpcion(this, 280, 480, 'Pista principal', 'EscenaB');
        crearBotonOpcion(this, 680, 480, 'Atajo por el bosque', 'EscenaC');
        crearPie(this, 'Elegí tu camino para avanzar en la carrera.');
    }
}

// ============================================================
// ESCENA B - Pista principal
// ============================================================
class EscenaB extends Phaser.Scene {
    constructor() {
        super({ key: 'EscenaB' });
    }

    create() {
        this.cameras.main.fadeIn(400, 0, 0, 0);
        crearFondo(this, 'pantallaB');
        crearTextoNarrativo(this, 'Los obstáculos aparecen frente a ti.');
        crearBotonOpcion(this, 280, 480, 'Saltar obstáculos', 'EscenaD');
        crearBotonOpcion(this, 680, 480, 'Rodearlos', 'EscenaE');
        crearPie(this, '¿Arriesgás o jugás seguro?');
    }
}

// ============================================================
// ESCENA C - Bosque
// ============================================================
class EscenaC extends Phaser.Scene {
    constructor() {
        super({ key: 'EscenaC' });
    }

    create() {
        this.cameras.main.fadeIn(400, 0, 0, 0);
        crearFondo(this, 'pantallaC');
        crearTextoNarrativo(this, 'El bosque es oscuro, pero ves una luz.');
        crearBotonOpcion(this, 280, 480, 'Seguir la luz', 'EscenaF');
        crearBotonOpcion(this, 680, 480, 'Investigar el ruido', 'EscenaG');
        crearPie(this, 'Algo brilla entre los árboles…');
    }
}

// ============================================================
// ESCENA D - Obstáculos superados
// ============================================================
class EscenaD extends Phaser.Scene {
    constructor() {
        super({ key: 'EscenaD' });
    }

    create() {
        this.cameras.main.fadeIn(400, 0, 0, 0);
        crearFondo(this, 'pantallaD');
        crearTextoNarrativo(this, '¡Saltaste con éxito! La meta está cerca.');
        crearBotonOpcion(this, 280, 480, 'Acelerar', 'EscenaH');
        crearBotonOpcion(this, 680, 480, 'Mirar atrás', 'EscenaI');
        crearPie(this, 'La meta está a la vista.');
    }
}

// ============================================================
// ESCENA E - Rodeo lento
// ============================================================
class EscenaE extends Phaser.Scene {
    constructor() {
        super({ key: 'EscenaE' });
    }

    create() {
        this.cameras.main.fadeIn(400, 0, 0, 0);
        crearFondo(this, 'pantallaE');
        crearTextoNarrativo(this, 'Perdiste tiempo, alguien te alcanza.');
        crearBotonOpcion(this, 280, 480, 'Competir con él', 'EscenaJ');
        crearBotonOpcion(this, 680, 480, 'Rendirse', 'EscenaK');
        crearPie(this, 'Un rival se acerca por detrás.');
    }
}

// ============================================================
// ESCENA F - Luz en el bosque
// ============================================================
class EscenaF extends Phaser.Scene {
    constructor() {
        super({ key: 'EscenaF' });
    }

    create() {
        this.cameras.main.fadeIn(400, 0, 0, 0);
        crearFondo(this, 'pantallaF');
        crearTextoNarrativo(this, 'La luz revela un sendero secreto.');
        crearBotonOpcion(this, 280, 480, 'Seguir adelante', 'EscenaH');
        crearBotonOpcion(this, 680, 480, 'Dudar y volver', 'EscenaI');
        crearPie(this, 'Un camino oculto se abre ante vos.');
    }
}

// ============================================================
// ESCENA G - Trampa
// ============================================================
class EscenaG extends Phaser.Scene {
    constructor() {
        super({ key: 'EscenaG' });
    }

    create() {
        this.cameras.main.fadeIn(400, 0, 0, 0);
        crearFondo(this, 'pantallaG');
        crearTextoNarrativo(this, 'Un ruido… ¡era una trampa!');

        // Escena G solo tiene un destino: K
        crearBotonOpcion(this, ANCHO_JUEGO / 2, 480, 'Continuar…', 'EscenaK');
        crearPie(this, 'Caíste en el pozo. No hay vuelta atrás.');
    }
}

// ============================================================
// ESCENA J - Duelo decisivo
// ============================================================
class EscenaJ extends Phaser.Scene {
    constructor() {
        super({ key: 'EscenaJ' });
    }

    create() {
        this.cameras.main.fadeIn(400, 0, 0, 0);
        crearFondo(this, 'pantallaJ');
        crearTextoNarrativo(this, 'Aceleras al límite. Todo se define en este instante.');
        crearBotonOpcion(this, 280, 480, 'Arriesgar todo', 'EscenaH');
        crearBotonOpcion(this, 680, 480, 'Jugar seguro', 'EscenaI');
        crearPie(this, 'Un instante decide tu destino.');
    }
}

// ============================================================
// ESCENA H - Final Victorioso
// ============================================================
class EscenaH extends Phaser.Scene {
    constructor() {
        super({ key: 'EscenaH' });
    }

    create() {
        this.cameras.main.fadeIn(400, 0, 0, 0);
        crearFondo(this, 'pantallaH');

        this.add.rectangle(ANCHO_JUEGO / 2, ALTO_JUEGO / 2 - 20, 700, 100, 0x000000, 0.6)
            .setStrokeStyle(2, 0x22c55e, 0.5);
        this.add.text(ANCHO_JUEGO / 2, ALTO_JUEGO / 2 - 40, '¡VICTORIA!', {
            fontFamily: 'Trebuchet MS, Arial, sans-serif',
            fontSize: '40px',
            fontStyle: 'bold',
            color: '#22c55e',
            align: 'center'
        }).setOrigin(0.5);
        this.add.text(ANCHO_JUEGO / 2, ALTO_JUEGO / 2, '¡Has ganado! La carrera interminable termina aquí.', {
            fontFamily: 'Trebuchet MS, Arial, sans-serif',
            fontSize: '20px',
            color: '#ffffff',
            align: 'center',
            wordWrap: { width: 650 }
        }).setOrigin(0.5);

        crearBotonReinicio(this);
    }
}

// ============================================================
// ESCENA I - Final Trágico
// ============================================================
class EscenaI extends Phaser.Scene {
    constructor() {
        super({ key: 'EscenaI' });
    }

    create() {
        this.cameras.main.fadeIn(400, 0, 0, 0);
        crearFondo(this, 'pantallaI');

        this.add.rectangle(ANCHO_JUEGO / 2, ALTO_JUEGO / 2 - 20, 700, 100, 0x000000, 0.6)
            .setStrokeStyle(2, 0xef4444, 0.5);
        this.add.text(ANCHO_JUEGO / 2, ALTO_JUEGO / 2 - 40, 'FINAL TRÁGICO', {
            fontFamily: 'Trebuchet MS, Arial, sans-serif',
            fontSize: '36px',
            fontStyle: 'bold',
            color: '#ef4444',
            align: 'center'
        }).setOrigin(0.5);
        this.add.text(ANCHO_JUEGO / 2, ALTO_JUEGO / 2, 'Miraste atrás… y perdiste la carrera.', {
            fontFamily: 'Trebuchet MS, Arial, sans-serif',
            fontSize: '20px',
            color: '#ffffff',
            align: 'center',
            wordWrap: { width: 650 }
        }).setOrigin(0.5);

        crearBotonReinicio(this);
    }
}

// ============================================================
// ESCENA K - Game Over
// ============================================================
class EscenaK extends Phaser.Scene {
    constructor() {
        super({ key: 'EscenaK' });
    }

    create() {
        this.cameras.main.fadeIn(400, 0, 0, 0);
        crearFondo(this, 'pantallaK');

        this.add.rectangle(ANCHO_JUEGO / 2, ALTO_JUEGO / 2 - 20, 700, 100, 0x000000, 0.6)
            .setStrokeStyle(2, 0xef4444, 0.5);
        this.add.text(ANCHO_JUEGO / 2, ALTO_JUEGO / 2 - 40, 'GAME OVER', {
            fontFamily: 'Trebuchet MS, Arial, sans-serif',
            fontSize: '40px',
            fontStyle: 'bold',
            color: '#ef4444',
            align: 'center'
        }).setOrigin(0.5);
        this.add.text(ANCHO_JUEGO / 2, ALTO_JUEGO / 2, 'Game Over. La carrera continúa sin ti.', {
            fontFamily: 'Trebuchet MS, Arial, sans-serif',
            fontSize: '20px',
            color: '#ffffff',
            align: 'center',
            wordWrap: { width: 650 }
        }).setOrigin(0.5);

        crearBotonReinicio(this);
    }
}

// ============================================================
// CONFIGURACIÓN DE PHASER
// ============================================================
var config = {
    type: Phaser.AUTO,
    width: ANCHO_JUEGO,
    height: ALTO_JUEGO,
    backgroundColor: '#111827',
    scene: [
        EscenaCarga,
        Portada,
        EscenaA,
        EscenaB,
        EscenaC,
        EscenaD,
        EscenaE,
        EscenaF,
        EscenaG,
        EscenaH,
        EscenaI,
        EscenaJ,
        EscenaK
    ]
};

new Phaser.Game(config);
