import { FEATURE_CODE_TO_BLOCK_ID } from './colombia-vehicle-report/colombia-vehicle-report.blocks';
import type { SampleReportData } from './smart-report.service';

const PLATE_ONLY_RUNT_CODE = 'colombia_api_runt_vehicle_by_plate_only';

const isVehicleStep = (step: NonNullable<SampleReportData['steps']>[number]): boolean => {
    const code = step.featureCode ?? step.appFeature?.code;
    return !!code && (code === PLATE_ONLY_RUNT_CODE || code in FEATURE_CODE_TO_BLOCK_ID);
};

/**
 * Leaves out the vehicle report built in the browser, so the server builds it, as it does for the PDF.
 *
 * The browser only knows five of the sources and gives no score. The server prints whatever report it
 * receives, so sending that one hides the rest: city fines, taxes, accidents, owners. A report that
 * came from the server says its `reportType` and is kept.
 */
export const withoutBrowserVehicleReport = <T extends SampleReportData>(sample: T): T => {
    const hasAnswers = Object.keys(sample?.results ?? {}).length > 0 || !!sample?.errors?.length;
    if (!sample?.report || sample.report['reportType'] || !hasAnswers || !sample.steps?.some(isVehicleStep)) {
        return sample;
    }
    const { report: _browserReport, ...rest } = sample;
    return rest as T;
};
