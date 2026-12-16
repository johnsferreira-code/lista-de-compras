const STORAGE_KEY = "mercado.shopping-list.v1";

const categories = {
  hortifruti: { label: "Hortifruti", icon: "🥬" },
  mercearia: { label: "Mercearia", icon: "🛒" },
  laticinios: { label: "Laticínios", icon: "🥛" },
  bebidas: { label: "Bebidas", icon: "🥤" },
  limpeza: { label: "Limpeza", icon: "🧽" },
  utensilios: { label: "Utensílios", icon: "🍴" },
  outros: { label: "Outros", icon: "📦" },
};

const categorySearchAliases = {
  hortifruti: ["frutas", "verduras", "legumes", "comida", "comidas", "alimento", "alimentos"],
  mercearia: ["mantimentos", "comida", "comidas", "alimento", "alimentos"],
  laticinios: ["comida", "comidas", "alimento", "alimentos"],
  bebidas: ["bebida", "bebidas"],
  limpeza: ["produtos de limpeza"],
  utensilios: ["utensilio", "utensilios", "cozinha"],
  outros: ["comida", "comidas", "alimento", "alimentos", "carnes", "proteinas"],
};

const productCatalog = [
  { name: "Abacate", category: "hortifruti" },
  { name: "Abacaxi", category: "hortifruti" },
  { name: "Água", category: "bebidas" },
  { name: "Água com gás", category: "bebidas" },
  { name: "Água sanitária", category: "limpeza" },
  { name: "Alface", category: "hortifruti" },
  { name: "Alho", category: "hortifruti" },
  { name: "Amaciante", category: "limpeza" },
  { name: "Arroz", category: "mercearia" },
  { name: "Arroz branco", category: "mercearia" },
  { name: "Arroz integral", category: "mercearia" },
  { name: "Açúcar", category: "mercearia" },
  { name: "Azeite", category: "mercearia" },
  { name: "Aveia", category: "mercearia" },
  { name: "Banana", category: "hortifruti" },
  { name: "Batata", category: "hortifruti" },
  { name: "Batata-doce", category: "hortifruti" },
  { name: "Biscoito", category: "mercearia" },
  { name: "Brócolis", category: "hortifruti" },
  { name: "Café", category: "mercearia" },
  { name: "Carne bovina", category: "outros" },
  { name: "Carne moída", category: "outros" },
  { name: "Cebola", category: "hortifruti" },
  { name: "Cenoura", category: "hortifruti" },
  { name: "Cereal", category: "mercearia" },
  { name: "Cerveja", category: "bebidas" },
  { name: "Chá", category: "bebidas" },
  { name: "Creme de leite", category: "laticinios" },
  { name: "Couve", category: "hortifruti" },
  { name: "Desinfetante", category: "limpeza" },
  { name: "Detergente", category: "limpeza" },
  { name: "Energético", category: "bebidas" },
  { name: "Esponja", category: "limpeza" },
  { name: "Farinha de mandioca", category: "mercearia" },
  { name: "Feijão carioca", category: "mercearia" },
  { name: "Feijão preto", category: "mercearia" },
  { name: "Farinha de trigo", category: "mercearia" },
  { name: "Frango", category: "outros" },
  { name: "Granola", category: "mercearia" },
  { name: "Iogurte", category: "laticinios" },
  { name: "Laranja", category: "hortifruti" },
  { name: "Leite", category: "laticinios" },
  { name: "Leite condensado", category: "laticinios" },
  { name: "Limão", category: "hortifruti" },
  { name: "Maçã", category: "hortifruti" },
  { name: "Macarrão", category: "mercearia" },
  { name: "Manteiga", category: "laticinios" },
  { name: "Manga", category: "hortifruti" },
  { name: "Mamão", category: "hortifruti" },
  { name: "Milho", category: "mercearia" },
  { name: "Morango", category: "hortifruti" },
  { name: "Molho de tomate", category: "mercearia" },
  { name: "Ovos", category: "outros" },
  { name: "Óleo", category: "mercearia" },
  { name: "Pão", category: "mercearia" },
  { name: "Peixe", category: "outros" },
  { name: "Pepino", category: "hortifruti" },
  { name: "Papel higiênico", category: "limpeza" },
  { name: "Presunto", category: "laticinios" },
  { name: "Queijo", category: "laticinios" },
  { name: "Refrigerante", category: "bebidas" },
  { name: "Requeijão", category: "laticinios" },
  { name: "Saco de lixo", category: "limpeza" },
  { name: "Sabão em pó", category: "limpeza" },
  { name: "Sabonete", category: "limpeza" },
  { name: "Shampoo", category: "limpeza" },
  { name: "Sal", category: "mercearia" },
  { name: "Suco", category: "bebidas" },
  { name: "Suco de laranja", category: "bebidas" },
  { name: "Tomate", category: "hortifruti" },
  { name: "Uva", category: "hortifruti" },
  { name: "Vassoura", category: "limpeza" },
  { name: "Vinho", category: "bebidas" },
  { name: "Vinho tinto", category: "bebidas" },
  { name: "Almôndegas", category: "outros" },
  { name: "Atum", category: "outros" },
  { name: "Bacon", category: "outros" },
  { name: "Calabresa", category: "outros" },
  { name: "Camarão", category: "outros" },
  { name: "Cogumelo", category: "hortifruti" },
  { name: "Ervilha", category: "mercearia" },
  { name: "Lentilha", category: "mercearia" },
  { name: "Maionese", category: "mercearia" },
  { name: "Massa de pastel", category: "mercearia" },
  { name: "Pipoca", category: "mercearia" },
  { name: "Sardinha", category: "outros" },
  { name: "Tapioca", category: "mercearia" },
  { name: "Água de coco", category: "bebidas" },
  { name: "Isotônico", category: "bebidas" },
  { name: "Leite vegetal", category: "laticinios" },
  { name: "Abridor de lata", category: "utensilios" },
  { name: "Assadeira", category: "utensilios" },
  { name: "Colher", category: "utensilios" },
  { name: "Concha", category: "utensilios" },
  { name: "Copo", category: "utensilios" },
  { name: "Escorredor de macarrão", category: "utensilios" },
  { name: "Espátula", category: "utensilios" },
  { name: "Faca de cozinha", category: "utensilios" },
  { name: "Frigideira", category: "utensilios" },
  { name: "Garfo", category: "utensilios" },
  { name: "Jarra", category: "utensilios" },
  { name: "Panela", category: "utensilios" },
  { name: "Pano de prato", category: "utensilios" },
  { name: "Prato", category: "utensilios" },
  { name: "Pote para alimentos", category: "utensilios" },
  { name: "Tábua de corte", category: "utensilios" },
  { name: "Talheres", category: "utensilios" },
  { name: "Tigela", category: "utensilios" },
  { name: "Xícara", category: "utensilios" },
  { name: "Sabão em pó Lavagem Perfeita 800 g", category: "limpeza", brand: "OMO" },
  { name: "Sabão em pó Lavagem Perfeita 1,6 kg", category: "limpeza", brand: "OMO" },
  { name: "Sabão líquido Lavagem Perfeita 900 ml", category: "limpeza", brand: "OMO" },
  { name: "Sabão líquido Puro Cuidado 900 ml", category: "limpeza", brand: "OMO" },
  { name: "Sabão líquido Sanitiza e Higieniza 900 ml", category: "limpeza", brand: "OMO" },
  { name: "Tira-manchas em pó 400 g", category: "limpeza", brand: "OMO" },
  { name: "Tira-manchas líquido 500 ml", category: "limpeza", brand: "OMO" },
  { name: "Refil de sabão líquido 700 ml", category: "limpeza", brand: "OMO" },
  { name: "Detergente neutro 500 ml", category: "limpeza", brand: "Ypê" },
  { name: "Detergente clear 500 ml", category: "limpeza", brand: "Ypê" },
  { name: "Água sanitária 1 L", category: "limpeza", brand: "Ypê" },
  { name: "Desinfetante 1 L", category: "limpeza", brand: "Ypê" },
  { name: "Amaciante concentrado 1 L", category: "limpeza", brand: "Ypê" },
  { name: "Limpador multiuso 500 ml", category: "limpeza", brand: "Ypê" },
  { name: "Refrigerante Original 2 L", category: "bebidas", brand: "Coca-Cola" },
  { name: "Refrigerante Zero 2 L", category: "bebidas", brand: "Coca-Cola" },
  { name: "Refrigerante Original lata 350 ml", category: "bebidas", brand: "Coca-Cola" },
  { name: "Refrigerante Zero lata 350 ml", category: "bebidas", brand: "Coca-Cola" },
  { name: "Achocolatado em pó 370 g", category: "mercearia", brand: "Nescau" },
  { name: "Achocolatado pronto 180 ml", category: "bebidas", brand: "Nescau" },
];

const alcoholicCategories = [
  {
    name: "Whisky / Whiskey",
    products: ["Scotch Whisky", "Bourbon", "Tennessee Whiskey", "Irish Whiskey", "Japanese Whisky", "Canadian Whisky", "Single Malt", "Blended Whisky", "Blended Malt", "Rye Whiskey", "Wheat Whiskey", "Corn Whiskey"],
    brands: ["Johnnie Walker", "Jack Daniel's", "Chivas Regal", "Jameson", "Ballantine's", "The Macallan", "Glenfiddich", "Maker's Mark", "Jim Beam", "Wild Turkey", "Crown Royal"],
  },
  {
    name: "Gin",
    products: ["London Dry Gin", "Dry Gin", "Old Tom Gin", "Plymouth Gin", "Genever", "Navy Strength Gin", "Contemporary Gin", "Sloe Gin", "Pink Gin", "Barrel Aged Gin", "Flavored Gin"],
    brands: ["Tanqueray", "Beefeater", "Bombay Sapphire", "Gordon's", "Hendrick's", "Roku", "Aviation", "Monkey 47"],
  },
  {
    name: "Vodka",
    products: ["Vodka tradicional", "Vodka Premium", "Vodka Ultra Premium", "Vodka saborizada", "Vodka de trigo", "Vodka de centeio", "Vodka de batata", "Vodka de milho", "Vodka de uva"],
    brands: ["Absolut", "Smirnoff", "Grey Goose", "Belvedere", "Cîroc", "Ketel One", "Tito's"],
  },
  {
    name: "Cachaça",
    products: ["Cachaça branca", "Cachaça prata", "Cachaça ouro", "Cachaça envelhecida", "Cachaça premium", "Cachaça extra premium", "Cachaça artesanal", "Cachaça industrial", "Cachaça armazenada", "Cachaça de alambique"],
    brands: ["Cachaça 51", "Ypióca", "Velho Barreiro", "Leblon", "Sagatiba", "Seleta", "Weber Haus"],
  },
  {
    name: "Rum",
    products: ["Rum branco", "Rum dourado", "Rum escuro", "Rum envelhecido", "Rum agrícola (Rhum Agricole)", "Rum jamaicano", "Rum aromatizado", "Spiced Rum", "Overproof Rum", "Navy Rum"],
    brands: ["Bacardi", "Havana Club", "Captain Morgan", "Mount Gay", "Appleton Estate", "Zacapa", "Diplomático"],
  },
  {
    name: "Tequila",
    products: ["Tequila Blanco", "Tequila Silver", "Tequila Joven", "Tequila Gold", "Tequila Reposado", "Tequila Añejo", "Tequila Extra Añejo", "Tequila Cristalino"],
    brands: ["José Cuervo", "Patrón", "Don Julio", "Espolòn", "Herradura", "Olmeca Altos"],
  },
  {
    name: "Mezcal",
    products: ["Mezcal Blanco", "Mezcal Joven", "Mezcal Reposado", "Mezcal Añejo", "Mezcal Artesanal", "Mezcal Ancestral"],
    brands: ["400 Conejos", "Del Maguey", "Montelobos", "Ilegal", "Los Siete Misterios"],
  },
  {
    name: "Conhaque e Brandy",
    products: ["Cognac", "Armagnac", "Brandy", "Brandy espanhol", "Brandy de Jerez", "Brandy de frutas", "Pisco", "Calvados", "Grappa", "Marc"],
    brands: ["Hennessy", "Rémy Martin", "Martell", "Courvoisier", "Torres", "Fundador", "Pisco Capel", "Pisco Mistral"],
  },
  {
    name: "Saquê",
    products: ["Junmai", "Junmai Ginjo", "Junmai Daiginjo", "Ginjo", "Daiginjo", "Honjozo", "Futsushu", "Nigori", "Genshu", "Koshu"],
    brands: ["Gekkeikan", "Hakutsuru", "Dassai", "Sho Chiku Bai", "Ozeki"],
  },
  {
    name: "Soju",
    products: ["Soju tradicional", "Soju destilado", "Soju diluído", "Soju saborizado", "Soju de frutas", "Soju premium"],
    brands: ["Jinro", "Chamisul", "Good Day", "Chum Churum", "Tokki"],
  },
  {
    name: "Cervejas",
    products: ["Pilsen", "Lager", "Premium Lager", "American Lager", "Helles", "Dunkel", "Pilsner", "IPA", "Double IPA", "Triple IPA", "Session IPA", "APA", "Pale Ale", "Blonde Ale", "Amber Ale", "Red Ale", "Brown Ale", "Belgian Ale", "Belgian Tripel", "Belgian Dubbel", "Belgian Quadrupel", "Weissbier", "Witbier", "Hefeweizen", "Dunkelweizen", "Stout", "Imperial Stout", "Dry Stout", "Milk Stout", "Oatmeal Stout", "Porter", "Baltic Porter", "Bock", "Doppelbock", "Eisbock", "Märzen", "Rauchbier", "Sour Beer", "Gose", "Lambic", "Gueuze", "Fruit Beer", "Barleywine", "Kölsch", "Altbier", "Cerveja sem álcool"],
    brands: ["Heineken", "Budweiser", "Corona", "Stella Artois", "Guinness", "Brahma", "Skol", "Antarctica", "Original", "Spaten", "Eisenbahn", "Colorado", "Bohemia"],
  },
  {
    name: "Vinhos",
    products: ["Vinho tinto", "Vinho branco", "Vinho rosé", "Vinho laranja", "Vinho verde", "Vinho seco", "Vinho suave", "Vinho demi-sec", "Vinho meio seco", "Vinho de sobremesa", "Vinho fortificado", "Vinho licoroso", "Vinho de colheita tardia", "Vinho orgânico", "Vinho biodinâmico", "Vinho natural"],
    brands: ["Concha y Toro", "Casillero del Diablo", "Santa Helena", "Miolo", "Salton", "Aurora", "Gato Negro", "Cono Sur"],
  },
  {
    name: "Espumantes",
    products: ["Champagne", "Prosecco", "Cava", "Crémant", "Asti", "Lambrusco", "Espumante Brut", "Extra Brut", "Brut Nature", "Extra Dry", "Demi-Sec", "Moscatel", "Espumante Rosé"],
    brands: ["Moët & Chandon", "Veuve Clicquot", "Chandon", "Freixenet", "Mionetto", "Casa Perini", "Salton"],
  },
  {
    name: "Licores",
    products: ["Licor de café", "Licor de chocolate", "Licor de creme", "Licor de frutas", "Licor de laranja", "Licor de amêndoas", "Licor de ervas", "Licor de canela", "Licor de menta", "Licor de anis", "Licor de coco", "Licor de baunilha", "Licor de pêssego", "Licor de maçã", "Licor de cereja", "Licor de mel", "Licor de avelã", "Licor de banana", "Licor de maracujá", "Licor de cassis"],
    brands: ["Baileys", "Cointreau", "Grand Marnier", "Jägermeister", "Amarula", "Kahlúa", "Disaronno", "Frangelico", "Drambuie", "Sambuca"],
  },
  {
    name: "Aperitivos",
    products: ["Aperol", "Campari", "Cynar", "Fernet", "Select", "Suze", "Lillet", "Pimm's", "Amer Picon", "Pastis", "Absinto", "Amaro"],
  },
  {
    name: "Vermutes",
    products: ["Vermute Rosso", "Vermute Bianco", "Vermute Dry", "Vermute Extra Dry", "Vermute Rosé", "Vermute doce", "Vermute aromatizado"],
    brands: ["Martini", "Cinzano", "Carpano", "Noilly Prat", "Dolin"],
  },
  {
    name: "Sidras",
    products: ["Sidra tradicional", "Sidra seca", "Sidra doce", "Sidra brut", "Sidra rosé", "Sidra de maçã", "Sidra de pera (Perry)", "Sidra artesanal", "Sidra gaseificada"],
    brands: ["Strongbow", "Somersby", "Magners", "Cereser"],
  },
  {
    name: "Hidromel",
    products: ["Hidromel tradicional", "Hidromel seco", "Hidromel doce", "Hidromel espumante", "Hidromel de frutas", "Melomel", "Metheglin", "Cyser", "Bochet"],
  },
  {
    name: "Bebidas fermentadas tradicionais",
    products: ["Makgeolli", "Umeshu", "Huangjiu", "Vinho de arroz chinês", "Vinho de palma", "Pulque", "Chicha", "Kvass alcoólico", "Tuba"],
    brands: ["Seoul Jangsoo", "Kooksoondang"],
  },
  {
    name: "Bebidas alcoólicas prontas (RTD)",
    products: ["Hard Seltzer", "Hard Lemonade", "Hard Tea", "Hard Soda", "Ice", "Bebidas mistas gaseificadas", "Coquetéis prontos", "Drinks enlatados", "Vodka Ice", "Gin Tônica pronta", "Moscow Mule pronto", "Margarita pronta", "Spritz pronto", "Sangria pronta"],
    brands: ["Smirnoff Ice", "Mike's Hard Lemonade", "White Claw", "Truly", "Bacardi Breezer", "Skol Beats", "Beats Senses", "Jack Daniel's & Cola"],
  },
  {
    name: "Coquetéis e drinks clássicos",
    products: ["Caipirinha", "Caipiroska", "Mojito", "Margarita", "Dry Martini", "Negroni", "Old Fashioned", "Manhattan", "Cosmopolitan", "Moscow Mule", "Gin Tônica", "Aperol Spritz", "Campari Spritz", "Daiquiri", "Piña Colada", "Sex on the Beach", "Bloody Mary", "Espresso Martini", "Whiskey Sour", "Amaretto Sour", "Long Island Iced Tea", "Mai Tai", "Cuba Libre", "Tequila Sunrise", "Tom Collins", "French 75", "Bellini", "Mimosa", "Kir Royale", "Sidecar", "Boulevardier", "Sazerac", "Paloma", "Clover Club", "Penicillin", "Dark 'n' Stormy"],
  },
];

const alcoholicCatalogExtensions = {
  "Whisky / Whiskey": {
    products: ["Blended Scotch Whisky", "Single Malt Scotch Whisky", "Blended Malt Scotch", "Single Grain Whisky", "Blended Grain Whisky", "Cask Strength Whisky", "Peated Whisky", "Unpeated Whisky"],
    brands: ["Old Parr", "Buchanan's", "White Horse", "Dewar's", "Grant's", "Famous Grouse", "Passport Scotch", "Teacher's Highland Cream", "Black & White", "J&B Rare", "William Lawson's", "Bell's Original", "The Glenlivet", "Glenmorangie", "The Dalmore", "Aberlour", "Ardbeg", "Laphroaig", "Lagavulin", "Talisker", "Highland Park", "Balvenie", "Oban", "The Singleton", "Bowmore", "Glen Grant", "Springbank", "Auchentoshan", "Bruichladdich", "Glenfarclas", "Monkey Shoulder", "Compass Box", "Naked Malt", "Big Peat", "Scallywag", "Russell's Reserve", "Woodford Reserve", "Buffalo Trace", "Eagle Rare", "Four Roses", "Knob Creek", "Basil Hayden's", "Elijah Craig", "Evan Williams", "Bulleit Bourbon", "Old Forester", "Blanton's", "Pappy Van Winkle", "George Dickel", "Uncle Nearest", "Bushmills", "Redbreast", "Green Spot", "Yellow Spot", "Teeling", "Tullamore D.E.W.", "Powers", "Writers' Tears", "The Sexton", "Hibiki", "Yamazaki", "Hakushu", "Nikka", "Yoichi", "Miyagikyo", "Suntory Toki", "Chita", "Mars Whisky", "Canadian Club", "Forty Creek", "Lot No. 40", "Alberta Premium", "Black Velvet", "Rittenhouse Rye", "Sazerac Rye", "WhistlePig", "Michter's Rye", "High West Rye"],
  },
  Gin: {
    brands: ["Bombay Dry", "Broker's", "Sipsmith", "Bulldog", "Gin Mare", "The Botanist", "Nordés", "Malfy", "Seagers", "Rocks", "Arapuru", "Amazzoni", "Yvy", "Vitória Régia", "At Five", "BeG", "Virga", "Pina Colada Gin"],
  },
  Vodka: {
    brands: ["Skyy", "Finlandia", "Russian Standard", "Stoli", "Wyborowa", "Svedka", "Eristoff", "Chopin", "Luksusowa", "Orloff", "Natasha", "Askov", "Balalaika"],
  },
  Cachaça: {
    brands: ["Pitú", "Ypióca Prata", "Ypióca Ouro", "Seagers", "Germana", "Novo Fogo", "Vale Verde", "Magnífica", "Anísio Santiago (Havana)", "Companheira", "Princesa Isabel", "Boazinha", "Claudionor", "Espírito de Minas", "Canarinha", "Famosinha", "Mato Dentro"],
  },
  Rum: {
    brands: ["Plantation", "Don Q", "Flor de Caña", "Brugal", "El Dorado", "Matusalem", "Myers's", "Gosling's", "Kraken", "Sailor Jerry"],
  },
  Tequila: {
    brands: ["El Jimador", "1800", "Casamigos", "Clase Azul", "Gran Patrón"],
  },
  Mezcal: {
    brands: ["Unión", "Bruxo", "Alipús", "Gracias a Dios", "Bozal", "Vago", "Mezcal Amarás", "Koch", "Pierde Almas"],
  },
  "Conhaque e Brandy": {
    brands: ["Camus", "Hine", "Frapin", "Louis XIII", "Soberano", "Carlos I", "Osborne", "St-Rémy", "Metaxa", "Christian Brothers"],
  },
  Saquê: {
    brands: ["Kubota", "Hakkaisan", "Kikusui", "Choya", "Takara", "Tozai", "Tyku", "Momokawa"],
  },
  Soju: {
    brands: ["Saero", "C1", "Hallasan", "Andong Soju", "Soonhari"],
  },
  Cervejas: {
    brands: ["Amstel", "Beck's", "Carlsberg", "Tiger", "Asahi", "Kirin", "Sapporo", "Peroni", "Birra Moretti", "Itaipava", "Petra", "Serramalte", "Devassa", "Crystal", "Kaiser", "Lagunitas", "Goose Island", "BrewDog", "Sierra Nevada", "Dogfish Head", "Wäls", "Hocus Pocus", "Dádiva", "Everbrew", "Madalena", "Murphy's", "Fuller's", "Samuel Smith", "Founders", "Baden Baden", "Roleta Russa", "Paulaner", "Erdinger", "Weihenstephaner", "Franziskaner", "Hofbräu", "Schneider Weisse", "Blue Moon", "Hoegaarden"],
  },
  Vinhos: {
    brands: ["Don Melchor", "Santa Rita", "Santa Carolina", "Montes", "Ventisquero", "Catena Zapata", "DV Catena", "El Enemigo", "Luigi Bosca", "Trapiche", "Norton", "Zuccardi", "Terrazas de los Andes", "Angelica Zapata", "Salentein", "Rutini", "Alamos", "Château Margaux", "Château Lafite Rothschild", "Château Latour", "Antinori", "Masi", "Frescobaldi", "Torres", "Marqués de Riscal", "Campo Viejo", "Ramón Bilbao", "Vega Sicilia", "Penfolds", "Jacob's Creek", "Yellow Tail", "Robert Mondavi", "Kendall-Jackson", "Barefoot", "Gallo", "Casa Valduga", "Garibaldi", "Pizzato", "Lidio Carraro", "Don Guerino", "Luiz Argenta", "Cave Geisse", "Amitié"],
  },
  Espumantes: {
    brands: ["Dom Pérignon", "Krug", "Ruinart", "Laurent-Perrier", "Bollinger", "Taittinger", "Perrier-Jouët", "Louis Roederer", "Pol Roger", "Pommery", "Mumm", "Nicolas Feuillatte", "La Marca", "Martini", "Zonin", "Bottega", "Codorníu", "Segura Viudas", "Garibaldi", "Casa Valduga", "Cave Geisse"],
    products: ["Blanc de Blancs", "Blanc de Noirs"],
  },
  Licores: {
    brands: ["Tia Maria", "Sheridan's", "Patrón XO Café", "Carolans", "Mozart", "RumChata", "Combier", "Bols", "De Kuyper", "Lazzaroni Amaretto", "Fernet-Branca", "Chartreuse", "Benedictine", "Galliano", "Strega", "Chambord", "Midori", "Hpnotiq", "Passoã", "Archers", "Malibu", "Villa Massa Limoncello", "Luxardo", "Pernod", "Ricard"],
  },
  Aperitivos: {
    brands: ["Fernet-Branca", "Ramazzotti", "Averna", "Montenegro", "Nonino", "Martini Bitter", "Luxardo Bitter", "Carpano Bitter", "Amaro Lucano", "Amaro del Capo", "Amaro Braulio"],
  },
  Vermutes: {
    brands: ["Martini Rosso", "Cinzano Rosso", "Carpano Classico", "Cocchi Vermouth di Torino", "Punt e Mes", "Dolin Rouge", "Noilly Prat Rouge", "Martini Bianco", "Cinzano Bianco", "Dolin Blanc", "Cocchi Americano", "Martini Extra Dry", "Noilly Prat Original Dry", "Dolin Dry", "Cinzano Extra Dry", "Carpano Dry", "Mancino", "Antica Formula", "La Quintinye", "Lustau Vermut"],
  },
  Sidras: {
    brands: ["Bulmers", "Rekorderlig", "Kopparberg", "Woodchuck", "Angry Orchard", "Aspall", "Saint Bier", "Bodebrown"],
  },
  Hidromel: {
    brands: ["Dansk Mjød", "Lindisfarne Mead", "Bunratty Mead", "Chaucer's Mead", "Moonlight Meadery", "B. Nektar", "Superstition Meadery", "Mel de Minas", "Hidromel Valkiria"],
  },
  "Bebidas fermentadas tradicionais": {
    brands: ["Kooksoondang", "Shaoxing", "Guyue Longshan", "Kuaijishan", "Choya", "Takara", "Nakata"],
  },
  "Bebidas alcoólicas prontas (RTD)": {
    brands: ["Beats", "Four Loko", "Garage", "Flying Fish", "High Noon", "Cutwater", "On The Rocks", "Tip Top", "Gordon's", "Tanqueray", "Bombay Sapphire"],
    products: ["Jack Daniel's & Coca-Cola", "Bacardi Mojito", "Bacardi Cuba Libre", "Gordon's Gin & Tonic", "Tanqueray Gin & Tonic", "Bombay Sapphire Gin & Tonic", "Cutwater", "On The Rocks", "Tip Top"],
  },
  "Coquetéis e drinks clássicos": {
    products: ["Rabo de Galo", "Batida de coco", "Batida de maracujá", "Jorge Amado", "White Russian", "Black Russian", "Gin Fizz", "Aviation", "Singapore Sling", "Mint Julep", "Rob Roy", "Mezcal Mule", "Oaxaca Old Fashioned", "Zombie", "Irish Coffee", "Alexander", "Grasshopper"],
  },
};

const alcoholicBrandProducts = {
  "Johnnie Walker": ["Red Label", "Black Label", "Double Black", "Gold Label Reserve", "Blue Label", "Green Label"],
  "Chivas Regal": ["12 anos", "18 anos", "25 anos"],
  "Ballantine's": ["Finest", "12 anos", "17 anos"],
  "Old Parr": ["12 anos", "18 anos"],
  "Buchanan's": ["Deluxe 12 anos", "Master"],
  "Dewar's": ["White Label", "12 anos"],
  "Grant's": ["Triple Wood"],
  "Jim Beam": ["White", "Black", "Double Oak"],
  "Maker's Mark": ["Original", "46"],
  "Wild Turkey": ["81", "101"],
  "Jack Daniel's": ["Old No. 7", "Gentleman Jack", "Single Barrel", "Bonded", "Sinatra Select"],
  "George Dickel": ["No. 8", "No. 12"],
  Jameson: ["Original", "Black Barrel", "Caskmates"],
  Bushmills: ["Original", "Black Bush"],
  "Redbreast": ["12 anos"],
  "José Cuervo": ["Tradicional Silver", "Tradicional Reposado"],
  "Patrón": ["Silver", "Reposado", "Añejo"],
  "Don Julio": ["Blanco", "Reposado", "Añejo", "1942"],
  "Espolòn": ["Blanco", "Reposado"],
  Herradura: ["Silver", "Reposado", "Añejo"],
  "1800": ["Blanco", "Reposado", "Añejo"],
  Casamigos: ["Blanco", "Reposado"],
  "Bacardi": ["Carta Blanca", "Carta Oro", "8", "Spiced"],
  "Havana Club": ["3 Años", "Especial", "7 Años"],
};

for (const group of alcoholicCategories) {
  const extension = alcoholicCatalogExtensions[group.name] || {};
  const variants = [...new Set([...group.products, ...(extension.products || [])])];
  const brands = [...new Set([...(group.brands || []), ...(extension.brands || [])])];
  for (const variant of variants) {
    const alcoholFreeBeer = normalizeText(variant) === "cerveja sem alcool";
    productCatalog.push({
      name: `${group.name} — ${variant}`,
      category: "bebidas",
      group: group.name,
      variant,
      ageRestricted: !alcoholFreeBeer,
    });
  }
  for (const brand of brands) {
    const options = alcoholicBrandProducts[brand];
    if (options) {
      for (const option of options) {
        productCatalog.push({
          name: option,
          category: "bebidas",
          group: group.name,
          brand,
          variant: option,
          ageRestricted: true,
        });
      }
    } else {
      productCatalog.push({
        name: brand,
        category: "bebidas",
        group: group.name,
        variant: brand,
        ageRestricted: true,
      });
    }
  }
}

const alcoholPattern = /(^|[^a-z0-9])(cerveja|chopp|chope|vinho|vodka|vodca|cachaca|whisky|whiskey|bourbon|gin|tequila|rum|licor|espumante|champanhe|champagne|sidra|mezcal|conhaque|cognac|armagnac|brandy|pisco|calvados|grappa|saque|soju|hidromel|aperitivo|vermut|aperol|campari|makgeolli|umeshu|huangjiu|pulque|chicha|kvass|tuba|bebida alcoolica|bebidas alcoolicas|destilado|destilados)(?=$|[^a-z0-9])/;

const priceReferenceRules = [
  { pattern: /jack daniel.s.*coca[- ]cola|bacardi mojito|bacardi cuba libre|gordon.s gin.*tonic|tanqueray gin.*tonic|bombay sapphire gin.*tonic|smirnoff ice|skol beats|hard seltzer/, price: 14, specific: true },
  { pattern: /johnnie walker blue label|chivas regal 25|dom perignon|louis xiii|pappy van winkle|chateau margaux|chateau lafite|chateau latour/, price: 1200, specific: true },
  { pattern: /johnnie walker gold label|johnnie walker green label|johnnie walker double black|chivas regal 18|ballantines 17|old parr 18|hibiki|yamazaki|macallan|grey goose|don julio 1942|clase azul|gran patron|zacapa 23|diplomatico reserva|hennessy|remy martin|veuve clicquot|moet|krug|ruinart|laurent perrier|bollinger|perrier jouet|louis roederer|vega sicilia|penfolds/, price: 420, specific: true },
  { pattern: /johnnie walker black label|chivas regal 12|ballantines 12|old parr 12|buchanans|dewars 12|maker.s mark|wild turkey 101|woodford reserve|glenfiddich|hendrick.s|monkey 47|tanqueray|bombay sapphire|belvedere|weber haus|ron zacapa|diplomatico|appleton estate|don julio|patron|herradura|casamigos|del maguey|montelobos|400 conejos|courvoisier|martell|jagermeister|chartreuse|baileys|grand marnier|chandon|freixenet|cave geisse/, price: 190, specific: true },
  { pattern: /johnnie walker red label|ballantines finest|jim beam|jack daniel.s|jameson/, price: 145, specific: true },
  { pattern: /heineken|stella artois|corona|guinness|spaten|budweiser|skol|brahma|antartica|original|eisenbahn|bohemia|amstel|peroni|lager|pilsen|ipa|ale|stout|porter|cerveja/, price: 9, specific: true },
  { pattern: /whisky|whiskey|bourbon|single malt|scotch|blended malt/, price: 160 },
  { pattern: /gin|genever/, price: 95 },
  { pattern: /vodka|vodca/, price: 58 },
  { pattern: /cachaca/, price: 42 },
  { pattern: /rum|rhum/, price: 105 },
  { pattern: /tequila/, price: 145 },
  { pattern: /mezcal/, price: 185 },
  { pattern: /cognac|conhaque|armagnac|brandy|pisco|calvados|grappa/, price: 230 },
  { pattern: /saque|sake/, price: 72 },
  { pattern: /soju/, price: 32 },
  { pattern: /champagne|espumante|prosecco|cava|cremant/, price: 85 },
  { pattern: /vinho|concha y toro|casillero|miolo|salton|aurora|gato negro/, price: 48 },
  { pattern: /licor|amaro|aperol|campari|vermut|vermouth/, price: 68 },
  { pattern: /hidromel|mead/, price: 65 },
  { pattern: /makgeolli|umeshu|huangjiu|pulque|chicha|kvass|tuba/, price: 38 },
  { pattern: /drink|coquetel|caipirinha|mojito|margarita|martini|negroni|spritz|daiquiri|sangria|bloody mary|pina colada|moscow mule/, price: 32 },
  { pattern: /arroz integral/, price: 13 },
  { pattern: /arroz/, price: 33 },
  { pattern: /feijao|lentilha|grao de bico/, price: 10 },
  { pattern: /cafe/, price: 29 },
  { pattern: /acucar/, price: 20 },
  { pattern: /azeite/, price: 38 },
  { pattern: /oleo/, price: 9 },
  { pattern: /macarrao|massa de pastel/, price: 6 },
  { pattern: /farinha|tapioca/, price: 8 },
  { pattern: /sal/, price: 4 },
  { pattern: /granola|cereal|aveia/, price: 16 },
  { pattern: /biscoito|pipoca/, price: 8 },
  { pattern: /leite vegetal/, price: 10 },
  { pattern: /leite/, price: 7 },
  { pattern: /queijo|requeijao/, price: 22 },
  { pattern: /iogurte|creme de leite|leite condensado/, price: 8 },
  { pattern: /manteiga/, price: 16 },
  { pattern: /presunto/, price: 14 },
  { pattern: /ovos/, price: 15 },
  { pattern: /carne bovina|carne moida/, price: 38 },
  { pattern: /frango/, price: 22 },
  { pattern: /peixe|atum|sardinha/, price: 18 },
  { pattern: /camarao/, price: 45 },
  { pattern: /bacon|calabresa/, price: 20 },
  { pattern: /banana|laranja|limao|maca|mamao|manga|tomate|batata|cenoura|cebola|pepino|uva|abacate|abacaxi|morango|couve|alface|brocolis|alho|ervilha/, price: 9 },
  { pattern: /agua sanitaria/, price: 6 },
  { pattern: /\bagua\b/, price: 4 },
  { pattern: /refrigerante/, price: 11 },
  { pattern: /suco|agua de coco|isotonico/, price: 9 },
  { pattern: /energetico|cha/, price: 10 },
  { pattern: /omo|sabao em po|sabao liquido|tira-manchas/, price: 22 },
  { pattern: /detergente/, price: 4 },
  { pattern: /desinfetante|amaciante|limpador/, price: 13 },
  { pattern: /papel higienico|saco de lixo/, price: 18 },
  { pattern: /shampoo|sabonete|esponja/, price: 10 },
  { pattern: /vassoura/, price: 24 },
];

const priceGroupReferences = {
  "Whisky / Whiskey": 160,
  Gin: 95,
  Vodka: 58,
  Cachaça: 42,
  Rum: 105,
  Tequila: 145,
  Mezcal: 185,
  "Conhaque e Brandy": 230,
  Saquê: 72,
  Soju: 32,
  Cervejas: 9,
  Vinhos: 48,
  Espumantes: 85,
  Licores: 68,
  Aperitivos: 60,
  Vermutes: 55,
  Sidras: 13,
  Hidromel: 65,
  "Bebidas fermentadas tradicionais": 38,
  "Bebidas alcoólicas prontas (RTD)": 14,
  "Coquetéis e drinks clássicos": 32,
};

const form = document.querySelector("#add-form");
const nameInput = document.querySelector("#item-name");
const quantityInput = document.querySelector("#item-quantity");
const quantityDecreaseButton = document.querySelector("#quantity-decrease");
const quantityIncreaseButton = document.querySelector("#quantity-increase");
const categoryInput = document.querySelector("#item-category");
const suggestionsElement = document.querySelector("#product-suggestions");
const voiceButton = document.querySelector("#voice-button");
const voiceStatus = document.querySelector("#voice-status");
const searchInput = document.querySelector("#search-items");
const categoryFilter = document.querySelector("#category-filter");
const listElement = document.querySelector("#items-list");
const emptyState = document.querySelector("#empty-state");
const emptyTitle = document.querySelector("#empty-title");
const emptyDescription = document.querySelector("#empty-description");
const ageNotice = document.querySelector("#age-notice");
const ageDialog = document.querySelector("#age-dialog");
const ageConfirmButton = document.querySelector("#age-confirm");
const ageCancelButton = document.querySelector("#age-cancel");
const remainingCount = document.querySelector("#remaining-count");
const progressLabel = document.querySelector("#progress-label");
const progressBar = document.querySelector("#progress-bar");
const progressFill = document.querySelector("#progress-fill");
const clearDoneButton = document.querySelector("#clear-done");
const clearAllButton = document.querySelector("#clear-all");
const clearListDialog = document.querySelector("#clear-list-dialog");
const clearListCancelButton = document.querySelector("#cancel-clear-list");
const clearListConfirmButton = document.querySelector("#confirm-clear-list");
const undoClearNotice = document.querySelector("#undo-clear-notice");
const undoClearButton = document.querySelector("#undo-clear");
const warning = document.querySelector("#storage-warning");
const filterButtons = [...document.querySelectorAll(".filter-button")];
const viewTabs = [...document.querySelectorAll(".view-tab")];
const listPanel = document.querySelector("#list-panel");
const cartPanel = document.querySelector("#cart-panel");
const listTabCount = document.querySelector("#list-tab-count");
const cartTabCount = document.querySelector("#cart-tab-count");
const cartItemsElement = document.querySelector("#cart-items");
const cartEmptyState = document.querySelector("#cart-empty-state");
const cartSummaryCount = document.querySelector("#cart-summary-count");
const cartTotal = document.querySelector("#cart-total");
const cartMissingPrices = document.querySelector("#cart-missing-prices");

let items = loadItems();
let activeFilter = "all";
let suggestions = [];
let activeSuggestionIndex = -1;
let pendingAlcoholItem = null;
let clearedItemsForUndo = null;
let selectedCatalogSuggestion = null;

function normalizeText(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-BR");
}

function formatCurrency(value) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

function getReferenceUnitPrice(item) {
  const normalizedName = normalizeText(item.name);
  const match = priceReferenceRules.find((rule) => rule.pattern.test(normalizedName));
  if (match?.specific) return match.price;
  if (item.priceGroup && Object.hasOwn(priceGroupReferences, item.priceGroup)) {
    return priceGroupReferences[item.priceGroup];
  }
  return match?.price ?? null;
}

function getUnitPrice(item) {
  if (Object.hasOwn(item, "unitPrice")) {
    return Number.isFinite(item.unitPrice) && item.unitPrice >= 0
      ? item.unitPrice
      : null;
  }
  return getReferenceUnitPrice(item);
}

function findCatalogProduct(name) {
  const normalizedName = normalizeText(name);
  return productCatalog.find((product) => {
    const productNames = [
      product.brand ? `${product.brand} ${product.name}` : product.name,
      product.brand,
    ].filter(Boolean);
    return productNames.some((productName) => normalizeText(productName) === normalizedName);
  });
}

function productMatchesQuery(product, query) {
  const searchTerms = [
    product.brand,
    product.brand && `${product.brand} ${product.name}`,
    product.name,
    product.variant,
    categories[product.category].label,
    ...categorySearchAliases[product.category],
  ].filter(Boolean);

  return searchTerms.some((term) => {
    const normalizedTerm = normalizeText(term);
    const compactQuery = query.replace(/[^a-z0-9]/g, "");
    if ((query.includes(" ") || /[^a-z0-9]/.test(query)) &&
      (normalizedTerm.includes(query) ||
        (compactQuery && normalizedTerm.replace(/[^a-z0-9]/g, "").includes(compactQuery)))) return true;
    return normalizedTerm.split(/[^a-z0-9]+/).some((word) => word.startsWith(query));
  });
}

function isAlcoholic(name) {
  const normalizedName = normalizeText(name);
  if (/(^|[^a-z0-9])cerveja sem alcool(?=$|[^a-z0-9])/.test(normalizedName)) return false;
  if (alcoholPattern.test(normalizedName)) return true;
  return productCatalog.some((product) => {
    if (!product.ageRestricted) return false;
    const knownNames = [
      product.name,
      product.variant,
      product.brand,
      product.brand && `${product.brand} ${product.name}`,
    ].filter(Boolean);
    return knownNames.some((knownName) => normalizeText(knownName) === normalizedName);
  });
}

function loadItems() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) throw new TypeError("Formato de lista inválido.");
    return parsed.filter((item) =>
      item &&
      typeof item.id === "string" &&
      typeof item.name === "string" &&
      typeof item.done === "boolean" &&
      Number.isInteger(item.quantity) &&
      item.quantity > 0 &&
      Object.hasOwn(categories, item.category)
    );
  } catch (error) {
    warning.hidden = false;
    warning.textContent = "Não foi possível carregar sua lista salva. Ela ficará disponível apenas nesta sessão.";
    console.error("Falha ao carregar a lista de compras:", error);
    return [];
  }
}

function saveItems() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    warning.hidden = true;
  } catch (error) {
    warning.hidden = false;
    warning.textContent = "Não foi possível salvar. Verifique o espaço disponível no navegador.";
    console.error("Falha ao salvar a lista de compras:", error);
  }
}

function createIcon(path) {
  const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  icon.setAttribute("viewBox", "0 0 24 24");
  icon.setAttribute("fill", "none");
  icon.setAttribute("aria-hidden", "true");
  const shape = document.createElementNS("http://www.w3.org/2000/svg", "path");
  shape.setAttribute("d", path);
  shape.setAttribute("stroke", "currentColor");
  shape.setAttribute("stroke-width", "1.8");
  shape.setAttribute("stroke-linecap", "round");
  shape.setAttribute("stroke-linejoin", "round");
  icon.append(shape);
  return icon;
}

function updateSuggestionSelection() {
  const options = [...suggestionsElement.querySelectorAll('[role="option"]')];
  options.forEach((option, index) => {
    const active = index === activeSuggestionIndex;
    option.setAttribute("aria-selected", String(active));
    if (active) nameInput.setAttribute("aria-activedescendant", option.id);
  });
  if (activeSuggestionIndex < 0) nameInput.removeAttribute("aria-activedescendant");
}

function closeSuggestions() {
  suggestionsElement.hidden = true;
  nameInput.setAttribute("aria-expanded", "false");
  nameInput.removeAttribute("aria-activedescendant");
  activeSuggestionIndex = -1;
}

function selectSuggestion(product) {
  selectedCatalogSuggestion = product;
  nameInput.value = product.brand ? `${product.brand} ${product.name}` : product.name;
  categoryInput.value = product.category;
  closeSuggestions();
  render();
  nameInput.focus();
}

function renderSuggestions() {
  const query = normalizeText(nameInput.value.trim());
  activeSuggestionIndex = -1;
  const seenSuggestionNames = new Set();
  suggestions = query
    ? productCatalog.filter((product) => {
      if (!productMatchesQuery(product, query)) return false;
      const suggestionName = product.brand ? `${product.brand} ${product.name}` : product.name;
      const normalizedName = normalizeText(suggestionName);
      if (seenSuggestionNames.has(normalizedName)) return false;
      seenSuggestionNames.add(normalizedName);
      return true;
    })
    : [];
  suggestionsElement.replaceChildren();

  if (suggestions.length === 0) {
    closeSuggestions();
    return;
  }

  suggestions.forEach((product, index) => {
    const option = document.createElement("button");
    option.className = "suggestion-option";
    option.id = `product-suggestion-${index}`;
    option.type = "button";
    option.setAttribute("role", "option");
    option.setAttribute("aria-selected", "false");
    const productName = document.createElement("span");
    productName.className = "suggestion-name";
    productName.textContent = product.brand ? `${product.brand} ${product.name}` : product.name;
    const productCategory = document.createElement("span");
    productCategory.className = "suggestion-category";
    productCategory.textContent = product.group
      ? `${categories[product.category].label} · ${product.group}`
      : categories[product.category].label;
    option.append(productName, productCategory);
    option.addEventListener("pointerdown", (event) => event.preventDefault());
    option.addEventListener("click", () => selectSuggestion(product));
    suggestionsElement.append(option);
  });

  suggestionsElement.hidden = false;
  nameInput.setAttribute("aria-expanded", "true");
}

function setVoiceStatus(message) {
  voiceStatus.textContent = message;
  voiceStatus.hidden = false;
}

function adjustQuantity(step) {
  const current = Number(quantityInput.value);
  const quantity = Number.isInteger(current) ? current : 1;
  quantityInput.value = String(Math.min(99, Math.max(1, quantity + step)));
}

function addShoppingItem(item) {
  items.unshift({
    id: crypto.randomUUID(),
    ...item,
    done: false,
  });
  closeSuggestions();
  selectedCatalogSuggestion = null;
  saveItems();
  form.reset();
  quantityInput.value = "1";
  render();
  renderSuggestions();
  nameInput.focus();
}

quantityDecreaseButton.addEventListener("click", () => adjustQuantity(-1));
quantityIncreaseButton.addEventListener("click", () => adjustQuantity(1));

function startVoiceInput() {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) {
    setVoiceStatus("A busca por voz não está disponível neste navegador. Digite o produto para ver sugestões.");
    return;
  }

  const recognition = new Recognition();
  recognition.lang = "pt-BR";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  recognition.onstart = () => {
    voiceButton.classList.add("is-listening");
    voiceButton.setAttribute("aria-pressed", "true");
    setVoiceStatus("Estou ouvindo... Diga o nome do produto.");
  };
  recognition.onresult = (event) => {
    const spokenName = event.results[0][0].transcript.trim();
    if (!spokenName) {
      setVoiceStatus("Não consegui reconhecer o produto. Tente novamente ou digite o nome.");
      return;
    }
    nameInput.value = spokenName;
    nameInput.dispatchEvent(new Event("input", { bubbles: true }));
    setVoiceStatus(`Entendi: “${spokenName}”. Confira o produto e toque em Adicionar.`);
    nameInput.focus();
  };
  recognition.onerror = (event) => {
    const message = event.error === "not-allowed"
      ? "Permita o acesso ao microfone para usar a busca por voz."
      : "Não consegui reconhecer a voz. Tente novamente ou digite o produto.";
    setVoiceStatus(message);
    console.error("Falha na busca por voz:", event.error);
  };
  recognition.onend = () => {
    voiceButton.classList.remove("is-listening");
    voiceButton.setAttribute("aria-pressed", "false");
  };

  try {
    recognition.start();
  } catch (error) {
    setVoiceStatus("Não foi possível iniciar o microfone. Verifique a permissão e tente novamente.");
    console.error("Falha ao iniciar a busca por voz:", error);
  }
}

function createItemRow(item) {
  const row = document.createElement("article");
  const alcoholic = isAlcoholic(item.name);
  row.className = `shopping-item${item.done ? " is-done" : ""}${alcoholic ? " is-alcoholic" : ""}`;

  const checkButton = document.createElement("button");
  checkButton.className = "check-button";
  checkButton.type = "button";
  checkButton.setAttribute("aria-label", item.done ? `Marcar ${item.name} como pendente` : `Marcar ${item.name} como comprado`);
  checkButton.setAttribute("aria-pressed", String(item.done));
  if (item.done) checkButton.append(createIcon("m5 12 4 4L19 6"));
  checkButton.addEventListener("click", () => {
    item.done = !item.done;
    saveItems();
    render();
  });

  const info = document.createElement("div");
  info.className = "item-info";
  const heading = document.createElement("div");
  heading.className = "item-name-line";
  const name = document.createElement("span");
  name.className = "item-name";
  name.textContent = item.name;
  heading.append(name);
  if (alcoholic) {
    const ageBadge = document.createElement("span");
    ageBadge.className = "age-badge";
    ageBadge.textContent = "18+";
    ageBadge.setAttribute("aria-label", "Restrito para maiores de 18 anos");
    heading.append(ageBadge);
  }
  const category = document.createElement("span");
  category.className = "item-category";
  category.textContent = `${categories[item.category].icon} ${categories[item.category].label}`;
  info.append(heading, category);
  if (alcoholic) {
    const alcoholNote = document.createElement("span");
    alcoholNote.className = "item-alcohol-note";
    alcoholNote.textContent = "Venda proibida para menores de 18 anos.";
    info.append(alcoholNote);
  }

  const quantity = document.createElement("span");
  quantity.className = "item-quantity";
  quantity.textContent = `${item.quantity} un.`;
  quantity.setAttribute("aria-label", `Quantidade: ${item.quantity}`);

  const deleteButton = document.createElement("button");
  deleteButton.className = "delete-button";
  deleteButton.type = "button";
  deleteButton.setAttribute("aria-label", `Remover ${item.name}`);
  deleteButton.append(createIcon("M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m5 4v6m4-6v6"));
  deleteButton.addEventListener("click", () => removeShoppingItem(item));

  row.append(checkButton, info, quantity, deleteButton);
  return row;
}

function removeShoppingItem(item) {
  items = items.filter((candidate) => candidate.id !== item.id);
  saveItems();
  render();
}

function createCartItemRow(item) {
  const row = document.createElement("article");
  row.className = `cart-item${item.done ? " is-done" : ""}`;

  const header = document.createElement("div");
  header.className = "cart-item-header";
  const checkButton = document.createElement("button");
  checkButton.className = "check-button";
  checkButton.type = "button";
  checkButton.setAttribute("aria-label", item.done ? `Marcar ${item.name} como pendente` : `Marcar ${item.name} como comprado`);
  checkButton.setAttribute("aria-pressed", String(item.done));
  if (item.done) checkButton.append(createIcon("m5 12 4 4L19 6"));
  checkButton.addEventListener("click", () => {
    item.done = !item.done;
    saveItems();
    render();
  });

  const info = document.createElement("div");
  info.className = "cart-item-info";
  const title = document.createElement("div");
  title.className = "cart-item-title-line";
  const name = document.createElement("span");
  name.className = "cart-item-name";
  name.textContent = item.name;
  title.append(name);
  if (isAlcoholic(item.name)) {
    const ageBadge = document.createElement("span");
    ageBadge.className = "age-badge";
    ageBadge.textContent = "18+";
    ageBadge.setAttribute("aria-label", "Restrito para maiores de 18 anos");
    title.append(ageBadge);
  }
  const category = document.createElement("span");
  category.className = "cart-item-category";
  category.textContent = `${categories[item.category].icon} ${categories[item.category].label}`;
  info.append(title, category);

  const deleteButton = document.createElement("button");
  deleteButton.className = "delete-button";
  deleteButton.type = "button";
  deleteButton.setAttribute("aria-label", `Remover ${item.name}`);
  deleteButton.append(createIcon("M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m5 4v6m4-6v6"));
  deleteButton.addEventListener("click", () => removeShoppingItem(item));
  header.append(checkButton, info, deleteButton);

  const controls = document.createElement("div");
  controls.className = "cart-item-controls";
  const quantityLabel = document.createElement("div");
  quantityLabel.className = "cart-control-label";
  const quantityDescription = document.createElement("span");
  quantityDescription.textContent = "Quantidade";
  const quantityControl = document.createElement("div");
  quantityControl.className = "cart-quantity-control";
  quantityControl.setAttribute("role", "group");
  quantityControl.setAttribute("aria-label", `Quantidade de ${item.name}`);
  const decrease = document.createElement("button");
  decrease.type = "button";
  decrease.textContent = "−";
  decrease.setAttribute("aria-label", `Diminuir quantidade de ${item.name}`);
  decrease.disabled = item.quantity <= 1;
  decrease.addEventListener("click", () => {
    item.quantity = Math.max(1, item.quantity - 1);
    saveItems();
    render();
  });
  const quantity = document.createElement("span");
  quantity.className = "cart-quantity-value";
  quantity.textContent = String(item.quantity);
  const increase = document.createElement("button");
  increase.type = "button";
  increase.textContent = "+";
  increase.setAttribute("aria-label", `Aumentar quantidade de ${item.name}`);
  increase.disabled = item.quantity >= 99;
  increase.addEventListener("click", () => {
    item.quantity = Math.min(99, item.quantity + 1);
    saveItems();
    render();
  });
  quantityControl.append(decrease, quantity, increase);
  quantityLabel.append(quantityDescription, quantityControl);

  const priceControl = document.createElement("div");
  priceControl.className = "cart-price-control";
  const priceLabel = document.createElement("label");
  priceLabel.className = "cart-control-label";
  const priceDescription = document.createElement("span");
  priceDescription.textContent = "Preço unitário";
  const priceInput = document.createElement("input");
  priceInput.className = "cart-price-input";
  priceInput.type = "number";
  priceInput.min = "0";
  priceInput.max = "999999";
  priceInput.step = "0.01";
  priceInput.inputMode = "decimal";
  priceInput.autocomplete = "off";
  priceInput.value = getUnitPrice(item)?.toFixed(2) ?? "";
  priceInput.placeholder = "Sem referência";
  priceInput.setAttribute("aria-label", `Preço unitário de ${item.name}, em reais`);
  priceInput.addEventListener("change", () => {
    if (!priceInput.checkValidity()) {
      priceInput.reportValidity();
      return;
    }
    item.unitPrice = priceInput.value === "" ? null : Number(priceInput.value);
    saveItems();
    render();
  });
  priceLabel.append(priceDescription, priceInput);

  const resetPriceButton = document.createElement("button");
  resetPriceButton.className = "cart-price-reset";
  resetPriceButton.type = "button";
  resetPriceButton.textContent = "Usar referência";
  resetPriceButton.hidden = !Object.hasOwn(item, "unitPrice") || getReferenceUnitPrice(item) === null;
  resetPriceButton.addEventListener("click", () => {
    delete item.unitPrice;
    saveItems();
    render();
  });
  priceControl.append(priceLabel, resetPriceButton);

  const subtotal = document.createElement("div");
  subtotal.className = "cart-item-subtotal";
  const subtotalLabel = document.createElement("span");
  subtotalLabel.textContent = "Subtotal";
  const subtotalValue = document.createElement("strong");
  const unitPrice = getUnitPrice(item);
  subtotalValue.textContent = unitPrice === null
    ? "—"
    : formatCurrency(unitPrice * item.quantity);
  subtotal.append(subtotalLabel, subtotalValue);
  controls.append(quantityLabel, priceControl, subtotal);

  row.append(header, controls);
  return row;
}

function createCategoryGroup(categoryId, categoryItems) {
  const group = document.createElement("section");
  group.className = "category-group";
  const titleId = `category-title-${categoryId}`;
  group.setAttribute("aria-labelledby", titleId);

  const header = document.createElement("header");
  header.className = "category-group-header";
  const title = document.createElement("h3");
  title.className = "category-group-title";
  title.id = titleId;
  const icon = document.createElement("span");
  icon.className = "category-group-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = categories[categoryId].icon;
  const label = document.createElement("span");
  label.textContent = categories[categoryId].label;
  title.append(icon, label);

  const count = document.createElement("span");
  count.className = "category-group-count";
  count.textContent = `${categoryItems.length} ${categoryItems.length === 1 ? "item" : "itens"}`;
  header.append(title, count);

  const rows = document.createElement("div");
  rows.className = "category-group-items";
  rows.append(...categoryItems.map(createItemRow));
  group.append(header, rows);
  return group;
}

function renderCart() {
  cartItemsElement.replaceChildren(...items.map(createCartItemRow));
  cartEmptyState.classList.toggle("is-visible", items.length === 0);
  cartSummaryCount.textContent = String(items.length);
  let total = 0;
  let unpricedCount = 0;
  items.forEach((item) => {
    const unitPrice = getUnitPrice(item);
    if (unitPrice === null) {
      unpricedCount += 1;
      return;
    }
    total += unitPrice * item.quantity;
  });
  cartTotal.textContent = formatCurrency(total);
  cartMissingPrices.hidden = unpricedCount === 0;
  cartMissingPrices.textContent = unpricedCount === 0
    ? ""
    : `${unpricedCount} ${unpricedCount === 1 ? "item sem preço; o total é parcial." : "itens sem preço; o total é parcial."} Informe o valor no carrinho para completar a estimativa.`;
}

function setActiveView(view) {
  const showCart = view === "cart";
  listPanel.hidden = showCart;
  cartPanel.hidden = !showCart;
  viewTabs.forEach((tab) => {
    const selected = tab.dataset.view === view;
    tab.classList.toggle("is-active", selected);
    tab.setAttribute("aria-selected", String(selected));
  });
}

function render() {
  const searchTerm = normalizeText(searchInput.value.trim());
  const selectedCategory = categoryFilter.value;
  const visibleItems = items.filter((item) => {
    if (activeFilter === "pending" && item.done) return false;
    if (activeFilter === "done" && !item.done) return false;
    if (selectedCategory !== "all" && item.category !== selectedCategory) return false;
    if (!searchTerm) return true;
    return normalizeText(item.name).includes(searchTerm) ||
      normalizeText(categories[item.category].label).includes(searchTerm);
  });

  const groupedItems = new Map(Object.keys(categories).map((categoryId) => [categoryId, []]));
  visibleItems.forEach((item) => groupedItems.get(item.category).push(item));
  listElement.replaceChildren(
    ...[...groupedItems].filter(([, categoryItems]) => categoryItems.length > 0)
      .map(([categoryId, categoryItems]) => createCategoryGroup(categoryId, categoryItems))
  );
  emptyState.classList.toggle("is-visible", visibleItems.length === 0);
  const filtersApplied = activeFilter !== "all" || selectedCategory !== "all" || searchTerm.length > 0;
  emptyTitle.textContent = filtersApplied ? "Nenhum item encontrado" : "Sua lista está começando";
  emptyDescription.textContent = filtersApplied
    ? "Tente mudar a busca ou os filtros."
    : "Adicione o primeiro item e deixe tudo organizado.";
  ageNotice.hidden = !(
    isAlcoholic(nameInput.value) ||
    isAlcoholic(searchInput.value) ||
    visibleItems.some((item) => isAlcoholic(item.name))
  );
  const pendingCount = items.filter((item) => !item.done).length;
  const doneCount = items.length - pendingCount;
  const progress = items.length === 0 ? 0 : Math.round((doneCount / items.length) * 100);
  remainingCount.textContent = String(pendingCount);
  listTabCount.textContent = String(items.length);
  cartTabCount.textContent = String(items.length);
  progressLabel.textContent = `${progress}%`;
  progressBar.setAttribute("aria-valuenow", String(progress));
  progressFill.style.width = `${progress}%`;
  clearDoneButton.disabled = doneCount === 0;
  clearAllButton.disabled = items.length === 0;
  renderCart();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();
  const quantity = Number(quantityInput.value);
  if (!name || !Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
    if (!name) nameInput.focus();
    else quantityInput.focus();
    return;
  }

  const item = {
    name,
    category: isAlcoholic(name) ? "bebidas" : categoryInput.value,
    quantity,
    priceGroup: selectedCatalogSuggestion?.group || findCatalogProduct(name)?.group || null,
    priceGroup: selectedCatalogSuggestion?.group || findCatalogProduct(name)?.group || null,
  };
  if (isAlcoholic(name)) {
    pendingAlcoholItem = item;
    ageDialog.showModal();
    ageCancelButton.focus();
    return;
  }
  addShoppingItem(item);
});

nameInput.addEventListener("input", () => {
  selectedCatalogSuggestion = null;
  render();
  renderSuggestions();
});
nameInput.addEventListener("keydown", (event) => {
  if (!suggestionsElement.hidden && suggestions.length > 0) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      activeSuggestionIndex = (activeSuggestionIndex + 1) % suggestions.length;
      updateSuggestionSelection();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      activeSuggestionIndex = activeSuggestionIndex <= 0
        ? suggestions.length - 1
        : activeSuggestionIndex - 1;
      updateSuggestionSelection();
    } else if (event.key === "Enter") {
      event.preventDefault();
      selectSuggestion(suggestions[activeSuggestionIndex] || suggestions[0]);
    } else if (event.key === "Escape") {
      closeSuggestions();
    }
  }
});
nameInput.addEventListener("blur", () => {
  window.setTimeout(closeSuggestions, 120);
});
voiceButton.addEventListener("click", startVoiceInput);
ageConfirmButton.addEventListener("click", () => {
  const approvedItem = pendingAlcoholItem;
  pendingAlcoholItem = null;
  ageDialog.close();
  if (approvedItem) addShoppingItem(approvedItem);
});
ageCancelButton.addEventListener("click", () => {
  pendingAlcoholItem = null;
  ageDialog.close();
  nameInput.focus();
});
ageDialog.addEventListener("cancel", () => {
  pendingAlcoholItem = null;
});
searchInput.addEventListener("input", render);
categoryFilter.addEventListener("change", render);

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((filterButton) => {
      const selected = filterButton === button;
      filterButton.classList.toggle("is-active", selected);
      filterButton.setAttribute("aria-pressed", String(selected));
    });
    render();
  });
});

viewTabs.forEach((tab) => {
  tab.addEventListener("click", () => setActiveView(tab.dataset.view));
});

clearDoneButton.addEventListener("click", () => {
  items = items.filter((item) => !item.done);
  saveItems();
  render();
});

clearAllButton.addEventListener("click", () => {
  if (items.length === 0) return;
  clearListDialog.showModal();
  clearListCancelButton.focus();
});

clearListCancelButton.addEventListener("click", () => {
  clearListDialog.close();
  clearAllButton.focus();
});

clearListConfirmButton.addEventListener("click", () => {
  if (items.length === 0) {
    clearListDialog.close();
    return;
  }
  clearedItemsForUndo = [...(clearedItemsForUndo || []), ...items.map((item) => ({ ...item }))];
  items = [];
  clearListDialog.close();
  undoClearNotice.hidden = false;
  saveItems();
  render();
  undoClearButton.focus();
});

undoClearButton.addEventListener("click", () => {
  if (!clearedItemsForUndo) return;
  const existingIds = new Set(items.map((item) => item.id));
  items = [
    ...clearedItemsForUndo.filter((item) => !existingIds.has(item.id)),
    ...items,
  ];
  clearedItemsForUndo = null;
  undoClearNotice.hidden = true;
  saveItems();
  render();
  clearAllButton.focus();
});

render();
