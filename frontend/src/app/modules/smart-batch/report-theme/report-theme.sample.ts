import {
    normalizeReportThemeLocale,
    type ReportThemeLocale,
    type ScoreSettings,
    type VerificationCategory,
    type VerificationCheck,
    type VerificationFinding,
    type VerificationScoreModel,
    type VerificationSource,
} from './report-theme.model';
import { decisionForScore } from './report-theme.format';

const t = (locale: ReportThemeLocale, copy: Record<ReportThemeLocale, string>): string => copy[locale];

interface SampleInputShape {
    verificationScore?: VerificationScoreModel;
    reportId?: string;
    batchName?: string;
    inputData?: Record<string, any>;
    results?: Record<string, any>;
    steps?: { sequence: number; featureCode?: string; appFeature?: { code?: string }; name?: string; enabled?: boolean }[];
    errors?: { step: number; code?: string; message?: string }[];
    scoreProfile?: string;
}

const maskDoc = (val: unknown): string => {
    const s = String(val ?? '').trim();
    if (!s) return '—';
    return s.length <= 4 ? s : `••••${s.slice(-4)}`;
};

const formatCop = (val: unknown): string | null => {
    const num = Number(String(val ?? '').replace(/[^0-9.-]/g, ''));
    if (!Number.isFinite(num) || num <= 0) return null;
    return `$${Math.round(num).toLocaleString('es-CO')} COP`;
};

const firstPayloadByPrefix = (
    results: Record<string, any>,
    steps: { sequence: number; featureCode?: string; appFeature?: { code?: string } }[],
    predicate: (code: string) => boolean
): Record<string, any> | null => {
    for (const step of steps) {
        const code = step.featureCode || step.appFeature?.code || '';
        if (predicate(code) && results[step.sequence]) return results[step.sequence];
    }
    return null;
};

/**
 * Dynamically builds a preview VerificationScoreModel from real template `sampleData`
 * (Colombia Vehicle, Driver, Identity) so previews never hardcode another country's sample.
 */
export const buildScoreModelFromSampleData = (
    sample: SampleInputShape,
    settings: ScoreSettings | null | undefined,
    language: ReportThemeLocale = 'es'
): VerificationScoreModel => {
    const locale = normalizeReportThemeLocale(language);
    const profile = settings?.profile || sample.scoreProfile || 'cabify_driver';
    const input = sample.inputData ?? {};
    const results = sample.results ?? {};
    const rawSteps: NonNullable<SampleInputShape['steps']> = Array.isArray(sample.steps)
        ? sample.steps.filter((s) => s.enabled !== false)
        : [];
    const steps: NonNullable<SampleInputShape['steps']> = rawSteps.length
        ? rawSteps
        : Object.keys(results)
              .map((k) => Number(k))
              .filter((n) => Number.isFinite(n))
              .sort((a, b) => a - b)
              .map((sequence) => ({
                  sequence,
                  enabled: true,
                  featureCode: `step_${sequence}`,
                  name: t(locale, { en: `Step ${sequence}`, es: `Paso ${sequence}`, pt: `Etapa ${sequence}` }),
              }));
    const errors = Array.isArray(sample.errors) ? sample.errors : [];

    if (!steps.length && !Object.keys(results).length && !Object.keys(input).length) {
        return syntheticVerificationScore(profile, locale);
    }

    const runPayload =
        firstPayloadByPrefix(results, steps, (c) => c.includes('vehicle_complete')) ??
        Object.values(results).find((r) => r && typeof r === 'object' && 'informacionGeneral' in r) ??
        null;
    const simitPayload =
        firstPayloadByPrefix(results, steps, (c) => c.includes('simit')) ??
        Object.values(results).find((r) => r && typeof r === 'object' && ('multas' in r || 'fines' in r)) ??
        null;
    const fasecoldaPayload =
        firstPayloadByPrefix(results, steps, (c) => c.includes('valores_fasecolda')) ??
        Object.values(results).find((r) => r && typeof r === 'object' && 'valueModel' in r) ??
        null;
    const claimsPayload =
        firstPayloadByPrefix(results, steps, (c) => c.includes('sinister_fasecolda')) ??
        Object.values(results).find((r) => r && typeof r === 'object' && ('sinister' in r || 'claims' in r)) ??
        null;

    const gen = runPayload?.informacionGeneral ?? {};
    const isVehicle = Boolean(
        runPayload ||
            fasecoldaPayload ||
            profile === 'fleet' ||
            profile === 'vehicle_purchase' ||
            (input['plate'] && !input['fullName'])
    );

    const errSteps = new Set(errors.map((e) => Number(e.step)));
    const checks: VerificationCheck[] = [];
    const findings: VerificationFinding[] = [];
    const sources: VerificationSource[] = [];
    const categories: VerificationCategory[] = [];

    if (isVehicle) {
        const plate = String(gen.noPlaca || runPayload?.plate || input['plate'] || 'DSV067');
        const makeModel = [gen.marca || fasecoldaPayload?.marke, gen.linea || fasecoldaPayload?.line1, gen.modelo]
            .filter(Boolean)
            .join(' ');
        const latestSoat = Array.isArray(runPayload?.soat) ? runPayload.soat[0] : null;
        const latestRtm = Array.isArray(runPayload?.tecnoMecanica) ? runPayload.tecnoMecanica[0] : null;
        const soatOk = latestSoat ? /vigente/i.test(String(latestSoat.estado || '')) : true;
        const rtmOk = latestRtm ? latestRtm.vigente === 'SI' || /vigente|aprobad/i.test(String(latestRtm.estado || '')) : true;
        const fineCount = Array.isArray(simitPayload?.fines)
            ? simitPayload.fines.length
            : Array.isArray(simitPayload?.multas)
              ? simitPayload.multas.length
              : Number(simitPayload?.cantMultasPagar ?? 0);
        const latestVal = Array.isArray(fasecoldaPayload?.valueModel)
            ? fasecoldaPayload.valueModel.find((v: any) => String(v.modelo) === String(gen.modelo)) ??
              fasecoldaPayload.valueModel[0]
            : null;
        const valCop = latestVal?.valor ? formatCop(Number(latestVal.valor) * 1000) : null;
        const claimsCount = Array.isArray(claimsPayload?.sinister) ? claimsPayload.sinister.length : Number(claimsPayload?.totalClaims ?? 0);

        const vehicleStatus: 'clear' | 'review' = soatOk && rtmOk && fineCount === 0 && claimsCount === 0 ? 'clear' : 'review';
        const scoreVal = vehicleStatus === 'clear' ? 1 : 0.85;

        categories.push({
            id: 'vehicle',
            labelKey: 'reportTheme.sample.catVehicle',
            label: t(locale, { en: 'Vehicle', es: 'Vehículo', pt: 'Veículo' }),
            score: scoreVal,
            weight: 0.7,
        });
        categories.push({
            id: 'driving',
            labelKey: 'reportTheme.sample.catDriving',
            label: t(locale, { en: 'Traffic & Fines', es: 'Tránsito y multas', pt: 'Trânsito e multas' }),
            score: fineCount === 0 ? 1 : 0.75,
            weight: 0.3,
        });

        checks.push({
            id: 'vehicle_registry',
            labelKey: 'reportTheme.sample.catVehicle',
            label: t(locale, {
                en: 'Vehicle registry & status',
                es: 'Registro oficial del vehículo',
                pt: 'Registro oficial do veículo',
            }),
            status: 'clear',
            score: 1,
            deduction: 0,
            fields: [
                { labelKey: 'reportTheme.sample.fieldPlate', label: t(locale, { en: 'Plate', es: 'Placa', pt: 'Placa' }), value: plate },
                { labelKey: 'reportTheme.sample.vehicle', label: t(locale, { en: 'Vehicle', es: 'Vehículo', pt: 'Veículo' }), value: makeModel || plate },
                { labelKey: 'reportTheme.sample.status', label: t(locale, { en: 'Status', es: 'Estado', pt: 'Status' }), value: String(gen.estadoDelVehiculo || 'ACTIVO') },
            ],
        });
        checks.push({
            id: 'soat',
            labelKey: 'reportTheme.sample.soat',
            label: t(locale, {
                en: 'Mandatory insurance (SOAT)',
                es: 'Seguro obligatorio (SOAT)',
                pt: 'Seguro obrigatório (SOAT)',
            }),
            status: soatOk ? 'clear' : 'review',
            score: soatOk ? 1 : 0.6,
            deduction: soatOk ? 0 : 0.4,
            fields: [
                { labelKey: 'reportTheme.sample.status', label: t(locale, { en: 'Status', es: 'Estado', pt: 'Status' }), value: latestSoat?.estado || 'VIGENTE' },
                ...(latestSoat?.fechaVencimiento
                    ? [{ labelKey: 'reportTheme.sample.fieldValidUntil', label: t(locale, { en: 'Expires', es: 'Vence', pt: 'Validade' }), value: String(latestSoat.fechaVencimiento) }]
                    : []),
            ],
        });
        checks.push({
            id: 'rtm',
            labelKey: 'reportTheme.sample.rtm',
            label: t(locale, {
                en: 'Technical inspection',
                es: 'Revisión técnico-mecánica',
                pt: 'Inspeção técnico-mecânica',
            }),
            status: rtmOk ? 'clear' : 'review',
            score: rtmOk ? 1 : 0.6,
            deduction: rtmOk ? 0 : 0.4,
            fields: [
                {
                    labelKey: 'reportTheme.sample.status',
                    label: t(locale, { en: 'Status', es: 'Estado', pt: 'Status' }),
                    value: rtmOk
                        ? t(locale, { en: 'Valid', es: 'Vigente', pt: 'Válido' })
                        : String(latestRtm?.estado || t(locale, { en: 'Expired', es: 'Vencida', pt: 'Vencida' })),
                },
                ...(latestRtm?.fechaVencimiento
                    ? [{ labelKey: 'reportTheme.sample.fieldValidUntil', label: t(locale, { en: 'Expires', es: 'Vence', pt: 'Validade' }), value: String(latestRtm.fechaVencimiento) }]
                    : []),
            ],
        });
        if (simitPayload) {
            checks.push({
                id: 'fines',
                labelKey: 'reportTheme.sample.fines',
                label: t(locale, { en: 'Traffic citations', es: 'Comparendos e infracciones', pt: 'Infrações de trânsito' }),
                status: fineCount === 0 ? 'clear' : 'review',
                score: fineCount === 0 ? 1 : 0.75,
                deduction: fineCount === 0 ? 0 : 0.25,
                fields: [{ labelKey: 'reportTheme.sample.fines', label: t(locale, { en: 'Pending', es: 'Pendientes', pt: 'Pendentes' }), value: String(fineCount) }],
            });
        }
        if (valCop) {
            checks.push({
                id: 'valuation',
                labelKey: 'reportTheme.sample.valuation',
                label: t(locale, { en: 'Commercial valuation', es: 'Valoración comercial', pt: 'Avaliação comercial' }),
                status: 'clear',
                score: 1,
                deduction: 0,
                fields: [{ labelKey: 'reportTheme.sample.valuation', label: t(locale, { en: 'Guide value', es: 'Valor guía', pt: 'Valor de referência' }), value: valCop }],
            });
        }

        findings.push({
            tone: vehicleStatus === 'clear' ? 'success' : 'warning',
            titleKey: 'vehicle_status',
            title:
                vehicleStatus === 'clear'
                    ? t(locale, {
                          en: 'Active vehicle & valid coverages',
                          es: 'Vehículo activo y coberturas al día',
                          pt: 'Veículo ativo e coberturas em dia',
                      })
                    : t(locale, {
                          en: 'Check coverage expiry',
                          es: 'Revisar vigencia o hallazgos',
                          pt: 'Verificar validade ou achados',
                      }),
            detailKey: 'vehicle_detail',
            detail: `${plate} · ${makeModel || ''} · ${valCop || t(locale, { en: 'SOAT & inspection verified', es: 'SOAT y técnico-mecánica verificados', pt: 'SOAT e inspeção verificados' })}`,
        });

        for (const s of steps) {
            const hasErr = errSteps.has(s.sequence);
            const hasRes = Boolean(results[s.sequence]);
            sources.push({
                nameKey: s.name || s.featureCode || t(locale, { en: `Step ${s.sequence}`, es: `Paso ${s.sequence}`, pt: `Etapa ${s.sequence}` }),
                name: s.name || s.featureCode || t(locale, { en: `Step ${s.sequence}`, es: `Paso ${s.sequence}`, pt: `Etapa ${s.sequence}` }),
                status: hasErr ? 'error' : hasRes ? 'ok' : 'empty',
                reference: String(s.featureCode || s.sequence),
                consultedAt: '15:42',
            });
        }

        return {
            profile,
            rulesVersion: '1.1.0',
            value: scoreVal,
            decision: decisionForScore(scoreVal),
            coverage: steps.length ? Math.round(((steps.length - errSteps.size) / steps.length) * 100) / 100 : 1,
            confidence: 'high',
            checkCount: checks.length,
            reviewCount: checks.filter((c) => c.status === 'review').length,
            isVehicle: true,
            subjectName: makeModel ? `${plate} · ${makeModel}` : plate,
            documentLabel: t(locale, { en: 'Plate', es: 'Placa', pt: 'Placa' }),
            documentMasked: plate,
            plate,
            licenseClass: [gen.claseVehiculo, gen.tipoServicio].filter(Boolean).join(' · ') || '—',
            reportNumber: sample.reportId || 'SR-CO-VEH-0001',
            issuedLabel: t(locale, {
                en: 'Nov 9, 2026, 13:42 COT',
                es: '9 nov 2026, 13:42 COT',
                pt: '9 nov 2026, 13:42 COT',
            }),
            verificationCode: `VK-${plate}`,
            weightedAverage: scoreVal,
            deductions: Math.round((1 - scoreVal) * 100) / 100,
            eyebrowText: t(locale, {
                en: 'Verification report · Vehicles · Colombia',
                es: 'Informe de verificación · Vehículos · Colombia',
                pt: 'Relatório de verificação · Veículos · Colômbia',
            }),
            coverTitleText: t(locale, {
                en: 'Vehicle verification',
                es: 'Verificación de vehículo',
                pt: 'Verificação de veículo',
            }),
            headlineText:
                vehicleStatus === 'clear'
                    ? t(locale, { en: 'Vehicle approved', es: 'Vehículo aprobado', pt: 'Veículo aprovado' })
                    : t(locale, { en: 'Manual vehicle review', es: 'Revisión manual del vehículo', pt: 'Revisão manual do veículo' }),
            summaryText: t(locale, {
                en: 'Registry status, mandatory insurance, inspection, and traffic history evaluated.',
                es: 'Se verificaron registro oficial, SOAT, técnico-mecánica y comparendos de tránsito.',
                pt: 'Registro oficial, seguro obrigatório, inspeção e histórico de trânsito avaliados.',
            }),
            subjectRows: [
                { label: t(locale, { en: 'Plate', es: 'Placa', pt: 'Placa' }), value: plate, ok: true },
                { label: t(locale, { en: 'Vehicle', es: 'Vehículo', pt: 'Veículo' }), value: makeModel || '—', ok: true },
                { label: 'SOAT', value: latestSoat?.estado || 'VIGENTE', ok: soatOk },
                {
                    label: t(locale, { en: 'Valuation', es: 'Valor comercial', pt: 'Valor comercial' }),
                    value: valCop || (fineCount === 0 ? t(locale, { en: 'Clear', es: 'Sin multas', pt: 'Sem multas' }) : `${fineCount}`),
                    ok: fineCount === 0,
                },
            ],
            categories,
            checks,
            findings,
            sources,
        };
    }

    const r1 = (steps[0] ? results[steps[0].sequence] : null) ?? Object.values(results)[0] ?? {};
    const fullName = String(
        input['fullName'] || r1?.fullName || t(locale, { en: 'Sample Citizen', es: 'Ciudadano de muestra', pt: 'Cidadão de exemplo' })
    );
    const docType = String(input['documentType'] || 'CC');
    const docNum = maskDoc(input['documentNumber'] || r1?.documentNumber || '1000000001');
    const isDriver = Boolean(profile.includes('driver') || sample.batchName?.toLowerCase().includes('conductor'));

    for (const s of steps) {
        const hasErr = errSteps.has(s.sequence);
        const res = results[s.sequence];
        const code = s.featureCode || s.appFeature?.code || '';
        const title = s.name || code.replace(/_/g, ' ') || t(locale, { en: `Check ${s.sequence}`, es: `Consulta ${s.sequence}`, pt: `Consulta ${s.sequence}` });
        const criminalHit =
            Boolean(res?.hasRecord) ||
            (Array.isArray(res?.antecedentes) && res.antecedentes.length > 0) ||
            (Array.isArray(res?.data) && res.data.some((entry: any) => entry?.hasSanctions || entry?.inhabilidad));
        const listHit =
            Boolean(res?.isPep) ||
            Boolean(res?.foundInOFAC) ||
            Boolean(res?.foundInONU) ||
            Boolean(res?.foundInInterpol) ||
            Boolean(res?.foundInEU);
        const judicialCount = Array.isArray(res?.procesos) ? res.procesos.length : 0;
        const hit = criminalHit || listHit;
        const status: 'clear' | 'review' | 'fail' = hit ? 'review' : 'clear';
        const score = hit ? 0.75 : hasErr ? 0.95 : 1;
        const deduction = hit ? 0.08 : 0;
        const detailValue = hasErr
            ? t(locale, { en: 'Source timeout', es: 'No respondió', pt: 'Fonte não respondeu' })
            : hit
              ? t(locale, { en: 'Record found — review', es: 'Hallazgo para revisión', pt: 'Registro encontrado — revisão' })
              : judicialCount > 0
                ? t(locale, {
                      en: `${judicialCount} civil filings (plaintiff)`,
                      es: `${judicialCount} procesos (demandante)`,
                      pt: `${judicialCount} processos (autor)`,
                  })
                : t(locale, { en: 'Clear', es: 'Sin hallazgos', pt: 'Sem ocorrências' });
        checks.push({
            id: code || `step_${s.sequence}`,
            labelKey: title,
            label: title,
            status,
            score,
            deduction,
            fields: [{ labelKey: title, label: t(locale, { en: 'Result', es: 'Resultado', pt: 'Resultado' }), value: detailValue }],
        });
        sources.push({
            nameKey: title,
            name: title,
            status: hasErr ? 'error' : res ? 'ok' : 'empty',
            reference: code || String(s.sequence),
            consultedAt: '15:42',
        });
    }

    const totalDeductions = Math.round(checks.reduce((acc, c) => acc + c.deduction, 0) * 100) / 100;
    const hitChecks = checks.filter((c) => c.status !== 'clear');
    const overallScore = Math.max(0.5, Math.round((1 - Math.min(0.4, totalDeductions)) * 100) / 100);
    const coverage = steps.length ? Math.round(((steps.length - errSteps.size) / steps.length) * 100) / 100 : 1;

    const bgScore = hitChecks.length ? 0.78 : 1;
    categories.push(
        { id: 'identity', labelKey: 'reportTheme.sample.catIdentity', label: t(locale, { en: 'Identity', es: 'Identidad', pt: 'Identidade' }), score: 1, weight: 0.3 },
        { id: 'records', labelKey: 'reportTheme.sample.catBackground', label: t(locale, { en: 'Background', es: 'Antecedentes', pt: 'Antecedentes' }), score: bgScore, weight: 0.35 },
        { id: 'judicial', labelKey: 'reportTheme.sample.catDriving', label: t(locale, { en: 'Judicial & Fiscal', es: 'Judicial y fiscal', pt: 'Judicial e fiscal' }), score: errSteps.size ? 0.95 : 1, weight: 0.2 },
        { id: 'watchlists', labelKey: 'reportTheme.sample.catLists', label: t(locale, { en: 'Lists & PEP', es: 'Listas y PEP', pt: 'Listas e PEP' }), score: 1, weight: 0.15 },
    );

    findings.push({
        tone: 'success',
        titleKey: 'identity_verified',
        title: t(locale, {
            en: 'Document & identity confirmed',
            es: 'Documento e identidad verificados',
            pt: 'Documento e identidade confirmados',
        }),
        detailKey: 'identity_verified_detail',
        detail: `${fullName} · ${docType} ${docNum}`,
    });
    if (hitChecks.length) {
        findings.push({
            tone: 'warning',
            titleKey: 'records_review',
            title: t(locale, {
                en: `${hitChecks.length} check(s) require manual review`,
                es: `${hitChecks.length} consulta(s) con hallazgo para revisión`,
                pt: `${hitChecks.length} verificação(ões) requer(em) revisão manual`,
            }),
            detailKey: 'records_review_detail',
            detail: hitChecks.map((c) => c.label).join(', '),
        });
    }
    if (errSteps.size > 0) {
        findings.push({
            tone: 'info',
            titleKey: 'source_timeout',
            title: t(locale, {
                en: `${errSteps.size} external source did not respond`,
                es: `${errSteps.size} fuente externa no respondió a tiempo`,
                pt: `${errSteps.size} fonte externa não respondeu a tempo`,
            }),
            detailKey: 'source_timeout_detail',
            detail: t(locale, {
                en: `${steps.length - errSteps.size} of ${steps.length} sources verified (${Math.round(coverage * 100)}% coverage).`,
                es: `Se completaron ${steps.length - errSteps.size} de ${steps.length} consultas (${Math.round(coverage * 100)}% de cobertura).`,
                pt: `${steps.length - errSteps.size} de ${steps.length} fontes verificadas (${Math.round(coverage * 100)}% de cobertura).`,
            }),
        });
    } else {
        findings.push({
            tone: 'success',
            titleKey: 'identity_summary',
            title: t(locale, {
                en: 'Official checks completed',
                es: 'Consultas oficiales completadas',
                pt: 'Consultas oficiais concluídas',
            }),
            detailKey: 'identity_detail',
            detail: t(locale, {
                en: `${steps.length} sources verified with ${Math.round(coverage * 100)}% coverage.`,
                es: `Se verificaron ${steps.length} fuentes con cobertura del ${Math.round(coverage * 100)}%.`,
                pt: `${steps.length} fontes verificadas com cobertura de ${Math.round(coverage * 100)}%.`,
            }),
        });
    }

    return {
        profile,
        rulesVersion: '1.1.0',
        value: overallScore,
        decision: decisionForScore(overallScore),
        coverage,
        confidence: 'high',
        checkCount: checks.length,
        reviewCount: hitChecks.length,
        subjectName: fullName,
        documentLabel: docType,
        documentMasked: docNum,
        plate: String(input['plate'] || '—'),
        licenseClass: isDriver ? 'C1' : '—',
        reportNumber: sample.reportId || 'SR-CO-0001',
        issuedLabel: t(locale, {
            en: 'Nov 9, 2026, 13:42 COT',
            es: '9 nov 2026, 13:42 COT',
            pt: '9 nov 2026, 13:42 COT',
        }),
        verificationCode: `VK-SYN-${docNum.slice(-4)}`,
        weightedAverage: overallScore,
        deductions: totalDeductions,
        eyebrowText: t(locale, {
            en: `Verification report · ${isDriver ? 'Drivers' : 'Identity'} · Colombia`,
            es: `Informe de verificación · ${isDriver ? 'Conductores' : 'Identidad'} · Colombia`,
            pt: `Relatório de verificação · ${isDriver ? 'Motoristas' : 'Identidade'} · Colômbia`,
        }),
        coverTitleText: isDriver
            ? t(locale, { en: 'Driver verification', es: 'Verificación de conductor', pt: 'Verificação de motorista' })
            : t(locale, { en: 'Identity verification', es: 'Verificación de identidad', pt: 'Verificação de identidade' }),
        headlineText:
            overallScore >= 0.9
                ? isDriver
                    ? t(locale, { en: 'Driver approved', es: 'Conductor aprobado', pt: 'Motorista aprovado' })
                    : t(locale, { en: 'Identity verified', es: 'Identidad verificada', pt: 'Identidade verificada' })
                : t(locale, { en: 'Manual review', es: 'Revisión manual', pt: 'Revisão manual' }),
        summaryText: t(locale, {
            en: 'Checks summarized across official registries and restrictive lists.',
            es: 'Resumen de consultas en fuentes oficiales y listas de control.',
            pt: 'Resumo das consultas em registros oficiais e listas restritivas.',
        }),
        subjectRows: [
            { label: t(locale, { en: 'Person', es: 'Persona', pt: 'Pessoa' }), value: fullName, ok: true },
            { label: docType, value: docNum, ok: true },
            { label: t(locale, { en: 'Coverage', es: 'Cobertura', pt: 'Cobertura' }), value: `${Math.round(coverage * 100)}%`, ok: coverage >= 0.8 },
            ...(input['plate'] ? [{ label: t(locale, { en: 'Plate', es: 'Placa', pt: 'Placa' }), value: String(input['plate']), ok: true }] : []),
        ],
        categories,
        checks,
        findings,
        sources,
    };
};

const SAMPLE_COPY: Record<ReportThemeLocale, Record<string, string>> = {
    en: {
        catIdentity: 'Identity',
        catBackground: 'Judicial records',
        catDriving: 'Driving',
        catLists: 'Lists and PEP',
        catVehicle: 'Vehicle',
        catCompanies: 'Companies',
        fieldDocument: 'Document',
        fieldDocumentNumber: 'Number',
        fieldName: 'Name',
        fieldRecords: 'Records',
        fieldCompanyRecords: 'Company records',
        fieldClass: 'Class',
        fieldValidUntil: 'Valid until',
        fieldRestriction: 'Restriction',
        fieldMatch: 'Match',
        fieldPlate: 'Plate',
        fieldInsurance: 'Insurance',
        findingListsTitle: 'Name-only match',
        findingListsDetail: 'An international list returned a namesake with no document number.',
        findingInsuranceTitle: 'Mandatory insurance expired',
        findingInsuranceDetail: 'It expired on Oct 31, 2026.',
        findingIdentityTitle: 'Identity confirmed',
        findingIdentityDetail: 'Valid document and the name matches the civil registry.',
        sourceRegistry: 'Civil registry',
        sourceLicense: 'Driver license',
        sourceLists: 'International lists',
        sourceInsurance: 'Mandatory insurance',
        sourceVehicle: 'Vehicle registry',
        sourceCompanies: 'Company registry',
        eyebrowChile: 'Verification report · drivers · Chile',
        titleDriver: 'Driver verification',
        headlineApprove: 'Driver approved',
        headlineReview: 'Manual review',
        headlineReject: 'Driver rejected',
        summaryApprove:
            'Every category responded and no check needs review. The license has a minor restriction (corrective lenses) and the vehicle is registered to someone else, which is common for fleets.',
        summaryReview:
            'Two checks need a manual review. An international list returned a name-only match, and the mandatory insurance has expired. The civil registry confirms the document.',
    },
    es: {
        catIdentity: 'Identidad',
        catBackground: 'Antecedentes',
        catDriving: 'Conducción',
        catLists: 'Listas y PEP',
        catVehicle: 'Vehículo',
        catCompanies: 'Empresas',
        fieldDocument: 'Documento',
        fieldDocumentNumber: 'Número',
        fieldName: 'Nombre',
        fieldRecords: 'Anotaciones',
        fieldCompanyRecords: 'Registros de empresa',
        fieldClass: 'Clase',
        fieldValidUntil: 'Vigencia',
        fieldRestriction: 'Restricción',
        fieldMatch: 'Coincidencia',
        fieldPlate: 'Patente',
        fieldInsurance: 'Seguro',
        findingListsTitle: 'Coincidencia solo por nombre',
        findingListsDetail: 'Una lista internacional devolvió un homónimo sin número de documento.',
        findingInsuranceTitle: 'Seguro obligatorio vencido',
        findingInsuranceDetail: 'Venció el 31/10/2026.',
        findingIdentityTitle: 'Identidad confirmada',
        findingIdentityDetail: 'Documento vigente y el nombre coincide con el registro civil.',
        sourceRegistry: 'Registro civil',
        sourceLicense: 'Licencia de conducir',
        sourceLists: 'Listas internacionales',
        sourceInsurance: 'Seguro obligatorio',
        sourceVehicle: 'Registro de vehículos',
        sourceCompanies: 'Registro de empresas',
        eyebrowChile: 'Informe de verificación · conductores · Chile',
        titleDriver: 'Verificación de conductor',
        headlineApprove: 'Conductor aprobado',
        headlineReview: 'Revisión manual',
        headlineReject: 'Conductor rechazado',
        summaryApprove:
            'Todas las categorías respondieron y ningún chequeo requiere revisión. La licencia tiene una restricción leve (uso de lentes) y el vehículo figura a nombre de otra persona, lo que es habitual en flotas.',
        summaryReview:
            'Dos chequeos requieren revisión. Una lista internacional devolvió un homónimo sin número de documento y el seguro obligatorio está vencido. El registro civil confirma el documento.',
    },
    pt: {
        catIdentity: 'Identidade',
        catBackground: 'Antecedentes',
        catDriving: 'Condução',
        catLists: 'Listas e PEP',
        catVehicle: 'Veículo',
        catCompanies: 'Empresas',
        fieldDocument: 'Documento',
        fieldDocumentNumber: 'Número',
        fieldName: 'Nome',
        fieldRecords: 'Registros',
        fieldCompanyRecords: 'Registros empresariais',
        fieldClass: 'Categoria',
        fieldValidUntil: 'Validade',
        fieldRestriction: 'Restrição',
        fieldMatch: 'Correspondência',
        fieldPlate: 'Placa',
        fieldInsurance: 'Seguro',
        findingListsTitle: 'Correspondência apenas por nome',
        findingListsDetail: 'Uma lista internacional retornou um homônimo sem número de documento.',
        findingInsuranceTitle: 'Seguro obrigatório vencido',
        findingInsuranceDetail: 'Venceu em 31/10/2026.',
        findingIdentityTitle: 'Identidade confirmada',
        findingIdentityDetail: 'Documento válido e o nome corresponde ao registro civil.',
        sourceRegistry: 'Registro civil',
        sourceLicense: 'Carteira de habilitação',
        sourceLists: 'Listas internacionais',
        sourceInsurance: 'Seguro obrigatório',
        sourceVehicle: 'Registro de veículos',
        sourceCompanies: 'Registro de empresas',
        eyebrowChile: 'Relatório de verificação · motoristas · Chile',
        titleDriver: 'Verificação de motorista',
        headlineApprove: 'Motorista aprovado',
        headlineReview: 'Revisão manual',
        headlineReject: 'Motorista rejeitado',
        summaryApprove:
            'Todas as categorias responderam e nenhuma verificação requer revisão. A habilitação possui uma restrição leve (uso de lentes corretivas) e o veículo está registrado em nome de terceiros, o que é comum em frotas.',
        summaryReview:
            'Duas verificações requerem revisão manual. Uma lista internacional retornou um homônimo sem número de documento e o seguro obrigatório está vencido. O registro civil confirma o documento.',
    },
};

const sampleCopy = (language: ReportThemeLocale, key?: string): string | undefined => {
    if (!key) return undefined;
    const id = key.slice(key.lastIndexOf('.') + 1);
    return SAMPLE_COPY[language][id];
};

/** Fills the strings the theme preview already prefers over editor-language translations. */
const withSampleLocale = (model: VerificationScoreModel, language: ReportThemeLocale): VerificationScoreModel => {
    const headlineKey =
        model.decision === 'approve'
            ? 'reportTheme.sample.headlineApprove'
            : model.decision === 'reject'
              ? 'reportTheme.sample.headlineReject'
              : 'reportTheme.sample.headlineReview';
    const summaryKey = model.decision === 'approve' ? 'reportTheme.sample.summaryApprove' : 'reportTheme.sample.summaryReview';
    return {
        ...model,
        eyebrowText: model.eyebrowText || sampleCopy(language, 'reportTheme.sample.eyebrowChile'),
        coverTitleText: model.coverTitleText || sampleCopy(language, 'reportTheme.sample.titleDriver'),
        headlineText: model.headlineText || sampleCopy(language, headlineKey),
        summaryText: model.summaryText || sampleCopy(language, summaryKey),
        categories: model.categories.map((category) => ({
            ...category,
            label: category.label || sampleCopy(language, category.labelKey),
        })),
        checks: model.checks.map((check) => ({
            ...check,
            label: check.label || sampleCopy(language, check.labelKey),
            fields: check.fields.map((field) => ({
                ...field,
                label: field.label || sampleCopy(language, field.labelKey),
            })),
        })),
        findings: model.findings.map((finding) => ({
            ...finding,
            title: finding.title || sampleCopy(language, finding.titleKey),
            detail: finding.detail || sampleCopy(language, finding.detailKey),
        })),
        sources: model.sources.map((source) => ({
            ...source,
            name: source.name || sampleCopy(language, source.nameKey),
        })),
    };
};

/**
 * Synthetic Cabify Chile driver built only from API lookups.
 * Document, license, background, lists, vehicle, and company records.
 * No biometrics, liveness, or face match. Names and numbers are fake.
 */
export const syntheticVerificationScore = (profile: string, language: ReportThemeLocale = 'es'): VerificationScoreModel => {
    const locale = normalizeReportThemeLocale(language);
    const value = 0.89;
    const model: VerificationScoreModel = {
        profile,
        rulesVersion: '1.1.0',
        value,
        decision: decisionForScore(value),
        coverage: 1,
        confidence: 'high',
        checkCount: 13,
        reviewCount: 2,
        subjectName: 'Valentina Prueba Soto',
        documentLabel: 'RUN',
        documentMasked: '••••78-5',
        plate: 'ZZTT99',
        licenseClass: 'B',
        reportNumber: 'SR-2611-0413',
        issuedLabel: t(locale, {
            en: 'Nov 9, 2026, 15:42 CLT',
            es: '9 nov 2026, 15:42 CLT',
            pt: '9 nov 2026, 15:42 CLT',
        }),
        verificationCode: 'VK-3HPL-91KC',
        weightedAverage: 0.9,
        deductions: 0.01,
        categories: [
            { id: 'identity', labelKey: 'reportTheme.sample.catIdentity', score: 1, weight: 0.2 },
            { id: 'background', labelKey: 'reportTheme.sample.catBackground', score: 1, weight: 0.2 },
            { id: 'driving', labelKey: 'reportTheme.sample.catDriving', score: 0.95, weight: 0.2 },
            { id: 'vehicle', labelKey: 'reportTheme.sample.catVehicle', score: 0.7, weight: 0.15 },
            { id: 'lists', labelKey: 'reportTheme.sample.catLists', score: 0.7, weight: 0.15 },
            { id: 'companies', labelKey: 'reportTheme.sample.catCompanies', score: 1, weight: 0.1 },
        ],
        checks: [
            {
                id: 'identity',
                labelKey: 'reportTheme.sample.catIdentity',
                status: 'clear',
                score: 1,
                deduction: 0,
                fields: [
                    { labelKey: 'reportTheme.sample.fieldDocument', value: t(locale, { en: 'Valid', es: 'Vigente', pt: 'Válido' }) },
                    { labelKey: 'reportTheme.sample.fieldName', value: 'Valentina Prueba Soto' },
                    { labelKey: 'reportTheme.sample.fieldDocumentNumber', value: '••••78-5' },
                ],
                noteKey: 'reportTheme.sample.noteIdentity',
            },
            {
                id: 'background',
                labelKey: 'reportTheme.sample.catBackground',
                status: 'clear',
                score: 1,
                deduction: 0,
                fields: [{ labelKey: 'reportTheme.sample.fieldRecords', value: '0' }],
                noteKey: 'reportTheme.sample.noteBackground',
            },
            {
                id: 'driving',
                labelKey: 'reportTheme.sample.catDriving',
                status: 'review',
                score: 0.95,
                deduction: 0.012,
                fields: [
                    { labelKey: 'reportTheme.sample.fieldClass', value: 'B' },
                    { labelKey: 'reportTheme.sample.fieldValidUntil', value: '03/2031' },
                    {
                        labelKey: 'reportTheme.sample.fieldRestriction',
                        value: t(locale, { en: 'Corrective lenses', es: 'Uso de lentes', pt: 'Lentes corretivas' }),
                    },
                ],
                noteKey: 'reportTheme.sample.noteLicense',
            },
            {
                id: 'lists',
                labelKey: 'reportTheme.sample.catLists',
                status: 'review',
                score: 0.7,
                deduction: 0.03,
                fields: [
                    {
                        labelKey: 'reportTheme.sample.fieldMatch',
                        value: t(locale, { en: 'Name only', es: 'Solo nombre', pt: 'Apenas nome' }),
                    },
                ],
                noteKey: 'reportTheme.sample.noteLists',
            },
            {
                id: 'vehicle',
                labelKey: 'reportTheme.sample.catVehicle',
                status: 'review',
                score: 0.7,
                deduction: 0.03,
                fields: [
                    { labelKey: 'reportTheme.sample.fieldPlate', value: 'ZZTT99' },
                    {
                        labelKey: 'reportTheme.sample.fieldInsurance',
                        value: t(locale, {
                            en: 'Expired 31 Oct 2026',
                            es: 'Venció el 31/10/2026',
                            pt: 'Venceu em 31/10/2026',
                        }),
                    },
                ],
                noteKey: 'reportTheme.sample.noteVehicle',
            },
            {
                id: 'companies',
                labelKey: 'reportTheme.sample.catCompanies',
                status: 'clear',
                score: 1,
                deduction: 0,
                fields: [{ labelKey: 'reportTheme.sample.fieldCompanyRecords', value: '0' }],
                noteKey: 'reportTheme.sample.noteCompanies',
            },
        ],
        findings: [
            {
                tone: 'warning',
                titleKey: 'reportTheme.sample.findingListsTitle',
                detailKey: 'reportTheme.sample.findingListsDetail',
            },
            {
                tone: 'warning',
                titleKey: 'reportTheme.sample.findingInsuranceTitle',
                detailKey: 'reportTheme.sample.findingInsuranceDetail',
            },
            {
                tone: 'success',
                titleKey: 'reportTheme.sample.findingIdentityTitle',
                detailKey: 'reportTheme.sample.findingIdentityDetail',
            },
        ],
        sources: [
            { nameKey: 'reportTheme.sample.sourceRegistry', status: 'ok', reference: 'SRCeI', consultedAt: '15:41' },
            { nameKey: 'reportTheme.sample.sourceLicense', status: 'ok', reference: 'SRCeI licencia', consultedAt: '15:41' },
            { nameKey: 'reportTheme.sample.sourceLists', status: 'ok', reference: 'INT-LIST-04', consultedAt: '15:42' },
            { nameKey: 'reportTheme.sample.sourceInsurance', status: 'ok', reference: 'SOAP', consultedAt: '15:42' },
            { nameKey: 'reportTheme.sample.sourceVehicle', status: 'empty', reference: 'RVM', consultedAt: '15:42' },
            { nameKey: 'reportTheme.sample.sourceCompanies', status: 'ok', reference: 'SII', consultedAt: '15:42' },
        ],
    };
    return withSampleLocale(model, locale);
};

const withDisplayFields = (
    model: VerificationScoreModel,
    format: 'unit' | 'percent' = 'percent',
    language: ReportThemeLocale = 'es'
): VerificationScoreModel => {
    const locale = normalizeReportThemeLocale(language);
    const decisionLabel =
        model.headlineText ||
        (model.decision === 'approve'
            ? t(locale, { en: 'Approved', es: 'Aprobado', pt: 'Aprovado' })
            : model.decision === 'reject'
              ? t(locale, { en: 'Rejected', es: 'Rechazado', pt: 'Rejeitado' })
              : t(locale, { en: 'Manual review', es: 'Revisión manual', pt: 'Revisão manual' }));
    const scoreText = format === 'unit' ? model.value.toFixed(2) : `${Math.round(model.value * 100)}%`;
    const confidenceLabel =
        model.confidence === 'high'
            ? t(locale, { en: 'High', es: 'Alta', pt: 'Alta' })
            : model.confidence === 'low'
              ? t(locale, { en: 'Low', es: 'Baja', pt: 'Baixa' })
              : t(locale, { en: 'Medium', es: 'Media', pt: 'Média' });
    return {
        ...model,
        scoreDisplay: model.scoreDisplay ?? `${scoreText} — ${decisionLabel}`,
        coverageDisplay: model.coverageDisplay ?? `${Math.round(model.coverage * 100)}%`,
        confidenceLabel: model.confidenceLabel ?? confidenceLabel,
        decisionLabel: model.decisionLabel ?? decisionLabel,
    };
};

/** Keep a live score. Build from real sampleData when present, or synthetic fallback when empty. */
export const ensureVerificationSample = <T extends SampleInputShape>(
    sample: T,
    settings: ScoreSettings | null | undefined,
    language: ReportThemeLocale = 'es'
): T => {
    if (!settings?.enabled) return sample;
    const locale = normalizeReportThemeLocale(language);
    const format = settings.format === 'unit' ? 'unit' : 'percent';
    if (sample.verificationScore && typeof sample.verificationScore === 'object') {
        return { ...sample, verificationScore: withDisplayFields(sample.verificationScore, format, locale) };
    }
    return {
        ...sample,
        verificationScore: withDisplayFields(buildScoreModelFromSampleData(sample, settings, locale), format, locale),
    };
};
