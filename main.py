# ==========================================================
#  EL CONVERSOR RURAL
#  El jugador comenca al jardi. Quan entra a la casa, hi troba
#  el mercat d'intercanvi: toca un producte, prem A, diu quantes
#  unitats en vol i el joc li diu quants kg de llenya de pi necessita.
#  B mostra la taula de conversio. Per la porta torna al jardi.
#  El cartell vermell de dins la casa surt del joc.
# ==========================================================

# Tipus de sprites propis (a mes de Player i Food)
@namespace
class SpriteKind:
    Casa = SpriteKind.create()
    Porta = SpriteKind.create()

# ---------- VARIABLES GLOBALS ----------
LIMIT_JARDI = 48            # el jugador no pot pujar mes amunt d'aquesta linia (el cel)
LIMIT_CASA = 32             # dins la casa no pot pujar per la paret
direccio_actual = "quiet"   # cap on camina el jugador ara mateix
producte_a_prop = ""        # nom del producte que el jugador esta tocant
total_llenya = 0            # llenya acumulada de tots els canvis fets
dins_casa = False           # True quan el jugador es dins la casa
# Els productes i la porta es creen quan el jugador entra a la casa.
# Aqui els deixem buits perque les variables ja existeixin.
gallina: Sprite = None
patates: Sprite = None
cabra: Sprite = None
ous: Sprite = None
cavall: Sprite = None
cartell_sortir: Sprite = None
porta: Sprite = None


# ---------- FUNCIONS DE CREACIO ----------

def crear_jugador():
    """Crea el personatge i el fa moure amb les fletxes."""
    personatge = sprites.create(assets.animation("""heroWalkFront""")[0], SpriteKind.player)
    personatge.set_position(40, 90)
    controller.move_sprite(personatge, 80, 80)
    personatge.set_stay_in_screen(True)
    return personatge

def crear_producte(imatge: Image, x: number, y: number):
    """Crea un producte quiet a la posicio (x, y)."""
    producte = sprites.create(imatge, SpriteKind.food)
    producte.set_position(x, y)
    return producte

def crear_casa():
    """Dibuixa la casa sobre la gespa. Si el jugador la toca, hi entra."""
    edifici = sprites.create(img("""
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
    """), SpriteKind.Casa)
    edifici.set_position(125, 58)
    return edifici

def crear_fons_interior():
    """Dibuixa l'interior de la casa: paret, terra, finestra i catifa."""
    fons = image.create(160, 120)
    fons.fill(14)                        # paret marro
    fons.fill_rect(0, 40, 160, 80, 13)   # terra de fusta clara
    fons.fill_rect(120, 8, 24, 20, 9)    # finestra blava
    fons.fill_rect(20, 70, 120, 26, 2)   # catifa vermella
    fons.print("MERCAT D'INTERCANVI", 4, 4, 1)
    return fons


def dibuixar_nuvol(fons: Image, x: number, y: number):
    """Dibuixa un nuvol blanc fet de dos rectangles."""
    fons.fill_rect(x + 5, y, 14, 6, 1)
    fons.fill_rect(x, y + 4, 24, 6, 1)

def dibuixar_flor(fons: Image, x: number, y: number, color: number):
    """Dibuixa una flor petita: centre groc i 4 petals de color."""
    fons.set_pixel(x, y, 5)          # centre groc
    fons.set_pixel(x - 1, y, color)  # petals
    fons.set_pixel(x + 1, y, color)
    fons.set_pixel(x, y - 1, color)
    fons.set_pixel(x, y + 1, color)

def crear_fons_jardi():
    """Dibuixa el jardi: cel blau amb nuvols i gespa amb flors."""
    fons = image.create(160, 120)
    fons.fill(9)                          # cel blau
    fons.fill_rect(0, 56, 160, 64, 7)     # gespa verda
    dibuixar_nuvol(fons, 15, 10)
    dibuixar_nuvol(fons, 70, 24)
    dibuixar_nuvol(fons, 120, 8)
    for i in range(30):
        # Una flor vermella i una de lila, alternant
        if i % 2 == 0:
            color = 2
        else:
            color = 10
        dibuixar_flor(fons, randint(3, 156), randint(62, 116), color)
    return fons


# ---------- FUNCIONS DE CANVI D'ESCENA ----------

def entrar_a_casa():
    """El jugador entra a la casa: canvia el fons i apareix el mercat."""
    global dins_casa, gallina, patates, cabra, ous, cavall, cartell_sortir, porta
    dins_casa = True
    casa.destroy()
    scene.set_background_image(crear_fons_interior())
    jugador.set_position(80, 88)   # lluny de la porta, perque no torni a sortir
    gallina = crear_producte(img("""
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
    """), 30, 55)
    patates = crear_producte(img("""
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
    """), 80, 55)
    cabra = crear_producte(img("""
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
    """), 130, 55)
    ous = crear_producte(img("""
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
    """), 30, 80)
    cavall = crear_producte(img("""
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
    """), 130, 80)
    cartell_sortir = crear_producte(img("""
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
    """), 140, 108)
    porta = sprites.create(img("""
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
    """), SpriteKind.Porta)
    porta.set_position(80, 112)
    game.splash("Mercat d'intercanvi", "Toca un producte i prem A")

def sortir_al_jardi():
    """El jugador surt per la porta: torna el jardi i la casa."""
    global dins_casa, casa
    dins_casa = False
    sprites.destroy_all_sprites_of_kind(SpriteKind.food)
    sprites.destroy_all_sprites_of_kind(SpriteKind.Porta)
    scene.set_background_image(fons_jardi)
    casa = crear_casa()
    jugador.set_position(125, 100)   # davant la casa, sense tocar-la


# ---------- FUNCIONS DEL MENU ----------

def mostrar_benvinguda():
    """Menu principal: explica com funciona el joc."""
    game.splash("El conversor rural", "Prem A per comencar")
    game.show_long_text("Entra a la casa per fer canvis. Dins, toca un producte i prem A. Per tornar enrere, escriu 0. B: taula de canvis. Cartell vermell: sortir del joc.", DialogLayout.BOTTOM)

def mostrar_taula():
    """Mostra la taula de conversio de llenya."""
    game.show_long_text("TAULA DE CANVI\n1 gallina = 6 kg\n1.5 kg patates = 2 kg\n1 cabra = 5 kg\n12 ous = 3 kg\n1 cavall = 12 kg\n(kg de llenya de pi)", DialogLayout.FULL)


# ---------- FUNCIONS DE CALCUL I CONTROL D'ERRORS ----------

def calcular_llenya(quantitat: number, llenya: number, unitats_base: number):
    """Retorna els kg de llenya necessaris, arrodonits a 2 decimals.
    Exemple: 3 gallines -> 3 * 6 / 1 = 18 kg."""
    resultat = quantitat * llenya / unitats_base
    return Math.round(resultat * 100) / 100

def es_quantitat_valida(quantitat: number, nomes_sencers: bool):
    """Comprova la quantitat. Retorna True si es pot fer el canvi."""
    if quantitat < 0:
        game.splash("Error!", "No pot ser negatiu")
        return False
    if nomes_sencers and quantitat != Math.round(quantitat):
        game.splash("Error!", "Nomes sencers i vius!")
        return False
    if quantitat > 1000:
        game.splash("Error!", "Massa! Maxim 1000")
        return False
    return True

def fer_intercanvi(nom: str, llenya: number, unitats_base: number, nomes_sencers: bool):
    """Submenu: demana la quantitat, la comprova i mostra el resultat."""
    global total_llenya
    quantitat = game.ask_for_number(nom + "? (0=enrere)", 6)
    if quantitat == 0:
        return   # 0 vol dir que l'usuari ha canviat d'idea: tornem al joc
    if es_quantitat_valida(quantitat, nomes_sencers):
        kg = calcular_llenya(quantitat, llenya, unitats_base)
        total_llenya = total_llenya + kg
        info.set_score(total_llenya)   # el marcador mostra la llenya total
        music.ba_ding.play()
        game.splash(convert_to_text(quantitat) + " " + nom, "= " + convert_to_text(kg) + " kg de llenya")

def sortir():
    """Acaba el joc."""
    game.splash("Fins aviat!", "Total: " + convert_to_text(total_llenya) + " kg")
    game.over(True)


# ---------- FUNCIONS DEL JUGADOR ----------

def obtenir_direccio():
    """Retorna la direccio segons la fletxa premuda."""
    if controller.up.is_pressed():
        return "amunt"
    if controller.down.is_pressed():
        return "avall"
    if controller.left.is_pressed():
        return "esquerra"
    if controller.right.is_pressed():
        return "dreta"
    return "quiet"

def animar_jugador(direccio: str):
    """Posa l'animacio que toca segons cap on camina."""
    if direccio == "amunt":
        animation.run_image_animation(jugador, assets.animation("""heroWalkBack"""), 150, True)
    elif direccio == "avall":
        animation.run_image_animation(jugador, assets.animation("""heroWalkFront"""), 150, True)
    elif direccio == "esquerra":
        animation.run_image_animation(jugador, assets.animation("""heroWalkLeft"""), 150, True)
    elif direccio == "dreta":
        animation.run_image_animation(jugador, assets.animation("""heroWalkRight"""), 150, True)
    else:
        animation.stop_animation(animation.AnimationTypes.ALL, jugador)

def nom_del_producte_tocat():
    """Retorna el nom del producte que toca el jugador, o "" si no en toca cap."""
    if not dins_casa:
        return ""
    if jugador.overlaps_with(gallina):
        return "Gallina"
    if jugador.overlaps_with(patates):
        return "Patates"
    if jugador.overlaps_with(cabra):
        return "Cabra"
    if jugador.overlaps_with(ous):
        return "Ous"
    if jugador.overlaps_with(cavall):
        return "Cavall"
    if jugador.overlaps_with(cartell_sortir):
        return "Sortir"
    return ""


# ---------- EVENTS ----------

def on_a_pressed():
    """Quan es prem A, fa el canvi del producte que toca."""
    if not dins_casa:
        game.splash("Entra a la casa", "per fer canvis")
        return
    nom = nom_del_producte_tocat()
    if nom == "Gallina":
        fer_intercanvi("gallines", 6, 1, True)
    elif nom == "Patates":
        fer_intercanvi("kg de patates", 2, 1.5, False)
    elif nom == "Cabra":
        fer_intercanvi("cabres", 5, 1, True)
    elif nom == "Ous":
        fer_intercanvi("ous", 3, 12, True)
    elif nom == "Cavall":
        fer_intercanvi("cavalls", 12, 1, True)
    elif nom == "Sortir":
        sortir()
    else:
        game.splash("Acosta't a un producte", "i prem A")
controller.A.on_event(ControllerButtonEvent.PRESSED, on_a_pressed)

def on_b_pressed():
    """Quan es prem B, mostra la taula."""
    mostrar_taula()
controller.B.on_event(ControllerButtonEvent.PRESSED, on_b_pressed)

def on_on_update():
    """S'executa a cada fotograma: anima el jugador, mira portes i productes."""
    global direccio_actual, producte_a_prop
    # 1. Animacio segons la direccio
    nova_direccio = obtenir_direccio()
    if nova_direccio != direccio_actual:
        direccio_actual = nova_direccio
        animar_jugador(nova_direccio)
    # 2. Entrar o sortir de la casa
    if not dins_casa and jugador.overlaps_with(casa):
        entrar_a_casa()
    elif dins_casa and jugador.overlaps_with(porta):
        sortir_al_jardi()
    # 3. No deixar caminar pel cel (fora) ni per la paret (dins)
    limit = LIMIT_JARDI
    if dins_casa:
        limit = LIMIT_CASA
    if jugador.top < limit:
        jugador.top = limit
    # 4. Dir el nom del producte que toca
    nou_producte = nom_del_producte_tocat()
    if nou_producte != producte_a_prop:
        producte_a_prop = nou_producte
        if nou_producte == "":
            jugador.say_text("")
        else:
            jugador.say_text(nou_producte + " (A)")
game.on_update(on_on_update)


# ---------- PROGRAMA PRINCIPAL ----------
fons_jardi = crear_fons_jardi()
scene.set_background_image(fons_jardi)
jugador = crear_jugador()
casa = crear_casa()
mostrar_benvinguda()
