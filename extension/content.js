"use strict";
(() => {
  // src/engine/bip39-wordlist.ts
  var BIP39_ENGLISH = [
    "abandon",
    "ability",
    "able",
    "about",
    "above",
    "absent",
    "absorb",
    "abstract",
    "absurd",
    "abuse",
    "access",
    "accident",
    "account",
    "accuse",
    "achieve",
    "acid",
    "acoustic",
    "acquire",
    "across",
    "act",
    "action",
    "actor",
    "actress",
    "actual",
    "adapt",
    "add",
    "addict",
    "address",
    "adjust",
    "admit",
    "adult",
    "advance",
    "advice",
    "aerobic",
    "affair",
    "afford",
    "afraid",
    "again",
    "age",
    "agent",
    "agree",
    "ahead",
    "aim",
    "air",
    "airport",
    "aisle",
    "alarm",
    "album",
    "alcohol",
    "alert",
    "alien",
    "all",
    "alley",
    "allow",
    "almost",
    "alone",
    "alpha",
    "already",
    "also",
    "alter",
    "always",
    "amateur",
    "amazing",
    "among",
    "amount",
    "amused",
    "analyst",
    "anchor",
    "ancient",
    "anger",
    "angle",
    "angry",
    "animal",
    "ankle",
    "announce",
    "annual",
    "another",
    "answer",
    "antenna",
    "antique",
    "anxiety",
    "any",
    "apart",
    "apology",
    "appear",
    "apple",
    "approve",
    "april",
    "arch",
    "arctic",
    "area",
    "arena",
    "argue",
    "arm",
    "armed",
    "armor",
    "army",
    "around",
    "arrange",
    "arrest",
    "arrive",
    "arrow",
    "art",
    "artefact",
    "artist",
    "artwork",
    "ask",
    "aspect",
    "assault",
    "asset",
    "assist",
    "assume",
    "asthma",
    "athlete",
    "atom",
    "attack",
    "attend",
    "attitude",
    "attract",
    "auction",
    "audit",
    "august",
    "aunt",
    "author",
    "auto",
    "autumn",
    "average",
    "avocado",
    "avoid",
    "awake",
    "aware",
    "away",
    "awesome",
    "awful",
    "awkward",
    "axis",
    "baby",
    "bachelor",
    "bacon",
    "badge",
    "bag",
    "balance",
    "balcony",
    "ball",
    "bamboo",
    "banana",
    "banner",
    "bar",
    "barely",
    "bargain",
    "barrel",
    "base",
    "basic",
    "basket",
    "battle",
    "beach",
    "bean",
    "beauty",
    "because",
    "become",
    "beef",
    "before",
    "begin",
    "behave",
    "behind",
    "believe",
    "below",
    "belt",
    "bench",
    "benefit",
    "best",
    "betray",
    "better",
    "between",
    "beyond",
    "bicycle",
    "bid",
    "bike",
    "bind",
    "biology",
    "bird",
    "birth",
    "bitter",
    "black",
    "blade",
    "blame",
    "blanket",
    "blast",
    "bleak",
    "bless",
    "blind",
    "blood",
    "blossom",
    "blouse",
    "blue",
    "blur",
    "blush",
    "board",
    "boat",
    "body",
    "boil",
    "bomb",
    "bone",
    "bonus",
    "book",
    "boost",
    "border",
    "boring",
    "borrow",
    "boss",
    "bottom",
    "bounce",
    "box",
    "boy",
    "bracket",
    "brain",
    "brand",
    "brass",
    "brave",
    "bread",
    "breeze",
    "brick",
    "bridge",
    "brief",
    "bright",
    "bring",
    "brisk",
    "broccoli",
    "broken",
    "bronze",
    "broom",
    "brother",
    "brown",
    "brush",
    "bubble",
    "buddy",
    "budget",
    "buffalo",
    "build",
    "bulb",
    "bulk",
    "bullet",
    "bundle",
    "bunker",
    "burden",
    "burger",
    "burst",
    "bus",
    "business",
    "busy",
    "butter",
    "buyer",
    "buzz",
    "cabbage",
    "cabin",
    "cable",
    "cactus",
    "cage",
    "cake",
    "call",
    "calm",
    "camera",
    "camp",
    "can",
    "canal",
    "cancel",
    "candy",
    "cannon",
    "canoe",
    "canvas",
    "canyon",
    "capable",
    "capital",
    "captain",
    "car",
    "carbon",
    "card",
    "cargo",
    "carpet",
    "carry",
    "cart",
    "case",
    "cash",
    "casino",
    "castle",
    "casual",
    "cat",
    "catalog",
    "catch",
    "category",
    "cattle",
    "caught",
    "cause",
    "caution",
    "cave",
    "ceiling",
    "celery",
    "cement",
    "census",
    "century",
    "cereal",
    "certain",
    "chair",
    "chalk",
    "champion",
    "change",
    "chaos",
    "chapter",
    "charge",
    "chase",
    "chat",
    "cheap",
    "check",
    "cheese",
    "chef",
    "cherry",
    "chest",
    "chicken",
    "chief",
    "child",
    "chimney",
    "choice",
    "choose",
    "chronic",
    "chuckle",
    "chunk",
    "churn",
    "cigar",
    "cinnamon",
    "circle",
    "citizen",
    "city",
    "civil",
    "claim",
    "clap",
    "clarify",
    "claw",
    "clay",
    "clean",
    "clerk",
    "clever",
    "click",
    "client",
    "cliff",
    "climb",
    "clinic",
    "clip",
    "clock",
    "clog",
    "close",
    "cloth",
    "cloud",
    "clown",
    "club",
    "clump",
    "cluster",
    "clutch",
    "coach",
    "coast",
    "coconut",
    "code",
    "coffee",
    "coil",
    "coin",
    "collect",
    "color",
    "column",
    "combine",
    "come",
    "comfort",
    "comic",
    "common",
    "company",
    "concert",
    "conduct",
    "confirm",
    "congress",
    "connect",
    "consider",
    "control",
    "convince",
    "cook",
    "cool",
    "copper",
    "copy",
    "coral",
    "core",
    "corn",
    "correct",
    "cost",
    "cotton",
    "couch",
    "country",
    "couple",
    "course",
    "cousin",
    "cover",
    "coyote",
    "crack",
    "cradle",
    "craft",
    "cram",
    "crane",
    "crash",
    "crater",
    "crawl",
    "crazy",
    "cream",
    "credit",
    "creek",
    "crew",
    "cricket",
    "crime",
    "crisp",
    "critic",
    "crop",
    "cross",
    "crouch",
    "crowd",
    "crucial",
    "cruel",
    "cruise",
    "crumble",
    "crunch",
    "crush",
    "cry",
    "crystal",
    "cube",
    "culture",
    "cup",
    "cupboard",
    "curious",
    "current",
    "curtain",
    "curve",
    "cushion",
    "custom",
    "cute",
    "cycle",
    "dad",
    "damage",
    "damp",
    "dance",
    "danger",
    "daring",
    "dash",
    "daughter",
    "dawn",
    "day",
    "deal",
    "debate",
    "debris",
    "decade",
    "december",
    "decide",
    "decline",
    "decorate",
    "decrease",
    "deer",
    "defense",
    "define",
    "defy",
    "degree",
    "delay",
    "deliver",
    "demand",
    "demise",
    "denial",
    "dentist",
    "deny",
    "depart",
    "depend",
    "deposit",
    "depth",
    "deputy",
    "derive",
    "describe",
    "desert",
    "design",
    "desk",
    "despair",
    "destroy",
    "detail",
    "detect",
    "develop",
    "device",
    "devote",
    "diagram",
    "dial",
    "diamond",
    "diary",
    "dice",
    "diesel",
    "diet",
    "differ",
    "digital",
    "dignity",
    "dilemma",
    "dinner",
    "dinosaur",
    "direct",
    "dirt",
    "disagree",
    "discover",
    "disease",
    "dish",
    "dismiss",
    "disorder",
    "display",
    "distance",
    "divert",
    "divide",
    "divorce",
    "dizzy",
    "doctor",
    "document",
    "dog",
    "doll",
    "dolphin",
    "domain",
    "donate",
    "donkey",
    "donor",
    "door",
    "dose",
    "double",
    "dove",
    "draft",
    "dragon",
    "drama",
    "drastic",
    "draw",
    "dream",
    "dress",
    "drift",
    "drill",
    "drink",
    "drip",
    "drive",
    "drop",
    "drum",
    "dry",
    "duck",
    "dumb",
    "dune",
    "during",
    "dust",
    "dutch",
    "duty",
    "dwarf",
    "dynamic",
    "eager",
    "eagle",
    "early",
    "earn",
    "earth",
    "easily",
    "east",
    "easy",
    "echo",
    "ecology",
    "economy",
    "edge",
    "edit",
    "educate",
    "effort",
    "egg",
    "eight",
    "either",
    "elbow",
    "elder",
    "electric",
    "elegant",
    "element",
    "elephant",
    "elevator",
    "elite",
    "else",
    "embark",
    "embody",
    "embrace",
    "emerge",
    "emotion",
    "employ",
    "empower",
    "empty",
    "enable",
    "enact",
    "end",
    "endless",
    "endorse",
    "enemy",
    "energy",
    "enforce",
    "engage",
    "engine",
    "enhance",
    "enjoy",
    "enlist",
    "enough",
    "enrich",
    "enroll",
    "ensure",
    "enter",
    "entire",
    "entry",
    "envelope",
    "episode",
    "equal",
    "equip",
    "era",
    "erase",
    "erode",
    "erosion",
    "error",
    "erupt",
    "escape",
    "essay",
    "essence",
    "estate",
    "eternal",
    "ethics",
    "evidence",
    "evil",
    "evoke",
    "evolve",
    "exact",
    "example",
    "excess",
    "exchange",
    "excite",
    "exclude",
    "excuse",
    "execute",
    "exercise",
    "exhaust",
    "exhibit",
    "exile",
    "exist",
    "exit",
    "exotic",
    "expand",
    "expect",
    "expire",
    "explain",
    "expose",
    "express",
    "extend",
    "extra",
    "eye",
    "eyebrow",
    "fabric",
    "face",
    "faculty",
    "fade",
    "faint",
    "faith",
    "fall",
    "false",
    "fame",
    "family",
    "famous",
    "fan",
    "fancy",
    "fantasy",
    "farm",
    "fashion",
    "fat",
    "fatal",
    "father",
    "fatigue",
    "fault",
    "favorite",
    "feature",
    "february",
    "federal",
    "fee",
    "feed",
    "feel",
    "female",
    "fence",
    "festival",
    "fetch",
    "fever",
    "few",
    "fiber",
    "fiction",
    "field",
    "figure",
    "file",
    "film",
    "filter",
    "final",
    "find",
    "fine",
    "finger",
    "finish",
    "fire",
    "firm",
    "first",
    "fiscal",
    "fish",
    "fit",
    "fitness",
    "fix",
    "flag",
    "flame",
    "flash",
    "flat",
    "flavor",
    "flee",
    "flight",
    "flip",
    "float",
    "flock",
    "floor",
    "flower",
    "fluid",
    "flush",
    "fly",
    "foam",
    "focus",
    "fog",
    "foil",
    "fold",
    "follow",
    "food",
    "foot",
    "force",
    "forest",
    "forget",
    "fork",
    "fortune",
    "forum",
    "forward",
    "fossil",
    "foster",
    "found",
    "fox",
    "fragile",
    "frame",
    "frequent",
    "fresh",
    "friend",
    "fringe",
    "frog",
    "front",
    "frost",
    "frown",
    "frozen",
    "fruit",
    "fuel",
    "fun",
    "funny",
    "furnace",
    "fury",
    "future",
    "gadget",
    "gain",
    "galaxy",
    "gallery",
    "game",
    "gap",
    "garage",
    "garbage",
    "garden",
    "garlic",
    "garment",
    "gas",
    "gasp",
    "gate",
    "gather",
    "gauge",
    "gaze",
    "general",
    "genius",
    "genre",
    "gentle",
    "genuine",
    "gesture",
    "ghost",
    "giant",
    "gift",
    "giggle",
    "ginger",
    "giraffe",
    "girl",
    "give",
    "glad",
    "glance",
    "glare",
    "glass",
    "glide",
    "glimpse",
    "globe",
    "gloom",
    "glory",
    "glove",
    "glow",
    "glue",
    "goat",
    "goddess",
    "gold",
    "good",
    "goose",
    "gorilla",
    "gospel",
    "gossip",
    "govern",
    "gown",
    "grab",
    "grace",
    "grain",
    "grant",
    "grape",
    "grass",
    "gravity",
    "great",
    "green",
    "grid",
    "grief",
    "grit",
    "grocery",
    "group",
    "grow",
    "grunt",
    "guard",
    "guess",
    "guide",
    "guilt",
    "guitar",
    "gun",
    "gym",
    "habit",
    "hair",
    "half",
    "hammer",
    "hamster",
    "hand",
    "happy",
    "harbor",
    "hard",
    "harsh",
    "harvest",
    "hat",
    "have",
    "hawk",
    "hazard",
    "head",
    "health",
    "heart",
    "heavy",
    "hedgehog",
    "height",
    "hello",
    "helmet",
    "help",
    "hen",
    "hero",
    "hidden",
    "high",
    "hill",
    "hint",
    "hip",
    "hire",
    "history",
    "hobby",
    "hockey",
    "hold",
    "hole",
    "holiday",
    "hollow",
    "home",
    "honey",
    "hood",
    "hope",
    "horn",
    "horror",
    "horse",
    "hospital",
    "host",
    "hotel",
    "hour",
    "hover",
    "hub",
    "huge",
    "human",
    "humble",
    "humor",
    "hundred",
    "hungry",
    "hunt",
    "hurdle",
    "hurry",
    "hurt",
    "husband",
    "hybrid",
    "ice",
    "icon",
    "idea",
    "identify",
    "idle",
    "ignore",
    "ill",
    "illegal",
    "illness",
    "image",
    "imitate",
    "immense",
    "immune",
    "impact",
    "impose",
    "improve",
    "impulse",
    "inch",
    "include",
    "income",
    "increase",
    "index",
    "indicate",
    "indoor",
    "industry",
    "infant",
    "inflict",
    "inform",
    "inhale",
    "inherit",
    "initial",
    "inject",
    "injury",
    "inmate",
    "inner",
    "innocent",
    "input",
    "inquiry",
    "insane",
    "insect",
    "inside",
    "inspire",
    "install",
    "intact",
    "interest",
    "into",
    "invest",
    "invite",
    "involve",
    "iron",
    "island",
    "isolate",
    "issue",
    "item",
    "ivory",
    "jacket",
    "jaguar",
    "jar",
    "jazz",
    "jealous",
    "jeans",
    "jelly",
    "jewel",
    "job",
    "join",
    "joke",
    "journey",
    "joy",
    "judge",
    "juice",
    "jump",
    "jungle",
    "junior",
    "junk",
    "just",
    "kangaroo",
    "keen",
    "keep",
    "ketchup",
    "key",
    "kick",
    "kid",
    "kidney",
    "kind",
    "kingdom",
    "kiss",
    "kit",
    "kitchen",
    "kite",
    "kitten",
    "kiwi",
    "knee",
    "knife",
    "knock",
    "know",
    "lab",
    "label",
    "labor",
    "ladder",
    "lady",
    "lake",
    "lamp",
    "language",
    "laptop",
    "large",
    "later",
    "latin",
    "laugh",
    "laundry",
    "lava",
    "law",
    "lawn",
    "lawsuit",
    "layer",
    "lazy",
    "leader",
    "leaf",
    "learn",
    "leave",
    "lecture",
    "left",
    "leg",
    "legal",
    "legend",
    "leisure",
    "lemon",
    "lend",
    "length",
    "lens",
    "leopard",
    "lesson",
    "letter",
    "level",
    "liar",
    "liberty",
    "library",
    "license",
    "life",
    "lift",
    "light",
    "like",
    "limb",
    "limit",
    "link",
    "lion",
    "liquid",
    "list",
    "little",
    "live",
    "lizard",
    "load",
    "loan",
    "lobster",
    "local",
    "lock",
    "logic",
    "lonely",
    "long",
    "loop",
    "lottery",
    "loud",
    "lounge",
    "love",
    "loyal",
    "lucky",
    "luggage",
    "lumber",
    "lunar",
    "lunch",
    "luxury",
    "lyrics",
    "machine",
    "mad",
    "magic",
    "magnet",
    "maid",
    "mail",
    "main",
    "major",
    "make",
    "mammal",
    "man",
    "manage",
    "mandate",
    "mango",
    "mansion",
    "manual",
    "maple",
    "marble",
    "march",
    "margin",
    "marine",
    "market",
    "marriage",
    "mask",
    "mass",
    "master",
    "match",
    "material",
    "math",
    "matrix",
    "matter",
    "maximum",
    "maze",
    "meadow",
    "mean",
    "measure",
    "meat",
    "mechanic",
    "medal",
    "media",
    "melody",
    "melt",
    "member",
    "memory",
    "mention",
    "menu",
    "mercy",
    "merge",
    "merit",
    "merry",
    "mesh",
    "message",
    "metal",
    "method",
    "middle",
    "midnight",
    "milk",
    "million",
    "mimic",
    "mind",
    "minimum",
    "minor",
    "minute",
    "miracle",
    "mirror",
    "misery",
    "miss",
    "mistake",
    "mix",
    "mixed",
    "mixture",
    "mobile",
    "model",
    "modify",
    "mom",
    "moment",
    "monitor",
    "monkey",
    "monster",
    "month",
    "moon",
    "moral",
    "more",
    "morning",
    "mosquito",
    "mother",
    "motion",
    "motor",
    "mountain",
    "mouse",
    "move",
    "movie",
    "much",
    "muffin",
    "mule",
    "multiply",
    "muscle",
    "museum",
    "mushroom",
    "music",
    "must",
    "mutual",
    "myself",
    "mystery",
    "myth",
    "naive",
    "name",
    "napkin",
    "narrow",
    "nasty",
    "nation",
    "nature",
    "near",
    "neck",
    "need",
    "negative",
    "neglect",
    "neither",
    "nephew",
    "nerve",
    "nest",
    "net",
    "network",
    "neutral",
    "never",
    "news",
    "next",
    "nice",
    "night",
    "noble",
    "noise",
    "nominee",
    "noodle",
    "normal",
    "north",
    "nose",
    "notable",
    "note",
    "nothing",
    "notice",
    "novel",
    "now",
    "nuclear",
    "number",
    "nurse",
    "nut",
    "oak",
    "obey",
    "object",
    "oblige",
    "obscure",
    "observe",
    "obtain",
    "obvious",
    "occur",
    "ocean",
    "october",
    "odor",
    "off",
    "offer",
    "office",
    "often",
    "oil",
    "okay",
    "old",
    "olive",
    "olympic",
    "omit",
    "once",
    "one",
    "onion",
    "online",
    "only",
    "open",
    "opera",
    "opinion",
    "oppose",
    "option",
    "orange",
    "orbit",
    "orchard",
    "order",
    "ordinary",
    "organ",
    "orient",
    "original",
    "orphan",
    "ostrich",
    "other",
    "outdoor",
    "outer",
    "output",
    "outside",
    "oval",
    "oven",
    "over",
    "own",
    "owner",
    "oxygen",
    "oyster",
    "ozone",
    "pact",
    "paddle",
    "page",
    "pair",
    "palace",
    "palm",
    "panda",
    "panel",
    "panic",
    "panther",
    "paper",
    "parade",
    "parent",
    "park",
    "parrot",
    "party",
    "pass",
    "patch",
    "path",
    "patient",
    "patrol",
    "pattern",
    "pause",
    "pave",
    "payment",
    "peace",
    "peanut",
    "pear",
    "peasant",
    "pelican",
    "pen",
    "penalty",
    "pencil",
    "people",
    "pepper",
    "perfect",
    "permit",
    "person",
    "pet",
    "phone",
    "photo",
    "phrase",
    "physical",
    "piano",
    "picnic",
    "picture",
    "piece",
    "pig",
    "pigeon",
    "pill",
    "pilot",
    "pink",
    "pioneer",
    "pipe",
    "pistol",
    "pitch",
    "pizza",
    "place",
    "planet",
    "plastic",
    "plate",
    "play",
    "please",
    "pledge",
    "pluck",
    "plug",
    "plunge",
    "poem",
    "poet",
    "point",
    "polar",
    "pole",
    "police",
    "pond",
    "pony",
    "pool",
    "popular",
    "portion",
    "position",
    "possible",
    "post",
    "potato",
    "pottery",
    "poverty",
    "powder",
    "power",
    "practice",
    "praise",
    "predict",
    "prefer",
    "prepare",
    "present",
    "pretty",
    "prevent",
    "price",
    "pride",
    "primary",
    "print",
    "priority",
    "prison",
    "private",
    "prize",
    "problem",
    "process",
    "produce",
    "profit",
    "program",
    "project",
    "promote",
    "proof",
    "property",
    "prosper",
    "protect",
    "proud",
    "provide",
    "public",
    "pudding",
    "pull",
    "pulp",
    "pulse",
    "pumpkin",
    "punch",
    "pupil",
    "puppy",
    "purchase",
    "purity",
    "purpose",
    "purse",
    "push",
    "put",
    "puzzle",
    "pyramid",
    "quality",
    "quantum",
    "quarter",
    "question",
    "quick",
    "quit",
    "quiz",
    "quote",
    "rabbit",
    "raccoon",
    "race",
    "rack",
    "radar",
    "radio",
    "rail",
    "rain",
    "raise",
    "rally",
    "ramp",
    "ranch",
    "random",
    "range",
    "rapid",
    "rare",
    "rate",
    "rather",
    "raven",
    "raw",
    "razor",
    "ready",
    "real",
    "reason",
    "rebel",
    "rebuild",
    "recall",
    "receive",
    "recipe",
    "record",
    "recycle",
    "reduce",
    "reflect",
    "reform",
    "refuse",
    "region",
    "regret",
    "regular",
    "reject",
    "relax",
    "release",
    "relief",
    "rely",
    "remain",
    "remember",
    "remind",
    "remove",
    "render",
    "renew",
    "rent",
    "reopen",
    "repair",
    "repeat",
    "replace",
    "report",
    "require",
    "rescue",
    "resemble",
    "resist",
    "resource",
    "response",
    "result",
    "retire",
    "retreat",
    "return",
    "reunion",
    "reveal",
    "review",
    "reward",
    "rhythm",
    "rib",
    "ribbon",
    "rice",
    "rich",
    "ride",
    "ridge",
    "rifle",
    "right",
    "rigid",
    "ring",
    "riot",
    "ripple",
    "risk",
    "ritual",
    "rival",
    "river",
    "road",
    "roast",
    "robot",
    "robust",
    "rocket",
    "romance",
    "roof",
    "rookie",
    "room",
    "rose",
    "rotate",
    "rough",
    "round",
    "route",
    "royal",
    "rubber",
    "rude",
    "rug",
    "rule",
    "run",
    "runway",
    "rural",
    "sad",
    "saddle",
    "sadness",
    "safe",
    "sail",
    "salad",
    "salmon",
    "salon",
    "salt",
    "salute",
    "same",
    "sample",
    "sand",
    "satisfy",
    "satoshi",
    "sauce",
    "sausage",
    "save",
    "say",
    "scale",
    "scan",
    "scare",
    "scatter",
    "scene",
    "scheme",
    "school",
    "science",
    "scissors",
    "scorpion",
    "scout",
    "scrap",
    "screen",
    "script",
    "scrub",
    "sea",
    "search",
    "season",
    "seat",
    "second",
    "secret",
    "section",
    "security",
    "seed",
    "seek",
    "segment",
    "select",
    "sell",
    "seminar",
    "senior",
    "sense",
    "sentence",
    "series",
    "service",
    "session",
    "settle",
    "setup",
    "seven",
    "shadow",
    "shaft",
    "shallow",
    "share",
    "shed",
    "shell",
    "sheriff",
    "shield",
    "shift",
    "shine",
    "ship",
    "shiver",
    "shock",
    "shoe",
    "shoot",
    "shop",
    "short",
    "shoulder",
    "shove",
    "shrimp",
    "shrug",
    "shuffle",
    "shy",
    "sibling",
    "sick",
    "side",
    "siege",
    "sight",
    "sign",
    "silent",
    "silk",
    "silly",
    "silver",
    "similar",
    "simple",
    "since",
    "sing",
    "siren",
    "sister",
    "situate",
    "six",
    "size",
    "skate",
    "sketch",
    "ski",
    "skill",
    "skin",
    "skirt",
    "skull",
    "slab",
    "slam",
    "sleep",
    "slender",
    "slice",
    "slide",
    "slight",
    "slim",
    "slogan",
    "slot",
    "slow",
    "slush",
    "small",
    "smart",
    "smile",
    "smoke",
    "smooth",
    "snack",
    "snake",
    "snap",
    "sniff",
    "snow",
    "soap",
    "soccer",
    "social",
    "sock",
    "soda",
    "soft",
    "solar",
    "soldier",
    "solid",
    "solution",
    "solve",
    "someone",
    "song",
    "soon",
    "sorry",
    "sort",
    "soul",
    "sound",
    "soup",
    "source",
    "south",
    "space",
    "spare",
    "spatial",
    "spawn",
    "speak",
    "special",
    "speed",
    "spell",
    "spend",
    "sphere",
    "spice",
    "spider",
    "spike",
    "spin",
    "spirit",
    "split",
    "spoil",
    "sponsor",
    "spoon",
    "sport",
    "spot",
    "spray",
    "spread",
    "spring",
    "spy",
    "square",
    "squeeze",
    "squirrel",
    "stable",
    "stadium",
    "staff",
    "stage",
    "stairs",
    "stamp",
    "stand",
    "start",
    "state",
    "stay",
    "steak",
    "steel",
    "stem",
    "step",
    "stereo",
    "stick",
    "still",
    "sting",
    "stock",
    "stomach",
    "stone",
    "stool",
    "story",
    "stove",
    "strategy",
    "street",
    "strike",
    "strong",
    "struggle",
    "student",
    "stuff",
    "stumble",
    "style",
    "subject",
    "submit",
    "subway",
    "success",
    "such",
    "sudden",
    "suffer",
    "sugar",
    "suggest",
    "suit",
    "summer",
    "sun",
    "sunny",
    "sunset",
    "super",
    "supply",
    "supreme",
    "sure",
    "surface",
    "surge",
    "surprise",
    "surround",
    "survey",
    "suspect",
    "sustain",
    "swallow",
    "swamp",
    "swap",
    "swarm",
    "swear",
    "sweet",
    "swift",
    "swim",
    "swing",
    "switch",
    "sword",
    "symbol",
    "symptom",
    "syrup",
    "system",
    "table",
    "tackle",
    "tag",
    "tail",
    "talent",
    "talk",
    "tank",
    "tape",
    "target",
    "task",
    "taste",
    "tattoo",
    "taxi",
    "teach",
    "team",
    "tell",
    "ten",
    "tenant",
    "tennis",
    "tent",
    "term",
    "test",
    "text",
    "thank",
    "that",
    "theme",
    "then",
    "theory",
    "there",
    "they",
    "thing",
    "this",
    "thought",
    "three",
    "thrive",
    "throw",
    "thumb",
    "thunder",
    "ticket",
    "tide",
    "tiger",
    "tilt",
    "timber",
    "time",
    "tiny",
    "tip",
    "tired",
    "tissue",
    "title",
    "toast",
    "tobacco",
    "today",
    "toddler",
    "toe",
    "together",
    "toilet",
    "token",
    "tomato",
    "tomorrow",
    "tone",
    "tongue",
    "tonight",
    "tool",
    "tooth",
    "top",
    "topic",
    "topple",
    "torch",
    "tornado",
    "tortoise",
    "toss",
    "total",
    "tourist",
    "toward",
    "tower",
    "town",
    "toy",
    "track",
    "trade",
    "traffic",
    "tragic",
    "train",
    "transfer",
    "trap",
    "trash",
    "travel",
    "tray",
    "treat",
    "tree",
    "trend",
    "trial",
    "tribe",
    "trick",
    "trigger",
    "trim",
    "trip",
    "trophy",
    "trouble",
    "truck",
    "true",
    "truly",
    "trumpet",
    "trust",
    "truth",
    "try",
    "tube",
    "tuition",
    "tumble",
    "tuna",
    "tunnel",
    "turkey",
    "turn",
    "turtle",
    "twelve",
    "twenty",
    "twice",
    "twin",
    "twist",
    "two",
    "type",
    "typical",
    "ugly",
    "umbrella",
    "unable",
    "unaware",
    "uncle",
    "uncover",
    "under",
    "undo",
    "unfair",
    "unfold",
    "unhappy",
    "uniform",
    "unique",
    "unit",
    "universe",
    "unknown",
    "unlock",
    "until",
    "unusual",
    "unveil",
    "update",
    "upgrade",
    "uphold",
    "upon",
    "upper",
    "upset",
    "urban",
    "urge",
    "usage",
    "use",
    "used",
    "useful",
    "useless",
    "usual",
    "utility",
    "vacant",
    "vacuum",
    "vague",
    "valid",
    "valley",
    "valve",
    "van",
    "vanish",
    "vapor",
    "various",
    "vast",
    "vault",
    "vehicle",
    "velvet",
    "vendor",
    "venture",
    "venue",
    "verb",
    "verify",
    "version",
    "very",
    "vessel",
    "veteran",
    "viable",
    "vibrant",
    "vicious",
    "victory",
    "video",
    "view",
    "village",
    "vintage",
    "violin",
    "virtual",
    "virus",
    "visa",
    "visit",
    "visual",
    "vital",
    "vivid",
    "vocal",
    "voice",
    "void",
    "volcano",
    "volume",
    "vote",
    "voyage",
    "wage",
    "wagon",
    "wait",
    "walk",
    "wall",
    "walnut",
    "want",
    "warfare",
    "warm",
    "warrior",
    "wash",
    "wasp",
    "waste",
    "water",
    "wave",
    "way",
    "wealth",
    "weapon",
    "wear",
    "weasel",
    "weather",
    "web",
    "wedding",
    "weekend",
    "weird",
    "welcome",
    "west",
    "wet",
    "whale",
    "what",
    "wheat",
    "wheel",
    "when",
    "where",
    "whip",
    "whisper",
    "wide",
    "width",
    "wife",
    "wild",
    "will",
    "win",
    "window",
    "wine",
    "wing",
    "wink",
    "winner",
    "winter",
    "wire",
    "wisdom",
    "wise",
    "wish",
    "witness",
    "wolf",
    "woman",
    "wonder",
    "wood",
    "wool",
    "word",
    "work",
    "world",
    "worry",
    "worth",
    "wrap",
    "wreck",
    "wrestle",
    "wrist",
    "write",
    "wrong",
    "yard",
    "year",
    "yellow",
    "you",
    "young",
    "youth",
    "zebra",
    "zero",
    "zone",
    "zoo"
  ];
  var BIP39_ENGLISH_SET = new Set(BIP39_ENGLISH);

  // src/engine/sha256.ts
  var K = new Uint32Array([
    1116352408,
    1899447441,
    3049323471,
    3921009573,
    961987163,
    1508970993,
    2453635748,
    2870763221,
    3624381080,
    310598401,
    607225278,
    1426881987,
    1925078388,
    2162078206,
    2614888103,
    3248222580,
    3835390401,
    4022224774,
    264347078,
    604807628,
    770255983,
    1249150122,
    1555081692,
    1996064986,
    2554220882,
    2821834349,
    2952996808,
    3210313671,
    3336571891,
    3584528711,
    113926993,
    338241895,
    666307205,
    773529912,
    1294757372,
    1396182291,
    1695183700,
    1986661051,
    2177026350,
    2456956037,
    2730485921,
    2820302411,
    3259730800,
    3345764771,
    3516065817,
    3600352804,
    4094571909,
    275423344,
    430227734,
    506948616,
    659060556,
    883997877,
    958139571,
    1322822218,
    1537002063,
    1747873779,
    1955562222,
    2024104815,
    2227730452,
    2361852424,
    2428436474,
    2756734187,
    3204031479,
    3329325298
  ]);
  function rotr(x, n) {
    return x >>> n | x << 32 - n;
  }
  function sha256(data) {
    const bitLen = data.length * 8;
    const withPad = data.length + 1 + 8;
    const paddedLen = Math.ceil(withPad / 64) * 64;
    const buf = new Uint8Array(paddedLen);
    buf.set(data);
    buf[data.length] = 128;
    const view = new DataView(buf.buffer);
    view.setUint32(paddedLen - 4, bitLen >>> 0, false);
    view.setUint32(paddedLen - 8, Math.floor(bitLen / 4294967296), false);
    let h0 = 1779033703;
    let h1 = 3144134277;
    let h2 = 1013904242;
    let h3 = 2773480762;
    let h4 = 1359893119;
    let h5 = 2600822924;
    let h6 = 528734635;
    let h7 = 1541459225;
    const w = new Uint32Array(64);
    for (let offset = 0; offset < paddedLen; offset += 64) {
      for (let i = 0; i < 16; i++) {
        w[i] = view.getUint32(offset + i * 4, false);
      }
      for (let i = 16; i < 64; i++) {
        const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ w[i - 15] >>> 3;
        const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ w[i - 2] >>> 10;
        w[i] = w[i - 16] + s0 + w[i - 7] + s1 >>> 0;
      }
      let a = h0;
      let b = h1;
      let c = h2;
      let d = h3;
      let e = h4;
      let f = h5;
      let g = h6;
      let h = h7;
      for (let i = 0; i < 64; i++) {
        const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        const ch = e & f ^ ~e & g;
        const temp1 = h + S1 + ch + K[i] + w[i] >>> 0;
        const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        const maj = a & b ^ a & c ^ b & c;
        const temp2 = S0 + maj >>> 0;
        h = g;
        g = f;
        f = e;
        e = d + temp1 >>> 0;
        d = c;
        c = b;
        b = a;
        a = temp1 + temp2 >>> 0;
      }
      h0 = h0 + a >>> 0;
      h1 = h1 + b >>> 0;
      h2 = h2 + c >>> 0;
      h3 = h3 + d >>> 0;
      h4 = h4 + e >>> 0;
      h5 = h5 + f >>> 0;
      h6 = h6 + g >>> 0;
      h7 = h7 + h >>> 0;
    }
    const out = new Uint8Array(32);
    const outView = new DataView(out.buffer);
    outView.setUint32(0, h0, false);
    outView.setUint32(4, h1, false);
    outView.setUint32(8, h2, false);
    outView.setUint32(12, h3, false);
    outView.setUint32(16, h4, false);
    outView.setUint32(20, h5, false);
    outView.setUint32(24, h6, false);
    outView.setUint32(28, h7, false);
    return out;
  }
  function sha256d(data) {
    return sha256(sha256(data));
  }

  // src/engine/bip39.ts
  var WORD_INDEX = new Map(
    BIP39_ENGLISH.map((word, i) => [word, i])
  );
  var SEED_LENGTHS = [24, 21, 18, 15, 12];
  function tokenizeWords(text) {
    const tokens = [];
    const re = /[A-Za-z]+/g;
    let match;
    while ((match = re.exec(text)) !== null) {
      tokens.push({
        word: match[0].toLowerCase(),
        start: match.index,
        end: match.index + match[0].length
      });
    }
    return tokens;
  }
  function bitsFromWords(words) {
    const bits = [];
    for (const word of words) {
      const index = WORD_INDEX.get(word);
      if (index === void 0) return null;
      for (let i = 10; i >= 0; i--) bits.push(index >> i & 1);
    }
    return bits;
  }
  function isValidBip39Checksum(words) {
    if (![12, 15, 18, 21, 24].includes(words.length)) return false;
    const bits = bitsFromWords(words);
    if (!bits) return false;
    const total = bits.length;
    const checksumBits = total / 33;
    const entropyBits = total - checksumBits;
    if (!Number.isInteger(checksumBits) || entropyBits % 8 !== 0) return false;
    const entropy = new Uint8Array(entropyBits / 8);
    for (let i = 0; i < entropyBits; i++) {
      if (bits[i]) entropy[i >> 3] |= 1 << 7 - (i & 7);
    }
    const hash = sha256(entropy);
    for (let i = 0; i < checksumBits; i++) {
      const hashBit = hash[i >> 3] >> 7 - (i & 7) & 1;
      if (hashBit !== bits[entropyBits + i]) return false;
    }
    return true;
  }
  function spanLooksLikeSeed(text, start, end) {
    const slice = text.slice(start, end);
    return /^[A-Za-z0-9\s,.;:#()\-–—/]+$/.test(slice);
  }
  function collectRuns(tokens) {
    const runs = [];
    let current = [];
    for (const token of tokens) {
      if (BIP39_ENGLISH_SET.has(token.word)) {
        if (current.length > 0) {
          const gap = token.start - current[current.length - 1].end;
          if (gap > 24) {
            if (current.length >= 12) runs.push(current);
            current = [token];
            continue;
          }
        }
        current.push(token);
      } else if (current.length > 0) {
        if (current.length >= 12) runs.push(current);
        current = [];
      }
    }
    if (current.length >= 12) runs.push(current);
    return runs;
  }
  function findingFromTokens(tokens, text) {
    const start = tokens[0].start;
    const end = tokens[tokens.length - 1].end;
    if (!spanLooksLikeSeed(text, start, end)) return null;
    return {
      category: "seed_phrase",
      label: "SEED_PHRASE",
      start,
      end,
      value: text.slice(start, end)
    };
  }
  function detectSeedPhrases(text) {
    const tokens = tokenizeWords(text);
    const findings = [];
    const runs = collectRuns(tokens);
    for (const run of runs) {
      const words = run.map((t) => t.word);
      let i = 0;
      while (i < run.length) {
        let matched = false;
        for (const len of SEED_LENGTHS) {
          if (i + len > run.length) continue;
          const sliceWords = words.slice(i, i + len);
          const sliceTokens = run.slice(i, i + len);
          const checksumOk = isValidBip39Checksum(sliceWords);
          if (len === 12 && !checksumOk) continue;
          if (len !== 12 && !checksumOk && len !== run.length - i) continue;
          const finding = findingFromTokens(sliceTokens, text);
          if (!finding) continue;
          findings.push(finding);
          i += len;
          matched = true;
          break;
        }
        if (!matched) i += 1;
      }
    }
    return findings;
  }

  // src/engine/encoding.ts
  var BASE58 = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
  var BASE58_MAP = new Map(
    [...BASE58].map((ch, i) => [ch, i])
  );
  function decodeBase58(input) {
    if (!input) return null;
    let zeros = 0;
    while (zeros < input.length && input[zeros] === "1") zeros++;
    const bytes = [];
    for (let i = zeros; i < input.length; i++) {
      const val = BASE58_MAP.get(input[i]);
      if (val === void 0) return null;
      let carry = val;
      for (let j = 0; j < bytes.length; j++) {
        carry += bytes[j] * 58;
        bytes[j] = carry & 255;
        carry >>= 8;
      }
      while (carry > 0) {
        bytes.push(carry & 255);
        carry >>= 8;
      }
    }
    const out = new Uint8Array(zeros + bytes.length);
    for (let i = 0; i < bytes.length; i++) {
      out[out.length - 1 - i] = bytes[i];
    }
    return out;
  }
  function isBase58Check(input) {
    const decoded = decodeBase58(input);
    if (!decoded || decoded.length < 5) return false;
    const payload = decoded.subarray(0, decoded.length - 4);
    const checksum = decoded.subarray(decoded.length - 4);
    const hash = sha256d(payload);
    return hash[0] === checksum[0] && hash[1] === checksum[1] && hash[2] === checksum[2] && hash[3] === checksum[3];
  }
  function base58CheckPayload(input) {
    if (!isBase58Check(input)) return null;
    const decoded = decodeBase58(input);
    if (!decoded) return null;
    return decoded.subarray(0, decoded.length - 4);
  }
  var BECH32 = "qpzry9x8gf2tvdw0s3jn54khce6mua7l";
  var BECH32_MAP = new Map(
    [...BECH32].map((ch, i) => [ch, i])
  );
  function bech32Polymod(values) {
    const gen = [996825010, 642813549, 513874426, 1027748829, 705979059];
    let chk = 1;
    for (const v of values) {
      const b = chk >>> 25;
      chk = (chk & 33554431) << 5 ^ v;
      for (let i = 0; i < 5; i++) {
        if (b >>> i & 1) chk ^= gen[i];
      }
    }
    return chk >>> 0;
  }
  function bech32HrpExpand(hrp) {
    const out = [];
    for (let i = 0; i < hrp.length; i++) out.push(hrp.charCodeAt(i) >> 5);
    out.push(0);
    for (let i = 0; i < hrp.length; i++) out.push(hrp.charCodeAt(i) & 31);
    return out;
  }
  function convertBits(data, from, to, pad) {
    let acc = 0;
    let bits = 0;
    const out = [];
    const maxv = (1 << to) - 1;
    for (const value of data) {
      if (value < 0 || value >> from !== 0) return null;
      acc = acc << from | value;
      bits += from;
      while (bits >= to) {
        bits -= to;
        out.push(acc >> bits & maxv);
      }
    }
    if (pad) {
      if (bits > 0) out.push(acc << to - bits & maxv);
    } else if (bits >= from || (acc << to - bits & maxv) !== 0) {
      return null;
    }
    return out;
  }
  function isValidBitcoinBech32(address) {
    if (address !== address.toLowerCase() && address !== address.toUpperCase()) {
      return false;
    }
    const addr = address.toLowerCase();
    if (!addr.startsWith("bc1")) return false;
    const pos = addr.lastIndexOf("1");
    if (pos < 1 || pos + 7 > addr.length || addr.length > 90) return false;
    const hrp = addr.slice(0, pos);
    const dataChars = addr.slice(pos + 1);
    const data = [];
    for (const ch of dataChars) {
      const v = BECH32_MAP.get(ch);
      if (v === void 0) return false;
      data.push(v);
    }
    const polymod = bech32Polymod([...bech32HrpExpand(hrp), ...data]);
    const spec = polymod === 1 ? "bech32" : polymod === 734539939 ? "bech32m" : null;
    if (!spec) return false;
    const payload = data.slice(0, -6);
    if (payload.length === 0) return false;
    const witver = payload[0];
    const program = convertBits(payload.slice(1), 5, 8, false);
    if (!program) return false;
    if (witver > 16) return false;
    if (program.length < 2 || program.length > 40) return false;
    if (witver === 0 && program.length !== 20 && program.length !== 32) return false;
    if (witver === 0 && spec !== "bech32") return false;
    if (witver !== 0 && spec !== "bech32m") return false;
    return true;
  }
  function isValidBitcoinBase58Address(address) {
    if (address.length < 26 || address.length > 35) return false;
    if (!(address.startsWith("1") || address.startsWith("3"))) return false;
    const payload = base58CheckPayload(address);
    if (!payload || payload.length !== 21) return false;
    const version = payload[0];
    if (address.startsWith("1") && version !== 0) return false;
    if (address.startsWith("3") && version !== 5) return false;
    return true;
  }
  function isValidWif(key) {
    if (key.length !== 51 && key.length !== 52) return false;
    const first = key[0];
    if (first !== "5" && first !== "K" && first !== "L") return false;
    const payload = base58CheckPayload(key);
    if (!payload) return false;
    if (payload[0] !== 128) return false;
    if (payload.length === 33 && first === "5") return true;
    if (payload.length === 34 && payload[33] === 1 && (first === "K" || first === "L")) {
      return true;
    }
    return false;
  }
  var BASE58_RE = /^[1-9A-HJ-NP-Za-km-z]+$/;
  function looksLikeSolanaAddress(value) {
    if (value.length < 32 || value.length > 44) return false;
    if (!BASE58_RE.test(value)) return false;
    if (isValidBitcoinBase58Address(value) || isValidWif(value)) return false;
    const decoded = decodeBase58(value);
    if (!decoded || decoded.length !== 32) return false;
    let digits = 0;
    let upper = 0;
    let lower = 0;
    for (const ch of value) {
      if (ch >= "0" && ch <= "9") digits++;
      else if (ch >= "A" && ch <= "Z") upper++;
      else if (ch >= "a" && ch <= "z") lower++;
    }
    if (digits === 0) return false;
    if (upper === 0 && lower === 0) return false;
    if (value.length >= 43) return upper > 0 && lower > 0;
    return digits >= 2 && upper > 0 && lower > 0;
  }

  // src/engine/iban.ts
  var IBAN_LENGTHS = {
    AD: 24,
    AE: 23,
    AL: 28,
    AT: 20,
    AZ: 28,
    BA: 20,
    BE: 16,
    BG: 22,
    BH: 22,
    BI: 27,
    BR: 29,
    BY: 28,
    CH: 21,
    CR: 22,
    CY: 28,
    CZ: 24,
    DE: 22,
    DJ: 27,
    DK: 18,
    DO: 28,
    EE: 20,
    EG: 29,
    ES: 24,
    FI: 18,
    FK: 18,
    FO: 18,
    FR: 27,
    GB: 22,
    GE: 22,
    GI: 23,
    GL: 18,
    GR: 27,
    GT: 28,
    HN: 28,
    HR: 21,
    HU: 28,
    IE: 22,
    IL: 23,
    IQ: 23,
    IS: 26,
    IT: 27,
    JO: 30,
    KW: 30,
    KZ: 20,
    LB: 28,
    LC: 32,
    LI: 21,
    LT: 20,
    LU: 20,
    LV: 21,
    LY: 25,
    MC: 27,
    MD: 24,
    ME: 22,
    MK: 19,
    MN: 20,
    MR: 27,
    MT: 31,
    MU: 30,
    NI: 28,
    NL: 18,
    NO: 15,
    OM: 23,
    PK: 24,
    PL: 28,
    PS: 29,
    PT: 25,
    QA: 29,
    RO: 24,
    RS: 22,
    RU: 33,
    SA: 24,
    SC: 31,
    SD: 18,
    SE: 24,
    SI: 19,
    SK: 24,
    SM: 27,
    SO: 23,
    ST: 25,
    SV: 28,
    TL: 23,
    TN: 24,
    TR: 26,
    UA: 29,
    VA: 22,
    VG: 24,
    XK: 20,
    YE: 30
  };
  function normalizeIban(value) {
    return value.replace(/\s+/g, "").toUpperCase();
  }
  function ibanMod97(iban) {
    const rearranged = iban.slice(4) + iban.slice(0, 4);
    let expanded = "";
    for (const ch of rearranged) {
      const code = ch.charCodeAt(0);
      if (code >= 65 && code <= 90) expanded += String(code - 55);
      else expanded += ch;
    }
    let remainder = 0;
    for (const ch of expanded) {
      remainder = (remainder * 10 + (ch.charCodeAt(0) - 48)) % 97;
    }
    return remainder;
  }
  function isValidIban(value) {
    const iban = normalizeIban(value);
    if (!/^[A-Z]{2}\d{2}[A-Z0-9]+$/.test(iban)) return false;
    if (iban.length < 15 || iban.length > 34) return false;
    const expected = IBAN_LENGTHS[iban.slice(0, 2)];
    if (expected !== void 0 && iban.length !== expected) return false;
    if (expected === void 0) return false;
    return ibanMod97(iban) === 1;
  }

  // src/engine/luhn.ts
  function luhnValid(digits) {
    if (!/^\d+$/.test(digits)) return false;
    let sum = 0;
    let alt = false;
    for (let i = digits.length - 1; i >= 0; i--) {
      let n = digits.charCodeAt(i) - 48;
      if (alt) {
        n *= 2;
        if (n > 9) n -= 9;
      }
      sum += n;
      alt = !alt;
    }
    return sum % 10 === 0;
  }
  function digitsOnly(value) {
    return value.replace(/\D/g, "");
  }

  // src/engine/types.ts
  var CATEGORY_META = {
    seed_phrase: {
      id: "seed_phrase",
      label: "Seed phrases",
      short: "Seeds",
      placeholder: "SEED_PHRASE"
    },
    private_key: {
      id: "private_key",
      label: "Private keys",
      short: "Privkeys",
      placeholder: "PRIVATE_KEY"
    },
    api_key: {
      id: "api_key",
      label: "API keys",
      short: "API keys",
      placeholder: "API_KEY"
    },
    eth_wallet: {
      id: "eth_wallet",
      label: "Ethereum wallets",
      short: "ETH",
      placeholder: "ETH_WALLET"
    },
    btc_wallet: {
      id: "btc_wallet",
      label: "Bitcoin wallets",
      short: "BTC",
      placeholder: "BTC_WALLET"
    },
    sol_wallet: {
      id: "sol_wallet",
      label: "Solana wallets",
      short: "SOL",
      placeholder: "SOL_WALLET"
    },
    email: {
      id: "email",
      label: "Email addresses",
      short: "Email",
      placeholder: "EMAIL"
    },
    iban: {
      id: "iban",
      label: "IBANs",
      short: "IBAN",
      placeholder: "IBAN"
    },
    credit_card: {
      id: "credit_card",
      label: "Credit cards",
      short: "Cards",
      placeholder: "CREDIT_CARD"
    }
  };
  var DEFAULT_TOGGLES = {
    seed_phrase: true,
    private_key: true,
    api_key: true,
    eth_wallet: true,
    btc_wallet: true,
    sol_wallet: true,
    email: true,
    iban: true,
    credit_card: true
  };
  var CATEGORY_PRIORITY = {
    seed_phrase: 100,
    private_key: 90,
    api_key: 85,
    eth_wallet: 80,
    btc_wallet: 80,
    sol_wallet: 70,
    credit_card: 60,
    iban: 55,
    email: 50
  };

  // src/engine/detect.ts
  var EMAIL_RE = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g;
  var ETH_ADDRESS_RE = /\b0x[a-fA-F0-9]{40}\b/g;
  var ETH_PRIV_RE = /\b(?:0x)?[a-fA-F0-9]{64}\b/g;
  var JWT_RE = /\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\b/g;
  var API_KEY_PATTERNS = [
    /\bsk-ant-[A-Za-z0-9_-]{20,}\b/g,
    /\bsk-proj-[A-Za-z0-9_-]{20,}\b/g,
    /\bsk-[A-Za-z0-9_-]{20,}\b/g,
    /\bghp_[A-Za-z0-9]{20,}\b/g,
    /\bgho_[A-Za-z0-9]{20,}\b/g,
    /\bghu_[A-Za-z0-9]{20,}\b/g,
    /\bghs_[A-Za-z0-9]{20,}\b/g,
    /\bghr_[A-Za-z0-9]{20,}\b/g,
    /\bgithub_pat_[A-Za-z0-9_]{20,}\b/g,
    /\bAKIA[0-9A-Z]{16}\b/g
  ];
  var WIF_RE = /\b[5KL][1-9A-HJ-NP-Za-km-z]{50,51}\b/g;
  var BTC_BECH32_RE = /\bbc1[a-z0-9]{25,87}\b/gi;
  var BTC_BASE58_RE = /\b[13][a-km-zA-HJ-NP-Z1-9]{25,34}\b/g;
  var SOL_RE = /\b[1-9A-HJ-NP-Za-km-z]{32,44}\b/g;
  var IBAN_RE = /\b[A-Z]{2}\d{2}(?:[ ]?[A-Z0-9]){11,30}\b/gi;
  var CARD_RE = /\b(?:\d[ -]*?){13,19}\b/g;
  function pushMatches(text, re, category, label, accept, out) {
    re.lastIndex = 0;
    let match;
    while ((match = re.exec(text)) !== null) {
      const value = match[0];
      if (!accept(value)) continue;
      out.push({
        category,
        label,
        start: match.index,
        end: match.index + value.length,
        value
      });
    }
  }
  function detectPrivateKeys(text) {
    const out = [];
    pushMatches(text, ETH_PRIV_RE, "private_key", "PRIVATE_KEY", (value) => {
      const hex = value.startsWith("0x") || value.startsWith("0X") ? value.slice(2) : value;
      if (hex.length !== 64) return false;
      return /[a-fA-F]/.test(hex) || /[0-9]/.test(hex);
    }, out);
    pushMatches(text, WIF_RE, "private_key", "PRIVATE_KEY", isValidWif, out);
    return out;
  }
  function detectApiKeys(text) {
    const out = [];
    for (const re of API_KEY_PATTERNS) {
      pushMatches(text, re, "api_key", "API_KEY", () => true, out);
    }
    pushMatches(text, JWT_RE, "api_key", "API_KEY", (value) => {
      const parts = value.split(".");
      return parts.length === 3 && parts.every((p) => p.length >= 8);
    }, out);
    return out;
  }
  function detectEthWallets(text) {
    const out = [];
    pushMatches(text, ETH_ADDRESS_RE, "eth_wallet", "ETH_WALLET", () => true, out);
    return out;
  }
  function detectBtcWallets(text) {
    const out = [];
    pushMatches(
      text,
      BTC_BECH32_RE,
      "btc_wallet",
      "BTC_WALLET",
      isValidBitcoinBech32,
      out
    );
    pushMatches(
      text,
      BTC_BASE58_RE,
      "btc_wallet",
      "BTC_WALLET",
      isValidBitcoinBase58Address,
      out
    );
    return out;
  }
  function detectSolWallets(text) {
    const out = [];
    pushMatches(
      text,
      SOL_RE,
      "sol_wallet",
      "SOL_WALLET",
      looksLikeSolanaAddress,
      out
    );
    return out;
  }
  function detectEmails(text) {
    const out = [];
    pushMatches(text, EMAIL_RE, "email", "EMAIL", (value) => {
      if (value.includes("..")) return false;
      const [local, domain] = value.split("@");
      if (!local || !domain) return false;
      if (domain.startsWith("-") || domain.endsWith("-") || domain.startsWith(".")) {
        return false;
      }
      return true;
    }, out);
    return out;
  }
  function detectIbans(text) {
    const out = [];
    pushMatches(text, IBAN_RE, "iban", "IBAN", (value) => isValidIban(value), out);
    return out;
  }
  function cardBrandOk(digits) {
    if (/^4/.test(digits) && [13, 16, 19].includes(digits.length)) return true;
    if (/^5[1-5]/.test(digits) && digits.length === 16) return true;
    if (/^2[2-7]/.test(digits) && digits.length === 16) return true;
    if (/^3[47]/.test(digits) && digits.length === 15) return true;
    if (/^6(?:011|5)/.test(digits) && digits.length === 16) return true;
    return digits.length >= 13 && digits.length <= 19;
  }
  function detectCards(text) {
    const out = [];
    pushMatches(text, CARD_RE, "credit_card", "CREDIT_CARD", (value) => {
      const digits = digitsOnly(value);
      if (digits.length < 13 || digits.length > 19) return false;
      if (/^(\d)\1+$/.test(digits)) return false;
      if (!cardBrandOk(digits)) return false;
      return luhnValid(digits);
    }, out);
    return out;
  }
  function overlaps(a, b) {
    return a.start < b.end && b.start < a.end;
  }
  function resolveOverlaps(findings) {
    const ranked = [...findings].sort((a, b) => {
      const len = b.end - b.start - (a.end - a.start);
      if (len !== 0) return len;
      const pri = CATEGORY_PRIORITY[b.category] - CATEGORY_PRIORITY[a.category];
      if (pri !== 0) return pri;
      return a.start - b.start;
    });
    const chosen = [];
    for (const finding of ranked) {
      if (chosen.some((c) => overlaps(c, finding))) continue;
      chosen.push(finding);
    }
    return chosen.sort((a, b) => a.start - b.start);
  }
  function detect(text, toggles2 = DEFAULT_TOGGLES) {
    if (!text) return [];
    const findings = [];
    if (toggles2.seed_phrase) findings.push(...detectSeedPhrases(text));
    if (toggles2.private_key) findings.push(...detectPrivateKeys(text));
    if (toggles2.api_key) findings.push(...detectApiKeys(text));
    if (toggles2.eth_wallet) findings.push(...detectEthWallets(text));
    if (toggles2.btc_wallet) findings.push(...detectBtcWallets(text));
    if (toggles2.sol_wallet) findings.push(...detectSolWallets(text));
    if (toggles2.email) findings.push(...detectEmails(text));
    if (toggles2.iban) findings.push(...detectIbans(text));
    if (toggles2.credit_card) findings.push(...detectCards(text));
    return resolveOverlaps(findings);
  }
  function countByCategory(findings) {
    const counts = {};
    for (const finding of findings) {
      counts[finding.category] = (counts[finding.category] ?? 0) + 1;
    }
    return counts;
  }

  // src/engine/mask.ts
  function maskFindings(text, findings, mode, session2) {
    if (findings.length === 0) return { masked: text, placeholders: [] };
    const ordered = [...findings].sort((a, b) => a.start - b.start);
    let cursor = 0;
    let masked = "";
    const placeholders = [];
    const redactCounters = /* @__PURE__ */ new Map();
    const redactAssigned = /* @__PURE__ */ new Map();
    for (const finding of ordered) {
      masked += text.slice(cursor, finding.start);
      const label = finding.label || CATEGORY_META[finding.category].placeholder;
      let placeholder;
      if (mode === "reversible") {
        placeholder = session2.placeholderFor(label, finding.value);
      } else {
        const key = `${label}::${finding.value}`;
        const existing = redactAssigned.get(key);
        if (existing) {
          placeholder = existing;
        } else {
          const next = (redactCounters.get(label) ?? 0) + 1;
          redactCounters.set(label, next);
          placeholder = `[AMANA:${label}_${next}]`;
          redactAssigned.set(key, placeholder);
        }
      }
      masked += placeholder;
      placeholders.push(placeholder);
      cursor = finding.end;
    }
    masked += text.slice(cursor);
    return { masked, placeholders };
  }

  // src/engine/session.ts
  var SessionMap = class {
    originals = /* @__PURE__ */ new Map();
    assigned = /* @__PURE__ */ new Map();
    counters = /* @__PURE__ */ new Map();
    placeholderFor(label, value) {
      const key = `${label}::${value}`;
      const existing = this.assigned.get(key);
      if (existing) return existing;
      const next = (this.counters.get(label) ?? 0) + 1;
      this.counters.set(label, next);
      const placeholder = `[AMANA:${label}_${next}]`;
      this.assigned.set(key, placeholder);
      this.originals.set(placeholder, value);
      return placeholder;
    }
    restore(text) {
      if (!text || this.originals.size === 0) return text;
      const placeholders = [...this.originals.keys()].sort(
        (a, b) => b.length - a.length
      );
      let out = text;
      for (const placeholder of placeholders) {
        const original = this.originals.get(placeholder);
        if (!original) continue;
        out = out.split(placeholder).join(original);
      }
      return out;
    }
    clear() {
      this.originals.clear();
      this.assigned.clear();
      this.counters.clear();
    }
    get size() {
      return this.originals.size;
    }
    entries() {
      return [...this.originals.entries()];
    }
  };

  // extension/src/shared.ts
  var TOGGLE_KEY = "amanaToggles";
  function loadToggles() {
    return new Promise((resolve) => {
      if (typeof chrome === "undefined" || !chrome.storage?.local) {
        resolve({ ...DEFAULT_TOGGLES });
        return;
      }
      chrome.storage.local.get({ [TOGGLE_KEY]: DEFAULT_TOGGLES }, (items) => {
        const stored = items[TOGGLE_KEY];
        resolve({ ...DEFAULT_TOGGLES, ...stored ?? {} });
      });
    });
  }

  // extension/src/content.ts
  var session = new SessionMap();
  var toggles = { ...DEFAULT_TOGGLES };
  var bar = null;
  var activeEl = null;
  var lastFindings = [];
  var scanTimer = 0;
  function isEditable(el) {
    if (!(el instanceof HTMLElement)) return false;
    if (el instanceof HTMLTextAreaElement) return !el.disabled && !el.readOnly;
    if (el instanceof HTMLInputElement) {
      const type = el.type.toLowerCase();
      return !el.disabled && !el.readOnly && (type === "text" || type === "search" || type === "");
    }
    return el.isContentEditable;
  }
  function readValue(el) {
    if (el instanceof HTMLTextAreaElement || el instanceof HTMLInputElement) {
      return el.value;
    }
    return el.innerText ?? "";
  }
  function writeValue(el, value) {
    if (el instanceof HTMLTextAreaElement || el instanceof HTMLInputElement) {
      const proto = el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
      const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
      setter?.call(el, value);
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
      return;
    }
    el.focus();
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(el);
    selection?.removeAllRanges();
    selection?.addRange(range);
    const inserted = document.execCommand("insertText", false, value);
    if (!inserted) {
      el.textContent = value;
    }
    el.dispatchEvent(new InputEvent("input", { bubbles: true, data: value }));
  }
  function ensureBar() {
    if (bar) return bar;
    bar = document.createElement("div");
    bar.id = "amana-shield-bar";
    bar.setAttribute("role", "status");
    bar.innerHTML = `
    <div class="amana-brand">
      <span class="amana-mark" aria-hidden="true"></span>
      <span>Amana</span>
    </div>
    <div class="amana-counts" id="amana-counts"></div>
    <button type="button" class="amana-mask" id="amana-mask-btn">Mask Prompt</button>
    <button type="button" class="amana-dismiss" id="amana-dismiss-btn" aria-label="Dismiss">\xD7</button>
  `;
    document.documentElement.appendChild(bar);
    bar.querySelector("#amana-mask-btn")?.addEventListener("click", onMask);
    bar.querySelector("#amana-dismiss-btn")?.addEventListener("click", hideBar);
    return bar;
  }
  function hideBar() {
    bar?.classList.remove("amana-visible");
  }
  function showBar(findings) {
    const node = ensureBar();
    const counts = countByCategory(findings);
    const bits = Object.entries(counts).map(([category, count]) => {
      const meta = CATEGORY_META[category];
      return `<span>${count} ${meta.short}</span>`;
    }).join("");
    const countsEl = node.querySelector("#amana-counts");
    if (countsEl) countsEl.innerHTML = bits;
    node.classList.add("amana-visible");
  }
  function scan(el) {
    if (!el) {
      hideBar();
      return;
    }
    const text = readValue(el);
    lastFindings = detect(text, toggles);
    activeEl = el;
    if (lastFindings.length === 0) {
      hideBar();
      return;
    }
    showBar(lastFindings);
  }
  function scheduleScan(el) {
    window.clearTimeout(scanTimer);
    scanTimer = window.setTimeout(() => scan(el), 80);
  }
  function onMask() {
    if (!activeEl) return;
    const text = readValue(activeEl);
    const findings = detect(text, toggles);
    if (findings.length === 0) {
      hideBar();
      return;
    }
    const { masked } = maskFindings(text, findings, "reversible", session);
    writeValue(activeEl, masked);
    hideBar();
  }
  function onFocusIn(event) {
    if (isEditable(event.target)) scheduleScan(event.target);
  }
  function onInput(event) {
    if (isEditable(event.target)) scheduleScan(event.target);
  }
  void loadToggles().then((loaded) => {
    toggles = loaded;
  });
  if (typeof chrome !== "undefined" && chrome.storage?.onChanged) {
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area !== "local" || !changes[TOGGLE_KEY]) return;
      toggles = {
        ...DEFAULT_TOGGLES,
        ...changes[TOGGLE_KEY].newValue ?? {}
      };
      if (activeEl) scan(activeEl);
    });
  }
  document.addEventListener("focusin", onFocusIn, true);
  document.addEventListener("input", onInput, true);
  document.addEventListener(
    "keyup",
    (event) => {
      if (isEditable(event.target)) scheduleScan(event.target);
    },
    true
  );
})();
