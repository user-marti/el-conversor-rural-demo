# ==========================================================
#  EL CONVERSOR RURAL
#  El jugador comenca al jardi. Quan entra a la casa, hi troba
#  el mercat d'intercanvi: toca un producte, prem A, diu quantes
#  unitats en vol i el joc li diu quants kg de llenya de pi necessita.
#  B mostra la taula de conversio. Per la porta torna al jardi.
#  El cartell vermell de dins la casa surt del joc.
# ==========================================================

# ---------- VARIABLES GLOBALS ----------
LIMIT_JARDI = 48            # el jugador no pot pujar mes amunt d'aquesta linia (el cel)
direccio_actual = "quiet"   # cap on camina el jugador ara mateix


# ---------- FUNCIONS DE CREACIO ----------

def crear_jugador():
    """Crea el personatge i el fa moure amb les fletxes."""
    personatge = sprites.create(assets.animation("""heroWalkFront""")[0], SpriteKind.player)
    personatge.set_position(40, 90)
    controller.move_sprite(personatge, 80, 80)
    personatge.set_stay_in_screen(True)
    return personatge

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
    """S'executa a cada fotograma: anima el jugador i el manté fora del cel."""
    global direccio_actual
    # 1. Animacio segons la direccio
    nova_direccio = obtenir_direccio()
    if nova_direccio != direccio_actual:
        direccio_actual = nova_direccio
        animar_jugador(nova_direccio)
    # 2. No deixar caminar pel cel
    if jugador.top < LIMIT_JARDI:
        jugador.top = LIMIT_JARDI
game.on_update(on_on_update)


# ---------- PROGRAMA PRINCIPAL ----------
fons_jardi = crear_fons_jardi()
scene.set_background_image(fons_jardi)
jugador = crear_jugador()
