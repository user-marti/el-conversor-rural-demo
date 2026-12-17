// ==========================================================
//  EL CONVERSOR RURAL
//  El jugador comenca al jardi. Quan entra a la casa, hi troba
//  el mercat d'intercanvi: toca un producte, prem A, diu quantes
//  unitats en vol i el joc li diu quants kg de llenya de pi necessita.
//  B mostra la taula de conversio. Per la porta torna al jardi.
//  El cartell vermell de dins la casa surt del joc.
// ==========================================================

// ---------- VARIABLES GLOBALS ----------
let LIMIT_JARDI = 48            // el jugador no pot pujar mes amunt d'aquesta linia (el cel)
let direccio_actual = "quiet"   // cap on camina el jugador ara mateix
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

// S'executa a cada fotograma: anima el jugador i el manté fora del cel.
game.onUpdate(function () {
    // 1. Animacio segons la direccio
    let nova_direccio = obtenir_direccio()
    if (nova_direccio != direccio_actual) {
        direccio_actual = nova_direccio
        animar_jugador(nova_direccio)
    }
    // 2. No deixar caminar pel cel
    if (jugador.top < LIMIT_JARDI) {
        jugador.top = LIMIT_JARDI
    }
})

// ---------- PROGRAMA PRINCIPAL ----------
fons_jardi = crear_fons_jardi()
scene.setBackgroundImage(fons_jardi)
jugador = crear_jugador()
