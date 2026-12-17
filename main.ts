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
let producte_a_prop = ""        // nom del producte que el jugador esta tocant
let total_llenya = 0            // llenya acumulada de tots els canvis fets
let dins_casa = false           // true quan el jugador es dins la casa
// Els productes i la porta es creen quan el jugador entra a la casa.
let gallina: Sprite = null
let patates: Sprite = null
let cabra: Sprite = null
let ous: Sprite = null
let cavall: Sprite = null
let cartell_sortir: Sprite = null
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

// Crea un producte quiet a la posicio (x, y).
function crear_producte(imatge: Image, x: number, y: number) {
    let producte = sprites.create(imatge, SpriteKind.Food)
    producte.setPosition(x, y)
    return producte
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

// El jugador entra a la casa: canvia el fons i apareix el mercat.
function entrar_a_casa() {
    dins_casa = true
    casa.destroy()
    scene.setBackgroundImage(crear_fons_interior())
    jugador.setPosition(80, 88)   // lluny de la porta, perque no torni a sortir
    gallina = crear_producte(img`
    . . . . . . . . . . . . . . . . 
    . . . . . 2 2 . . . . . . . . . 
    . . . . 2 2 2 . . . . . . . . . 
    . . . . 1 1 1 1 . . . . . . . . 
    . . . 1 1 f 1 1 4 . . . . . . . 
    . . . 1 1 1 1 1 4 4 . . . . . . 
    . . . 1 1 1 1 1 2 . . . . . . . 
    . . . 1 1 1 1 . 2 . . . . 1 . . 
    . . . 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . 1 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . 1 1 1 1 d d d d 1 1 1 1 . . 
    . . . 1 1 1 1 d d d d 1 1 . . . 
    . . . . 1 1 1 1 1 1 1 1 . . . . 
    . . . . . . 4 . . 4 . . . . . . 
    . . . . . . 4 . . 4 . . . . . . 
    . . . . . 4 4 . 4 4 . . . . . . 
    `, 30, 55)
    patates = crear_producte(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . e e e e . . . . . . 
    . . . . e e e e e e e e . . . . 
    . . . e e d e e e e d e e . . . 
    . . e e e e e e e e e e e e . . 
    . . e e e e e d e e e e e e . . 
    . . e d e e e e e e e d e e . . 
    . . e e e e e e e e e e e e . . 
    . . . e e e d e e e e e e . . . 
    . . . . e e e e e e d e . . . . 
    . . . . . e e e e e e . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    `, 80, 55)
    cabra = crear_producte(img`
    . . . . . . . . . . . . . . . . 
    . . e . . e . . . . . . . . . . 
    . . . e e . . . . . . . . . . . 
    . . . d d d . . . . . . . . . . 
    . . d f d d d . . . . . . . . . 
    . . d d d d d . . . . . . . . . 
    . . . d d d d d d d d d d d . . 
    . . . d d d d d d d d d d d d . 
    . . . d d d d d d d d d d d d . 
    . . . . d d d d d d d d d d . . 
    . . . . d d d d d d d d d d . . 
    . . . . d . d . . . . d . d . . 
    . . . . d . d . . . . d . d . . 
    . . . . f . f . . . . f . f . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    `, 130, 55)
    ous = crear_producte(img`
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . 1 1 . . . 1 1 . . . . . 
    . . . 1 1 1 1 . 1 1 1 1 . . . . 
    . . 1 1 1 1 1 1 1 1 1 1 1 1 . . 
    . . 1 1 1 1 1 1 1 1 1 1 1 1 . . 
    . e e e e e e e e e e e e e e . 
    . e 4 e 4 e 4 e 4 e 4 e 4 e e . 
    . . e e e e e e e e e e e e . . 
    . . e 4 e 4 e 4 e 4 e 4 e e . . 
    . . . e e e e e e e e e e . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    `, 30, 80)
    cavall = crear_producte(img`
    . . . . . . . . . . . . . . . . 
    . . . f f . . . . . . . . . . . 
    . . f e e e . . . . . . . . . . 
    . . f e f e e . . . . . . . . . 
    . e e e e e e . . . . . . . . . 
    e e e . f e e . . . . . . . . . 
    . . . . f e e e e e e e e e . . 
    . . . . f e e e e e e e e e f . 
    . . . . . e e e e e e e e e f f 
    . . . . . e e e e e e e e e . f 
    . . . . . e e . e . . e . e e . 
    . . . . . e . . e . . e . . e . 
    . . . . . e . . e . . e . . e . 
    . . . . . f . . f . . f . . f . 
    . . . . . . . . . . . . . . . . 
    . . . . . . . . . . . . . . . . 
    `, 130, 80)
    cartell_sortir = crear_producte(img`
    . . . . . . . . . . . . . . . . 
    . . 2 2 2 2 2 2 2 2 2 2 2 2 . . 
    . . 2 1 1 1 1 1 1 1 1 1 1 2 . . 
    . . 2 1 2 2 2 1 1 2 2 2 1 2 . . 
    . . 2 1 1 2 2 2 2 2 2 1 1 2 . . 
    . . 2 1 1 1 2 2 2 2 1 1 1 2 . . 
    . . 2 1 1 2 2 2 2 2 2 1 1 2 . . 
    . . 2 1 2 2 2 1 1 2 2 2 1 2 . . 
    . . 2 1 1 1 1 1 1 1 1 1 1 2 . . 
    . . 2 2 2 2 2 2 2 2 2 2 2 2 . . 
    . . . . . . . e e . . . . . . . 
    . . . . . . . e e . . . . . . . 
    . . . . . . . e e . . . . . . . 
    . . . . . . . e e . . . . . . . 
    . . . . . . e e e e . . . . . . 
    . . . . . . . . . . . . . . . . 
    `, 140, 108)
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
    game.splash("Mercat d'intercanvi", "Toca un producte i prem A")
}

// El jugador surt per la porta: torna el jardi i la casa.
function sortir_al_jardi() {
    dins_casa = false
    sprites.destroyAllSpritesOfKind(SpriteKind.Food)
    sprites.destroyAllSpritesOfKind(SpriteKind.Porta)
    scene.setBackgroundImage(fons_jardi)
    casa = crear_casa()
    jugador.setPosition(125, 100)   // davant la casa, sense tocar-la
}

// ---------- FUNCIONS DEL MENU ----------

// Menu principal: explica com funciona el joc.
function mostrar_benvinguda() {
    game.splash("El conversor rural", "Prem A per comencar")
    game.showLongText("Entra a la casa per fer canvis. Dins, toca un producte i prem A. Per tornar enrere, escriu 0. B: taula de canvis. Cartell vermell: sortir del joc.", DialogLayout.Bottom)
}

// Mostra la taula de conversio de llenya.
function mostrar_taula() {
    game.showLongText("TAULA DE CANVI\n1 gallina = 6 kg\n1.5 kg patates = 2 kg\n1 cabra = 5 kg\n12 ous = 3 kg\n1 cavall = 12 kg\n(kg de llenya de pi)", DialogLayout.Full)
}

// ---------- FUNCIONS DE CALCUL I CONTROL D'ERRORS ----------

// Retorna els kg de llenya necessaris, arrodonits a 2 decimals.
// Exemple: 3 gallines -> 3 * 6 / 1 = 18 kg.
function calcular_llenya(quantitat: number, llenya: number, unitats_base: number) {
    let resultat = quantitat * llenya / unitats_base
    return Math.round(resultat * 100) / 100
}

// Comprova la quantitat. Retorna true si es pot fer el canvi.
function es_quantitat_valida(quantitat: number, nomes_sencers: boolean) {
    if (quantitat < 0) {
        game.splash("Error!", "No pot ser negatiu")
        return false
    }
    if (nomes_sencers && quantitat != Math.round(quantitat)) {
        game.splash("Error!", "Nomes sencers i vius!")
        return false
    }
    if (quantitat > 1000) {
        game.splash("Error!", "Massa! Maxim 1000")
        return false
    }
    return true
}

// Submenu: demana la quantitat, la comprova i mostra el resultat.
function fer_intercanvi(nom: string, llenya: number, unitats_base: number, nomes_sencers: boolean) {
    let quantitat = game.askForNumber(nom + "? (0=enrere)", 6)
    if (quantitat == 0) {
        return   // 0 vol dir que l'usuari ha canviat d'idea: tornem al joc
    }
    if (es_quantitat_valida(quantitat, nomes_sencers)) {
        let kg = calcular_llenya(quantitat, llenya, unitats_base)
        total_llenya = total_llenya + kg
        info.setScore(total_llenya)   // el marcador mostra la llenya total
        music.baDing.play()
        game.splash(convertToText(quantitat) + " " + nom, "= " + convertToText(kg) + " kg de llenya")
    }
}

// Acaba el joc.
function sortir() {
    game.splash("Fins aviat!", "Total: " + convertToText(total_llenya) + " kg")
    game.over(true)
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

// Retorna el nom del producte que toca el jugador, o "" si no en toca cap.
function nom_del_producte_tocat() {
    if (!(dins_casa)) {
        return ""
    }
    if (jugador.overlapsWith(gallina)) {
        return "Gallina"
    }
    if (jugador.overlapsWith(patates)) {
        return "Patates"
    }
    if (jugador.overlapsWith(cabra)) {
        return "Cabra"
    }
    if (jugador.overlapsWith(ous)) {
        return "Ous"
    }
    if (jugador.overlapsWith(cavall)) {
        return "Cavall"
    }
    if (jugador.overlapsWith(cartell_sortir)) {
        return "Sortir"
    }
    return ""
}

// ---------- EVENTS ----------

// Quan es prem A, fa el canvi del producte que toca.
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (!(dins_casa)) {
        game.splash("Entra a la casa", "per fer canvis")
        return
    }
    let nom = nom_del_producte_tocat()
    if (nom == "Gallina") {
        fer_intercanvi("gallines", 6, 1, true)
    } else if (nom == "Patates") {
        fer_intercanvi("kg de patates", 2, 1.5, false)
    } else if (nom == "Cabra") {
        fer_intercanvi("cabres", 5, 1, true)
    } else if (nom == "Ous") {
        fer_intercanvi("ous", 3, 12, true)
    } else if (nom == "Cavall") {
        fer_intercanvi("cavalls", 12, 1, true)
    } else if (nom == "Sortir") {
        sortir()
    } else {
        game.splash("Acosta't a un producte", "i prem A")
    }
})

// Quan es prem B, mostra la taula.
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    mostrar_taula()
})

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
    // 4. Dir el nom del producte que toca
    let nou_producte = nom_del_producte_tocat()
    if (nou_producte != producte_a_prop) {
        producte_a_prop = nou_producte
        if (nou_producte == "") {
            jugador.sayText("")
        } else {
            jugador.sayText(nou_producte + " (A)")
        }
    }
})

// ---------- PROGRAMA PRINCIPAL ----------
fons_jardi = crear_fons_jardi()
scene.setBackgroundImage(fons_jardi)
jugador = crear_jugador()
casa = crear_casa()
mostrar_benvinguda()
