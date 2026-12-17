// ==========================================================
//  EL CONVERSOR RURAL
//  El jugador comenca al jardi. Quan entra a la casa, hi troba
//  el mercat d'intercanvi: toca un producte, prem A, diu quantes
//  unitats en vol i el joc li diu quants kg de llenya de pi necessita.
//  B mostra la taula de conversio. Per la porta torna al jardi.
//  El cartell vermell de dins la casa surt del joc.
// ==========================================================

namespace SpriteKind {
    export const Casa = SpriteKind.create()
    export const Porta = SpriteKind.create()
}

// ---------- VARIABLES GLOBALS ----------
let LIMIT_JARDI = 48            // el jugador no pot pujar mes amunt d'aquesta linia (el cel)
let LIMIT_CASA = 32             // dins la casa no pot pujar per la paret
let direccio_actual = "quiet"   // cap on camina el jugador ara mateix
let dins_casa = false           // true quan el jugador es dins la casa
let porta: Sprite = null
let casa: Sprite = null
let jugador: Sprite = null
let fons_jardi: Image = null

// ---------- FUNCIONS DE CREACIO ----------

// Crea el personatge i el fa moure amb les fletxes.
function crear_jugador() {
    let personatge = sprites.create(assets.animation`heroWalkFront`[0], SpriteKind.Player)
    personatge.setPosition(40, 90)
    controller.moveSprite(personatge, 80, 80)
    personatge.setStayInScreen(true)
    return personatge
}

// Dibuixa la casa sobre la gespa. Si el jugador la toca, hi entra.
function crear_casa() {
    let edifici = sprites.create(img`
    . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . . . . . . . . c c c . . . . . . 
    . . . . . . . . . . . . f 2 2 2 2 2 2 f . . . c c c . . . . . . 
    . . . . . . . . . . . f 2 2 2 2 2 2 2 2 f . . c c c . . . . . . 
    . . . . . . . . . . f 2 2 2 2 2 2 2 2 2 2 f . c c c . . . . . . 
    . . . . . . . . . f 2 2 2 2 2 2 2 2 2 2 2 2 f c c c . . . . . . 
    . . . . . . . . f 2 2 2 2 2 2 2 2 2 2 2 2 2 2 c c c . . . . . . 
    . . . . . . . f 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 c c c . . . . . . 
    . . . . . . f 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 f . . . . . . 
    . . . . . f 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 f . . . . . 
    . . . . f 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 f . . . . 
    . . . f 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 f . . . 
    . . f 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 f . . 
    f f f f f f f f f f f f f f f f f f f f f f f f f f f f f f f f 
    . . . f d d d d d d d d d d d d d d d d d d d d d d d d f . . . 
    . . . f d d d d d d d d d d d d d d d d d d d d d d d d f . . . 
    . . . f d d d d d d d d d d d d d d d d d d d d d d d d f . . . 
    . . . f d d f f f f f f f d d d d d d d d d d d d d d d f . . . 
    . . . f d d f 9 9 f 9 9 f d d d d d d d d d d d d d d d f . . . 
    . . . f d d f 9 9 f 9 9 f d d d d f f f f f f f d d d d f . . . 
    . . . f d d f f f f f f f d d d d f e e e e e f d d d d f . . . 
    . . . f d d f 9 9 f 9 9 f d d d d f e e e e e f d d d d f . . . 
    . . . f d d f 9 9 f 9 9 f d d d d f e e e e e f d d d d f . . . 
    . . . f d d f f f f f f f d d d d f e e e e e f d d d d f . . . 
    . . . f d d d d d d d d d d d d d f e e e e e f d d d d f . . . 
    . . . f d d d d d d d d d d d d d f e e e 5 e f d d d d f . . . 
    . . . f d d d d d d d d d d d d d f e e e e e f d d d d f . . . 
    . . . f d d d d d d d d d d d d d f e e e e e f d d d d f . . . 
    . . . f d d d d d d d d d d d d d f e e e e e f d d d d f . . . 
    . . . f d d d d d d d d d d d d d f e e e e e f d d d d f . . . 
    . . . f d d d d d d d d d d d d d f e e e e e f d d d d f . . . 
    . . . f f f f f f f f f f f f f f f f f f f f f f f f f f . . . 
    `, SpriteKind.Casa)
    edifici.setPosition(125, 58)
    return edifici
}

// Dibuixa l'interior de la casa: paret, terra, finestra i catifa.
function crear_fons_interior() {
    let fons = image.create(160, 120)
    fons.fill(14)                        // paret marro
    fons.fillRect(0, 40, 160, 80, 13)    // terra de fusta clara
    fons.fillRect(120, 8, 24, 20, 9)     // finestra blava
    fons.fillRect(20, 70, 120, 26, 2)    // catifa vermella
    fons.print("MERCAT D'INTERCANVI", 4, 4, 1)
    return fons
}

// Dibuixa un nuvol blanc fet de dos rectangles.
function dibuixar_nuvol(fons: Image, x: number, y: number) {
    fons.fillRect(x + 5, y, 14, 6, 1)
    fons.fillRect(x, y + 4, 24, 6, 1)
}

// Dibuixa una flor petita: centre groc i 4 petals de color.
function dibuixar_flor(fons: Image, x: number, y: number, color: number) {
    fons.setPixel(x, y, 5)          // centre groc
    fons.setPixel(x - 1, y, color)  // petals
    fons.setPixel(x + 1, y, color)
    fons.setPixel(x, y - 1, color)
    fons.setPixel(x, y + 1, color)
}

// Dibuixa el jardi: cel blau amb nuvols i gespa amb flors.
function crear_fons_jardi() {
    let fons = image.create(160, 120)
    fons.fill(9)                          // cel blau
    fons.fillRect(0, 56, 160, 64, 7)      // gespa verda
    dibuixar_nuvol(fons, 15, 10)
    dibuixar_nuvol(fons, 70, 24)
    dibuixar_nuvol(fons, 120, 8)
    for (let i = 0; i < 30; i++) {
        // Una flor vermella i una de lila, alternant
        let color = 0
        if (i % 2 == 0) {
            color = 2
        } else {
            color = 10
        }
        dibuixar_flor(fons, randint(3, 156), randint(62, 116), color)
    }
    return fons
}

// ---------- FUNCIONS DE CANVI D'ESCENA ----------

// El jugador entra a la casa: canvia el fons.
function entrar_a_casa() {
    dins_casa = true
    casa.destroy()
    scene.setBackgroundImage(crear_fons_interior())
    jugador.setPosition(80, 88)   // lluny de la porta, perque no torni a sortir
    porta = sprites.create(img`
    . . . f f f f f f f f f f . . . 
    . . . f e e e e e e e e f . . . 
    . . . f e e e e e e e e f . . . 
    . . . f e e e e e e e e f . . . 
    . . . f e e e e e e e e f . . . 
    . . . f e e e f e e e e f . . . 
    . . . f e e e e e e e e f . . . 
    . . . f e e e e e e e e f . . . 
    . . . f e e e e e e 5 e f . . . 
    . . . f e e e e e e e e f . . . 
    . . . f e e e f e e e e f . . . 
    . . . f e e e e e e e e f . . . 
    . . . f e e e e e e e e f . . . 
    . . . f e e e e e e e e f . . . 
    . . . f e e e e e e e e f . . . 
    . . . f e e e e e e e e f . . . 
    `, SpriteKind.Porta)
    porta.setPosition(80, 112)
}

// El jugador surt per la porta: torna el jardi i la casa.
function sortir_al_jardi() {
    dins_casa = false
    sprites.destroyAllSpritesOfKind(SpriteKind.Porta)
    scene.setBackgroundImage(fons_jardi)
    casa = crear_casa()
    jugador.setPosition(125, 100)   // davant la casa, sense tocar-la
}

// ---------- FUNCIONS DEL JUGADOR ----------

// Retorna la direccio segons la fletxa premuda.
function obtenir_direccio() {
    if (controller.up.isPressed()) {
        return "amunt"
    }
    if (controller.down.isPressed()) {
        return "avall"
    }
    if (controller.left.isPressed()) {
        return "esquerra"
    }
    if (controller.right.isPressed()) {
        return "dreta"
    }
    return "quiet"
}

// Posa l'animacio que toca segons cap on camina.
function animar_jugador(direccio: string) {
    if (direccio == "amunt") {
        animation.runImageAnimation(jugador, assets.animation`heroWalkBack`, 150, true)
    } else if (direccio == "avall") {
        animation.runImageAnimation(jugador, assets.animation`heroWalkFront`, 150, true)
    } else if (direccio == "esquerra") {
        animation.runImageAnimation(jugador, assets.animation`heroWalkLeft`, 150, true)
    } else if (direccio == "dreta") {
        animation.runImageAnimation(jugador, assets.animation`heroWalkRight`, 150, true)
    } else {
        animation.stopAnimation(animation.AnimationTypes.All, jugador)
    }
}

// ---------- EVENTS ----------

// S'executa a cada fotograma.
game.onUpdate(function () {
    // 1. Animacio segons la direccio
    let nova_direccio = obtenir_direccio()
    if (nova_direccio != direccio_actual) {
        direccio_actual = nova_direccio
        animar_jugador(nova_direccio)
    }
    // 2. Entrar o sortir de la casa
    if (!(dins_casa) && jugador.overlapsWith(casa)) {
        entrar_a_casa()
    } else if (dins_casa && jugador.overlapsWith(porta)) {
        sortir_al_jardi()
    }
    // 3. No deixar caminar pel cel (fora) ni per la paret (dins)
    let limit = LIMIT_JARDI
    if (dins_casa) {
        limit = LIMIT_CASA
    }
    if (jugador.top < limit) {
        jugador.top = limit
    }
})

// ---------- PROGRAMA PRINCIPAL ----------
fons_jardi = crear_fons_jardi()
scene.setBackgroundImage(fons_jardi)
jugador = crear_jugador()
casa = crear_casa()
