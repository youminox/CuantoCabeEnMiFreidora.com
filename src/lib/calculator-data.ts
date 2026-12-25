export interface FoodTimeEntry {
  name: string;
  category: "Carnes y Aves" | "Patatas y Tubérculos" | "Pescados y Mariscos" | "Verduras y Huevos" | "Masas, Snacks y Postres";
  tempC: number;
  minutes: string;
  preheat: boolean;
  flipMinute: string;
  batchFit55L: string;
  tip: string;
}

export const FOOD_TIMES_DB: FoodTimeEntry[] = [
  { name: "Patatas fritas caseras (bastón 1 cm)", category: "Patatas y Tubérculos", tempC: 195, minutes: "18–22 min", preheat: true, flipMinute: "Cada 7 min", batchFit55L: "600–750 g (3 raciones)", tip: "Remojar 20 min en agua fría, secar muy bien y pulverizar 1 cucharada de aceite." },
  { name: "Patatas fritas congeladas", category: "Patatas y Tubérculos", tempC: 200, minutes: "15–18 min", preheat: false, flipMinute: "Minuto 8", batchFit55L: "700–800 g (3–4 raciones)", tip: "No añadir aceite extra; agitar enérgicamente a mitad para dorar parejo." },
  { name: "Patatas gajo especiadas", category: "Patatas y Tubérculos", tempC: 195, minutes: "18–20 min", preheat: true, flipMinute: "Minuto 10", batchFit55L: "750 g (3 raciones)", tip: "Colocar en capa única o máxima 1.5 capas con piel hacia abajo los primeros minutos." },
  { name: "Boniato / Camote frito en bastones", category: "Patatas y Tubérculos", tempC: 190, minutes: "14–17 min", preheat: true, flipMinute: "Minuto 8", batchFit55L: "500 g (2–3 raciones)", tip: "Añadir 1 cucharadita de maicena para lograr exterior crujiente sin quemar azúcares." },
  { name: "Plátano maduro en rodajas", category: "Patatas y Tubérculos", tempC: 190, minutes: "10–12 min", preheat: false, flipMinute: "Minuto 6", batchFit55L: "2 plátanos grandes", tip: "Pincelar con gotas de aceite de coco u oliva; evitar que se superpongan." },
  { name: "Patacones / Tostones de plátano verde", category: "Patatas y Tubérculos", tempC: 200, minutes: "8 + 6 min", preheat: true, flipMinute: "Aplastar tras 8 min", batchFit55L: "10–12 unidades", tip: "Cocinar trozos 8 min a 190 °C, aplastar, pulverizar aceite y dorar 6 min a 200 °C." },
  { name: "Yuca cocida crujiente", category: "Patatas y Tubérculos", tempC: 200, minutes: "12–15 min", preheat: true, flipMinute: "Minuto 7", batchFit55L: "600 g en bastones", tip: "Hervir previamente 15 min, escurrir bien y pulverizar con aceite y sal." },
  { name: "Pollo entero asado (1.4–1.6 kg)", category: "Carnes y Aves", tempC: 180, minutes: "48–55 min", preheat: true, flipMinute: "Minuto 30 (pechuga arriba)", batchFit55L: "1 pollo de hasta 1.6 kg", tip: "Empezar con la pechuga hacia abajo 30 min y girar al final para piel ultracrujiente." },
  { name: "Alitas de pollo crujientes", category: "Carnes y Aves", tempC: 200, minutes: "20–24 min", preheat: true, flipMinute: "Minuto 12", batchFit55L: "12–14 alitas (850 g)", tip: "Secar con papel absorbente y mezclar con 1/2 cdta de levadura química (polvo de hornear)." },
  { name: "Pechuga de pollo entera (200–250 g)", category: "Carnes y Aves", tempC: 185, minutes: "14–16 min", preheat: true, flipMinute: "Minuto 8", batchFit55L: "3–4 pechugas sin tocarse", tip: "Retirar al alcanzar 72 °C internos y reposar 4 min para conservar todo el jugo." },
  { name: "Muslos y contramuslos de pollo con piel", category: "Carnes y Aves", tempC: 190, minutes: "22–26 min", preheat: true, flipMinute: "Minuto 13", batchFit55L: "5–6 piezas (1 kg)", tip: "Empezar piel abajo y terminar últimos 10 min piel arriba a 200 °C." },
  { name: "Costillas de cerdo BBQ", category: "Carnes y Aves", tempC: 175, minutes: "25–30 min", preheat: true, flipMinute: "Minuto 15", batchFit55L: "1 costillar cortado en 2", tip: "Pincelar la salsa barbacoa solo en los últimos 5 min para evitar que se queme el azúcar." },
  { name: "Chuletas de cerdo / lomo grueso", category: "Carnes y Aves", tempC: 195, minutes: "10–13 min", preheat: true, flipMinute: "Minuto 6", batchFit55L: "3–4 chuletas", tip: "No sobrepasar 63 °C internos; dejar reposar 3 min antes de cortar." },
  { name: "Solomillo de cerdo entero", category: "Carnes y Aves", tempC: 190, minutes: "18–22 min", preheat: true, flipMinute: "Minuto 10", batchFit55L: "1–2 solomillos (600–800 g)", tip: "Sellar por fuera a 200 °C los primeros 4 min y bajar a 185 °C." },
  { name: "Hamburguesas de ternera (150 g)", category: "Carnes y Aves", tempC: 195, minutes: "9–11 min", preheat: true, flipMinute: "Minuto 5", batchFit55L: "4 hamburguesas medianas", tip: "Apagar y colocar el queso 1 min con el calor residual para que no vuele a la resistencia." },
  { name: "Albóndigas caseras", category: "Carnes y Aves", tempC: 190, minutes: "11–13 min", preheat: true, flipMinute: "Minuto 6", batchFit55L: "16–20 unidades", tip: "Dejar 1 cm entre piezas para sellado homogéneo sin necesidad de freír en sartén." },
  { name: "Milanesas / Filetes empanados", category: "Carnes y Aves", tempC: 195, minutes: "10–12 min", preheat: true, flipMinute: "Minuto 6", batchFit55L: "2 grandes o 4 medianas", tip: "Pulverizar bien ambas caras con aceite hasta que no quede pan rallado blanco seco." },
  { name: "Bacon / Panceta / Torreznos", category: "Carnes y Aves", tempC: 190, minutes: "8–12 min", preheat: false, flipMinute: "Minuto 5", batchFit55L: "6–8 lonchas planas", tip: "Poner 1 rebanada de pan o 2 cdas de agua bajo la rejilla para evitar humo blanco por grasa." },
  { name: "Salchichas frescas o chorizos", category: "Carnes y Aves", tempC: 185, minutes: "10–13 min", preheat: false, flipMinute: "Minuto 6", batchFit55L: "8–10 unidades", tip: "Pinchar suavemente los chorizos para drenar exceso de grasa hacia el fondo del cajón." },
  { name: "Salmón en lomos (180–200 g)", category: "Pescados y Mariscos", tempC: 185, minutes: "9–11 min", preheat: true, flipMinute: "No hace falta girar", batchFit55L: "3–4 lomos", tip: "Colocar piel hacia abajo sobre papel perforado o rejilla aceitada; queda jugoso a 58 °C." },
  { name: "Merluza o bacalao fresco en lomos", category: "Pescados y Mariscos", tempC: 180, minutes: "9–12 min", preheat: true, flipMinute: "No girar (frágil)", batchFit55L: "3–4 lomos", tip: "Ideal usar bandeja de silicona baja o papel pergamino perforado para recoger los jugos." },
  { name: "Dorada o lubina entera (400–500 g)", category: "Pescados y Mariscos", tempC: 185, minutes: "15–18 min", preheat: true, flipMinute: "Minuto 9 (opcional)", batchFit55L: "1 pieza en diagonal (5.5L) / 2 en 8L", tip: "Recortar aleta caudal si supera 26 cm; hacer dos cortes transversales en el lomo." },
  { name: "Gambones / Langostinos al ajillo", category: "Pescados y Mariscos", tempC: 190, minutes: "6–8 min", preheat: true, flipMinute: "Minuto 4", batchFit55L: "14–16 piezas", tip: "Colocar en capa única; en cuanto se tornan opacos y rosados están listos." },
  { name: "Calamares / Rabas congeladas", category: "Pescados y Mariscos", tempC: 200, minutes: "9–11 min", preheat: true, flipMinute: "Minuto 5", batchFit55L: "400–450 g", tip: "Pulverizar una fina bruma de aceite de oliva antes de iniciar para dorado de freiduría." },
  { name: "Huevos duros (sin agua)", category: "Verduras y Huevos", tempC: 130, minutes: "13–15 min", preheat: false, flipMinute: "No girar", batchFit55L: "6–8 huevos enteros", tip: "Pasar inmediatamente a agua con hielo 5 min al terminar para pelarlos sin esfuerzo." },
  { name: "Tortilla de patatas (en molde 18–20 cm)", category: "Verduras y Huevos", tempC: 180, minutes: "12–15 min (cuajado)", preheat: true, flipMinute: "Girar últimos 4 min", batchFit55L: "1 tortilla de 4–5 huevos", tip: "Pochar patata y cebolla 18 min a 180 °C, mezclar con huevo batido y cuajar en molde silicona." },
  { name: "Brócoli o coliflor en ramilletes", category: "Verduras y Huevos", tempC: 185, minutes: "9–12 min", preheat: false, flipMinute: "Minuto 5", batchFit55L: "400–500 g", tip: "Añadir 1 cucharada de agua en el fondo del cajón evita que las puntas del brócoli se quemen." },
  { name: "Calabacín o berenjena en rodajas", category: "Verduras y Huevos", tempC: 190, minutes: "10–13 min", preheat: false, flipMinute: "Minuto 6", batchFit55L: "1.5 calabacines", tip: "Cortar de 1 cm de grosor y no amontonar para que no suelten exceso de agua." },
  { name: "Pimientos enteros para asar", category: "Verduras y Huevos", tempC: 190, minutes: "20–24 min", preheat: false, flipMinute: "Cada 8 min", batchFit55L: "2–3 pimientos rojos", tip: "Al salir, meterlos en recipiente tapado 10 min: la piel se desprende sola." },
  { name: "Espárragos trigueros", category: "Verduras y Huevos", tempC: 195, minutes: "6–8 min", preheat: true, flipMinute: "Minuto 4", batchFit55L: "1 manojo (250–300 g)", tip: "Aceitar ligeramente las yemas para mantenerlas tiernas y crujientes." },
  { name: "Champiñones enteros o rellenos", category: "Verduras y Huevos", tempC: 185, minutes: "9–11 min", preheat: false, flipMinute: "No girar si rellenos", batchFit55L: "12–14 piezas", tip: "Quitar el pie, rellenar con queso y ajo y cocinar boca arriba en una sola capa." },
  { name: "Alcachofas en mitades o flores", category: "Verduras y Huevos", tempC: 185, minutes: "14–16 min", preheat: true, flipMinute: "Minuto 8", batchFit55L: "4–5 alcachofas", tip: "Rociar limón y aceite de oliva para evitar oxidación y lograr hojas exteriores crocantes." },
  { name: "Mazorcas de maíz / Choclo", category: "Verduras y Huevos", tempC: 195, minutes: "12–15 min", preheat: false, flipMinute: "Minuto 7", batchFit55L: "3–4 mitades", tip: "Untar mantequilla especiada y girar a mitad para granos ligeramente tostados." },
  { name: "Garbanzos crujientes especiados", category: "Verduras y Huevos", tempC: 190, minutes: "14–16 min", preheat: true, flipMinute: "Cada 5 min", batchFit55L: "1 bote escurrido (400 g)", tip: "Secar muy bien con paño de cocina y añadir especias solo los últimos 4 min para no quemarlas." },
  { name: "Croquetas congeladas o caseras", category: "Masas, Snacks y Postres", tempC: 200, minutes: "9–12 min", preheat: true, flipMinute: "Minuto 6 (suave)", batchFit55L: "12–16 croquetas", tip: "Congelar ligeramente 30 min las caseras y pulverizar aceite evita que revienten." },
  { name: "Empanadas / Empanadillas (masa fresca)", category: "Masas, Snacks y Postres", tempC: 190, minutes: "10–13 min", preheat: true, flipMinute: "Minuto 7", batchFit55L: "5–6 unidades medianas", tip: "Pincelar con huevo batido para acabado dorado de panadería." },
  { name: "Tequeños de queso congelados", category: "Masas, Snacks y Postres", tempC: 195, minutes: "8–10 min", preheat: true, flipMinute: "Minuto 5", batchFit55L: "10–12 tequeños", tip: "No descongelar antes y pincelar con aceite para evitar que el queso se escape." },
  { name: "Arepas de harina de maíz precocida", category: "Masas, Snacks y Postres", tempC: 200, minutes: "14–16 min", preheat: true, flipMinute: "Minuto 8", batchFit55L: "4 arepas medianas", tip: "Formar discos de 1.5 cm y rociar unas gotas de aceite para corteza dorada y miga tierna." },
  { name: "Pizza individual / refrigerada (18–20 cm)", category: "Masas, Snacks y Postres", tempC: 195, minutes: "7–9 min", preheat: true, flipMinute: "No girar", batchFit55L: "1 pizza de 20 cm", tip: "Retirar el papel de horno los últimos 2 min para dejar la base bien crujiente." },
  { name: "Pan congelado / barras precocidas", category: "Masas, Snacks y Postres", tempC: 180, minutes: "6–8 min", preheat: false, flipMinute: "Minuto 4", batchFit55L: "2 baguettes cortadas", tip: "Humedecer ligeramente la corteza con pulverizador de agua para efecto horno de vapor." },
  { name: "Croissants / hojaldres congelados", category: "Masas, Snacks y Postres", tempC: 170, minutes: "11–14 min", preheat: true, flipMinute: "Minuto 8", batchFit55L: "4 piezas separadas", tip: "Dejar separación de 3 cm entre piezas porque el hojaldre duplica su volumen." },
  { name: "Tarta de queso tipo La Viña (molde 16–18 cm)", category: "Masas, Snacks y Postres", tempC: 175, minutes: "24–28 min", preheat: true, flipMinute: "No girar", batchFit55L: "1 tarta de 6 raciones", tip: "Forrar molde desmontable con papel arrugado húmedo; el centro debe temblar al salir." },
  { name: "Bizcocho casero / Queque (molde 18 cm)", category: "Masas, Snacks y Postres", tempC: 160, minutes: "26–32 min", preheat: true, flipMinute: "Cubrir con aluminio si dora", batchFit55L: "1 molde de 18 cm", tip: "Bajar a 160 °C evita que se forme corteza dura arriba antes de cuajar el centro." },
  { name: "Brownie / Coulant de chocolate", category: "Masas, Snacks y Postres", tempC: 165, minutes: "16–20 min (brownie) / 8 min (coulant)", preheat: true, flipMinute: "No girar", batchFit55L: "1 molde cuadrado 18 cm / 4 flaneras", tip: "Pinchar con palillo al minuto 16 para mantener el corazón cremoso." },
  { name: "Manzanas asadas con canela", category: "Masas, Snacks y Postres", tempC: 180, minutes: "18–22 min", preheat: false, flipMinute: "No girar", batchFit55L: "4 manzanas medianas", tip: "Descorazonar sin perforar la base y colocar en molde de silicona para recoger el almíbar." },
  { name: "Torrijas / Tostadas francesas", category: "Masas, Snacks y Postres", tempC: 190, minutes: "8–10 min", preheat: true, flipMinute: "Minuto 5", batchFit55L: "4–5 rebanadas gruesas", tip: "Colocar sobre papel perforado aceitado para que no se pegue el huevo ni la leche." },
  { name: "Castañas asadas", category: "Masas, Snacks y Postres", tempC: 200, minutes: "14–16 min", preheat: true, flipMinute: "Minuto 8", batchFit55L: "350–400 g", tip: "Hacer corte profundo en cruz y remojar 15 min en agua tibia para que no exploten." },
  { name: "Frutos secos tostados (almendras/nueces)", category: "Masas, Snacks y Postres", tempC: 165, minutes: "6–8 min", preheat: false, flipMinute: "Cada 3 min", batchFit55L: "300 g en una capa", tip: "Vigilar desde el minuto 5 porque siguen tostándose con su calor residual al salir." },
];

export interface CapacityRecommendation {
  litersLabel: string;
  formatLabel: string;
  internalBasketCm: string;
  moldSizeCm: string;
  friesCapacityG: string;
  chickenMaxKg: string;
  wingsOrCroquettes: string;
  whyItFits: string;
  guideSlug: string;
  models: {
    name: string;
    note: string;
    queryES: string;
    queryUS: string;
  }[];
}
