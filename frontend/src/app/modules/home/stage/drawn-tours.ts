import type { StageIconName } from './stage-icons';

/** Drawn in the style of the live tours, for the apps that have no page of their own to show. */
export type DrawnTourId = 'check' | 'reports' | 'scan' | 'link' | 'monitor' | 'tools';

export type WaitState = 'done' | 'now' | 'next';
export type Tone = 'good' | 'bad';

/** What a step shows under its title. `{plate}` and `{size}` are what the person wrote or picked. */
export type TourBlock =
    | { kind: 'field'; label: string; field: 'plate' | 'email' }
    | { kind: 'note'; icon: StageIconName; title: string; text: string }
    | { kind: 'options'; options: { icon: StageIconName; title: string; text: string }[] }
    | { kind: 'waits'; waits: { title: string; text: string; state: WaitState }[] }
    | { kind: 'facts'; facts: { name: string; value: string; tone?: Tone }[] }
    | { kind: 'ticks'; ticks: string[] }
    | { kind: 'progress' }
    | { kind: 'photo'; alt: string }
    | { kind: 'face'; text: string }
    | { kind: 'switch'; title: string; text: string }
    | { kind: 'email'; to: string; title: string; text: string }
    | { kind: 'sizes'; sizes: string[] }
    | { kind: 'next'; label: string };

export interface TourStep {
    name: string;
    /** How far the drawing on the left is: how many seals it has, or what it shows. */
    done: number;
    side: { title: string; text: string };
    title: string;
    text: string;
    blocks: TourBlock[];
}

export const PHOTO_SIZES = ['120 KB', '380 KB', '1.1 MB'] as const;

type Say = (en: string, es: string) => string;

const build = (say: Say): Record<DrawnTourId, TourStep[]> => {
    const sealSide = say('Every answer adds a seal.', 'Cada respuesta suma un sello.');
    const fewSeconds = say('This takes a few seconds.', 'Esto toma unos segundos.');
    const askingSource = say('Asking the source', 'Preguntando a la fuente');
    const nextOne = say('Next', 'Después');
    const nobodyTypes = say('Nobody types it again.', 'Nadie lo vuelve a escribir.');
    const fromPhoto = say('From photo to data', 'De la foto a los datos');
    const vehicleRecord = say('Vehicle record', 'Registro del vehículo');
    const claimsHistory = say('Claims history', 'Historial de siniestros');
    const photoOfId = say('Photo of the ID', 'Foto del documento');
    const colombia = 'Colombia';

    return {
        check: [
            {
                name: say('The plate', 'La placa'),
                done: 0,
                side: {
                    title: say('Ask the official source', 'Pregunta a la fuente oficial'),
                    text: sealSide,
                },
                title: say('Which vehicle is it?', '¿Qué vehículo es?'),
                text: say(
                    'Write its plate. This one is a sample.',
                    'Escribe su placa. Esta es de ejemplo.'
                ),
                blocks: [
                    { kind: 'field', label: say('Plate', 'Placa'), field: 'plate' },
                    {
                        kind: 'note',
                        icon: 'card',
                        title: say("Only have the owner's ID?", '¿Solo tienes la cédula del dueño?'),
                        text: say(
                            'You can look it up that way too.',
                            'También puedes buscarlo así.'
                        ),
                    },
                    { kind: 'next', label: say('Ask the registry', 'Preguntar al registro') },
                ],
            },
            {
                name: say('Asking the sources', 'Preguntando a las fuentes'),
                done: 2,
                side: {
                    title: say('Four sources at once', 'Cuatro fuentes a la vez'),
                    text: sealSide,
                },
                title: say('Asking about {plate}', 'Preguntando por {plate}'),
                text: fewSeconds,
                blocks: [
                    {
                        kind: 'waits',
                        waits: [
                            { title: vehicleRecord, text: 'Renault Logan, 2021', state: 'done' },
                            {
                                title: say('Mandatory insurance', 'Seguro obligatorio'),
                                text: say('Valid', 'Vigente'),
                                state: 'done',
                            },
                            {
                                title: say('Traffic fines', 'Multas de tránsito'),
                                text: askingSource,
                                state: 'now',
                            },
                            {
                                title: say('Theft reports', 'Reportes de robo'),
                                text: nextOne,
                                state: 'next',
                            },
                        ],
                    },
                ],
            },
            {
                name: say('The answer', 'La respuesta'),
                done: 4,
                side: {
                    title: say('You know before you pay', 'Lo sabes antes de pagar'),
                    text: say('Four sources, one answer.', 'Cuatro fuentes, una respuesta.'),
                },
                title: say('One thing to settle first', 'Hay algo por resolver primero'),
                text: say(
                    'This is what the official sources say today.',
                    'Esto dicen hoy las fuentes oficiales.'
                ),
                blocks: [
                    {
                        kind: 'facts',
                        facts: [
                            { name: say('Vehicle', 'Vehículo'), value: 'Renault Logan, 2021' },
                            {
                                name: say('Insurance', 'Seguro'),
                                value: say('Valid until August 14', 'Vigente hasta el 14 de agosto'),
                                tone: 'good',
                            },
                            {
                                name: say('Fines', 'Multas'),
                                value: say('1 unpaid, $118', '1 sin pagar, $118'),
                                tone: 'bad',
                            },
                            {
                                name: say('Theft reports', 'Reportes de robo'),
                                value: say('None', 'Ninguno'),
                                tone: 'good',
                            },
                        ],
                    },
                    { kind: 'next', label: say('Ask about another one', 'Preguntar por otro') },
                ],
            },
        ],
        reports: [
            {
                name: say('What to check', 'Qué revisar'),
                done: 0,
                side: {
                    title: say('One PDF, many sources', 'Un PDF, muchas fuentes'),
                    text: say('It writes itself as they answer.', 'Se escribe a medida que responden.'),
                },
                title: say('What do you want to know about?', '¿Sobre qué quieres saber?'),
                text: say('Pick one to see how it goes.', 'Elige uno para ver cómo funciona.'),
                blocks: [
                    {
                        kind: 'options',
                        options: [
                            {
                                icon: 'fleet',
                                title: say('A vehicle', 'Un vehículo'),
                                text: say(
                                    'Owners, fines, crashes, debts',
                                    'Dueños, multas, choques, deudas'
                                ),
                            },
                            {
                                icon: 'user',
                                title: say('A person', 'Una persona'),
                                text: say(
                                    'Identity, courts, background',
                                    'Identidad, juzgados, antecedentes'
                                ),
                            },
                            {
                                icon: 'business',
                                title: say('A company', 'Una empresa'),
                                text: say('Registry, owners, sanctions', 'Registro, dueños, sanciones'),
                            },
                        ],
                    },
                ],
            },
            {
                name: say('Writing it', 'Escribiéndolo'),
                done: 2,
                side: {
                    title: say('Vehicle JKX482', 'Vehículo JKX482'),
                    text: say('Each source fills a page.', 'Cada fuente llena una página.'),
                },
                title: say('Writing your report', 'Escribiendo tu reporte'),
                text: say('9 of 12 sources have answered.', '9 de 12 fuentes ya respondieron.'),
                blocks: [
                    { kind: 'progress' },
                    {
                        kind: 'waits',
                        waits: [
                            {
                                title: vehicleRecord,
                                text: say('Owners and history', 'Dueños e historial'),
                                state: 'done',
                            },
                            {
                                title: say('Fines', 'Multas'),
                                text: say('1 unpaid', '1 sin pagar'),
                                state: 'done',
                            },
                            {
                                title: say('Crashes and claims', 'Choques y siniestros'),
                                text: askingSource,
                                state: 'now',
                            },
                        ],
                    },
                ],
            },
            {
                name: say('Ready to share', 'Listo para compartir'),
                done: 4,
                side: {
                    title: say('Ready in a minute', 'Listo en un minuto'),
                    text: say('Easy to read, easy to send.', 'Fácil de leer, fácil de enviar.'),
                },
                title: say('Your report is ready', 'Tu reporte está listo'),
                text: say(
                    '4 pages, with the most important thing first.',
                    '4 páginas, con lo más importante al principio.'
                ),
                blocks: [
                    {
                        kind: 'facts',
                        facts: [
                            {
                                name: say('Start here', 'Empieza aquí'),
                                value: say('1 unpaid fine, $118', '1 multa sin pagar, $118'),
                                tone: 'bad',
                            },
                            {
                                name: say('Owners', 'Dueños'),
                                value: say('2 since 2021', '2 desde 2021'),
                            },
                            {
                                name: say('Crashes', 'Choques'),
                                value: say('None on record', 'Ninguno registrado'),
                                tone: 'good',
                            },
                            {
                                name: say('Debts', 'Deudas'),
                                value: say('None', 'Ninguna'),
                                tone: 'good',
                            },
                        ],
                    },
                    { kind: 'next', label: say('Start again', 'Empezar de nuevo') },
                ],
            },
        ],
        scan: [
            {
                name: say('Pick a document', 'Elige un documento'),
                done: 0,
                side: { title: fromPhoto, text: nobodyTypes },
                title: say('Which document is it?', '¿Qué documento es?'),
                text: say('Take a photo or upload one.', 'Toma una foto o sube una.'),
                blocks: [
                    {
                        kind: 'options',
                        options: [
                            {
                                icon: 'card',
                                title: say('An ID or a license', 'Una identificación o licencia'),
                                text: say('From any country', 'De cualquier país'),
                            },
                            {
                                icon: 'fleet',
                                title: say('A vehicle document', 'Un documento de vehículo'),
                                text: say('Registration, insurance', 'Matrícula, seguro'),
                            },
                            {
                                icon: 'doc',
                                title: say('An invoice or a letter', 'Una factura o una carta'),
                                text: say('PDF or photo', 'PDF o foto'),
                            },
                        ],
                    },
                ],
            },
            {
                name: say('Reading it', 'Leyéndolo'),
                done: 0,
                side: { title: fromPhoto, text: nobodyTypes },
                title: say('Reading the photo', 'Leyendo la foto'),
                text: fewSeconds,
                blocks: [
                    { kind: 'photo', alt: say('Sample ID card', 'Identificación de ejemplo') },
                    {
                        kind: 'waits',
                        waits: [
                            {
                                title: say('Finding the fields', 'Buscando los campos'),
                                text: say('Name, number, dates', 'Nombre, número, fechas'),
                                state: 'now',
                            },
                        ],
                    },
                ],
            },
            {
                name: say('The data', 'Los datos'),
                done: 1,
                side: {
                    title: say('Every field, ready to use', 'Cada campo, listo para usar'),
                    text: say('Copy it or send it by API.', 'Cópialo o envíalo por API.'),
                },
                title: say('This is what it says', 'Esto es lo que dice'),
                text: say('Check it against the photo.', 'Compáralo con la foto.'),
                blocks: [
                    {
                        kind: 'facts',
                        facts: [
                            {
                                name: say('Full name', 'Nombre completo'),
                                value: 'Maria Montes Ruiz',
                            },
                            {
                                name: say('Document number', 'Número de documento'),
                                value: 'SAMPLE-00000',
                            },
                            {
                                name: say('Date of birth', 'Fecha de nacimiento'),
                                value: '1991-03-14',
                            },
                            { name: say('Expires', 'Vence'), value: '2030-06-02' },
                            {
                                name: say('Looks altered', 'Parece alterado'),
                                value: 'No',
                                tone: 'good',
                            },
                        ],
                    },
                    { kind: 'next', label: say('Read another one', 'Leer otro') },
                ],
            },
        ],
        link: [
            {
                name: say('Who and what', 'A quién y qué'),
                done: 0,
                side: {
                    title: say('One link does it all', 'Un enlace lo hace todo'),
                    text: say('No app, no account.', 'Sin aplicación, sin cuenta.'),
                },
                title: say('Who do you need to check?', '¿A quién necesitas verificar?'),
                text: say('We send them one link.', 'Le enviamos un enlace.'),
                blocks: [
                    {
                        kind: 'field',
                        label: say('Email or phone', 'Correo o teléfono'),
                        field: 'email',
                    },
                    { kind: 'ticks', ticks: [photoOfId, say('A selfie', 'Una selfie')] },
                    { kind: 'next', label: say('Send the link', 'Enviar el enlace') },
                ],
            },
            {
                name: say('They open it', 'Lo abre'),
                done: 2,
                side: {
                    title: say('She is on it', 'Ya está en eso'),
                    text: say('You see each step as it happens.', 'Ves cada paso cuando ocurre.'),
                },
                title: say('Maria opened your link', 'Maria abrió tu enlace'),
                text: say('No need to refresh this page.', 'No hace falta recargar esta página.'),
                blocks: [
                    {
                        kind: 'waits',
                        waits: [
                            {
                                title: say('Link opened', 'Enlace abierto'),
                                text: say('On her phone', 'En su teléfono'),
                                state: 'done',
                            },
                            {
                                title: photoOfId,
                                text: say('Taking it now', 'La está tomando'),
                                state: 'now',
                            },
                            { title: 'Selfie', text: nextOne, state: 'next' },
                        ],
                    },
                ],
            },
            {
                name: say('Their face', 'Su rostro'),
                done: 3,
                side: {
                    title: say('Almost there', 'Ya casi'),
                    text: say('Only the selfie is left.', 'Solo falta la selfie.'),
                },
                title: say('Now a quick selfie', 'Ahora una selfie rápida'),
                text: say('Maria sees this on her phone.', 'Maria ve esto en su teléfono.'),
                blocks: [{ kind: 'face', text: say('Look at the camera', 'Mira a la cámara') }],
            },
            {
                name: say('Done', 'Listo'),
                done: 4,
                side: {
                    title: say('Done in two minutes', 'Listo en dos minutos'),
                    text: say('Every seal is in place.', 'Todos los sellos en su lugar.'),
                },
                title: say('Maria is verified', 'Maria está verificada'),
                text: say('It took 2 minutes and 4 seconds.', 'Tomó 2 minutos y 4 segundos.'),
                blocks: [
                    {
                        kind: 'facts',
                        facts: [
                            {
                                name: say('ID document', 'Identificación'),
                                value: say('Real', 'Real'),
                                tone: 'good',
                            },
                            {
                                name: 'Selfie',
                                value: say('Same person', 'Misma persona'),
                                tone: 'good',
                            },
                            {
                                name: say('Sent to you', 'Enviado a ti'),
                                value: say('Just now', 'Ahora mismo'),
                            },
                        ],
                    },
                    { kind: 'next', label: say('Send another link', 'Enviar otro enlace') },
                ],
            },
        ],
        monitor: [
            {
                name: say('All is well', 'Todo está bien'),
                done: 0,
                side: {
                    title: say('We watch the sources', 'Vigilamos las fuentes'),
                    text: say("So you don't have to.", 'Para que tú no tengas que hacerlo.'),
                },
                title: say('Everything is answering', 'Todo está respondiendo'),
                text: say('These are the ones you use most.', 'Estos son los que más usas.'),
                blocks: [
                    {
                        kind: 'waits',
                        waits: [
                            { title: vehicleRecord, text: colombia, state: 'done' },
                            { title: claimsHistory, text: colombia, state: 'done' },
                            {
                                title: say('Civil registry', 'Registro civil'),
                                text: say('Mexico', 'México'),
                                state: 'done',
                            },
                        ],
                    },
                    { kind: 'next', label: say('What if one stops?', '¿Y si uno se detiene?') },
                ],
            },
            {
                name: say('One stops', 'Uno se detiene'),
                done: 1,
                side: {
                    title: say('You hear it from us', 'Te enteras por nosotros'),
                    text: say('Not from your customers.', 'No por tus clientes.'),
                },
                title: say(
                    'Claims history stopped answering',
                    'El historial de siniestros dejó de responder'
                ),
                text: say(
                    'Colombia. You used it 142 times this month.',
                    'Colombia. Lo usaste 142 veces este mes.'
                ),
                blocks: [
                    {
                        kind: 'switch',
                        title: say('Email me about this service', 'Avísame de este servicio'),
                        text: say(
                            'If it stays down, and when it is back',
                            'Si sigue caído, y cuando vuelva'
                        ),
                    },
                    {
                        kind: 'next',
                        label: say('Show me what happens next', 'Ver qué pasa después'),
                    },
                ],
            },
            {
                name: say('You get an email', 'Recibes un correo'),
                done: 2,
                side: {
                    title: say('And when it is back', 'Y cuando vuelve'),
                    text: say('You can stop checking.', 'Ya no tienes que revisar.'),
                },
                title: say('It is working again', 'Ya volvió a funcionar'),
                text: say('This is the email you get.', 'Este es el correo que recibes.'),
                blocks: [
                    {
                        kind: 'email',
                        to: say('to you, just now', 'para ti, ahora mismo'),
                        title: say('Claims history is back', 'El historial de siniestros volvió'),
                        text: say(
                            'You can run your checks again.',
                            'Ya puedes volver a hacer tus consultas.'
                        ),
                    },
                ],
            },
        ],
        tools: [
            {
                name: say('A heavy photo', 'Una foto pesada'),
                done: 0,
                side: {
                    title: say('Small tools, one click', 'Herramientas de un clic'),
                    text: say('Make a photo lighter.', 'Haz más liviana una foto.'),
                },
                title: say('This photo weighs 4.2 MB', 'Esta foto pesa 4.2 MB'),
                text: say(
                    'Many forms say no to a photo this big.',
                    'Muchos formularios no aceptan una foto tan grande.'
                ),
                blocks: [
                    {
                        kind: 'note',
                        icon: 'scan',
                        title: 'maria.jpg',
                        text: say('4000 by 3000 pixels', '4000 por 3000 píxeles'),
                    },
                    { kind: 'next', label: say('Make it lighter', 'Hacerla más liviana') },
                ],
            },
            {
                name: say('Pick a size', 'Elige un tamaño'),
                done: 1,
                side: {
                    title: say('Same face, less weight', 'El mismo rostro, menos peso'),
                    text: say('Ready to upload anywhere.', 'Lista para subir donde sea.'),
                },
                title: say('Now it weighs {size}', 'Ahora pesa {size}'),
                text: say('Pick what you need it for.', 'Elige para qué la necesitas.'),
                blocks: [
                    {
                        kind: 'sizes',
                        sizes: [
                            say('Email', 'Correo'),
                            say('A form', 'Formulario'),
                            say('Print', 'Impresión'),
                        ],
                    },
                    { kind: 'next', label: say('Try another photo', 'Probar otra foto') },
                ],
            },
        ],
    };
};

/** The words that the drawings on the left carry. */
const drawingWords = (say: Say) => ({
    company: say('Your company', 'Tu empresa'),
    step: say('Step {n} of {total}', 'Paso {n} de {total}'),
    yourVehicle: say('Your vehicle', 'Tu vehículo'),
    waitingRegistry: say('Waiting for the registry', 'Esperando al registro'),
    carDetail: say('2021, gray', '2021, gris'),
    record: say('Record', 'Registro'),
    insurance: say('Insurance', 'Seguro'),
    fines: say('Fines', 'Multas'),
    theft: say('Theft', 'Robo'),
    crashes: say('Crashes', 'Choques'),
    debts: say('Debts', 'Deudas'),
    yourReport: say('Your report', 'Tu reporte'),
    vehicle: say('Vehicle JKX482', 'Vehículo JKX482'),
    empty: say('Empty for now', 'Vacío por ahora'),
    writing: say('Being written', 'Escribiéndose'),
    pages: say('4 pages', '4 páginas'),
    readingSources: say('Reading the sources', 'Leyendo las fuentes'),
    negotiate: say('Negotiate first: 1 unpaid fine', 'Negocia primero: 1 multa sin pagar'),
    idCard: say('Sample ID card', 'Identificación de ejemplo'),
    name: say('Name', 'Nombre'),
    number: say('Number', 'Número'),
    born: say('Born', 'Nacimiento'),
    linkStates: [
        say('No link yet', 'Sin enlace aún'),
        say('Link sent', 'Enlace enviado'),
        say('She opened it', 'Lo abrió'),
        say('Taking the selfie', 'Tomando la selfie'),
        say('Verified', 'Verificada'),
    ],
    linkMessage: say(
        'Hi Maria. Confirm it is you, it takes two minutes.',
        'Hola Maria. Confirma que eres tú, toma dos minutos.'
    ),
    sent: say('Sent', 'Enviado'),
    opened: say('Opened', 'Abierto'),
    id: say('ID', 'ID'),
    face: say('Face', 'Rostro'),
    services: say('Your services', 'Tus servicios'),
    now: say('Now', 'Ahora'),
    monitorStates: [
        say('Everything is answering', 'Todo está respondiendo'),
        say('1 service stopped', '1 servicio se detuvo'),
        say('Everything is back', 'Todo volvió'),
    ],
});

export type DrawingWords = ReturnType<typeof drawingWords>;

const inSpanish = (lang: string): boolean => lang.toLowerCase().startsWith('es');

/** The tours are in English and Spanish, like the live ones. Any other language gets English. */
const sayIn =
    (lang: string): Say =>
    (en, es) =>
        inSpanish(lang) ? es : en;

export const drawnTours = (lang: string): Record<DrawnTourId, TourStep[]> => build(sayIn(lang));
export const wordsOfDrawings = (lang: string): DrawingWords => drawingWords(sayIn(lang));
