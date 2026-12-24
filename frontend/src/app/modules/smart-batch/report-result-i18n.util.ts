/**
 * Words for the label/value rows of a result table, applied only while drawing.
 * The rows keep their original strings: exports and column keys use them, and
 * stored server text is read elsewhere (e.g. to decide on a retry).
 */

export type TranslateFn = (key: string) => string;

/** i18n id -> the labels it stands for, lowercased and without spaces. */
const FIELD_ALIASES: Record<string, string[]> = {
    documentNumber: ['documentnumber', 'documento', 'númerodedocumento'],
    documentType: ['documenttype', 'tipodocumento', 'tipodedocumento'],
    fullName: ['fullname', 'nombrecompleto'],
    firstName: ['firstname', 'nombres'],
    lastName: ['lastname', 'apellidos', 'apellido'],
    arrayName: ['arrayname'],
    name: ['name', 'nombre'],
    dateOfBirth: ['dateofbirth', 'fechanacimiento'],
    gender: ['gender'],
    nationality: ['nationality'],
    address: ['address'],
    city: ['city', 'ciudad'],
    country: ['country'],
    department: ['department', 'departamento'],
    municipality: ['municipality', 'municipio'],
    email: ['email'],
    phone: ['phone'],
    status: ['status', 'estado'],
    type: ['type', 'tipo'],
    date: ['date', 'fecha'],
    code: ['code'],
    message: ['message'],
    details: ['details'],
    description: ['description'],
    summary: ['summary'],
    result: ['result'],
    records: ['records'],
    total: ['total'],
    score: ['score'],
    category: ['category'],
    entity: ['entity', 'entidad'],
    valid: ['valid'],
    expirationDate: ['expirationdate', 'fechavencimiento', 'fechadevencimiento', 'vence', 'vencimiento'],
    issueDate: ['issuedate', 'fechaexpedicion', 'expedida'],
    // The Procuraduría answers `isRequired: true` when the person has records, not when they are wanted.
    isRequired: ['isrequired'],
    hasRecord: ['hasrecord'],
    citizen: ['citizen'],
    legend: ['legend'],
    antecedentes: ['antecedentes'],
    sanciones: ['sanciones'],
    instancias: ['instancias'],
    delitos: ['delitos'],
    inhabilidades: ['inhabilidades'],
    plate: ['plate', 'placa', 'noplaca'],
    brand: ['brand', 'marca'],
    model: ['model', 'modelo'],
    year: ['year', 'año'],
    line: ['line', 'línea', 'linea'],
    color: ['color'],
    vehicle: ['vehicle', 'vehículo'],
    vehicleClass: ['class', 'clase', 'clasevehiculo'],
    serviceType: ['service', 'servicio'],
    fuel: ['fuel', 'combustible', 'tipocombustible'],
    body: ['carrocería', 'tipocarroceria'],
    engine: ['motor', 'enginenumber'],
    chassis: ['chasis', 'nochasis'],
    registrationDate: ['registrationdate', 'fechamatrícula'],
    vehicleStatus: ['estadovehículo'],
    trafficAuthority: ['organismo', 'organismotránsito'],
    liens: ['prendas', 'garantías'],
    encumbrances: ['gravámenes'],
    armored: ['blindado'],
    dianValidation: ['validacióndian'],
    requests: ['solicitudes'],
    policy: ['póliza'],
    validityStart: ['vigencia', 'vigenciadesde'],
    insurer: ['aseguradora'],
    certificate: ['certificado', 'certificatedownload'],
    current: ['vigente'],
    totalGeneral: ['totalgeneral'],
    finesToPay: ['multasapagar'],
    goodStanding: ['pazysalvo'],
    suspended: ['suspendida'],
    cancelled: ['cancelada'],
    finesQueried: ['multasenconsulta'],
    fines: ['multas'],
    fine: ['multa'],
    note: ['nota'],
    resolution: ['resolución'],
    ticketDate: ['fechacomparendo'],
    debtStatus: ['estadocartera'],
    amountDue: ['valorapagar'],
    offender: ['infractor'],
    infraction: ['infracción'],
    totalAgreements: ['totalacuerdos'],
    paymentAgreements: ['acuerdosdepago', 'paymentagreements'],
    agreement: ['acuerdo'],
    claimsHistory: ['historialdesiniestros'],
    totalClaims: ['totalsiniestros'],
    claim: ['siniestro'],
    fasecoldaCode: ['códigofasecolda'],
    typology: ['tipología'],
    transmission: ['transmisión', 'transmission'],
    brakes: ['frenos'],
    modelValues: ['valorespormodelo'],
    value: ['valor'],
    program: ['programa', 'program'],
    title: ['title', 'título'],
    certificationDate: ['fechadecertificación', 'certificationdate'],
    signatureDate: ['fechadefirma'],
    sex: ['sex', 'sexo'],
    make: ['make', 'mark'],
    vehicleType: ['vehicletype'],
    typeOfService: ['servicetype', 'tiposervicio'],
    expeditionDate: ['expeditiondate'],
    hasRecords: ['hasrecords'],
    truncated: ['…truncated'],
    expeditionPlace: ['expeditionplace', 'lugarexpedicion', 'lugardeexpedición'],
    isAlive: ['isalive'],
    consultedSubject: ['consultedsubject'],
    pagination: ['pagination'],
    page: ['page'],
    pages: ['pages'],
    recordsPerPage: ['recordsperpage'],
    certificateCode: ['certificatecode'],
    reportingEntity: ['reportingentity'],
    legalStatus: ['legalstatus'],
    detail: ['detail'],
    reportedName: ['reportedname'],
    foundIn: ['foundin'],
    consultedAt: ['consultedat'],
    documentStatus: ['documentstatus'],
    pdfBase64: ['pdfbase64'],
    firstSurname: ['firstsurname'],
    secondSurname: ['secondsurname'],
    admissionStatus: ['admissionstatus'],
    identification: ['identification'],
    prison: ['prison'],
    uniqueNumber: ['uniquenumber'],
    searchDate: ['searchdate'],
    found: ['found'],
    isFiscallyResponsible: ['isfiscallyresponsible'],
    certifiedDocumentType: ['certifieddocumenttype'],
    certifiedDocumentNumber: ['certifieddocumentnumber'],
    documentNumberMatches: ['documentnumbermatches'],
    rawText: ['rawtext'],
    extracted: ['extracted'],
    declarant: ['declarant'],
    declaration: ['declaration'],
    declarationStatus: ['declarationstatus'],
    positionContractor: ['positioncontractor'],
    publicationDate: ['publicationdate'],
    publicationType: ['publicationtype'],
    list: ['list'],
    appeal: ['appeal'],
    codeRoom: ['coderoom'],
    consOffice: ['consoffice'],
    corporation: ['corporation'],
    court: ['court'],
    courtOfepms: ['courtofepms'],
    filingNumber: ['filingnumber'],
    receiptDate: ['receiptdate'],
    representative: ['representative'],
    debtorType: ['debtortype'],
    bulletinNumber: ['bulletinnumber'],
    cutOffDate: ['cutoffdate'],
    totalAmount: ['totalamount'],
    entities: ['entities'],
    debts: ['debts'],
    entityCode: ['entitycode'],
    obligationNumber: ['obligationnumber'],
    amount: ['amount'],
    agreementNumber: ['agreementnumber'],
    startDate: ['startdate'],
    endDate: ['enddate'],
    query: ['query'],
    lang: ['lang'],
    keywords: ['keywords'],
    riskScore: ['riskscore'],
    riskLevel: ['risklevel'],
    totalArticles: ['totalarticles'],
    articles: ['articles'],
    fullLink: ['fulllink'],
    programs: ['programs'],
    citizenship: ['citizenship'],
    placeOfBirth: ['placeofbirth'],
    remarks: ['remarks'],
    identifications: ['identifications'],
    identifiers: ['identifiers'],
    addresses: ['addresses'],
    totalCards: ['totalcards'],
    cards: ['cards'],
    arrestWarrants: ['arrestwarrants'],
    issuingCountryId: ['issuingcountryid'],
    charge: ['charge'],
    weight: ['weight'],
    height: ['height'],
    languagesSpokenIds: ['languagesspokenids'],
    sexId: ['sexid'],
    countryOfBirthId: ['countryofbirthid'],
    distinguishingMarks: ['distinguishingmarks'],
    eyesColorsId: ['eyescolorsid'],
    hairsId: ['hairsid'],
    schema: ['schema'],
    aliases: ['aliases'],
    birthDate: ['birthdate'],
    countries: ['countries'],
    sanctions: ['sanctions'],
    firstSeen: ['firstseen'],
    lastSeen: ['lastseen'],
    foundInEUFinancialSanctions: ['foundineufinancialsanctions'],
};

/** i18n id -> the whole values it stands for, lowercased. */
const VALUE_ALIASES: Record<string, string[]> = {
    recordNotFound: ['record not found.', 'record not found'],
    ownersDontMatch: ['current_owners_dont_match'],
    noFines: ['sin multas registradas'],
    noFinesUnconfirmed: ['sin multas en consulta por placa; paz y salvo no confirmado en esta consulta'],
    noAgreements: ['sin acuerdos registrados'],
    noClaimsHistory: ['sin historial registrado'],
    noClaims: ['sin siniestros registrados'],
    yes: ['sí', 'true'],
    no: ['no', 'false'],
    expiredOrLast: ['no (vencida o última registrada)'],
    unknown: ['unknown'],
    none: ['none'],
    omitted: ['[omitted]'],
    fieldsOmitted: ['additional fields omitted'],
};

const invert = (table: Record<string, string[]>): Map<string, string> =>
    new Map(Object.entries(table).flatMap(([id, aliases]) => aliases.map((alias) => [alias, id] as const)));

const FIELD_IDS = invert(FIELD_ALIASES);
const VALUE_IDS = invert(VALUE_ALIASES);

/** Joiners used by flattened paths and by the step presenters. */
const LABEL_SEPARATORS = /( › | — | · )/;

const translated = (translate: TranslateFn, key: string, fallback: string): string => {
    const text = translate(key);
    return text && text !== key ? text : fallback;
};

const translatePart = (part: string, translate: TranslateFn): string => {
    const numbered = /^(.*?)( \d+)$/.exec(part);
    const word = numbered ? numbered[1] : part;
    const id = FIELD_IDS.get(word.toLowerCase().replace(/\s+/g, ''));
    if (!id) {
        const list = /^found ?in (.+)$/i.exec(part);
        return list ? `${translated(translate, 'smartReport.resultField.foundInList', 'Found In')} ${list[1]}` : part;
    }
    return translated(translate, `smartReport.resultField.${id}`, word) + (numbered?.[2] ?? '');
};

/** Unknown words stay as they are: result keys are open-ended. */
export const translateResultLabel = (label: string, translate: TranslateFn): string =>
    String(label ?? '')
        .split(LABEL_SEPARATORS)
        .map((part, index) => (index % 2 ? part : translatePart(part, translate)))
        .join('');

export const translateResultValue = (value: string, translate: TranslateFn): string => {
    const id = VALUE_IDS.get(String(value ?? '').trim().toLowerCase());
    return id ? translated(translate, `smartReport.resultValue.${id}`, value) : value;
};
