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
dins_casa = False           # True quan el jugador es dins la casa
porta: Sprite = None


# ---------- FUNCIONS DE CREACIO ----------

def crear_jugador():
    """Crea el personatge i el fa moure amb les fletxes."""
    personatge = sprites.create(assets.animation("""heroWalkFront""")[0], SpriteKind.player)
    personatge.set_position(40, 90)
    controller.move_sprite(personatge, 80, 80)
    personatge.set_stay_in_screen(True)
    return personatge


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
    global dins_casa, porta
    dins_casa = True
    casa.destroy()
    scene.set_background_image(crear_fons_interior())
    jugador.set_position(80, 88)   # lluny de la porta, perque no torni a sortir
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

def sortir_al_jardi():
    """El jugador surt per la porta: torna el jardi i la casa."""
    global dins_casa, casa
    dins_casa = False
    sprites.destroy_all_sprites_of_kind(SpriteKind.Porta)
    scene.set_background_image(fons_jardi)
    casa = crear_casa()
    jugador.set_position(125, 100)   # davant la casa, sense tocar-la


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


# ---------- EVENTS ----------

def on_on_update():
    """S'executa a cada fotograma: anima el jugador, mira portes i productes."""
    global direccio_actual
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
game.on_update(on_on_update)


# ---------- PROGRAMA PRINCIPAL ----------
fons_jardi = crear_fons_jardi()
scene.set_background_image(fons_jardi)
jugador = crear_jugador()
casa = crear_casa()
