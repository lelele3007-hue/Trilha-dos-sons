// Arena de Batalha — PROTÓTIPO separado do Lendas Colecionáveis (26/12/2026).
// Pedido do Leandro: aba de batalha primeiro fora do app; depois de funcional,
// entra no aplicativo. Jogador invoca as cartas que tem; cartas usam
// Ataque/Defesa/Magia + poder especial. Feitiços/magias novas por carta virão
// depois — cada carta já tem o campo `spells: []` preparado para isso.
// Artes e sons reais reaproveitados do GitHub Pages (nada pesado na Cloudflare).
"use strict";

/* ===== catálogo real (70 cartas públicas; Diamond fora da arena por ora) ===== */
const CARTAS = [
 {
  "slug": "kyara",
  "name": "KYARA, A RAPOSA DE FOGO",
  "rarity": "full",
  "element": "Fogo",
  "power": "Nova das Nove Chamas",
  "desc": "Invoca o poder ancestral das nove caudas, incinerando inimigos com chamas eternas. Edição FULL colecionador, numerada e limitada.",
  "atk": 95,
  "def": 80,
  "mag": 99,
  "label": "001/100",
  "spells": []
 },
 {
  "slug": "lume",
  "name": "LUME, O VAGALUME DA MATA",
  "rarity": "comum",
  "element": "Luz",
  "power": "Brilho da Floresta",
  "desc": "Sua luz guia quem se perdeu na mata escura.",
  "atk": 30,
  "def": 25,
  "mag": 45,
  "label": "002/100",
  "spells": []
 },
 {
  "slug": "bolota",
  "name": "BOLOTA, O TATU-BOLA",
  "rarity": "comum",
  "element": "Terra",
  "power": "Escudo Redondo",
  "desc": "Enrola-se numa esfera dourada que nada atravessa.",
  "atk": 35,
  "def": 60,
  "mag": 20,
  "label": "003/100",
  "spells": []
 },
 {
  "slug": "canto",
  "name": "CANTO, O SABIÁ DE CRISTAL",
  "rarity": "comum",
  "element": "Som",
  "power": "Canção do Amanhecer",
  "desc": "Seu canto faz o sol nascer mais cedo.",
  "atk": 28,
  "def": 30,
  "mag": 50,
  "label": "004/100",
  "spells": []
 },
 {
  "slug": "capim",
  "name": "CAPIM, A CAPIVARA SERENA",
  "rarity": "comum",
  "element": "Água",
  "power": "Calma das Águas",
  "desc": "Onde ela descansa, o rio fica em paz.",
  "atk": 32,
  "def": 55,
  "mag": 38,
  "label": "005/100",
  "spells": []
 },
 {
  "slug": "orin",
  "name": "ORIN, A CORUJA DA LUA CHEIA",
  "rarity": "rara",
  "element": "Lua",
  "power": "Olhar do Futuro",
  "desc": "Enxerga o amanhã nos olhos de quem a encara.",
  "atk": 55,
  "def": 50,
  "mag": 78,
  "label": "006/100",
  "spells": []
 },
 {
  "slug": "luar",
  "name": "LUAR, O LOBO PRATEADO",
  "rarity": "rara",
  "element": "Lua",
  "power": "Uivo da Lua",
  "desc": "Seu uivo acorda as estrelas adormecidas.",
  "atk": 72,
  "def": 58,
  "mag": 60,
  "label": "007/100",
  "spells": []
 },
 {
  "slug": "serenna",
  "name": "SERENNA, A SEREIA DAS ÁGUAS CLARAS",
  "rarity": "rara",
  "element": "Água",
  "power": "Canto das Cachoeiras",
  "desc": "Sua voz transforma queda d'água em música.",
  "atk": 58,
  "def": 52,
  "mag": 80,
  "label": "008/100",
  "spells": []
 },
 {
  "slug": "glacior",
  "name": "GLACIOR, O DRAGÃO DE GELO",
  "rarity": "epica",
  "element": "Gelo",
  "power": "Sopro do Inverno Eterno",
  "desc": "Um sopro dele congela um lago inteiro.",
  "atk": 88,
  "def": 85,
  "mag": 90,
  "label": "009/100",
  "spells": []
 },
 {
  "slug": "aurora",
  "name": "AURORA, A FÊNIX SOLAR",
  "rarity": "full",
  "element": "Sol",
  "power": "Renascimento Solar",
  "desc": "Renascida das chamas, ela nunca conhece o fim. Edição FULL colecionador, numerada e limitada.",
  "atk": 90,
  "def": 70,
  "mag": 94,
  "label": "010/100",
  "spells": []
 },
 {
  "slug": "mare-ancia",
  "name": "MARÉ ANCIÃ, A TARTARUGA DOS OCEANOS",
  "rarity": "full",
  "element": "Oceano",
  "power": "Memória dos Mares",
  "desc": "Carrega nas costas uma ilha e mil anos de histórias. Edição FULL colecionador, numerada e limitada.",
  "atk": 82,
  "def": 99,
  "mag": 95,
  "label": "011/100",
  "spells": []
 },
 {
  "slug": "aurex",
  "name": "AUREX, O DRAGÃO CELESTIAL",
  "rarity": "full",
  "element": "Cosmos",
  "power": "Luz do Universo",
  "desc": "Edição FULL colecionador, numerada e limitada.",
  "atk": 100,
  "def": 100,
  "mag": 100,
  "label": "012/100",
  "spells": []
 },
 {
  "slug": "pingo",
  "name": "PINGO, O SAPINHO DA CHUVA",
  "rarity": "comum",
  "element": "Água",
  "power": "Salto da Chuva",
  "desc": "Cada salto dele faz a chuva dançar.",
  "atk": 34,
  "def": 42,
  "mag": 48,
  "label": "013/100",
  "spells": []
 },
 {
  "slug": "brisa",
  "name": "BRISA, A ANDORINHA DO VENTO",
  "rarity": "comum",
  "element": "Vento",
  "power": "Voo Leve",
  "desc": "Ela leva boas notícias para onde o vento sopra.",
  "atk": 38,
  "def": 30,
  "mag": 46,
  "label": "014/100",
  "spells": []
 },
 {
  "slug": "tico",
  "name": "TICO, O ESQUILO DAS NOZES",
  "rarity": "comum",
  "element": "Natureza",
  "power": "Chuva de Nozes",
  "desc": "Ele guarda tesouros para dividir com os amigos.",
  "atk": 36,
  "def": 40,
  "mag": 35,
  "label": "015/100",
  "spells": []
 },
 {
  "slug": "mel",
  "name": "MEL, A ABELHINHA DOURADA",
  "rarity": "comum",
  "element": "Natureza",
  "power": "Doce Proteção",
  "desc": "Seu brilho protege todas as flores do jardim.",
  "atk": 32,
  "def": 38,
  "mag": 52,
  "label": "016/100",
  "spells": []
 },
 {
  "slug": "nino",
  "name": "NINO, O PEIXINHO CORAL",
  "rarity": "comum",
  "element": "Água",
  "power": "Bolhas Coloridas",
  "desc": "Suas bolhas iluminam o fundo do mar.",
  "atk": 30,
  "def": 45,
  "mag": 50,
  "label": "017/100",
  "spells": []
 },
 {
  "slug": "ambar",
  "name": "ÂMBAR, A ONÇA DO CERRADO",
  "rarity": "rara",
  "element": "Terra",
  "power": "Olhos de Âmbar",
  "desc": "Nada escapa do olhar dourado da guardiã.",
  "atk": 68,
  "def": 62,
  "mag": 66,
  "label": "018/100",
  "spells": []
 },
 {
  "slug": "yuna",
  "name": "YUNA, A GARÇA DA NÉVOA",
  "rarity": "rara",
  "element": "Vento",
  "power": "Dança da Névoa",
  "desc": "Sua dança esconde o caminho dos inimigos.",
  "atk": 60,
  "def": 55,
  "mag": 82,
  "label": "019/100",
  "spells": []
 },
 {
  "slug": "onix",
  "name": "ÔNIX, O CAVALO DA NOITE",
  "rarity": "rara",
  "element": "Sombra",
  "power": "Galope Silencioso",
  "desc": "Ele atravessa a noite sem fazer nenhum som.",
  "atk": 74,
  "def": 60,
  "mag": 72,
  "label": "020/100",
  "spells": []
 },
 {
  "slug": "ignis",
  "name": "IGNIS, O LEÃO VULCÂNICO",
  "rarity": "epica",
  "element": "Fogo",
  "power": "Rugido de Lava",
  "desc": "Seu rugido desperta o coração da montanha.",
  "atk": 92,
  "def": 84,
  "mag": 88,
  "label": "021/100",
  "spells": []
 },
 {
  "slug": "astra",
  "name": "ASTRA, A BALEIA DAS ESTRELAS",
  "rarity": "epica",
  "element": "Cosmos",
  "power": "Canto Orbital",
  "desc": "Seu canto guia viajantes entre as estrelas.",
  "atk": 86,
  "def": 90,
  "mag": 96,
  "label": "022/100",
  "spells": []
 },
 {
  "slug": "solara",
  "name": "SOLARA, A RAINHA DO AMANHECER",
  "rarity": "full",
  "element": "Luz",
  "power": "Coroa do Sol Nascente",
  "desc": "Onde ela chega, a noite aprende a recuar. Edição FULL colecionador, numerada e limitada.",
  "atk": 96,
  "def": 88,
  "mag": 98,
  "label": "023/100",
  "spells": []
 },
 {
  "slug": "rei-leonar",
  "name": "REI LEONAR, O LEÃO MAJESTOSO",
  "rarity": "full",
  "element": "Luz",
  "power": "Rugido Real",
  "desc": "Edição FULL colecionador, numerada e limitada.",
  "atk": 100,
  "def": 100,
  "mag": 100,
  "label": "024/100",
  "spells": []
 },
 {
  "slug": "aguiarium",
  "name": "AGUIARIUM, A ÁGUIA IMPERIAL",
  "rarity": "epica",
  "element": "Fogo",
  "power": "Mergulho Imperial",
  "desc": "Aguiarium mergulha das chamas do céu, rasga o ar com as garras e causa dano devastador ao alvo.",
  "atk": 94,
  "def": 72,
  "mag": 88,
  "label": "025/100",
  "spells": []
 },
 {
  "slug": "teo",
  "name": "TÉO, O APRENDIZ DE MAGO",
  "rarity": "comum",
  "element": "Arcano",
  "power": "Faísca Arcana",
  "desc": "Um dia ele será um grande mago. Um dia.",
  "atk": 42,
  "def": 40,
  "mag": 62,
  "label": "026/100",
  "spells": []
 },
 {
  "slug": "lina",
  "name": "LINA, A NINFA DO RIACHO",
  "rarity": "comum",
  "element": "Água",
  "power": "Dança do Riacho",
  "desc": "Onde ela dança, a água aprende a rir.",
  "atk": 40,
  "def": 45,
  "mag": 58,
  "label": "027/100",
  "spells": []
 },
 {
  "slug": "bento",
  "name": "BENTO, O ESCUDEIRO VALENTE",
  "rarity": "comum",
  "element": "Terra",
  "power": "Escudo da Vila",
  "desc": "Pequeno no tamanho, gigante na coragem.",
  "atk": 55,
  "def": 62,
  "mag": 25,
  "label": "028/100",
  "spells": []
 },
 {
  "slug": "flora",
  "name": "FLORA, A NINFA DAS PÉTALAS",
  "rarity": "comum",
  "element": "Natureza",
  "power": "Chuva de Pétalas",
  "desc": "Cada pétala dela carrega um desejo bom.",
  "atk": 38,
  "def": 42,
  "mag": 60,
  "label": "029/100",
  "spells": []
 },
 {
  "slug": "rui",
  "name": "RUI, O ARQUEIRO DA VILA",
  "rarity": "comum",
  "element": "Vento",
  "power": "Flecha Certeira",
  "desc": "Ele nunca erra. Só escolhe onde acertar.",
  "atk": 58,
  "def": 40,
  "mag": 30,
  "label": "030/100",
  "spells": []
 },
 {
  "slug": "lunara",
  "name": "LUNARA, A FEITICEIRA DA LUA",
  "rarity": "rara",
  "element": "Lua",
  "power": "Eclipse Prateado",
  "desc": "A lua empresta a ela o próprio brilho.",
  "atk": 70,
  "def": 64,
  "mag": 90,
  "label": "031/100",
  "spells": []
 },
 {
  "slug": "kael",
  "name": "KAEL, O CAVALEIRO DO AMANHECER",
  "rarity": "rara",
  "element": "Luz",
  "power": "Espada do Sol Nascente",
  "desc": "Onde sua espada aponta, a noite termina.",
  "atk": 84,
  "def": 80,
  "mag": 55,
  "label": "032/100",
  "spells": []
 },
 {
  "slug": "naia",
  "name": "NAIÁ, A NINFA DAS LAGOAS",
  "rarity": "rara",
  "element": "Água",
  "power": "Canto das Águas",
  "desc": "A lagoa inteira canta quando ela desperta.",
  "atk": 62,
  "def": 68,
  "mag": 88,
  "label": "033/100",
  "spells": []
 },
 {
  "slug": "vespera",
  "name": "VÉSPERA, A MAGA DAS SOMBRAS",
  "rarity": "epica",
  "element": "Sombra",
  "power": "Véu da Meia-Noite",
  "desc": "Quando ela sussurra, até a sombra obedece.",
  "atk": 93,
  "def": 76,
  "mag": 95,
  "label": "034/100",
  "spells": []
 },
 {
  "slug": "astrid",
  "name": "ASTRID, A VALQUÍRIA DO NORTE",
  "rarity": "epica",
  "element": "Gelo",
  "power": "Lança da Aurora",
  "desc": "Seu grito de guerra acorda os céus do norte.",
  "atk": 95,
  "def": 86,
  "mag": 78,
  "label": "035/100",
  "spells": []
 },
 {
  "slug": "eldrin",
  "name": "ELDRIN, O ARQUIMAGO ANCESTRAL",
  "rarity": "lendaria",
  "element": "Arcano",
  "power": "Grimório Eterno",
  "desc": "Ele já leu o passado e decorou o futuro.",
  "atk": 92,
  "def": 88,
  "mag": 99,
  "label": "036/100",
  "spells": []
 },
 {
  "slug": "serafina",
  "name": "SERAFINA, A RAINHA MAGA SUPREMA",
  "rarity": "full",
  "element": "Cosmos",
  "power": "Coroa das Mil Estrelas",
  "desc": "Todas as magias do reino se curvam diante dela. Edição FULL colecionador, numerada e limitada.",
  "atk": 98,
  "def": 94,
  "mag": 100,
  "label": "037/100",
  "spells": []
 },
 {
  "slug": "pezinho",
  "name": "PEZINHO, O GUARDIÃO DA MATA",
  "rarity": "comum",
  "element": "Natureza",
  "power": "Pegadas Trocadas",
  "desc": "Quem segue seus rastros acaba voltando para casa.",
  "atk": 44,
  "def": 48,
  "mag": 55,
  "label": "040/100",
  "spells": []
 },
 {
  "slug": "marina",
  "name": "MARINA, A PIRATA DO FAROL",
  "rarity": "comum",
  "element": "Água",
  "power": "Mapa do Tesouro",
  "desc": "Ela sempre encontra o caminho, até no meio da tempestade.",
  "atk": 48,
  "def": 42,
  "mag": 38,
  "label": "041/100",
  "spells": []
 },
 {
  "slug": "bipp",
  "name": "BIPP, O ROBÔ AJUDANTE",
  "rarity": "comum",
  "element": "Tecnologia",
  "power": "Reparos Relâmpago",
  "desc": "Se quebrou, ele conserta antes de você perceber.",
  "atk": 45,
  "def": 58,
  "mag": 50,
  "label": "042/100",
  "spells": []
 },
 {
  "slug": "nina",
  "name": "NINA, A BRUXINHA DAS BOLHAS",
  "rarity": "comum",
  "element": "Arcano",
  "power": "Poção de Bolhas",
  "desc": "Cada bolha dela guarda um feitiço de alegria.",
  "atk": 40,
  "def": 44,
  "mag": 64,
  "label": "043/100",
  "spells": []
 },
 {
  "slug": "caco",
  "name": "CACO, O MACAQUINHO ACROBATA",
  "rarity": "comum",
  "element": "Natureza",
  "power": "Salto nas Copas",
  "desc": "Ele transforma a floresta inteira em parque de diversões.",
  "atk": 50,
  "def": 38,
  "mag": 35,
  "label": "044/100",
  "spells": []
 },
 {
  "slug": "dante",
  "name": "DANTE, O CAÇADOR DE SOMBRAS",
  "rarity": "rara",
  "element": "Sombra",
  "power": "Flecha de Prata",
  "desc": "Quando a noite escurece, ele é quem acende a coragem.",
  "atk": 78,
  "def": 66,
  "mag": 70,
  "label": "045/100",
  "spells": []
 },
 {
  "slug": "ayla",
  "name": "AYLA, A DOMADORA DE DRAGÕES",
  "rarity": "rara",
  "element": "Fogo",
  "power": "Vínculo de Chamas",
  "desc": "Ela não domina dragões. Ela conquista a confiança deles.",
  "atk": 76,
  "def": 70,
  "mag": 84,
  "label": "046/100",
  "spells": []
 },
 {
  "slug": "mestre-bambu",
  "name": "MESTRE BAMBU, O MONGE DO VENTO",
  "rarity": "rara",
  "element": "Vento",
  "power": "Palma do Vendaval",
  "desc": "Ele vence sem pressa, como o vento vence a pedra.",
  "atk": 80,
  "def": 78,
  "mag": 72,
  "label": "047/100",
  "spells": []
 },
 {
  "slug": "iris",
  "name": "ÍRIS, A ALQUIMISTA DAS CORES",
  "rarity": "rara",
  "element": "Arcano",
  "power": "Elixir Prismático",
  "desc": "Nas mãos dela, até a luz aprende novas cores.",
  "atk": 66,
  "def": 64,
  "mag": 92,
  "label": "048/100",
  "spells": []
 },
 {
  "slug": "violeta",
  "name": "VIOLETA, A RAINHA DO CREPÚSCULO",
  "rarity": "epica",
  "element": "Sombra",
  "power": "Coroa do Eclipse",
  "desc": "Quando o céu escurece, o reino inteiro se curva.",
  "atk": 94,
  "def": 84,
  "mag": 97,
  "label": "049/100",
  "spells": []
 },
 {
  "slug": "titan-de-ametista",
  "name": "TITÃ DE AMETISTA, O COLOSSO ROXO",
  "rarity": "epica",
  "element": "Terra",
  "power": "Punho de Ametista",
  "desc": "A montanha não treme. Ela se levanta.",
  "atk": 97,
  "def": 95,
  "mag": 82,
  "label": "050/100",
  "spells": []
 },
 {
  "slug": "boitata-primevo",
  "name": "BOITATÁ PRIMEVO, A SERPENTE DE FOGO ETERNO",
  "rarity": "lendaria",
  "element": "Fogo",
  "power": "Olhar da Floresta Viva",
  "desc": "Quem ameaça a mata sente o fogo de mil anos.",
  "atk": 98,
  "def": 90,
  "mag": 96,
  "label": "051/100",
  "spells": []
 },
 {
  "slug": "mimo",
  "name": "MIMO, O OURIÇO ALFAIATE",
  "rarity": "comum",
  "element": "Terra",
  "power": "Ponto Mágico",
  "desc": "Suas costuras protegem os viajantes da floresta.",
  "atk": 36,
  "def": 54,
  "mag": 42,
  "label": "053/100",
  "spells": []
 },
 {
  "slug": "pipoca",
  "name": "PIPOCA, O GUANACO COZINHEIRO",
  "rarity": "comum",
  "element": "Fogo",
  "power": "Sopa da Coragem",
  "desc": "Um gole quentinho e ninguém sente medo.",
  "atk": 38,
  "def": 46,
  "mag": 50,
  "label": "054/100",
  "spells": []
 },
 {
  "slug": "gota",
  "name": "GOTA, O POLVO PINTOR",
  "rarity": "comum",
  "element": "Água",
  "power": "Tinta de Arco-Íris",
  "desc": "Pinta o fundo do mar com cores que brilham.",
  "atk": 34,
  "def": 42,
  "mag": 58,
  "label": "055/100",
  "spells": []
 },
 {
  "slug": "faisca",
  "name": "FAÍSCA, O BEIJA-FLOR CARTEIRO",
  "rarity": "comum",
  "element": "Vento",
  "power": "Entrega Veloz",
  "desc": "Nenhuma carta se perde nas suas asas.",
  "atk": 40,
  "def": 35,
  "mag": 52,
  "label": "056/100",
  "spells": []
 },
 {
  "slug": "zefa",
  "name": "ZÉFA, A FORMIGA FERREIRA",
  "rarity": "comum",
  "element": "Terra",
  "power": "Faísca de Ouro",
  "desc": "Forja escudos pequenos para grandes heróis.",
  "atk": 49,
  "def": 56,
  "mag": 30,
  "label": "057/100",
  "spells": []
 },
 {
  "slug": "ziral",
  "name": "ZIRAL, O CORVO DAS RUNAS",
  "rarity": "rara",
  "element": "Sombra",
  "power": "Voo das Runas",
  "desc": "Suas penas revelam segredos do passado.",
  "atk": 68,
  "def": 60,
  "mag": 82,
  "label": "058/100",
  "spells": []
 },
 {
  "slug": "coralina",
  "name": "CORALINA, A DAMA DOS CORAIS",
  "rarity": "rara",
  "element": "Água",
  "power": "Maré de Pérola",
  "desc": "O oceano obedece ao som de sua voz.",
  "atk": 72,
  "def": 76,
  "mag": 80,
  "label": "059/100",
  "spells": []
 },
 {
  "slug": "bram",
  "name": "BRAM, O TAMBOREIRO DO TROVÃO",
  "rarity": "rara",
  "element": "Vento",
  "power": "Rufar da Tempestade",
  "desc": "Cada batida faz as nuvens rugirem.",
  "atk": 84,
  "def": 74,
  "mag": 70,
  "label": "060/100",
  "spells": []
 },
 {
  "slug": "selene",
  "name": "SELENE, A BAILARINA DO ORVALHO",
  "rarity": "rara",
  "element": "Água",
  "power": "Dança Cristalina",
  "desc": "Seu giro congela o tempo em gotas de luz.",
  "atk": 64,
  "def": 70,
  "mag": 86,
  "label": "061/100",
  "spells": []
 },
 {
  "slug": "nocturna",
  "name": "NOCTURNA, A PANTERA CÓSMICA",
  "rarity": "epica",
  "element": "Sombra",
  "power": "Salto Nebular",
  "desc": "Atravessa as sombras antes do trovão soar.",
  "atk": 94,
  "def": 85,
  "mag": 90,
  "label": "062/100",
  "spells": []
 },
 {
  "slug": "vulkanus",
  "name": "VULKANUS, O GUARDIÃO DE OBSIDIANA",
  "rarity": "epica",
  "element": "Terra",
  "power": "Martelo de Obsidiana",
  "desc": "Seu golpe parte o chão em chamas roxas.",
  "atk": 96,
  "def": 94,
  "mag": 80,
  "label": "063/100",
  "spells": []
 },
 {
  "slug": "helios",
  "name": "HELIOS, O GRIFO DO SOL DOURADO",
  "rarity": "lendaria",
  "element": "Fogo",
  "power": "Asas de Aurora",
  "desc": "Seu brilho dissipa qualquer noite eterna.",
  "atk": 97,
  "def": 93,
  "mag": 95,
  "label": "064/100",
  "spells": []
 },
 {
  "slug": "bentinho",
  "name": "BENTINHO, O TATU-CANASTRA DO SERTÃO",
  "rarity": "comum",
  "element": "Terra",
  "power": "Casco de Pedra",
  "desc": "Nenhuma tempestade derruba sua carapaça.",
  "atk": 39,
  "def": 60,
  "mag": 31,
  "label": "065/100",
  "spells": []
 },
 {
  "slug": "clarinha",
  "name": "CLARINHA, A BALEIA DE BOLHAS",
  "rarity": "comum",
  "element": "Água",
  "power": "Sopro de Bolhas",
  "desc": "Espalha alegria por todas as ondas.",
  "atk": 32,
  "def": 50,
  "mag": 48,
  "label": "066/100",
  "spells": []
 },
 {
  "slug": "tupa",
  "name": "TUPÃ, O TUCANO DO ARCO-ÍRIS",
  "rarity": "comum",
  "element": "Vento",
  "power": "Bico Luminoso",
  "desc": "Guia os perdidos com seu canto colorido.",
  "atk": 41,
  "def": 37,
  "mag": 53,
  "label": "067/100",
  "spells": []
 },
 {
  "slug": "duda",
  "name": "DUDA, A PREGUIÇA JARDINEIRA",
  "rarity": "comum",
  "element": "Natureza",
  "power": "Rega Encantada",
  "desc": "Com calma e carinho, tudo floresce.",
  "atk": 28,
  "def": 49,
  "mag": 54,
  "label": "068/100",
  "spells": []
 },
 {
  "slug": "fagulha",
  "name": "FAGULHA, O GATO DAS BRASAS",
  "rarity": "comum",
  "element": "Fogo",
  "power": "Ronronar de Fogo",
  "desc": "Aquece o coração nos dias mais frios.",
  "atk": 46,
  "def": 38,
  "mag": 45,
  "label": "069/100",
  "spells": []
 },
 {
  "slug": "tales",
  "name": "TALES, O CARTÓGRAFO DAS ESTRELAS",
  "rarity": "rara",
  "element": "Luz",
  "power": "Mapa Celeste",
  "desc": "Lê o destino traçado nas constelações.",
  "atk": 62,
  "def": 68,
  "mag": 85,
  "label": "070/100",
  "spells": []
 },
 {
  "slug": "ariane",
  "name": "ARIANE, A ARQUEIRA DO GELO",
  "rarity": "rara",
  "element": "Água",
  "power": "Flecha Glacial",
  "desc": "Sua mira é fria e precisa como o inverno.",
  "atk": 82,
  "def": 65,
  "mag": 74,
  "label": "071/100",
  "spells": []
 },
 {
  "slug": "morgan",
  "name": "MORGAN, O FERREIRO DA NÉVOA",
  "rarity": "rara",
  "element": "Sombra",
  "power": "Lâmina da Névoa",
  "desc": "Forja armas que cortam até ilusões.",
  "atk": 80,
  "def": 78,
  "mag": 66,
  "label": "072/100",
  "spells": []
 },
 {
  "slug": "zephir",
  "name": "ZEPHIR, O DRAGÃO DAS TEMPESTADES",
  "rarity": "epica",
  "element": "Vento",
  "power": "Fúria do Relâmpago",
  "desc": "Seu rugido traz o trovão e a tempestade.",
  "atk": 95,
  "def": 88,
  "mag": 92,
  "label": "073/100",
  "spells": []
 }
];

const RARITY = { comum: "Comum", rara: "Rara", epica: "Épica", lendaria: "Lendária", full: "FULL" };
const RARITY_COLOR = { comum: "#cfc3e8", rara: "#38b6ff", epica: "#c04dff", lendaria: "#f5c542", full: "#ffb3ff" };
const ART_BASE = "https://lelele3007-hue.github.io/Trilha-dos-sons/lendas-colecionaveis/";
const ART_VERSION = "8";
// Personagens 3D instalados (artes do Leandro via Gemini, fundo transparente,
// personagem/<slug>.js sob demanda no GitHub Pages). REGRA DO LEANDRO
// (26/12/2026): na arena SÓ entram cartas que já têm personagem 3D — as
// outras não aparecem na escolha nem no time do computador. Conforme novos
// personagens chegarem, adicionar o slug aqui e a carta entra no jogo.
const PERSONAGENS_3D = new Set([
  "kyara", "orin", "luar", "serenna", "glacior", "aurora", "mare-ancia",
  "aurex", "ambar", "yuna", "onix", "ignis", "astra", "solara",
  "rei-leonar", "aguiarium", "lunara", "kael", "naia", "vespera",
  "astrid", "eldrin", "serafina", "dante", "ayla", "mestre-bambu",
  "iris", "violeta", "titan-de-ametista", "boitata-primevo", "ziral",
  "coralina", "bram", "selene", "nocturna", "vulkanus", "helios",
  "tales", "ariane", "morgan",
]);
const CARTAS_BATALHA = CARTAS.filter((c) => PERSONAGENS_3D.has(c.slug));
// Cartas com som épico real já hospedado (mesmas do app principal).
const SOUND_SLUGS = new Set(["aurex", "rei-leonar", "aurora", "kyara", "mare-ancia", "solara", "aguiarium", "serafina"]);

/* ================= motor da batalha (puro, testável) ================= */
const POWER_COOLDOWN = 4; // recarga do poder; Defender carrega 1 turno extra

function maxHp(card) { return 80 + card.def; }
function strength(card) { return card.atk + card.def + card.mag; }
function teamStrength(team) { return team.reduce((s, c) => s + strength(c), 0); }

function createFighter(card) {
  return {
    card, hp: maxHp(card), maxHp: maxHp(card),
    powerCd: 0, defending: false, alive: true,
    spells: Array.isArray(card.spells) ? card.spells.slice() : [], // feitiços futuros
  };
}

// Regra de defesa do Leandro (26/12/2026): a Defesa SEMPRE conta.
// - Defesa passiva: mesmo atacando, a carta bloqueia 55% da sua Defesa.
// - Defender: usa 100% da Defesa, bloqueando quase tudo (e carrega o poder
//   1 turno mais rápido). Dano mínimo pequeno p/ a batalha nunca travar.
// Dano bruto: ataque = Ataque×0,7+15 · poder = Magia×0,85+15 (poder também
// respeita a defesa). Retorna bruto/bloqueado p/ mostrar no log e na tela.
const PASSIVE_DEF_RATE = 0.55; // defesa passiva: 55% da Defesa
const DEFEND_DEF_RATE = 1.0;   // Defender: 100% da Defesa
function calcDamage(attacker, defender, opts = {}) {
  const rand = opts.rand || Math.random;
  const power = !!opts.power;
  const defending = !!defender.defending;
  const gross = Math.round(power ? attacker.card.mag * 0.85 + 15 : attacker.card.atk * 0.7 + 15);
  const blockRate = defending ? DEFEND_DEF_RATE : PASSIVE_DEF_RATE;
  const minDmg = defending ? 1 : power ? 4 : 3;
  const raw = gross - defender.card.def * blockRate;
  const variance = 0.9 + rand() * 0.2;
  const crit = rand() < (power ? 0.1 : 0.12);
  const dmg = Math.max(minDmg, Math.round(raw * variance * (crit ? 1.5 : 1)));
  // Quanto a defesa efetivamente segurou (bruto − dano antes do crítico).
  const blocked = Math.max(0, gross - Math.max(minDmg, Math.round(raw * variance)));
  return { dmg, crit, gross, blocked, defending, blockRate };
}

function applyDamage(fighter, dmg) {
  fighter.hp = Math.max(0, fighter.hp - dmg);
  if (fighter.hp <= 0) fighter.alive = false;
  return fighter;
}

// PARIDADE DE RARIDADE (regra do Leandro, 26/12/2026): o robô espelha
// as raridades do time do jogador, carta a carta, preferindo cartas
// diferentes e de força parecida; só repete se não houver outra.
function pickOpponentTeam(cards, playerTeam, rand = Math.random) {
  const playerSlugs = new Set(playerTeam.map((c) => c.slug));
  const used = new Set();
  return playerTeam.map((mine) => {
    const sameRarity = cards.filter((c) => c.rarity === mine.rarity);
    let pool = sameRarity.filter((c) => !playerSlugs.has(c.slug) && !used.has(c.slug));
    if (!pool.length) pool = sameRarity.filter((c) => !used.has(c.slug));
    if (!pool.length) pool = sameRarity.length ? sameRarity : cards;
    const sorted = pool.slice().sort((a, b) =>
      Math.abs(strength(a) - strength(mine)) - Math.abs(strength(b) - strength(mine)));
    const pick = sorted[Math.floor(rand() * Math.min(3, sorted.length))];
    used.add(pick.slug);
    return pick;
  });
}

// Decisão simples do computador: "attack" | "power" | "defend" | "switch".
function aiChoose(me, foe, bench, rand = Math.random) {
  const healthy = bench.filter((f) => f.alive && f !== me);
  const hpPct = me.hp / me.maxHp;
  if (me.powerCd <= 0 && (foe.hp <= me.card.mag * 0.6 || rand() < 0.55)) return "power";
  if (hpPct < 0.3 && healthy.length && healthy.some((f) => f.hp / f.maxHp > 0.7) && rand() < 0.35) return "switch";
  if (hpPct < 0.35 && rand() < 0.18) return "defend";
  return "attack";
}

function winnerOf(playerTeam, foeTeam) {
  if (!foeTeam.some((f) => f.alive)) return "player";
  if (!playerTeam.some((f) => f.alive)) return "foe";
  return null;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { CARTAS, CARTAS_BATALHA, PERSONAGENS_3D, maxHp, strength, teamStrength, createFighter, calcDamage, applyDamage, pickOpponentTeam, aiChoose, winnerOf, POWER_COOLDOWN, PASSIVE_DEF_RATE, DEFEND_DEF_RATE };
}

/* ================= interface (só no navegador) ================= */
if (typeof document !== "undefined") {
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shortName = (c) => c.name.split(",")[0];
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  let soundOn = localStorage.getItem("batalha_sound") !== "off";
  let selected = []; // slugs na ordem escolhida
  let filter = "todas";
  let battle = null; // { me:[fighter], foe:[fighter], meIdx, foeIdx, busy, over, mustSwitch }

  /* ---------- personagens 3D (sob demanda, GitHub Pages) ---------- */
  const personagemCache = {};
  function loadPersonagem(slug) {
    if (window.CARD_3D && window.CARD_3D[slug]) return Promise.resolve(window.CARD_3D[slug]);
    if (!personagemCache[slug]) {
      personagemCache[slug] = new Promise((resolve) => {
        const sc = document.createElement("script");
        sc.src = "personagem/" + encodeURIComponent(slug) + ".js?v=2";
        sc.onload = () => resolve((window.CARD_3D || {})[slug] || null);
        sc.onerror = () => resolve(null);
        document.head.appendChild(sc);
      });
    }
    return personagemCache[slug];
  }
  // Carrega o personagem 3D quando a imagem aparece na tela (grade preguiçosa).
  const personagemObserver = ("IntersectionObserver" in window)
    ? new IntersectionObserver((entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          personagemObserver.unobserve(e.target);
          const img = e.target;
          loadPersonagem(img.getAttribute("data-3d")).then((u) => {
            if (u && img.isConnected) img.src = u;
          });
        }
      }, { rootMargin: "240px" })
    : null;
  function hydrateArt(root = document) {
    for (const img of root.querySelectorAll("img[data-3d]:not([src])")) {
      if (personagemObserver) personagemObserver.observe(img);
      else loadPersonagem(img.getAttribute("data-3d")).then((u) => { if (u && img.isConnected) img.src = u; });
    }
  }
  const artImg = (card, cls) =>
    `<img class="${cls}" data-3d="${esc(card.slug)}" alt="${esc(card.name)}" loading="lazy" decoding="async" draggable="false">`;

  /* ---------- sons ---------- */
  let audioCtx = null;
  function beep(freq, dur = 0.16, type = "triangle", vol = 0.13, delay = 0) {
    if (!soundOn) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const t = audioCtx.currentTime + delay;
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = type; o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(g).connect(audioCtx.destination);
      o.start(t); o.stop(t + dur);
    } catch {}
  }
  const sfx = {
    hit() { beep(160, 0.14, "sawtooth", 0.1); beep(90, 0.2, "square", 0.07, 0.03); },
    crit() { beep(880, 0.18, "triangle", 0.14); beep(1320, 0.24, "triangle", 0.12, 0.08); this.hit(); },
    power() { [523, 659, 784, 1046].forEach((f, i) => beep(f, 0.3, "triangle", 0.13, i * 0.09)); },
    defend() { beep(392, 0.22, "sine", 0.12); beep(523, 0.26, "sine", 0.1, 0.1); },
    faint() { [660, 520, 390, 260].forEach((f, i) => beep(f, 0.28, "sine", 0.11, i * 0.13)); },
    win() { [523, 659, 784, 1046, 1318].forEach((f, i) => beep(f, 0.42, "triangle", 0.14, i * 0.14)); },
    lose() { [440, 392, 330, 262].forEach((f, i) => beep(f, 0.42, "sine", 0.12, i * 0.16)); },
    pick() { beep(784, 0.12, "triangle", 0.1); },
  };
  const soundCache = {};
  function playRealCardSound(card) {
    if (!soundOn || !SOUND_SLUGS.has(card.slug)) return false;
    if (!soundCache[card.slug]) {
      soundCache[card.slug] = new Promise((resolve) => {
        const sc = document.createElement("script");
        sc.src = ART_BASE + "sons/" + encodeURIComponent(card.slug) + ".js?v=" + ART_VERSION;
        sc.onload = () => resolve((window.CARD_SOUND || {})[card.slug] || null);
        sc.onerror = () => resolve(null);
        document.head.appendChild(sc);
      });
    }
    soundCache[card.slug].then((uri) => {
      if (!uri || !soundOn) return;
      try {
        const [head, b64] = uri.split(",");
        const mime = (head.match(/data:([^;]+)/) || [])[1] || "audio/mpeg";
        const bin = atob(b64), bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        const audio = new Audio(URL.createObjectURL(new Blob([bytes], { type: mime })));
        audio.volume = 0.9;
        const p = audio.play();
        if (p) p.catch(() => {});
        setTimeout(() => { try { audio.pause(); } catch {} }, 4200);
      } catch {}
    });
    return true;
  }
  $("#soundBtn").textContent = soundOn ? "🔊" : "🔇";
  $("#soundBtn").addEventListener("click", () => {
    soundOn = !soundOn;
    localStorage.setItem("batalha_sound", soundOn ? "on" : "off");
    $("#soundBtn").textContent = soundOn ? "🔊" : "🔇";
    if (soundOn) sfx.pick();
  });

  /* ---------- escolha do time ---------- */
  const chipsEl = $("#chips"), gridEl = $("#grid");
  const FILTERS = [["todas", "Todas"], ["rara", "🔵 Raras"], ["epica", "🟣 Épicas"], ["lendaria", "🌟 Lendárias"], ["full", "👑 FULL"]];
  function renderChips() {
    chipsEl.innerHTML = FILTERS.map(([v, label]) =>
      `<button class="chip ${filter === v ? "on" : ""}" data-f="${v}">${label}</button>`).join("");
    chipsEl.querySelectorAll(".chip").forEach((b) => b.addEventListener("click", () => { filter = b.dataset.f; renderChips(); renderGrid(); }));
  }
  function renderGrid() {
    const q = $("#search").value.trim().toLowerCase();
    const list = CARTAS_BATALHA.filter((c) =>
      (filter === "todas" || c.rarity === filter) &&
      (!q || c.name.toLowerCase().includes(q)));
    gridEl.innerHTML = list.map((c) => {
      const idx = selected.indexOf(c.slug);
      return `<button class="pick ${idx >= 0 ? "sel" : ""}" data-slug="${esc(c.slug)}" style="--rc:${RARITY_COLOR[c.rarity]}" aria-pressed="${idx >= 0}">
        <span class="rar">${RARITY[c.rarity]}</span><span class="ord">${idx + 1}</span>
        ${artImg(c, "art")}
        <div class="nm">${esc(c.name)}</div>
        <div class="st">⚔️ ${c.atk} · 🛡️ ${c.def} · ✨ ${c.mag}</div>
        <div class="st">✨ ${esc(c.power)}</div>
      </button>`;
    }).join("") || `<p class="note" style="grid-column:1/-1">Nenhuma carta encontrada. 🃏</p>`;
    gridEl.querySelectorAll(".pick").forEach((b) => b.addEventListener("click", () => togglePick(b.dataset.slug)));
    hydrateArt(gridEl);
  }
  function togglePick(slug) {
    const i = selected.indexOf(slug);
    if (i >= 0) selected.splice(i, 1);
    else if (selected.length < 3) { selected.push(slug); sfx.pick(); }
    else { $("#turnMsg") && 0; alert("Seu time já tem 3 cartas! Toque numa escolhida para tirar."); return; }
    renderGrid(); renderTeamBar();
  }
  function renderTeamBar() {
    $("#slots").innerHTML = [0, 1, 2].map((i) => {
      const c = CARTAS.find((x) => x.slug === selected[i]);
      return `<div class="slot">${c ? artImg(c, "") : "?"}</div>`;
    }).join("");
    hydrateArt($("#slots"));
    const btn = $("#btnFight");
    btn.disabled = selected.length !== 3;
    btn.textContent = selected.length === 3 ? "⚔️ Batalhar!" : `⚔️ Escolha ${3 - selected.length} carta${3 - selected.length > 1 ? "s" : ""}`;
  }
  $("#search").addEventListener("input", renderGrid);
  $("#btnRandom").addEventListener("click", () => {
    const pool = CARTAS_BATALHA.slice();
    selected = [];
    while (selected.length < 3) {
      const c = pool.splice(Math.floor(Math.random() * pool.length), 1)[0];
      selected.push(c.slug);
    }
    sfx.pick(); renderGrid(); renderTeamBar();
  });

  /* ---------- batalha ---------- */
  const meF = () => battle.me[battle.meIdx];
  const foeF = () => battle.foe[battle.foeIdx];

  // Personagem 3D em cena (pedido do Leandro 26/12/2026): personagem
  // inteiro com fundo transparente, sem a carta — brilho da raridade,
  // sombra/plataforma e etiquetas limpas.
  function fighterHtml(f) {
    const pct = Math.max(0, Math.round((f.hp / f.maxHp) * 100));
    return `<div class="fwrap ${f.defending ? "defending-card" : ""}" style="--rc:${RARITY_COLOR[f.card.rarity]}">
      <div class="nameplate"><div class="fname">${esc(shortName(f.card))}</div>
      <div class="frar">${RARITY[f.card.rarity]} · ${esc(f.card.element)}</div></div>
      <div class="char-scene"><div class="char-glow"></div>
        <div class="char-mask"><img class="char-img" data-3d="${esc(f.card.slug)}" alt="${esc(f.card.name)}" decoding="async" draggable="false"></div>
        ${f.defending ? `<div class="shield-fx" aria-hidden="true">🛡️</div>` : ""}
      </div>
      <div class="platform"></div>
      <div class="hpbar"><div class="hpfill ${pct <= 30 ? "low" : ""}" style="width:${pct}%"></div></div>
      <div class="hptext">❤️ ${f.hp} / ${f.maxHp}</div>
      <div class="fstats">⚔️ ${f.card.atk} · 🛡️ ${f.card.def} · ✨ ${f.card.mag}${f.defending ? " · 🛡️ 100% da Defesa" : ""}</div>
    </div>`;
  }
  function benchHtml(team, activeIdx, clickable) {
    return team.map((f, i) => {
      if (i === activeIdx) return "";
      const dis = !clickable || !f.alive || battle.busy || battle.over;
      return `<button class="bcard ${f.alive ? "" : "dead"}" data-i="${i}" ${dis ? "disabled" : ""} style="--rc:${RARITY_COLOR[f.card.rarity]}" title="${esc(f.card.name)}">
        ${artImg(f.card, "")}<div class="bhp">${f.alive ? `❤️ ${f.hp}/${f.maxHp}` : "💀 caiu"}</div>
      </button>`;
    }).join("");
  }
  function renderBattle() {
    $("#foeBox").innerHTML = fighterHtml(foeF());
    $("#meBox").innerHTML = fighterHtml(meF());
    $("#foeBench").innerHTML = benchHtml(battle.foe, battle.foeIdx, false);
    $("#meBench").innerHTML = benchHtml(battle.me, battle.meIdx, true);
    $("#meBench").querySelectorAll(".bcard").forEach((b) =>
      b.addEventListener("click", () => playerSwitch(Number(b.dataset.i))));
    hydrateArt($("#arena"));
    const f = meF();
    const passiveBlock = Math.round(foeF().card.def * PASSIVE_DEF_RATE);
    $("#atkInfo").textContent = `⚔️ ${f.card.atk} · 🛡️ dele bloqueia ~${passiveBlock}`;
    $("#powInfo").textContent = f.powerCd > 0
      ? `recarregando… ${f.powerCd} turno${f.powerCd > 1 ? "s" : ""}`
      : `${f.card.power} · ✨ ${f.card.mag} · bloqueia ~${passiveBlock}`;
    const locked = battle.busy || battle.over || battle.mustSwitch;
    $("#btnAtk").disabled = locked;
    $("#btnDef").disabled = locked;
    $("#btnPow").disabled = locked || f.powerCd > 0;
  }
  function log(msg) {
    const el = $("#log");
    const div = document.createElement("div");
    div.innerHTML = msg;
    el.appendChild(div);
    el.scrollTop = el.scrollHeight;
  }
  function setMsg(msg) { $("#turnMsg").textContent = msg; }

  function startBattle() {
    const myCards = selected.map((s) => CARTAS.find((c) => c.slug === s));
    const foeCards = pickOpponentTeam(CARTAS_BATALHA, myCards);
    battle = {
      me: myCards.map(createFighter), foe: foeCards.map(createFighter),
      meIdx: 0, foeIdx: 0, busy: false, over: false, mustSwitch: false, turn: 1,
    };
    document.body.classList.add("battling");
    $("#pickScreen").classList.add("hidden");
    $("#teamBar").classList.add("hidden");
    $("#result").classList.remove("on");
    $("#arena").classList.add("on");
    $("#log").innerHTML = "";
    log(`⚔️ A batalha começou! Seu time: <b>${myCards.map(shortName).join(", ")}</b>.`);
    log(`🤖 Oponente: <b>${foeCards.map(shortName).join(", ")}</b> (mesmas raridades do seu time).`);
    setMsg("Sua vez! Escolha uma ação 👇");
    renderBattle();
    summonFx("#foeBox", foeF().card);
    summonFx("#meBox", meF().card);
  }

  /* ---------- efeitos visuais (camada fixa, não some no re-render) ---------- */
  const ELEMENT_COLOR = {
    Fogo: "#ff7a1a", "Água": "#38b6ff", Gelo: "#7df3ff", Sombra: "#a855f7",
    Luz: "#ffd94d", Natureza: "#3ddc84", Vento: "#2ee6c8", Terra: "#e0a458",
    Cosmos: "#c04dff", Lua: "#b9c8ff", Sol: "#ffb020", Oceano: "#2e9bff",
    Arcano: "#ff4dd8", Som: "#ff7ab8", Tecnologia: "#37e0ff",
  };
  const fxColor = (card) => ELEMENT_COLOR[card.element] || RARITY_COLOR[card.rarity] || "#f5c542";
  function boxCenter(boxSel) {
    const box = $(boxSel);
    const scene = box.querySelector(".char-scene") || box;
    const r = scene.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height * 0.45, w: r.width };
  }
  function fxEl(cls, x, y) {
    const el = document.createElement("div");
    el.className = cls;
    el.style.left = x + "px";
    el.style.top = y + "px";
    $("#fxLayer").appendChild(el);
    return el;
  }
  function floatDmg(boxSel, text, cls = "", dy = 0) {
    const c = boxCenter(boxSel);
    const el = fxEl("dmg " + cls, c.x, c.y + dy);
    el.textContent = text;
    setTimeout(() => el.remove(), 1150);
  }
  function particles(boxSel, color, n = 16, spread = 95) {
    const c = boxCenter(boxSel);
    for (let i = 0; i < n; i++) {
      const el = fxEl("particle", c.x, c.y);
      const ang = Math.random() * Math.PI * 2;
      const dist = spread * (0.35 + Math.random() * 0.85);
      el.style.setProperty("--dx", Math.cos(ang) * dist + "px");
      el.style.setProperty("--dy", Math.sin(ang) * dist + "px");
      el.style.background = color;
      el.style.boxShadow = `0 0 8px ${color}`;
      const sz = 4 + Math.random() * 6;
      el.style.width = el.style.height = sz + "px";
      setTimeout(() => el.remove(), 780);
    }
  }
  function slashFx(boxSel, color, big = false) {
    const c = boxCenter(boxSel);
    for (let i = 0; i < (big ? 3 : 2); i++) {
      const el = fxEl("slash" + (big ? " big" : ""), c.x, c.y + (i - 1) * 16);
      el.style.setProperty("--rot", (-38 + i * 30 + Math.random() * 14) + "deg");
      el.style.background = `linear-gradient(90deg,transparent,${color},#fff,${color},transparent)`;
      el.style.boxShadow = `0 0 16px ${color}`;
      setTimeout(() => el.remove(), 520);
    }
  }
  function ringFx(boxSel, color) {
    const c = boxCenter(boxSel);
    const el = fxEl("ring-fx", c.x, c.y);
    el.style.borderColor = color;
    el.style.boxShadow = `0 0 26px ${color}, inset 0 0 26px ${color}`;
    setTimeout(() => el.remove(), 760);
  }
  async function orbFx(fromSel, toSel, color) {
    const a = boxCenter(fromSel), b = boxCenter(toSel);
    const el = fxEl("orb-fx", a.x, a.y);
    el.style.background = `radial-gradient(circle,#fff 0%,${color} 45%,transparent 72%)`;
    el.style.boxShadow = `0 0 34px ${color}`;
    el.getBoundingClientRect(); // força o estado inicial antes de mover
    el.style.transform = `translate(calc(-50% + ${b.x - a.x}px), calc(-50% + ${b.y - a.y}px)) scale(1.5)`;
    await sleep(430);
    el.remove();
  }
  function screenShake(strong = false) {
    const arena = $("#arena");
    arena.classList.remove("shake-screen", "shake-strong");
    void arena.offsetWidth;
    arena.classList.add(strong ? "shake-strong" : "shake-screen");
    setTimeout(() => arena.classList.remove("shake-screen", "shake-strong"), 560);
  }
  function summonFx(boxSel, card) {
    const box = $(boxSel);
    box.classList.remove("summoning");
    void box.offsetWidth;
    box.classList.add("summoning");
    ringFx(boxSel, fxColor(card));
    particles(boxSel, fxColor(card), 18, 80);
    setTimeout(() => box.classList.remove("summoning"), 820);
  }
  function shieldFx(boxSel) {
    const c = boxCenter(boxSel);
    const el = fxEl("shield-pop", c.x, c.y);
    el.textContent = "🛡️";
    ringFx(boxSel, "#38b6ff");
    setTimeout(() => el.remove(), 760);
  }

  async function strike(attacker, defender, opts) {
    // opts: { power, attackerBox, defenderBox, attackerName }
    const atkBox = $(opts.attackerBox), defBox = $(opts.defenderBox);
    const color = fxColor(attacker.card);
    if (opts.power) {
      atkBox.classList.add("power-glow", "charging");
      if (!playRealCardSound(attacker.card)) sfx.power();
      log(`✨ <b>${esc(shortName(attacker.card))}</b> usa <b>${esc(attacker.card.power)}</b>!`);
      ringFx(opts.attackerBox, color);
      particles(opts.attackerBox, color, 14, 62);
      await sleep(620);
      atkBox.classList.remove("charging");
      attacker.powerCd = POWER_COOLDOWN;
      await orbFx(opts.attackerBox, opts.defenderBox, color);
      atkBox.classList.remove("power-glow");
    } else {
      log(`⚔️ <b>${esc(shortName(attacker.card))}</b> ataca <b>${esc(shortName(defender.card))}</b>!`);
      atkBox.classList.add(opts.attackerBox === "#meBox" ? "lunge-right" : "lunge-left");
      await sleep(320);
    }
    const wasDefending = defender.defending;
    const { dmg, crit, gross, blocked } = calcDamage(attacker, defender, { power: opts.power });
    defender.defending = false;
    applyDamage(defender, dmg);
    renderBattle();
    defBox.classList.add("shake", "flash");
    slashFx(opts.defenderBox, color, crit || opts.power);
    particles(opts.defenderBox, color, crit || opts.power ? 26 : 15, crit || opts.power ? 125 : 90);
    if (opts.power) ringFx(opts.defenderBox, color);
    if (crit || dmg >= 38) screenShake(crit);
    floatDmg(opts.defenderBox, (crit ? "💥 " : "") + "-" + dmg, crit ? "crit" : "");
    if (blocked > 0) floatDmg(opts.defenderBox, `🛡️ bloqueou ${blocked}`, "blocked", 44);
    if (crit) sfx.crit(); else sfx.hit();
    log(`${crit ? "💥 <b>Acerto crítico!</b> " : ""}🛡️ Defesa de <b>${esc(shortName(defender.card))}</b> bloqueou <b>${blocked}</b> de ${gross} de dano bruto${wasDefending ? " (<b>Defender: 100% da Defesa!</b>)" : " (defesa passiva)"} → perde <b>${dmg}</b> de vida. ❤️ ${defender.hp}/${defender.maxHp}`);
    await sleep(680);
    atkBox.classList.remove("lunge-right", "lunge-left");
    defBox.classList.remove("shake", "flash");
    if (!defender.alive) {
      defBox.classList.add("fainted");
      particles(opts.defenderBox, "#9a8fb8", 22, 100);
      sfx.faint();
      log(`💀 <b>${esc(shortName(defender.card))}</b> caiu!`);
      await sleep(850);
      defBox.classList.remove("fainted");
    }
  }

  function endTurnCooldown(fighter) {
    if (fighter.powerCd > 0) fighter.powerCd--;
  }

  async function afterAction() {
    const w = winnerOf(battle.me, battle.foe);
    if (w) return finishBattle(w);
    // oponente caiu -> entra o próximo vivo
    if (!foeF().alive) {
      const next = battle.foe.findIndex((f) => f.alive);
      battle.foeIdx = next;
      log(`🤖 O oponente invoca <b>${esc(shortName(foeF().card))}</b>!`);
      renderBattle();
      summonFx("#foeBox", foeF().card);
      await sleep(700);
    }
    // minha carta caiu -> jogador escolhe a próxima (sem gastar turno)
    if (!meF().alive) {
      battle.mustSwitch = true;
      battle.busy = false;
      setMsg("💀 Sua carta caiu! Toque numa carta do banco para invocar 👇");
      renderBattle();
      return true; // aguardando escolha
    }
    return false;
  }

  async function foeTurn() {
    if (battle.over) return;
    setMsg("🤖 Vez do oponente…");
    renderBattle();
    await sleep(750);
    const me = foeF(), foe = meF();
    const action = aiChoose(me, foe, battle.foe);
    if (action === "switch") {
      const next = battle.foe.findIndex((f, i) => i !== battle.foeIdx && f.alive && f.hp / f.maxHp > 0.7);
      if (next >= 0) {
        log(`🔄 O oponente troca para <b>${esc(shortName(battle.foe[next].card))}</b>.`);
        battle.foeIdx = next;
        renderBattle();
        summonFx("#foeBox", foeF().card);
        await sleep(700);
      } else {
        await strike(me, foe, { attackerBox: "#foeBox", defenderBox: "#meBox" });
      }
    } else if (action === "defend") {
      me.defending = true;
      if (me.powerCd > 0) me.powerCd--; // Defender carrega o poder mais rápido
      sfx.defend();
      log(`🛡️ <b>${esc(shortName(me.card))}</b> se defende com <b>100% da Defesa</b> (bloqueia até ${me.card.def}) e carrega o poder ⚡`);
      renderBattle();
      shieldFx("#foeBox");
      await sleep(650);
    } else {
      await strike(me, foe, { power: action === "power", attackerBox: "#foeBox", defenderBox: "#meBox" });
    }
    endTurnCooldown(me);
    battle.turn++;
    const waiting = await afterAction();
    if (!waiting && !battle.over) {
      battle.busy = false;
      setMsg("Sua vez! Escolha uma ação 👇");
      renderBattle();
    }
  }

  async function playerAction(kind) {
    if (!battle || battle.busy || battle.over || battle.mustSwitch) return;
    battle.busy = true;
    renderBattle();
    const me = meF(), foe = foeF();
    if (kind === "defend") {
      me.defending = true;
      if (me.powerCd > 0) me.powerCd--; // Defender carrega o poder mais rápido
      sfx.defend();
      log(`🛡️ <b>${esc(shortName(me.card))}</b> se defende com <b>100% da Defesa</b> (bloqueia até ${me.card.def}) e carrega o poder ⚡`);
      renderBattle();
      shieldFx("#meBox");
      await sleep(650);
    } else {
      await strike(me, foe, { power: kind === "power", attackerBox: "#meBox", defenderBox: "#foeBox" });
    }
    endTurnCooldown(me);
    const waiting = await afterAction();
    if (!waiting && !battle.over) await foeTurn();
  }

  async function playerSwitch(i) {
    if (!battle || battle.busy || battle.over) return;
    if (!battle.me[i].alive || i === battle.meIdx) return;
    const freeSwitch = battle.mustSwitch; // troca após cair não gasta turno
    battle.mustSwitch = false;
    battle.meIdx = i;
    sfx.pick();
    log(`🔄 Você invoca <b>${esc(shortName(meF().card))}</b>!`);
    setMsg(freeSwitch ? "Sua vez! Escolha uma ação 👇" : "🤖 Vez do oponente…");
    renderBattle();
    summonFx("#meBox", meF().card);
    if (!freeSwitch) {
      battle.busy = true;
      renderBattle();
      await sleep(500);
      await foeTurn();
    }
  }

  function finishBattle(w) {
    battle.over = true;
    battle.busy = false;
    renderBattle();
    const win = w === "player";
    if (win) sfx.win(); else sfx.lose();
    setMsg(win ? "🏆 Você venceu a batalha!" : "💀 O oponente venceu…");
    log(win ? "🏆 <b>Vitória!</b> Seu time é lenda!" : "💀 <b>Derrota.</b> Reagrupe e tente de novo!");
    setTimeout(() => {
      document.body.classList.remove("battling");
      $("#arena").classList.remove("on");
      $("#resEmoji").textContent = win ? "🏆" : "💀";
      $("#resTitle").textContent = win ? "Vitória, lenda! 🎉" : "Derrota…";
      const alive = battle.me.filter((f) => f.alive).length;
      $("#resSub").innerHTML = win
        ? `Você venceu em <b>${battle.turn} turnos</b> com <b>${alive} carta${alive > 1 ? "s" : ""}</b> ainda de pé.<br>Isso é só o protótipo — na aba oficial, a batalha será contra outros jogadores, com as cartas da sua coleção! ⚔️`
        : `O oponente levou essa em <b>${battle.turn} turnos</b>.<br>Troque o time, misture raridades e tente de novo — cada carta tem seu poder! 🃏`;
      $("#result").classList.add("on");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 1300);
  }

  $("#logToggle").addEventListener("click", () => {
    const logEl = $("#log");
    const open = logEl.classList.toggle("expanded");
    $("#logToggle").textContent = open ? "📜 Fechar registro ▼" : "📜 Registro ▲";
    logEl.scrollTop = logEl.scrollHeight;
  });
  $("#btnFight").addEventListener("click", startBattle);
  $("#btnAtk").addEventListener("click", () => playerAction("attack"));
  $("#btnPow").addEventListener("click", () => playerAction("power"));
  $("#btnDef").addEventListener("click", () => playerAction("defend"));
  $("#btnAgain").addEventListener("click", startBattle);
  $("#btnTeam").addEventListener("click", () => {
    $("#result").classList.remove("on");
    $("#arena").classList.remove("on");
    $("#pickScreen").classList.remove("hidden");
    $("#teamBar").classList.remove("hidden");
    renderGrid(); renderTeamBar();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  const availEl = $("#availableNote");
  if (availEl) availEl.innerHTML =
    `⚔️ <b>${CARTAS_BATALHA.length} cartas disponíveis para batalha</b> — só entram as que já têm personagem 3D. ` +
    `As outras ${CARTAS.length - CARTAS_BATALHA.length} entram conforme os personagens forem chegando.`;
  renderChips();
  renderGrid();
  renderTeamBar();
}
