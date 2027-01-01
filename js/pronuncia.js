/*
 * Rosarium — dicionário de pronúncia (só as palavras do Rosário)
 *
 * Cada palavra latina aparece uma vez só (em minúsculas, sem acento).
 *   editor  → a versão do editor (base: latim do Pe. Paulo Ricardo)
 *   collins → a versão pelo sistema de J. F. Collins (vogal longa fechada, breve aberta)
 * Ao mudar uma palavra aqui, ela muda em todas as orações.
 * Sílabas separadas por hífen (não aparecem na leitura); tônica em MAIÚSCULAS.
 */
const PRONUNCIA = {
  "a": {
    "editor": "a"
  },
  "ab": {
    "editor": "ab"
  },
  "ad": {
    "editor": "ad"
  },
  "adveniat": {
    "editor": "ad-VÊ-ni-at"
  },
  "advocata": {
    "editor": "ad-vô-KA-ta"
  },
  "aeternam": {
    "editor": "ê-TÉR-nam"
  },
  "amen": {
    "editor": "A-mên",
    "collins": "A-mên"
  },
  "animas": {
    "editor": "A-ni-mas"
  },
  "ascendit": {
    "editor": "a-SHÊN-dit"
  },
  "ave": {
    "editor": "A-vê",
    "collins": "A-vê"
  },
  "benedicta": {
    "editor": "bê-nê-DIK-ta",
    "collins": "bé-né-DIK-ta"
  },
  "benedictum": {
    "editor": "bê-nê-DIK-tum"
  },
  "benedictus": {
    "editor": "bê-nê-DIK-tus",
    "collins": "bé-né-DIK-tus"
  },
  "caeli": {
    "editor": "TCHÉ-li"
  },
  "caelis": {
    "editor": "TCHÉ-lis"
  },
  "caelo": {
    "editor": "TCHÉ-lô"
  },
  "caelos": {
    "editor": "TCHÉ-lôs"
  },
  "caelum": {
    "editor": "TCHÉ-lum"
  },
  "carnis": {
    "editor": "KAR-nis"
  },
  "catholicam": {
    "editor": "ka-TÓ-li-kam"
  },
  "christi": {
    "editor": "KRIS-ti"
  },
  "christum": {
    "editor": "KRIS-tum"
  },
  "clamamus": {
    "editor": "kla-MA-mus"
  },
  "clemens": {
    "editor": "KLÊ-mêns"
  },
  "communionem": {
    "editor": "kôm-mu-ni-Ô-nêm"
  },
  "conceptus": {
    "editor": "kôn-TCHÉP-tus"
  },
  "conduc": {
    "editor": "KÔN-duk"
  },
  "converte": {
    "editor": "kôn-VÉR-tê"
  },
  "creatorem": {
    "editor": "krê-a-TÓ-rêm"
  },
  "credo": {
    "editor": "KRÉ-dô"
  },
  "crucifixus": {
    "editor": "kru-tchi-FIK-sus"
  },
  "crucis": {
    "editor": "KRU-tchis"
  },
  "da": {
    "editor": "da"
  },
  "de": {
    "editor": "dê"
  },
  "debita": {
    "editor": "DÉ-bi-ta"
  },
  "debitoribus": {
    "editor": "dê-bi-TÓ-ri-bus"
  },
  "dei": {
    "editor": "DÊ-í",
    "collins": "DÉ-í"
  },
  "descendit": {
    "editor": "dê-SHÊN-dit"
  },
  "deum": {
    "editor": "DÊ-úm"
  },
  "deus": {
    "editor": "DÊ-ús"
  },
  "dexteram": {
    "editor": "DÉKS-tê-ram"
  },
  "die": {
    "editor": "DI-ê"
  },
  "digni": {
    "editor": "DI-nhi"
  },
  "dimitte": {
    "editor": "di-MIT-tê"
  },
  "dimittimus": {
    "editor": "di-MIT-ti-mus"
  },
  "dominum": {
    "editor": "DÔ-mi-num"
  },
  "dominus": {
    "editor": "DÔ-mi-nus",
    "collins": "DÓ-mi-nus"
  },
  "dulcedo": {
    "editor": "dul-TCHÉ-dô"
  },
  "dulcis": {
    "editor": "DUL-tchis"
  },
  "ecclesiam": {
    "editor": "êk-KLÉ-zi-am"
  },
  "efficiamur": {
    "editor": "êf-fi-tchi-A-mur"
  },
  "eia": {
    "editor": "Ê-ia"
  },
  "eius": {
    "editor": "Ê-ius"
  },
  "erat": {
    "editor": "É-rat"
  },
  "ergo": {
    "editor": "ÉR-gô"
  },
  "es": {
    "editor": "és"
  },
  "est": {
    "editor": "ést"
  },
  "et": {
    "editor": "ét",
    "collins": "ét"
  },
  "ex": {
    "editor": "éks"
  },
  "exsilium": {
    "editor": "êk-SI-li-úm"
  },
  "exsules": {
    "editor": "ÉK-su-lês"
  },
  "fiat": {
    "editor": "FI-at"
  },
  "filii": {
    "editor": "FI-li-í"
  },
  "filio": {
    "editor": "FI-li-ô"
  },
  "filium": {
    "editor": "FI-li-úm"
  },
  "flentes": {
    "editor": "FLÊN-tês"
  },
  "fructum": {
    "editor": "FRUK-tum"
  },
  "fructus": {
    "editor": "FRUK-tus",
    "collins": "FRUK-tus"
  },
  "gementes": {
    "editor": "djê-MÊN-tês"
  },
  "genetrix": {
    "editor": "DJÊ-nê-triks"
  },
  "gloria": {
    "editor": "GLÓ-ri-a"
  },
  "gratia": {
    "editor": "GRA-tsi-a",
    "collins": "GRA-tsi-a"
  },
  "hac": {
    "editor": "ak"
  },
  "hevae": {
    "editor": "É-vê"
  },
  "hoc": {
    "editor": "ók"
  },
  "hodie": {
    "editor": "Ó-di-ê"
  },
  "hora": {
    "editor": "Ó-ra",
    "collins": "Ô-ra"
  },
  "iesu": {
    "editor": "IÉ-zu"
  },
  "iesum": {
    "editor": "IÉ-zum"
  },
  "iesus": {
    "editor": "IÉ-zus",
    "collins": "IÊ-zus"
  },
  "igne": {
    "editor": "I-nhê"
  },
  "illas": {
    "editor": "IL-las"
  },
  "illos": {
    "editor": "IL-lôs"
  },
  "in": {
    "editor": "in",
    "collins": "in"
  },
  "inde": {
    "editor": "IN-dê"
  },
  "indigent": {
    "editor": "in-DI-djênt"
  },
  "inducas": {
    "editor": "in-DU-kas"
  },
  "inferni": {
    "editor": "in-FÉR-ni"
  },
  "inferos": {
    "editor": "IN-fê-rôs"
  },
  "inimicis": {
    "editor": "i-ni-MI-tchis"
  },
  "iudicare": {
    "editor": "iu-di-KA-rê"
  },
  "lacrimarum": {
    "editor": "la-kri-MA-rum"
  },
  "libera": {
    "editor": "LI-bê-ra"
  },
  "malo": {
    "editor": "MA-lô"
  },
  "maria": {
    "editor": "ma-RI-a",
    "collins": "ma-RI-a"
  },
  "mater": {
    "editor": "MA-têr",
    "collins": "MA-tér"
  },
  "maxime": {
    "editor": "MAK-si-mê"
  },
  "mi": {
    "editor": "mi"
  },
  "misericordes": {
    "editor": "mi-zê-ri-KÓR-dês"
  },
  "misericordia": {
    "editor": "mi-zê-ri-KÓR-di-a"
  },
  "misericordiae": {
    "editor": "mi-zê-ri-KÓR-di-ê"
  },
  "mortis": {
    "editor": "MÓR-tis",
    "collins": "MÓR-tis"
  },
  "mortuis": {
    "editor": "MÓR-tu-ís"
  },
  "mortuos": {
    "editor": "MÓR-tu-ôs"
  },
  "mortuus": {
    "editor": "MÓR-tu-ús"
  },
  "mulieribus": {
    "editor": "mu-li-É-ri-bus",
    "collins": "mu-li-É-ri-bus"
  },
  "natus": {
    "editor": "NA-tus"
  },
  "ne": {
    "editor": "nê"
  },
  "nobis": {
    "editor": "NÓ-bis",
    "collins": "NÔ-bis"
  },
  "nomen": {
    "editor": "NÔ-mên"
  },
  "nomine": {
    "editor": "NÔ-mi-nê"
  },
  "nos": {
    "editor": "nôs"
  },
  "noster": {
    "editor": "NÓS-têr"
  },
  "nostra": {
    "editor": "NÓS-tra"
  },
  "nostrae": {
    "editor": "NÓS-trê",
    "collins": "NÓS-trê"
  },
  "nostris": {
    "editor": "NÓS-tris"
  },
  "nostrum": {
    "editor": "NÓS-trum"
  },
  "nunc": {
    "editor": "nunk",
    "collins": "nunk"
  },
  "o": {
    "editor": "ó"
  },
  "oculos": {
    "editor": "Ó-ku-lôs"
  },
  "omnes": {
    "editor": "ÔM-nês"
  },
  "omnipotentem": {
    "editor": "ôm-ni-pô-TÊN-têm"
  },
  "omnipotentis": {
    "editor": "ôm-ni-pô-TÊN-tis"
  },
  "ora": {
    "editor": "Ó-ra",
    "collins": "Ô-ra"
  },
  "ostende": {
    "editor": "ôs-TÊN-dê"
  },
  "panem": {
    "editor": "PA-nêm"
  },
  "passus": {
    "editor": "PAS-sus"
  },
  "pater": {
    "editor": "PA-têr"
  },
  "patrem": {
    "editor": "PA-trêm"
  },
  "patri": {
    "editor": "PA-tri"
  },
  "patris": {
    "editor": "PA-tris"
  },
  "peccatoribus": {
    "editor": "pêk-ka-TÓ-ri-bus",
    "collins": "pék-ka-TÔ-ri-bus"
  },
  "peccatorum": {
    "editor": "pêk-ka-TÓ-rum"
  },
  "per": {
    "editor": "pêr"
  },
  "pia": {
    "editor": "PI-a"
  },
  "pilato": {
    "editor": "pi-LA-tô"
  },
  "plena": {
    "editor": "PLÊ-na",
    "collins": "PLÊ-na"
  },
  "pontio": {
    "editor": "PÔN-tsi-ô"
  },
  "post": {
    "editor": "póst"
  },
  "praesertim": {
    "editor": "prê-ZÉR-tim"
  },
  "principio": {
    "editor": "prin-TCHI-pi-ô"
  },
  "pro": {
    "editor": "prô",
    "collins": "prô"
  },
  "promissionibus": {
    "editor": "prô-mis-si-Ô-ni-bus"
  },
  "quae": {
    "editor": "küé"
  },
  "qui": {
    "editor": "küi"
  },
  "quotidianum": {
    "editor": "küô-ti-di-A-num"
  },
  "regina": {
    "editor": "rê-DJI-na"
  },
  "regnum": {
    "editor": "RÊ-nhum"
  },
  "remissionem": {
    "editor": "rê-mis-si-Ô-nêm"
  },
  "resurrectionem": {
    "editor": "rê-sur-rêk-tsi-Ô-nêm"
  },
  "resurrexit": {
    "editor": "rê-sur-RÉK-sit"
  },
  "saecula": {
    "editor": "SÉ-ku-la"
  },
  "saeculorum": {
    "editor": "sê-ku-LÓ-rum"
  },
  "salve": {
    "editor": "SAL-vê"
  },
  "sancta": {
    "editor": "SANK-ta",
    "collins": "SANK-ta"
  },
  "sanctam": {
    "editor": "SANK-tam"
  },
  "sancti": {
    "editor": "SANK-ti"
  },
  "sanctificetur": {
    "editor": "sank-ti-fi-TCHÉ-tur"
  },
  "sancto": {
    "editor": "SANK-tô"
  },
  "sanctorum": {
    "editor": "sank-TÓ-rum"
  },
  "sanctum": {
    "editor": "SANK-tum"
  },
  "sed": {
    "editor": "séd"
  },
  "sedet": {
    "editor": "SÉ-dêt"
  },
  "semper": {
    "editor": "SÊM-pêr"
  },
  "sepultus": {
    "editor": "sê-PUL-tus"
  },
  "sicut": {
    "editor": "SI-kut"
  },
  "signum": {
    "editor": "SI-nhum"
  },
  "spes": {
    "editor": "spés"
  },
  "spiritu": {
    "editor": "SPI-ri-tu"
  },
  "spiritui": {
    "editor": "spi-RI-tu-í"
  },
  "spiritum": {
    "editor": "SPI-ri-tum"
  },
  "spiritus": {
    "editor": "SPI-ri-tus"
  },
  "sub": {
    "editor": "sub"
  },
  "suspiramus": {
    "editor": "sus-pi-RA-mus"
  },
  "te": {
    "editor": "tê"
  },
  "tecum": {
    "editor": "TÉ-kum",
    "collins": "TÊ-kum"
  },
  "tentationem": {
    "editor": "tên-ta-tsi-Ô-nêm"
  },
  "terra": {
    "editor": "TÉR-ra"
  },
  "terrae": {
    "editor": "TÉR-rê"
  },
  "tertia": {
    "editor": "TÉR-tsi-a"
  },
  "tu": {
    "editor": "tu",
    "collins": "tu"
  },
  "tua": {
    "editor": "TU-a"
  },
  "tui": {
    "editor": "TU-í",
    "collins": "TU-í"
  },
  "tuos": {
    "editor": "TU-ôs"
  },
  "tuum": {
    "editor": "TU-úm"
  },
  "unicum": {
    "editor": "U-ni-kum"
  },
  "ut": {
    "editor": "ut"
  },
  "valle": {
    "editor": "VAL-lê"
  },
  "ventris": {
    "editor": "VÊN-tris",
    "collins": "VÉN-tris"
  },
  "venturus": {
    "editor": "vên-TU-rus"
  },
  "virgine": {
    "editor": "VIR-dji-nê"
  },
  "virgo": {
    "editor": "VIR-gô"
  },
  "vita": {
    "editor": "VI-ta"
  },
  "vitam": {
    "editor": "VI-tam"
  },
  "vivos": {
    "editor": "VI-vôs"
  },
  "voluntas": {
    "editor": "vô-LUN-tas"
  }
};
