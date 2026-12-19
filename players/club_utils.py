import re
import unicodedata

# Mapping of normalized football club names to official logo URLs (API-Sports CDN)
CLUBS_DATABASE = {
    # Algérie - Ligue 1 & 2
    "usm alger": "https://media.api-sports.io/football/teams/965.png",
    "mc alger": "https://media.api-sports.io/football/teams/964.png",
    "js kabylie": "https://media.api-sports.io/football/teams/972.png",
    "cr belouizdad": "https://media.api-sports.io/football/teams/966.png",
    "mc oran": "https://media.api-sports.io/football/teams/970.png",
    "cs constantine": "https://media.api-sports.io/football/teams/968.png",
    "es setif": "https://media.api-sports.io/football/teams/967.png",
    "paradou ac": "https://media.api-sports.io/football/teams/976.png",
    "paradou": "https://media.api-sports.io/football/teams/976.png",
    "js saoura": "https://media.api-sports.io/football/teams/973.png",
    "aso chlef": "https://media.api-sports.io/football/teams/969.png",
    "us biskra": "https://media.api-sports.io/football/teams/975.png",
    "nc magra": "https://media.api-sports.io/football/teams/971.png",
    "mc el bayadh": "https://media.api-sports.io/football/teams/18797.png",
    "es ben aknoun": "https://media.api-sports.io/football/teams/18796.png",
    "usm khenchela": "https://media.api-sports.io/football/teams/18798.png",
    "es mostaganem": "https://media.api-sports.io/football/teams/978.png",
    "olympique akbou": "https://media.api-sports.io/football/teams/22744.png",
    "na hussein dey": "https://media.api-sports.io/football/teams/974.png",
    "nahd": "https://media.api-sports.io/football/teams/974.png",
    "rc kouba": "https://media.api-sports.io/football/teams/980.png",

    # France - Ligue 1 & Ligue 2
    "paris saint germain": "https://media.api-sports.io/football/teams/85.png",
    "paris saint-germain": "https://media.api-sports.io/football/teams/85.png",
    "psg": "https://media.api-sports.io/football/teams/85.png",
    "marseille": "https://media.api-sports.io/football/teams/81.png",
    "om": "https://media.api-sports.io/football/teams/81.png",
    "olympique de marseille": "https://media.api-sports.io/football/teams/81.png",
    "lyon": "https://media.api-sports.io/football/teams/80.png",
    "ol": "https://media.api-sports.io/football/teams/80.png",
    "olympique lyonnais": "https://media.api-sports.io/football/teams/80.png",
    "monaco": "https://media.api-sports.io/football/teams/91.png",
    "as monaco": "https://media.api-sports.io/football/teams/91.png",
    "lille": "https://media.api-sports.io/football/teams/79.png",
    "losc": "https://media.api-sports.io/football/teams/79.png",
    "lille osc": "https://media.api-sports.io/football/teams/79.png",
    "rennes": "https://media.api-sports.io/football/teams/94.png",
    "stade rennais": "https://media.api-sports.io/football/teams/94.png",
    "lens": "https://media.api-sports.io/football/teams/116.png",
    "rc lens": "https://media.api-sports.io/football/teams/116.png",
    "nice": "https://media.api-sports.io/football/teams/84.png",
    "ogc nice": "https://media.api-sports.io/football/teams/84.png",
    "nantes": "https://media.api-sports.io/football/teams/83.png",
    "fc nantes": "https://media.api-sports.io/football/teams/83.png",
    "strasbourg": "https://media.api-sports.io/football/teams/95.png",
    "rc strasbourg": "https://media.api-sports.io/football/teams/95.png",
    "toulouse": "https://media.api-sports.io/football/teams/96.png",
    "toulouse fc": "https://media.api-sports.io/football/teams/96.png",
    "montpellier": "https://media.api-sports.io/football/teams/82.png",
    "reims": "https://media.api-sports.io/football/teams/93.png",
    "stade de reims": "https://media.api-sports.io/football/teams/93.png",
    "brest": "https://media.api-sports.io/football/teams/1063.png",
    "stade brestois": "https://media.api-sports.io/football/teams/1063.png",
    "le havre": "https://media.api-sports.io/football/teams/111.png",
    "havre ac": "https://media.api-sports.io/football/teams/111.png",
    "auxerre": "https://media.api-sports.io/football/teams/108.png",
    "aj auxerre": "https://media.api-sports.io/football/teams/108.png",
    "saint-etienne": "https://media.api-sports.io/football/teams/1063.png",
    "as saint-etienne": "https://media.api-sports.io/football/teams/1063.png",
    "asse": "https://media.api-sports.io/football/teams/1063.png",
    "bordeaux": "https://media.api-sports.io/football/teams/78.png",
    "girondins de bordeaux": "https://media.api-sports.io/football/teams/78.png",
    "metz": "https://media.api-sports.io/football/teams/112.png",
    "fc metz": "https://media.api-sports.io/football/teams/112.png",
    "lorient": "https://media.api-sports.io/football/teams/97.png",
    "angers": "https://media.api-sports.io/football/teams/77.png",

    # Espagne - La Liga
    "real madrid": "https://media.api-sports.io/football/teams/541.png",
    "barcelona": "https://media.api-sports.io/football/teams/529.png",
    "barcelone": "https://media.api-sports.io/football/teams/529.png",
    "fc barcelone": "https://media.api-sports.io/football/teams/529.png",
    "fc barcelona": "https://media.api-sports.io/football/teams/529.png",
    "atletico madrid": "https://media.api-sports.io/football/teams/530.png",
    "sevilla": "https://media.api-sports.io/football/teams/536.png",
    "seville": "https://media.api-sports.io/football/teams/536.png",
    "real betis": "https://media.api-sports.io/football/teams/543.png",
    "betis": "https://media.api-sports.io/football/teams/543.png",
    "real sociedad": "https://media.api-sports.io/football/teams/548.png",
    "villarreal": "https://media.api-sports.io/football/teams/533.png",
    "athletic bilbao": "https://media.api-sports.io/football/teams/531.png",
    "valencia": "https://media.api-sports.io/football/teams/532.png",
    "valence": "https://media.api-sports.io/football/teams/532.png",
    "girona": "https://media.api-sports.io/football/teams/547.png",

    # Angleterre - Premier League
    "manchester city": "https://media.api-sports.io/football/teams/50.png",
    "manchester united": "https://media.api-sports.io/football/teams/33.png",
    "liverpool": "https://media.api-sports.io/football/teams/40.png",
    "arsenal": "https://media.api-sports.io/football/teams/42.png",
    "chelsea": "https://media.api-sports.io/football/teams/49.png",
    "tottenham": "https://media.api-sports.io/football/teams/47.png",
    "newcastle": "https://media.api-sports.io/football/teams/34.png",
    "aston villa": "https://media.api-sports.io/football/teams/66.png",
    "west ham": "https://media.api-sports.io/football/teams/48.png",
    "brighton": "https://media.api-sports.io/football/teams/51.png",
    "everton": "https://media.api-sports.io/football/teams/45.png",

    # Italie - Serie A
    "juventus": "https://media.api-sports.io/football/teams/496.png",
    "inter": "https://media.api-sports.io/football/teams/505.png",
    "inter milan": "https://media.api-sports.io/football/teams/505.png",
    "milan": "https://media.api-sports.io/football/teams/489.png",
    "ac milan": "https://media.api-sports.io/football/teams/489.png",
    "napoli": "https://media.api-sports.io/football/teams/492.png",
    "naples": "https://media.api-sports.io/football/teams/492.png",
    "roma": "https://media.api-sports.io/football/teams/497.png",
    "as roma": "https://media.api-sports.io/football/teams/497.png",
    "lazio": "https://media.api-sports.io/football/teams/487.png",
    "atalanta": "https://media.api-sports.io/football/teams/499.png",
    "fiorentina": "https://media.api-sports.io/football/teams/502.png",

    # Allemagne - Bundesliga
    "bayern munich": "https://media.api-sports.io/football/teams/157.png",
    "fc bayern munchen": "https://media.api-sports.io/football/teams/157.png",
    "dortmund": "https://media.api-sports.io/football/teams/165.png",
    "borussia dortmund": "https://media.api-sports.io/football/teams/165.png",
    "leverkusen": "https://media.api-sports.io/football/teams/168.png",
    "bayer leverkusen": "https://media.api-sports.io/football/teams/168.png",
    "leipzig": "https://media.api-sports.io/football/teams/173.png",
    "rb leipzig": "https://media.api-sports.io/football/teams/173.png",
    "frankfurt": "https://media.api-sports.io/football/teams/169.png",
    "eintracht frankfurt": "https://media.api-sports.io/football/teams/169.png",
    "stuttgart": "https://media.api-sports.io/football/teams/172.png",

    # Autriche - Bundesliga
    "salzburg": "https://media.api-sports.io/football/teams/571.png",
    "red bull salzburg": "https://media.api-sports.io/football/teams/571.png",
    "rb salzburg": "https://media.api-sports.io/football/teams/571.png",
    "rapid vienne": "https://media.api-sports.io/football/teams/569.png",
    "rapid wien": "https://media.api-sports.io/football/teams/569.png",
    "sk rapid wien": "https://media.api-sports.io/football/teams/569.png",
    "austria vienne": "https://media.api-sports.io/football/teams/566.png",
    "austria wien": "https://media.api-sports.io/football/teams/566.png",
    "fk austria wien": "https://media.api-sports.io/football/teams/566.png",
    "sturm graz": "https://media.api-sports.io/football/teams/572.png",
    "lask": "https://media.api-sports.io/football/teams/568.png",
    "lask linz": "https://media.api-sports.io/football/teams/568.png",
    "wolfsberger ac": "https://media.api-sports.io/football/teams/573.png",
    "hartberg": "https://media.api-sports.io/football/teams/567.png",

    # Maroc, Tunisie, Egypte
    "raja": "https://media.api-sports.io/football/teams/982.png",
    "raja casablanca": "https://media.api-sports.io/football/teams/982.png",
    "wydad": "https://media.api-sports.io/football/teams/983.png",
    "wydad ac": "https://media.api-sports.io/football/teams/983.png",
    "wydad casablanca": "https://media.api-sports.io/football/teams/983.png",
    "as far": "https://media.api-sports.io/football/teams/984.png",
    "rs berkane": "https://media.api-sports.io/football/teams/985.png",
    "esperance de tunis": "https://media.api-sports.io/football/teams/1032.png",
    "esperance": "https://media.api-sports.io/football/teams/1032.png",
    "est": "https://media.api-sports.io/football/teams/1032.png",
    "club africain": "https://media.api-sports.io/football/teams/1030.png",
    "etoile du sahel": "https://media.api-sports.io/football/teams/1031.png",
    "cs sfaxien": "https://media.api-sports.io/football/teams/1033.png",
    "al ahly": "https://media.api-sports.io/football/teams/1021.png",
    "zamalek": "https://media.api-sports.io/football/teams/1022.png",
    "pyramids": "https://media.api-sports.io/football/teams/1023.png",
    "pyramids fc": "https://media.api-sports.io/football/teams/1023.png",

    # Arabie Saoudite & Golfe
    "al hilal": "https://media.api-sports.io/football/teams/2939.png",
    "al nassr": "https://media.api-sports.io/football/teams/2940.png",
    "al ittihad": "https://media.api-sports.io/football/teams/2941.png",
    "al ahli": "https://media.api-sports.io/football/teams/2942.png",
    "al sadd": "https://media.api-sports.io/football/teams/2987.png",
    "al duhail": "https://media.api-sports.io/football/teams/2988.png",

    # Autres Europe
    "ajax": "https://media.api-sports.io/football/teams/194.png",
    "ajax amsterdam": "https://media.api-sports.io/football/teams/194.png",
    "psv": "https://media.api-sports.io/football/teams/197.png",
    "psv eindhoven": "https://media.api-sports.io/football/teams/197.png",
    "feyenoord": "https://media.api-sports.io/football/teams/195.png",
    "porto": "https://media.api-sports.io/football/teams/212.png",
    "fc porto": "https://media.api-sports.io/football/teams/212.png",
    "benfica": "https://media.api-sports.io/football/teams/211.png",
    "sl benfica": "https://media.api-sports.io/football/teams/211.png",
    "sporting": "https://media.api-sports.io/football/teams/228.png",
    "sporting cp": "https://media.api-sports.io/football/teams/228.png",
    "anderlecht": "https://media.api-sports.io/football/teams/600.png",
    "club brugge": "https://media.api-sports.io/football/teams/569.png",
    "galatasaray": "https://media.api-sports.io/football/teams/645.png",
    "fenerbahce": "https://media.api-sports.io/football/teams/611.png",
    "besiktas": "https://media.api-sports.io/football/teams/607.png",
    "celtic": "https://media.api-sports.io/football/teams/247.png",
    "rangers": "https://media.api-sports.io/football/teams/257.png",
}


def _strip_accents(text):
    decomposed = unicodedata.normalize('NFD', text)
    return ''.join(c for c in decomposed if unicodedata.category(c) != 'Mn')


def get_club_logo_url(club_name):
    if not club_name:
        return None
    raw = str(club_name).strip()
    if not raw or raw in {"—", "-", "None", "Libre", "Sans club"}:
        return None
    lowered = raw.lower()
    if lowered in CLUBS_DATABASE:
        return CLUBS_DATABASE[lowered]
    cleaned = _strip_accents(lowered)
    if cleaned in CLUBS_DATABASE:
        return CLUBS_DATABASE[cleaned]
    normalized = re.sub(r'[^a-z0-9]+', ' ', cleaned).strip()
    if normalized in CLUBS_DATABASE:
        return CLUBS_DATABASE[normalized]
    # Substring search (e.g. "Rapid Vienne U19" or "FC Barcelona")
    for k, url in CLUBS_DATABASE.items():
        if len(k) >= 5 and (k in lowered or k in cleaned or k in normalized):
            return url
    return None
