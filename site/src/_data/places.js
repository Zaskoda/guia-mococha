// Map and directory entries. Only public places and landmarks; no private homes.
// Coordinates from OpenStreetMap (© OpenStreetMap contributors, ODbL). `verified` = date checked; `inPerson` false
// means nobody from the guide has confirmed it on the ground yet.
const V = "2026-12-19";
export default [
  { id: "plaza", type: "park", lat: 21.10626, lon: -89.45258, osm: "way/209855243", verified: V, page: "plaza",
    name: { es: "Plaza principal", en: "Main plaza" },
    desc: { es: "El corazón del pueblo: fiestas, mercado, altares de Hanal Pixán y las letras de piedra de MOCOCHÁ.", en: "The heart of town: fiestas, the market, Hanal Pixán altars and the stone MOCOCHÁ letters." } },
  { id: "iglesia", type: "landmark", lat: 21.10651, lon: -89.45225, osm: "node/1710688559", verified: V, page: "church",
    name: { es: "Iglesia y exconvento de la Asunción", en: "Church and former convent of the Assumption" },
    desc: { es: "Templo del siglo XVII con dos espadañas de tres cuerpos, retablos barrocos y camarín de la Virgen.", en: "17th-century church with two three-tiered bell gables, baroque altarpieces and the Virgin's camarín." } },
  { id: "palacio", type: "service", lat: 21.10562, lon: -89.4521, osm: "node/1710756202", verified: V, page: "plaza",
    name: { es: "Palacio Municipal", en: "Palacio Municipal (town hall)" },
    desc: { es: "Edificio de arcos con reloj. Aquí se pagan el predial y el agua, y aquí es el Grito de septiembre.", en: "The arcaded building with the clock. Property tax and water are paid here, and September's Grito happens here." } },
  { id: "hacienda-mococha", type: "hacienda", lat: null, lon: null, verified: V, inPerson: false, page: "haciendas",
    name: { es: "Hacienda Mocochá", en: "Hacienda Mocochá" },
    desc: { es: "Casco con chimenea y casa de máquinas de ladrillo, fotografiado en 2012. Ubicación exacta y estado actual por confirmar. Propiedad privada.", en: "Hacienda core with a chimney and a brick machine house, photographed in 2012. Exact location and current state to be confirmed. Private property." } },
  { id: "tekat", type: "community", lat: 21.0967, lon: -89.47359, osm: "node/1710688299", verified: V, inPerson: false, page: "discover#comunidades",
    name: "Tekat", desc: { es: "Comisaría de 637 habitantes (2020), unos 2.5 km al poniente, crecida alrededor del casco de su hacienda henequenera.", en: "A village of 637 people (2020), about 2.5 km to the west, grown around the core of its henequen hacienda." } },
  { id: "hacienda-tekat", type: "hacienda", lat: 21.09819, lon: -89.47333, osm: "node/2125457795", verified: V, inPerson: false, page: "haciendas",
    name: { es: "Casco de la hacienda Tekat", en: "Hacienda Tekat (main house)" },
    desc: { es: "Casa principal del siglo XIX. Cerca se hallaron vestigios mayas de la provincia de Ceh Pech. Se ve desde la calle; no entres sin permiso.", en: "19th-century main house. Maya remains from the Ceh Pech province were found nearby. Visible from the street; don't enter without permission." } },
  { id: "too", type: "community", lat: 21.14351, lon: -89.45303, osm: "node/302513829", verified: V, inPerson: false, page: "discover#comunidades",
    name: "Toó", desc: { es: "Comisaría de 439 habitantes (2020), unos 4 km al norte, con parque, capilla, primaria y el casco de su hacienda.", en: "A village of 439 people (2020), about 4 km to the north, with a park, chapel, primary school and its hacienda core." } },
  { id: "hacienda-too", type: "hacienda", lat: 21.14565, lon: -89.45153, osm: "node/2118589219", verified: V, inPerson: false, page: "haciendas",
    name: { es: "Casco de la hacienda Toó", en: "Hacienda Toó (main house)" },
    desc: { es: "Antigua hacienda henequenera que dio origen a la comisaría.", en: "The former henequen hacienda from which the village grew." } },
  { id: "kuman", type: "hacienda", lat: 21.07983, lon: -89.46106, osm: "node/2125457788", verified: V, inPerson: false, page: "haciendas",
    name: { es: "Casco de la hacienda Santo Domingo Kumán", en: "Hacienda Santo Domingo Kumán" },
    desc: { es: "Casco al sur del pueblo, registrado en OpenStreetMap. Propiedad privada.", en: "A hacienda core south of town, recorded in OpenStreetMap. Private property." } },
  { id: "centro-salud", type: "service", lat: null, lon: null, verified: V, inPerson: false, page: "health",
    name: { es: "Centro de Salud de Mocochá", en: "Centro de Salud (public health centre)" },
    desc: { es: "Calle 21. Consulta general del sistema público. Horario en línea: lunes a viernes, 7:30–15:00 (por confirmar).", en: "Calle 21. General consultations in the public system. Hours shown online: Monday–Friday, 7:30 am–3 pm (to be confirmed)." } },
];
