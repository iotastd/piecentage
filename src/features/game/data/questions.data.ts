import type { Question } from "../types";

export const ROUNDS = 5;

export const QUESTIONS: Question[] = [
    {
        prompt: "How is the water on Earth split?",
        labels: ["Salt water", "Fresh water"],
        answer: [975, 25],
    },
    {
        prompt: "What is dry air made of, by volume?",
        labels: ["Oxygen", "Nitrogen", "Everything else"],
        answer: [209, 781, 10],
    },
    {
        prompt: "Where is Earth’s fresh water?",
        labels: ["Groundwater", "Ice and glaciers", "Surface and other"],
        answer: [301, 687, 12],
    },
    {
        prompt: "What covers Earth’s surface?",
        labels: ["Land", "Water"],
        answer: [290, 710],
    },
    {
        prompt: "What is your body made of, by mass?",
        labels: ["Carbon", "Oxygen", "Nitrogen", "Hydrogen", "Other"],
        answer: [185, 650, 32, 95, 38],
    },
    {
        prompt: "What is Earth’s crust made of, by mass?",
        labels: ["Aluminium", "Oxygen", "Iron", "Silicon", "Other"],
        answer: [82, 461, 56, 282, 119],
    },
    {
        prompt: "How is Earth’s land split by continent?",
        labels: ["Europe", "Asia", "South America", "Africa", "Antarctica", "North America", "Oceania"],
        answer: [68, 297, 120, 204, 94, 163, 54],
    },
    {
        prompt: "How is the planets’ total mass shared?",
        labels: ["Saturn", "Uranus", "Jupiter", "Neptune", "The four rocky planets"],
        answer: [213, 33, 712, 38, 4],
    },
    {
        prompt: "How is the world’s ocean split between basins?",
        labels: ["Pacific", "Atlantic", "Indian", "Southern", "Arctic"],
        answer: [464, 235, 200, 61, 40],
    },
    {
        prompt: "What are the main salts in seawater, by mass?",
        labels: ["Chloride", "Sodium", "Sulfate", "Magnesium", "Everything else"],
        answer: [550, 306, 77, 37, 30],
    },
    {
        prompt: "How is Earth’s volume split between its layers?",
        labels: ["Mantle", "Outer core", "Crust", "Inner core"],
        answer: [830, 153, 10, 7],
    },
    {
        prompt: "How is Earth’s radius split between its layers?",
        labels: ["Inner core", "Outer core", "Mantle", "Crust"],
        answer: [191, 355, 449, 5],
    },
    {
        prompt: "What is the whole Earth made of, by mass?",
        labels: ["Iron", "Oxygen", "Silicon", "Magnesium", "Everything else"],
        answer: [321, 301, 151, 139, 88],
    },
    {
        prompt: "How is the world’s habitable land used?",
        labels: ["Agriculture", "Forest", "Shrub", "Cities and other"],
        answer: [500, 370, 110, 20],
    },
    {
        prompt: "How is the world’s farmland used?",
        labels: ["Pasture", "Cropland"],
        answer: [670, 330],
    },
    {
        prompt: "Where does the world’s freshwater withdrawal go?",
        labels: ["Agriculture", "Industry", "Households"],
        answer: [700, 190, 110],
    },
    {
        prompt: "Where do the world’s people live, by continent?",
        labels: ["Asia", "Africa", "Europe", "North America", "South America", "Oceania"],
        answer: [591, 182, 93, 75, 54, 5],
    },
    {
        prompt: "Which gases drive global warming, by effect?",
        labels: ["Carbon dioxide", "Methane", "Nitrous oxide", "Fluorinated gases"],
        answer: [760, 160, 60, 20],
    },
    {
        prompt: "Which sectors emit the world’s greenhouse gases?",
        labels: ["Energy", "Agriculture and land use", "Industrial processes", "Waste"],
        answer: [732, 184, 52, 32],
    },
    {
        prompt: "How is the world’s electricity generated?",
        labels: ["Coal", "Gas", "Hydro", "Nuclear", "Wind", "Solar", "Other"],
        answer: [352, 225, 143, 91, 78, 55, 56],
    },
    {
        prompt: "What powers the world’s energy supply?",
        labels: ["Oil", "Coal", "Gas", "Hydro", "Nuclear", "Other renewables"],
        answer: [317, 265, 233, 65, 40, 80],
    },
    {
        prompt: "What is Mars’s atmosphere made of?",
        labels: ["Carbon dioxide", "Nitrogen", "Argon", "Everything else"],
        answer: [953, 27, 16, 4],
    },
    {
        prompt: "What is Venus’s atmosphere made of?",
        labels: ["Carbon dioxide", "Nitrogen"],
        answer: [965, 35],
    },
    {
        prompt: "What is the Sun made of, by mass?",
        labels: ["Hydrogen", "Helium", "Everything else"],
        answer: [738, 249, 13],
    },
    {
        prompt: "How is the Sun’s radius divided between its layers?",
        labels: ["Core", "Radiative zone", "Convective zone"],
        answer: [250, 450, 300],
    },
    {
        prompt: "What is the universe made of, by energy?",
        labels: ["Dark energy", "Dark matter", "Ordinary matter"],
        answer: [683, 268, 49],
    },
    {
        prompt: "Where does the sunlight reaching Earth go?",
        labels: ["Reflected to space", "Absorbed by the air", "Absorbed by the surface"],
        answer: [290, 230, 480],
    },
    {
        prompt: "What is the universe made of, by element and mass?",
        labels: ["Hydrogen", "Helium", "Oxygen", "Carbon", "Everything else"],
        answer: [739, 240, 10, 5, 6],
    },
    {
        prompt: "How common is each star type in our galaxy?",
        labels: ["M (red dwarfs)", "K", "G (like the Sun)", "F", "A, B and O"],
        answer: [766, 121, 76, 30, 7],
    },
    {
        prompt: "What are the asteroids of the main belt like?",
        labels: ["Carbon-rich", "Stony", "Metallic and other"],
        answer: [750, 170, 80],
    },
    {
        prompt: "How is Earth’s 4.54-billion-year history split?",
        labels: ["Hadean", "Archean", "Proterozoic", "Phanerozoic"],
        answer: [119, 330, 432, 119],
    },
    {
        prompt: "How is the Phanerozoic Eon split into eras?",
        labels: ["Paleozoic", "Mesozoic", "Cenozoic"],
        answer: [532, 345, 123],
    },
    {
        prompt: "How is the age of the dinosaurs split?",
        labels: ["Triassic", "Jurassic", "Cretaceous"],
        answer: [272, 303, 425],
    },
    {
        prompt: "How is the Cenozoic Era split into periods?",
        labels: ["Paleogene", "Neogene", "Quaternary"],
        answer: [651, 310, 39],
    },
    {
        prompt: "How is the Paleozoic Era split into periods?",
        labels: ["Cambrian", "Ordovician", "Silurian", "Devonian", "Carboniferous", "Permian"],
        answer: [186, 145, 86, 210, 209, 164],
    },
    {
        prompt: "Where does the water that evaporates come from?",
        labels: ["Oceans", "Land"],
        answer: [860, 140],
    },
    {
        prompt: "Where do rain and snow fall?",
        labels: ["Oceans", "Land"],
        answer: [780, 220],
    },
    {
        prompt: "How much of Earth’s land is covered by forest?",
        labels: ["Forest", "Everything else"],
        answer: [310, 690],
    },
    {
        prompt: "How much of Earth’s surface does the Pacific Ocean cover?",
        labels: ["Pacific Ocean", "Everything else"],
        answer: [324, 676],
    },
    {
        prompt: "Where is Earth’s land, by hemisphere?",
        labels: ["Northern Hemisphere", "Southern Hemisphere"],
        answer: [680, 320],
    },
    {
        prompt: "Where is Earth’s glacier ice?",
        labels: ["Antarctica", "Greenland", "Everywhere else"],
        answer: [897, 97, 6],
    },
    {
        prompt: "Who shares the Amazon rainforest?",
        labels: ["Brazil", "Peru", "Colombia", "Everyone else"],
        answer: [600, 130, 100, 170],
    },
    {
        prompt: "Which countries hold the world’s forests?",
        labels: ["Russia", "Brazil", "Canada", "United States", "China", "Everywhere else"],
        answer: [201, 122, 85, 76, 54, 462],
    },
    {
        prompt: "Where are the world’s forests?",
        labels: ["Tropical", "Boreal", "Temperate", "Subtropical"],
        answer: [454, 273, 162, 111],
    },
    {
        prompt: "What is Earth’s living biomass made of, by carbon?",
        labels: ["Plants", "Bacteria", "Fungi", "Archaea", "Protists", "Animals"],
        answer: [826, 128, 22, 13, 7, 4],
    },
    {
        prompt: "How is Earth’s mammal mass split?",
        labels: ["Livestock", "Humans", "Wild mammals"],
        answer: [600, 360, 40],
    },
    {
        prompt: "How is Earth’s bird mass split?",
        labels: ["Poultry", "Wild birds"],
        answer: [700, 300],
    },
    {
        prompt: "How many marine species live on coral reefs?",
        labels: ["Live on reefs", "Live elsewhere"],
        answer: [250, 750],
    },
    {
        prompt: "Where do the world’s calories come from?",
        labels: ["Plant foods", "Animal foods"],
        answer: [820, 180],
    },
    {
        prompt: "Where does the world’s protein come from?",
        labels: ["Plant foods", "Animal foods"],
        answer: [630, 370],
    },
    {
        prompt: "How is the world’s aquatic animal production split?",
        labels: ["Farmed", "Wild-caught"],
        answer: [510, 490],
    },
    {
        prompt: "What has happened to all the plastic ever made?",
        labels: ["Recycled", "Burned", "Landfilled or littered"],
        answer: [90, 120, 790],
    },
    {
        prompt: "What is in the world’s household waste?",
        labels: ["Food and garden", "Paper", "Plastic", "Glass", "Metal", "Everything else"],
        answer: [440, 170, 120, 50, 40, 180],
    },
    {
        prompt: "What is healthy soil made of, by volume?",
        labels: ["Minerals", "Water", "Air", "Organic matter"],
        answer: [450, 250, 250, 50],
    },
    {
        prompt: "What is seawater made of, by mass?",
        labels: ["Water", "Dissolved salts"],
        answer: [965, 35],
    },
    {
        prompt: "Where do the world’s earthquakes strike?",
        labels: ["Pacific Ring of Fire", "Everywhere else"],
        answer: [900, 100],
    },
    {
        prompt: "Where is the world’s liquid surface fresh water?",
        labels: ["Lake Baikal", "All other lakes and rivers"],
        answer: [200, 800],
    },
    {
        prompt: "How much of Japan is mountainous?",
        labels: ["Mountains", "Flat land"],
        answer: [730, 270],
    },
    {
        prompt: "How much of the Netherlands lies below sea level?",
        labels: ["Below sea level", "Above sea level"],
        answer: [260, 740],
    },
    {
        prompt: "Where do Indonesians live?",
        labels: ["Java", "Everywhere else"],
        answer: [560, 440],
    },
    {
        prompt: "How is Russia’s land split between continents?",
        labels: ["Asia", "Europe"],
        answer: [770, 230],
    },
    {
        prompt: "How much of US land does the federal government own?",
        labels: ["Federal land", "Everything else"],
        answer: [280, 720],
    },
    {
        prompt: "How is the world’s land split by country?",
        labels: ["Russia", "China", "United States", "Canada", "Brazil", "Everywhere else"],
        answer: [110, 63, 61, 61, 56, 649],
    },
    {
        prompt: "How big is each Great Lake, by area?",
        labels: ["Superior", "Huron", "Michigan", "Erie", "Ontario"],
        answer: [336, 244, 237, 105, 78],
    },
    {
        prompt: "How is the Great Lakes’ water split, by volume?",
        labels: ["Superior", "Michigan", "Huron", "Ontario", "Erie"],
        answer: [534, 217, 156, 72, 21],
    },
    {
        prompt: "How is Australia split by area?",
        labels: ["Western Australia", "Queensland", "Northern Territory", "South Australia", "New South Wales", "The rest"],
        answer: [329, 225, 175, 128, 104, 39],
    },
    {
        prompt: "Where do Canadians live?",
        labels: ["Ontario", "Quebec", "British Columbia", "Alberta", "Everywhere else"],
        answer: [384, 230, 135, 115, 136],
    },
    {
        prompt: "How is the northern year split by season length?",
        labels: ["Spring", "Summer", "Autumn", "Winter"],
        answer: [254, 256, 246, 244],
    },
    {
        prompt: "How much of a radioactive sample is left after three half-lives?",
        labels: ["Remains", "Has decayed"],
        answer: [125, 875],
    },
    {
        prompt: "How much of the world’s trade travels by sea?",
        labels: ["By sea", "Other ways"],
        answer: [800, 200],
    },
    {
        prompt: "What is the human body made of, by atoms?",
        labels: ["Hydrogen", "Oxygen", "Carbon", "Nitrogen", "Everything else"],
        answer: [620, 240, 120, 11, 9],
    },
    {
        prompt: "What is blood made of?",
        labels: ["Plasma", "Red blood cells", "White cells and platelets"],
        answer: [550, 443, 7],
    },
    {
        prompt: "What is blood plasma made of?",
        labels: ["Water", "Proteins", "Everything else"],
        answer: [920, 70, 10],
    },
    {
        prompt: "How are the 206 bones of the body spread?",
        labels: ["Hands", "Feet", "Head", "Spine", "Ribs and breastbone", "Arms, legs and hips"],
        answer: [262, 253, 141, 126, 121, 97],
    },
    {
        prompt: "How are the 32 adult teeth split?",
        labels: ["Incisors", "Canines", "Premolars", "Molars"],
        answer: [250, 125, 250, 375],
    },
    {
        prompt: "How are the 20 baby teeth split?",
        labels: ["Incisors", "Canines", "Molars"],
        answer: [400, 200, 400],
    },
    {
        prompt: "How are the 33 vertebrae split?",
        labels: ["Neck", "Chest", "Lower back", "Sacrum", "Tailbone"],
        answer: [212, 364, 152, 151, 121],
    },
    {
        prompt: "How are the 24 ribs split?",
        labels: ["True ribs", "False ribs", "Floating ribs"],
        answer: [583, 250, 167],
    },
    {
        prompt: "How are the 22 skull bones split?",
        labels: ["Cranial", "Facial"],
        answer: [364, 636],
    },
    {
        prompt: "How are the 27 bones of a hand split?",
        labels: ["Wrist", "Palm", "Fingers"],
        answer: [296, 185, 519],
    },
    {
        prompt: "How are the 26 bones of a foot split?",
        labels: ["Ankle and heel", "Midfoot", "Toes"],
        answer: [269, 192, 539],
    },
    {
        prompt: "How is a night of sleep split?",
        labels: ["Drowsy sleep", "Light sleep", "Deep sleep", "REM sleep"],
        answer: [50, 500, 200, 250],
    },
    {
        prompt: "What is exhaled breath made of?",
        labels: ["Nitrogen", "Oxygen", "Carbon dioxide", "Argon and others"],
        answer: [791, 160, 40, 9],
    },
    {
        prompt: "Where are the brain’s neurons?",
        labels: ["Cerebellum", "Cerebral cortex", "Everywhere else"],
        answer: [801, 190, 9],
    },
    {
        prompt: "How much of the body’s energy does the brain use?",
        labels: ["Brain", "Rest of the body"],
        answer: [200, 800],
    },
    {
        prompt: "How much of an adult’s weight is the brain?",
        labels: ["Brain", "Rest of the body"],
        answer: [20, 980],
    },
    {
        prompt: "How common is each blood type in the US?",
        labels: ["O", "A", "B", "AB"],
        answer: [440, 420, 100, 40],
    },
    {
        prompt: "How many people are right-handed?",
        labels: ["Right-handed", "Left-handed"],
        answer: [900, 100],
    },
    {
        prompt: "How are the eye’s light sensors split?",
        labels: ["Rods", "Cones"],
        answer: [952, 48],
    },
    {
        prompt: "What are a human’s DNA bases, by share?",
        labels: ["Adenine", "Thymine", "Cytosine", "Guanine"],
        answer: [295, 295, 205, 205],
    },
    {
        prompt: "How much of human DNA codes for proteins?",
        labels: ["Codes for proteins", "Everything else"],
        answer: [15, 985],
    },
    {
        prompt: "Where does the water you take in come from?",
        labels: ["Drinks", "Food"],
        answer: [800, 200],
    },
    {
        prompt: "What is tooth enamel made of?",
        labels: ["Mineral", "Water and organic matter"],
        answer: [960, 40],
    },
    {
        prompt: "What is bone made of?",
        labels: ["Mineral", "Collagen and other proteins", "Water"],
        answer: [600, 300, 100],
    },
    {
        prompt: "What is muscle made of?",
        labels: ["Water", "Protein", "Everything else"],
        answer: [750, 200, 50],
    },
    {
        prompt: "How is the world’s population split by sex?",
        labels: ["Men", "Women"],
        answer: [503, 497],
    },
    {
        prompt: "What causes the world’s deaths?",
        labels: ["Noncommunicable diseases", "Infections, birth and nutrition", "Injuries"],
        answer: [740, 180, 80],
    },
    {
        prompt: "What is honey made of?",
        labels: ["Sugars", "Water", "Everything else"],
        answer: [824, 171, 5],
    },
    {
        prompt: "What is human milk made of?",
        labels: ["Water", "Lactose", "Fat", "Protein and minerals"],
        answer: [875, 69, 44, 12],
    },
    {
        prompt: "What is whole cow’s milk made of?",
        labels: ["Water", "Lactose", "Fat", "Protein", "Minerals"],
        answer: [881, 48, 33, 32, 6],
    },
    {
        prompt: "What is a whole egg made of?",
        labels: ["Water", "Protein", "Fat", "Carbohydrates", "Minerals"],
        answer: [762, 126, 95, 7, 10],
    },
    {
        prompt: "How is an egg split by weight?",
        labels: ["Shell", "White", "Yolk"],
        answer: [110, 580, 310],
    },
    {
        prompt: "What is a banana made of?",
        labels: ["Water", "Carbohydrates", "Protein", "Fat", "Minerals"],
        answer: [749, 228, 11, 3, 9],
    },
    {
        prompt: "What is an avocado made of?",
        labels: ["Water", "Fat", "Carbohydrates", "Protein", "Minerals"],
        answer: [732, 147, 85, 20, 16],
    },
    {
        prompt: "What is an apple made of?",
        labels: ["Water", "Carbohydrates", "Protein, fat and minerals"],
        answer: [856, 138, 6],
    },
    {
        prompt: "What is a cucumber made of?",
        labels: ["Water", "Carbohydrates", "Protein", "Fat and minerals"],
        answer: [952, 36, 7, 5],
    },
    {
        prompt: "What is a watermelon made of?",
        labels: ["Water", "Carbohydrates", "Protein, fat and minerals"],
        answer: [914, 76, 10],
    },
    {
        prompt: "What is an orange made of?",
        labels: ["Water", "Carbohydrates", "Protein", "Fat and minerals"],
        answer: [868, 118, 9, 5],
    },
    {
        prompt: "What is a tomato made of?",
        labels: ["Water", "Carbohydrates", "Protein", "Fat and minerals"],
        answer: [945, 39, 9, 7],
    },
    {
        prompt: "What is a raw potato made of?",
        labels: ["Water", "Carbohydrates", "Protein", "Fat and minerals"],
        answer: [793, 175, 20, 12],
    },
    {
        prompt: "What is a raw carrot made of?",
        labels: ["Water", "Carbohydrates", "Protein", "Fat and minerals"],
        answer: [883, 96, 9, 12],
    },
    {
        prompt: "What is uncooked white rice made of?",
        labels: ["Carbohydrates", "Water", "Protein", "Fat", "Minerals"],
        answer: [800, 116, 71, 7, 6],
    },
    {
        prompt: "What is plain wheat flour made of?",
        labels: ["Carbohydrates", "Water", "Protein", "Fat", "Minerals"],
        answer: [763, 119, 103, 10, 5],
    },
    {
        prompt: "What are rolled oats made of?",
        labels: ["Carbohydrates", "Protein", "Fat", "Water", "Minerals"],
        answer: [663, 169, 69, 82, 17],
    },
    {
        prompt: "What are raw peanuts made of?",
        labels: ["Fat", "Protein", "Carbohydrates", "Water", "Minerals"],
        answer: [492, 258, 161, 65, 24],
    },
    {
        prompt: "What are almonds made of?",
        labels: ["Fat", "Carbohydrates", "Protein", "Water", "Minerals"],
        answer: [499, 216, 212, 44, 29],
    },
    {
        prompt: "What is salted butter made of?",
        labels: ["Fat", "Water", "Protein", "Salt and minerals"],
        answer: [811, 159, 9, 21],
    },
    {
        prompt: "What is red wine made of?",
        labels: ["Water", "Alcohol", "Everything else"],
        answer: [860, 120, 20],
    },
    {
        prompt: "What is brass made of?",
        labels: ["Copper", "Zinc"],
        answer: [670, 330],
    },
    {
        prompt: "What is bronze made of?",
        labels: ["Copper", "Tin"],
        answer: [880, 120],
    },
    {
        prompt: "What is 18-karat gold made of?",
        labels: ["Gold", "Other metals"],
        answer: [750, 250],
    },
    {
        prompt: "What is 14-karat gold made of?",
        labels: ["Gold", "Other metals"],
        answer: [583, 417],
    },
    {
        prompt: "What is sterling silver made of?",
        labels: ["Silver", "Copper"],
        answer: [925, 75],
    },
    {
        prompt: "What is typical 18-karat rose gold made of?",
        labels: ["Gold", "Copper", "Silver"],
        answer: [750, 223, 27],
    },
    {
        prompt: "What is a US nickel made of?",
        labels: ["Copper", "Nickel"],
        answer: [750, 250],
    },
    {
        prompt: "What is a modern US penny made of?",
        labels: ["Zinc", "Copper"],
        answer: [975, 25],
    },
    {
        prompt: "What is a US quarter made of, overall?",
        labels: ["Copper", "Nickel"],
        answer: [917, 83],
    },
    {
        prompt: "What is classic 60/40 solder made of?",
        labels: ["Tin", "Lead"],
        answer: [600, 400],
    },
    {
        prompt: "What is water made of, by mass?",
        labels: ["Oxygen", "Hydrogen"],
        answer: [888, 112],
    },
    {
        prompt: "What is carbon dioxide made of, by mass?",
        labels: ["Carbon", "Oxygen"],
        answer: [273, 727],
    },
    {
        prompt: "What is table salt made of, by mass?",
        labels: ["Sodium", "Chlorine"],
        answer: [393, 607],
    },
    {
        prompt: "What is methane made of, by mass?",
        labels: ["Carbon", "Hydrogen"],
        answer: [749, 251],
    },
    {
        prompt: "What is propane made of, by mass?",
        labels: ["Carbon", "Hydrogen"],
        answer: [817, 183],
    },
    {
        prompt: "What is benzene made of, by mass?",
        labels: ["Carbon", "Hydrogen"],
        answer: [923, 77],
    },
    {
        prompt: "What is ammonia made of, by mass?",
        labels: ["Nitrogen", "Hydrogen"],
        answer: [822, 178],
    },
    {
        prompt: "What is glucose made of, by mass?",
        labels: ["Carbon", "Hydrogen", "Oxygen"],
        answer: [400, 67, 533],
    },
    {
        prompt: "What is table sugar made of, by mass?",
        labels: ["Carbon", "Hydrogen", "Oxygen"],
        answer: [421, 65, 514],
    },
    {
        prompt: "What is drinking alcohol made of, by mass?",
        labels: ["Carbon", "Hydrogen", "Oxygen"],
        answer: [522, 131, 347],
    },
    {
        prompt: "What is vinegar’s acid made of, by mass?",
        labels: ["Carbon", "Hydrogen", "Oxygen"],
        answer: [400, 67, 533],
    },
    {
        prompt: "What is vitamin C made of, by mass?",
        labels: ["Carbon", "Hydrogen", "Oxygen"],
        answer: [409, 46, 545],
    },
    {
        prompt: "What is aspirin made of, by mass?",
        labels: ["Carbon", "Hydrogen", "Oxygen"],
        answer: [600, 45, 355],
    },
    {
        prompt: "What is caffeine made of, by mass?",
        labels: ["Carbon", "Hydrogen", "Nitrogen", "Oxygen"],
        answer: [495, 52, 288, 165],
    },
    {
        prompt: "What is urea made of, by mass?",
        labels: ["Carbon", "Hydrogen", "Nitrogen", "Oxygen"],
        answer: [200, 67, 467, 266],
    },
    {
        prompt: "What is baking soda made of, by mass?",
        labels: ["Sodium", "Hydrogen", "Carbon", "Oxygen"],
        answer: [274, 12, 143, 571],
    },
    {
        prompt: "What is chalk made of, by mass?",
        labels: ["Calcium", "Carbon", "Oxygen"],
        answer: [400, 120, 480],
    },
    {
        prompt: "What is sand (quartz) made of, by mass?",
        labels: ["Silicon", "Oxygen"],
        answer: [467, 533],
    },
    {
        prompt: "What is rust made of, by mass?",
        labels: ["Iron", "Oxygen"],
        answer: [699, 301],
    },
    {
        prompt: "What is the mineral magnetite made of, by mass?",
        labels: ["Iron", "Oxygen"],
        answer: [724, 276],
    },
    {
        prompt: "What is fool’s gold made of, by mass?",
        labels: ["Iron", "Sulfur"],
        answer: [466, 534],
    },
    {
        prompt: "What are rubies and sapphires mostly made of, by mass?",
        labels: ["Aluminium", "Oxygen"],
        answer: [529, 471],
    },
    {
        prompt: "What is hydrogen peroxide made of, by mass?",
        labels: ["Hydrogen", "Oxygen"],
        answer: [59, 941],
    },
    {
        prompt: "What is sulfuric acid made of, by mass?",
        labels: ["Hydrogen", "Sulfur", "Oxygen"],
        answer: [21, 327, 652],
    },
    {
        prompt: "What is nitric acid made of, by mass?",
        labels: ["Hydrogen", "Nitrogen", "Oxygen"],
        answer: [16, 222, 762],
    },
    {
        prompt: "What is sulfur dioxide made of, by mass?",
        labels: ["Sulfur", "Oxygen"],
        answer: [500, 500],
    },
    {
        prompt: "What is quicklime made of, by mass?",
        labels: ["Calcium", "Oxygen"],
        answer: [715, 285],
    },
    {
        prompt: "What is gypsum made of, by mass?",
        labels: ["Calcium", "Sulfur", "Oxygen", "Hydrogen"],
        answer: [233, 186, 558, 23],
    },
    {
        prompt: "What is Epsom salt made of, by mass?",
        labels: ["Magnesium", "Sulfur", "Oxygen", "Hydrogen"],
        answer: [99, 130, 714, 57],
    },
    {
        prompt: "What is cellulose made of, by mass?",
        labels: ["Carbon", "Hydrogen", "Oxygen"],
        answer: [445, 62, 493],
    },
    {
        prompt: "How is the world’s population split by age?",
        labels: ["Under 15", "15 to 64", "65 and over"],
        answer: [252, 650, 98],
    },
    {
        prompt: "Where do the world’s people live, by country?",
        labels: ["India", "China", "United States", "Indonesia", "Everywhere else"],
        answer: [178, 175, 42, 34, 571],
    },
    {
        prompt: "Which hemisphere do most people live in?",
        labels: ["Northern", "Southern"],
        answer: [900, 100],
    },
    {
        prompt: "How many adults can read and write worldwide?",
        labels: ["Can read and write", "Cannot"],
        answer: [870, 130],
    },
    {
        prompt: "How many people have safe drinking water at home?",
        labels: ["Safely managed", "Not safely managed"],
        answer: [730, 270],
    },
    {
        prompt: "How many people have electricity?",
        labels: ["Have access", "Do not"],
        answer: [914, 86],
    },
    {
        prompt: "How is the world’s economy split by country?",
        labels: ["United States", "China", "Germany", "Japan", "India", "Everywhere else"],
        answer: [260, 169, 42, 40, 34, 455],
    },
    {
        prompt: "Who owns the world’s wealth?",
        labels: ["Richest 10%", "Middle 40%", "Poorest 50%"],
        answer: [760, 220, 20],
    },
    {
        prompt: "Who earns the world’s income?",
        labels: ["Richest 10%", "Middle 40%", "Poorest 50%"],
        answer: [520, 395, 85],
    },
    {
        prompt: "What do the world’s workers do?",
        labels: ["Agriculture", "Industry", "Services"],
        answer: [260, 230, 510],
    },
    {
        prompt: "Who spends the most on defence?",
        labels: ["United States", "China", "Russia", "India", "Everywhere else"],
        answer: [367, 116, 55, 32, 430],
    },
    {
        prompt: "Who emits the world’s CO₂?",
        labels: ["China", "United States", "India", "European Union", "Everywhere else"],
        answer: [310, 130, 80, 70, 410],
    },
    {
        prompt: "How is the US population split by region?",
        labels: ["Northeast", "Midwest", "South", "West"],
        answer: [174, 208, 381, 237],
    },
    {
        prompt: "How are the 50 US states split by region?",
        labels: ["Northeast", "Midwest", "South", "West"],
        answer: [180, 240, 320, 260],
    },
    {
        prompt: "How is the UK’s population split by nation?",
        labels: ["England", "Scotland", "Wales", "Northern Ireland"],
        answer: [843, 82, 47, 28],
    },
    {
        prompt: "How much of China’s population is Han Chinese?",
        labels: ["Han Chinese", "Other groups"],
        answer: [911, 89],
    },
    {
        prompt: "How is India’s population split by religion?",
        labels: ["Hindu", "Muslim", "Christian", "Sikh", "Other"],
        answer: [798, 142, 23, 17, 20],
    },
    {
        prompt: "How does the US generate its electricity?",
        labels: ["Natural gas", "Nuclear", "Coal", "Wind", "Hydro", "Solar", "Other"],
        answer: [431, 186, 162, 102, 57, 39, 23],
    },
    {
        prompt: "Which operating systems run the world’s phones?",
        labels: ["Android", "iOS"],
        answer: [717, 283],
    },
    {
        prompt: "Which browsers does the world use?",
        labels: ["Chrome", "Safari", "Edge", "Firefox", "Everything else"],
        answer: [670, 175, 52, 25, 78],
    },
    {
        prompt: "Which search engines does the world use?",
        labels: ["Google", "Bing", "Yandex", "Yahoo", "Everything else"],
        answer: [900, 40, 20, 13, 27],
    },
    {
        prompt: "How many bird species are perching birds?",
        labels: ["Perching birds", "All other birds"],
        answer: [600, 400],
    },
    {
        prompt: "What is in a 52-card deck?",
        labels: ["Number cards", "Face cards", "Aces"],
        answer: [692, 231, 77],
    },
    {
        prompt: "What tiles are in a Scrabble set?",
        labels: ["Vowels", "Consonants", "Blanks"],
        answer: [420, 560, 20],
    },
    {
        prompt: "What pieces start a chess game?",
        labels: ["Pawns", "Knights", "Bishops", "Rooks", "Queens and kings"],
        answer: [500, 125, 125, 125, 125],
    },
    {
        prompt: "What are Monopoly’s 40 squares?",
        labels: ["Streets", "Railroads", "Utilities", "Chance and Chest", "Corners", "Taxes"],
        answer: [550, 100, 50, 150, 100, 50],
    },
    {
        prompt: "How are a piano’s 88 keys split?",
        labels: ["White keys", "Black keys"],
        answer: [591, 409],
    },
    {
        prompt: "How likely is each sum of two dice?",
        labels: ["2 to 4", "5 to 6", "7", "8 to 9", "10 to 12"],
        answer: [167, 250, 167, 250, 166],
    },
    {
        prompt: "Flip a coin three times: how many heads?",
        labels: ["0 heads", "1 head", "2 heads", "3 heads"],
        answer: [125, 375, 375, 125],
    },
    {
        prompt: "Where does an American roulette ball land?",
        labels: ["Red", "Black", "Green"],
        answer: [474, 474, 52],
    },
    {
        prompt: "What tiles are in a domino set?",
        labels: ["Doubles", "Non-doubles"],
        answer: [250, 750],
    },
    {
        prompt: "How are the 12 months split by length?",
        labels: ["31 days", "30 days", "February"],
        answer: [584, 333, 83],
    },
    {
        prompt: "How are the 26 letters of the alphabet split?",
        labels: ["Vowels", "Consonants"],
        answer: [192, 808],
    },
    {
        prompt: "How are the eight planets grouped?",
        labels: ["Rocky", "Gas giants", "Ice giants"],
        answer: [500, 250, 250],
    },
    {
        prompt: "How are Shakespeare’s 37 plays classed?",
        labels: ["Histories", "Tragedies", "Comedies and romances"],
        answer: [270, 270, 460],
    },
    {
        prompt: "How much of English text is its four commonest letters?",
        labels: ["E", "T", "A", "O", "Everything else"],
        answer: [127, 91, 82, 75, 625],
    },
    {
        prompt: "Where do values fall on a bell curve?",
        labels: ["Within 1 deviation", "1 to 2 deviations", "Beyond 2 deviations"],
        answer: [683, 272, 45],
    },
    {
        prompt: "How are a Rubik’s Cube’s 26 pieces split?",
        labels: ["Corners", "Edges", "Centers"],
        answer: [308, 461, 231],
    },
    {
        prompt: "What cards are in an Uno deck?",
        labels: ["Numbers", "Skip", "Reverse", "Draw Two", "Wild", "Wild Draw Four"],
        answer: [704, 74, 74, 74, 37, 37],
    },
    {
        prompt: "What tiles are in a mahjong set?",
        labels: ["Dots", "Bamboo", "Characters", "Winds", "Dragons", "Flowers"],
        answer: [250, 250, 250, 111, 83, 56],
    },
    {
        prompt: "What cards are in a tarot deck?",
        labels: ["Major arcana", "Minor arcana"],
        answer: [282, 718],
    },
    {
        prompt: "How are Clue’s 21 cards split?",
        labels: ["Suspects", "Weapons", "Rooms"],
        answer: [286, 286, 428],
    },
];