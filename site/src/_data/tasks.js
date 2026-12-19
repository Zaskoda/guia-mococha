// "Where do I…?" — everyday answers. `short` is the one-line answer (also used for search engines);
// `body` is the full answer in HTML. Mark anything unconfirmed with <span class="tbd">.
const tbd = (lang, t) => `<span class="tbd"><span class="tbd__tag">${lang === "es" ? "Por confirmar" : "To be confirmed"}</span> ${t}</span>`;

export default [
  {
    id: "agua", icon: "drop",
    chip: { es: "Agua para tomar", en: "Drinking water" },
    q: { es: "¿Dónde consigo agua purificada?", en: "Where do I get drinking water?" },
    short: {
      es: "Se toma agua purificada en garrafón de 20 litros: se compra o rellena en tiendas y purificadoras del pueblo, y pasan camiones repartidores. No tomes agua de la llave ni de pozo sin tratar.",
      en: "People drink purified water from 20-litre garrafones: buy or refill them at shops and purification stores in town, or from the delivery trucks. Don't drink tap or well water untreated.",
    },
    body: {
      es: `<p>En Yucatán toda el agua viene del subsuelo, y la de la llave o de pozo <strong>no se toma</strong> sin tratar. Lo normal es el <strong>garrafón de 20 litros</strong>: lo compras una vez y luego lo rellenas o lo cambias por uno lleno.</p>
<ul><li><strong>En el pueblo:</strong> ${tbd("es", "nombres y ubicación de las purificadoras y tiendas que rellenan garrafones.")}</li>
<li><strong>A domicilio:</strong> pasan camiones repartidores de las marcas grandes; pregunta a tus vecinos qué día pasan por tu calle.</li>
<li><strong>Para cocinar y lavar verduras</strong> mucha gente también usa agua purificada o un filtro en casa.</li></ul>
<p>Más sobre pozos, cisternas y calidad del agua en <a href="/vivir-aqui/agua-luz-internet/#agua">Agua, luz e internet</a>.</p>`,
      en: `<p>All water in Yucatán comes from underground, and tap or well water is <strong>not for drinking</strong> untreated. The norm is the <strong>20-litre garrafón</strong>: you buy the jug once, then refill it or swap it for a full one.</p>
<ul><li><strong>In town:</strong> ${tbd("en", "names and locations of the purification shops and stores that refill garrafones.")}</li>
<li><strong>Delivered:</strong> trucks from the big brands do rounds; ask your neighbours which day they pass your street.</li>
<li><strong>For cooking and washing vegetables</strong> many households also use purified water or a home filter.</li></ul>
<p>More on wells, cisterns and water quality in <a href="/en/living-here/water-power-internet/#agua">Water, power and internet</a>.</p>`,
    },
  },
  {
    id: "gas", icon: "flame",
    chip: { es: "Gas y gasolina", en: "Propane & petrol" },
    q: { es: "¿Dónde compro gas LP y gasolina?", en: "Where do I buy propane and petrol?" },
    short: {
      es: "El gas LP llega en camión: cilindros que se cambian o pipa que llena el tanque estacionario. La gasolinera más cercana y las tiendas que venden gasolina están por confirmar.",
      en: "Propane comes by truck: swap-out cylinders, or a tanker that fills a fixed tank. The nearest petrol station and the shops that sell fuel are still to be confirmed.",
    },
    body: {
      es: `<p><strong>Gas LP (para estufa y calentador):</strong> casi todas las casas usan cilindros de 10, 20 o 30 kg que el camión repartidor cambia por uno lleno, o un <em>tanque estacionario</em> que llena una pipa. Los camiones anuncian su paso con música o altavoz.</p>
<ul><li>${tbd("es", "qué compañías reparten en Mocochá, qué días y a qué teléfono se piden.")}</li>
<li>${tbd("es", "qué tiendas del pueblo venden gas o gasolina (no tienen letrero; hay que saber).")}</li>
<li><strong>Gasolinera:</strong> ${tbd("es", "la más cercana y a cuántos kilómetros de la plaza.")}</li></ul>
<p>Revisa que el cilindro venga con sello y pide tu nota. El precio máximo del gas LP lo fija cada semana el gobierno federal; el repartidor debe respetarlo.</p>`,
      en: `<p><strong>Propane (LP gas, for stove and water heater):</strong> most homes use 10, 20 or 30 kg cylinders that the delivery truck swaps for a full one, or a fixed <em>tanque estacionario</em> filled by a tanker. The trucks announce themselves with a jingle or loudspeaker.</p>
<ul><li>${tbd("en", "which companies deliver in Mocochá, on which days, and the number to call.")}</li>
<li>${tbd("en", "which shops in town sell propane or petrol (they aren't signposted; you have to know).")}</li>
<li><strong>Petrol station:</strong> ${tbd("en", "the nearest one and its distance from the plaza.")}</li></ul>
<p>Check that the cylinder arrives sealed and ask for a receipt. The maximum LP gas price is set weekly by the federal government; the delivery driver has to respect it.</p>`,
    },
  },
  {
    id: "cfe", icon: "bolt",
    chip: { es: "Pagar la luz (CFE)", en: "Pay the CFE bill" },
    q: { es: "¿Dónde pago el recibo de luz (CFE)?", en: "Where do I pay the electricity (CFE) bill?" },
    short: {
      es: "Lo más fácil es la app CFE Contigo o el sitio de CFE; también en cajeros CFEmático, bancos y tiendas como OXXO con tu recibo. Para reportar fallas: 071.",
      en: "The easiest way is the CFE Contigo app or CFE's website; you can also pay at CFEmático kiosks, banks and shops such as OXXO with your bill. To report an outage, dial 071.",
    },
    body: {
      es: `<ul><li><strong>Desde el teléfono:</strong> la app <a href="https://apps.apple.com/MX/app/id1354232135" rel="noopener">CFE Contigo</a> (iOS y Android) deja pagar con tarjeta, domiciliar el pago y reportar apagones. También en <a href="https://www.cfe.mx/" rel="noopener">cfe.mx</a>.</li>
<li><strong>En efectivo:</strong> con tu recibo o número de servicio en tiendas de conveniencia, farmacias y supermercados que reciben pagos de CFE, y en bancos.</li>
<li><strong>CFEmático:</strong> cajeros de la CFE que aceptan efectivo, en sus oficinas. La más cercana, según vecinos, está en Conkal, a unos 9 km. ${tbd("es", "dirección y horario.")}</li>
<li><strong>Fallas y apagones:</strong> marca <a href="tel:071">071</a> o repórtalo en la app.</li></ul>
<p>El recibo llega cada dos meses. Si no llega en papel, consúltalo en la app con tu número de servicio.</p>`,
      en: `<ul><li><strong>From your phone:</strong> the <a href="https://apps.apple.com/MX/app/id1354232135" rel="noopener">CFE Contigo</a> app (iOS and Android) lets you pay by card, set up automatic payment and report outages. Also at <a href="https://www.cfe.mx/" rel="noopener">cfe.mx</a>.</li>
<li><strong>In cash:</strong> take your bill or service number to convenience stores, pharmacies and supermarkets that accept CFE payments, or to a bank.</li>
<li><strong>CFEmático:</strong> CFE's own cash-accepting kiosks at its offices. Neighbours say the nearest is in Conkal, about 9 km away. ${tbd("en", "address and opening hours.")}</li>
<li><strong>Faults and outages:</strong> dial <a href="tel:071">071</a> or report it in the app.</li></ul>
<p>Bills come every two months. If the paper bill doesn't arrive, look it up in the app with your service number.</p>`,
    },
  },
  {
    id: "efectivo", icon: "cash",
    chip: { es: "Sacar efectivo", en: "Get cash" },
    q: { es: "¿Dónde hay cajero o banco?", en: "Where is there an ATM or a bank?" },
    short: {
      es: "Hasta donde sabemos no hay banco ni cajero en Mocochá; los más cercanos están en Conkal, a unos 9 km. Trae efectivo: casi todo en el pueblo se paga así.",
      en: "As far as we know there is no bank or ATM in Mocochá; the nearest are in Conkal, about 9 km away. Bring cash: almost everything in town is paid that way.",
    },
    body: {
      es: `<p>${tbd("es", "que no hay ningún cajero en el pueblo, y cuál es el más cercano que sí funciona.")} Lo que nos han dicho: los bancos y cajeros más cercanos están en <strong>Conkal</strong> (unos 9 km), y hay muchos más en el norte de Mérida.</p>
<ul><li>Las tiendas, puestos y taxis del pueblo cobran en <strong>efectivo</strong>; lleva billetes chicos.</li>
<li>Algunas tiendas de conveniencia y supermercados dan retiro de efectivo en caja al pagar con tarjeta de débito mexicana.</li></ul>`,
      en: `<p>${tbd("en", "that there is no ATM anywhere in town, and which nearby one reliably works.")} What we've been told: the nearest banks and ATMs are in <strong>Conkal</strong> (about 9 km), with many more in north Mérida.</p>
<ul><li>Shops, food stalls and taxis in town take <strong>cash</strong>; carry small notes.</li>
<li>Some convenience stores and supermarkets give cash back at the till with a Mexican debit card.</li></ul>`,
    },
  },
  {
    id: "medico", icon: "health",
    chip: { es: "Ver a un médico", en: "See a doctor" },
    q: { es: "¿Dónde me atiende un médico?", en: "Where can I see a doctor?" },
    short: {
      es: "En el pueblo está el Centro de Salud (calle 21) y hay consultorios particulares y un dentista. Para urgencias marca 911; los hospitales están en Mérida.",
      en: "In town there is the public Centro de Salud (Calle 21) plus private clinics and a dentist. In an emergency dial 911; hospitals are in Mérida.",
    },
    body: {
      es: `<ul><li><strong>Centro de Salud de Mocochá</strong> (calle 21): consulta general gratuita del sistema público. Horario que aparece en línea: lunes a viernes de 7:30 a 15:00. ${tbd("es", "horario real y si hay guardia de fin de semana.")}</li>
<li><strong>Consultorios particulares y dentista:</strong> hay dos consultorios y un dentista en el pueblo. ${tbd("es", "nombres, ubicación y horarios (con permiso de cada uno).")}</li>
<li><strong>Urgencias:</strong> <a href="tel:911">911</a>. Mira la página de <a href="/emergencias/">Emergencias</a>.</li></ul>
<p>Hospitales, farmacias y cómo funciona el IMSS-Bienestar: en <a href="/vivir-aqui/salud/">Salud</a>.</p>`,
      en: `<ul><li><strong>Centro de Salud de Mocochá</strong> (Calle 21): free general consultations in the public system. Hours shown online: Monday to Friday, 7:30 am to 3 pm. ${tbd("en", "actual hours and whether there is weekend cover.")}</li>
<li><strong>Private clinics and dentist:</strong> there are two doctors' offices and a dentist in town. ${tbd("en", "names, locations and hours (with each one's permission).")}</li>
<li><strong>Emergencies:</strong> <a href="tel:911">911</a>. See the <a href="/en/emergency/">Emergency</a> page.</li></ul>
<p>Hospitals, pharmacies and how IMSS-Bienestar works: see <a href="/en/living-here/health/">Health</a>.</p>`,
    },
  },
  {
    id: "camion", icon: "bus",
    chip: { es: "Tomar el camión", en: "Catch the bus" },
    q: { es: "¿Dónde tomo el camión a Mérida o Motul?", en: "Where do I catch the bus to Mérida or Motul?" },
    short: {
      es: "Los autobuses Mérida–Motul pasan por el centro de Mocochá más o menos cada hora. La parada exacta, la tarifa y la terminal en Mérida están por confirmar.",
      en: "Mérida–Motul buses pass through the centre of Mocochá roughly every hour. The exact stop, the fare and the Mérida terminal are still to be confirmed.",
    },
    body: {
      es: `<p>Mocochá está sobre la carretera Mérida–Motul, así que los autobuses de esa ruta paran en el centro del pueblo. Los agregadores de viajes indican salidas aproximadamente <strong>cada hora</strong> y un viaje completo Mérida–Motul de cerca de 1 h 10 min.</p>
<ul><li>${tbd("es", "dónde es exactamente la parada, cuánto cuesta a Mérida y a Motul, primera y última corrida.")}</li>
<li>${tbd("es", "la línea y la terminal de salida en Mérida (los agregadores mencionan Autobuses del Noreste).")}</li></ul>
<p>Taxis, apps y distancias en <a href="/vivir-aqui/como-moverse/">Cómo moverse</a>.</p>`,
      en: `<p>Mocochá sits on the Mérida–Motul road, so buses on that route stop in the centre of town. Travel aggregators show departures roughly <strong>every hour</strong> and an end-to-end Mérida–Motul ride of about 1 h 10 min.</p>
<ul><li>${tbd("en", "exactly where the stop is, the fare to Mérida and to Motul, first and last departures.")}</li>
<li>${tbd("en", "the bus line and its departure terminal in Mérida (aggregators mention Autobuses del Noreste).")}</li></ul>
<p>Taxis, apps and distances in <a href="/en/living-here/getting-around/">Getting around</a>.</p>`,
    },
  },
  {
    id: "predial", icon: "house",
    chip: { es: "Predial y agua potable", en: "Property tax & water bill" },
    q: { es: "¿Dónde pago el predial y el agua potable?", en: "Where do I pay property tax (predial) and the water bill?" },
    short: {
      es: "En el Palacio Municipal, frente a la plaza. El predial se paga una vez al año, normalmente en los primeros meses; horarios y formas de pago por confirmar.",
      en: "At the Palacio Municipal (town hall) on the plaza. Predial is paid once a year, normally in the first months; hours and payment methods are to be confirmed.",
    },
    body: {
      es: `<p>El <strong>predial</strong> (impuesto anual sobre tu terreno o casa) y el servicio municipal de <strong>agua potable</strong> se pagan en la tesorería del <strong>Palacio Municipal</strong>, frente a la plaza.</p>
<ul><li>Lleva tu recibo anterior o los datos del predio (nombre del titular y número catastral).</li>
<li>En Yucatán es común que los ayuntamientos den descuento por pagar en enero o febrero. ${tbd("es", "si aplica en Mocochá, horario de la tesorería y si aceptan tarjeta o transferencia.")}</li></ul>
<p>Las cuotas de cada año están en la Ley de Ingresos del municipio, que publica el <a href="https://www.congresoyucatan.gob.mx/" rel="noopener">Congreso de Yucatán</a>.</p>`,
      en: `<p><strong>Predial</strong> (the yearly property tax on your land or house) and the municipal <strong>water service</strong> are paid at the treasury window of the <strong>Palacio Municipal</strong>, on the plaza.</p>
<ul><li>Bring last year's receipt or the property details (owner's name and cadastral number).</li>
<li>Town councils in Yucatán commonly give a discount for paying in January or February. ${tbd("en", "whether that applies in Mocochá, treasury hours, and whether cards or transfers are accepted.")}</li></ul>
<p>Each year's rates are set in the municipality's Ley de Ingresos, published by the <a href="https://www.congresoyucatan.gob.mx/" rel="noopener">Yucatán state congress</a>.</p>`,
    },
  },
  {
    id: "mandado", icon: "basket",
    chip: { es: "Hacer el mandado", en: "Buy groceries" },
    q: { es: "¿Dónde hago el mandado?", en: "Where do I buy groceries?" },
    short: {
      es: "Lo del día está en las tiendas, tortillerías y puestos del pueblo; para la compra grande la gente va a Conkal o al norte de Mérida (20 a 30 minutos).",
      en: "Day-to-day basics come from the shops, tortillerías and stalls in town; for a big shop people drive to Conkal or north Mérida (20 to 30 minutes).",
    },
    body: {
      es: `<ul><li><strong>En el pueblo:</strong> tiendas de abarrotes, tortillerías, panadería, pollo, fruta y verdura. Mira <a href="/comer-y-comprar/">Comer y comprar</a>.</li>
<li><strong>Tianguis o día de plaza:</strong> ${tbd("es", "qué día se pone el mercado en la plaza.")}</li>
<li><strong>Súper y compras grandes:</strong> los supermercados y clubes de precio del norte de Mérida quedan a unos 24 km por carretera (Costco y Sam's, según medición de un vecino desde la orilla del pueblo).</li></ul>`,
      en: `<ul><li><strong>In town:</strong> corner shops, tortillerías, a bakery, chicken, fruit and vegetables. See <a href="/en/eat-and-shop/">Eat and shop</a>.</li>
<li><strong>Market day:</strong> ${tbd("en", "which day the market sets up in the plaza.")}</li>
<li><strong>Supermarkets and bulk shopping:</strong> the supermarkets and warehouse clubs of north Mérida are about 24 km away by road (Costco and Sam's, as measured by a neighbour from the edge of town).</li></ul>`,
    },
  },
  {
    id: "paquetes", icon: "pin",
    chip: { es: "Recibir paquetes", en: "Get deliveries" },
    q: { es: "¿Cómo escribo mi dirección para que lleguen los paquetes?", en: "How do I write my address so deliveries arrive?" },
    short: {
      es: "El código postal de Mocochá es 97454 (Toó 97455, Tekat 97456). Escribe calle, número y los cruzamientos («calle 20 #105 x 19 y 21»), y agrega referencias y tu teléfono.",
      en: "Mocochá's postal code is 97454 (Toó 97455, Tekat 97456). Give street, number and the cross streets (“Calle 20 #105 x 19 y 21”), and add landmarks and your phone number.",
    },
    body: {
      es: `<ul><li><strong>Código postal:</strong> <strong>97454</strong> para la cabecera; los listados postales dan 97455 para Toó y 97456 para Tekat. Algunos formularios y apps sugieren por error <strong>97344</strong>: si puedes, corrígelo a 97454.</li>
<li><strong>Cruzamientos:</strong> en Yucatán las direcciones llevan la calle, el número y entre qué calles está: <em>Calle 20 #105 x 19 y 21, Centro, 97454 Mocochá, Yuc.</em></li>
<li><strong>Referencias:</strong> agrega algo visible («casa amarilla frente a la tienda…») y un teléfono con WhatsApp; los repartidores suelen llamar.</li>
<li>${tbd("es", "qué paqueterías sí llegan hasta la puerta y cuáles dejan en Conkal o Mérida.")}</li></ul>`,
      en: `<ul><li><strong>Postal code:</strong> <strong>97454</strong> for the town; postal listings give 97455 for Toó and 97456 for Tekat. Some forms and apps wrongly suggest <strong>97344</strong>: correct it to 97454 if you can.</li>
<li><strong>Cross streets:</strong> Yucatecan addresses give the street, the number and the streets it sits between: <em>Calle 20 #105 x 19 y 21, Centro, 97454 Mocochá, Yuc.</em></li>
<li><strong>Landmarks:</strong> add something visible (“yellow house opposite the shop…”) and a phone number with WhatsApp; couriers usually call.</li>
<li>${tbd("en", "which couriers deliver to the door and which leave parcels in Conkal or Mérida.")}</li></ul>`,
    },
  },
  {
    id: "internet", icon: "wifi",
    chip: { es: "Contratar internet", en: "Get internet" },
    q: { es: "¿Qué internet puedo contratar?", en: "What internet can I get?" },
    short: {
      es: "Hay internet inalámbrico por antena (unos 100 Mb), fibra óptica de hasta un gigabit en parte del pueblo y Starlink; los nombres de los proveedores están por confirmar.",
      en: "There is fixed-wireless internet by antenna (around 100 Mb), gigabit fibre in part of town, and Starlink; provider names are still to be confirmed.",
    },
    body: {
      es: `<p>Un vecino pasó de un servicio por antena de unos 100 Mb a <strong>fibra de un gigabit</strong>, y conserva <strong>Starlink</strong> de respaldo porque los apagones largos también tumban la fibra.</p>
<ul><li>${tbd("es", "nombres de los proveedores de antena y de fibra, y qué calles cubren.")}</li>
<li>Detalles y opciones de respaldo en <a href="/vivir-aqui/agua-luz-internet/#internet">Agua, luz e internet</a>.</li></ul>`,
      en: `<p>One resident went from an antenna service of about 100 Mb to <strong>gigabit fibre</strong>, and keeps <strong>Starlink</strong> as a backup because long power cuts take the fibre down too.</p>
<ul><li>${tbd("en", "names of the antenna and fibre providers, and which streets they cover.")}</li>
<li>Details and backup options in <a href="/en/living-here/water-power-internet/#internet">Water, power and internet</a>.</li></ul>`,
    },
  },
  {
    id: "escuela", icon: "book",
    chip: { es: "Inscribir en la escuela", en: "Enrol in school" },
    q: { es: "¿Cómo inscribo a mis hijos en la escuela?", en: "How do I enrol my children in school?" },
    short: {
      es: "La preinscripción a preescolar, primaria y secundaria públicas se hace en línea con la SEGEY, normalmente en diciembre para el ciclo siguiente.",
      en: "Pre-enrolment for public preschool, primary and secondary school is done online with the state education ministry (SEGEY), normally in December for the following school year.",
    },
    body: {
      es: `<ul><li><strong>Preinscripciones:</strong> en <a href="https://preinscripciones.segey.gob.mx/" rel="noopener">preinscripciones.segey.gob.mx</a>. Necesitas la CURP del alumno. La ventana suele abrir en diciembre.</li>
<li><strong>Escuelas del municipio:</strong> ${tbd("es", "lista con nombre y ubicación de preescolar, primaria y secundaria en la cabecera.")} En Toó, OpenStreetMap registra la primaria rural «5 de Mayo» y un preescolar comunitario CONAFE.</li>
<li>A la hora de entrada y salida hay policías municipales cuidando el cruce frente a las escuelas.</li></ul>`,
      en: `<ul><li><strong>Pre-enrolment:</strong> at <a href="https://preinscripciones.segey.gob.mx/" rel="noopener">preinscripciones.segey.gob.mx</a>. You need the child's CURP. The window usually opens in December.</li>
<li><strong>Schools in the municipality:</strong> ${tbd("en", "a list with the name and location of the preschool, primary and secondary schools in town.")} In Toó, OpenStreetMap records the “5 de Mayo” rural primary school and a CONAFE community preschool.</li>
<li>At drop-off and pick-up times municipal police watch the crossing outside the schools.</li></ul>`,
    },
  },
  {
    id: "basura", icon: "leaf",
    chip: { es: "Sacar la basura", en: "Put the rubbish out" },
    q: { es: "¿Cuándo pasa la basura?", en: "When is rubbish collected?" },
    short: {
      es: "La recolección es municipal; los días y el horario por colonia están por confirmar. Quemar basura es común en la zona, pero contamina y molesta: mejor evítalo.",
      en: "Collection is run by the municipality; days and times by neighbourhood are to be confirmed. Burning rubbish is common in the area, but it pollutes and bothers neighbours: best avoided.",
    },
    body: {
      es: `<p>${tbd("es", "días y horario del camión recolector, costo si lo hay, y qué hacer con ramas, escombro y cacharros.")}</p>
<p>Mientras tanto, pregunta a tus vecinos de calle: ellos saben cuándo pasa. Separa lo orgánico: con gallinas o composta casi no queda basura húmeda.</p>`,
      en: `<p>${tbd("en", "collection days and times, any fee, and what to do with branches, rubble and bulky items.")}</p>
<p>Until then, ask the neighbours on your street: they know when the truck comes. Separate organic waste: with hens or a compost heap there is hardly any wet rubbish left.</p>`,
    },
  },
];
