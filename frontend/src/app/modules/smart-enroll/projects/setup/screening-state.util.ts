export interface ScreeningChecks {
    criminalHistoryVerification?: boolean | null;
    informationVerification?: boolean | null;
    screening?: boolean | null;
}

/**
 * Whether "Database screening" shows as on. Sign-ups follow the two checks and never the switch, so a
 * project saved with the switch off and a check on is shown as what it really does.
 */
export const isScreeningOn = (documents: ScreeningChecks | null | undefined): boolean =>
    Boolean(documents?.screening || documents?.informationVerification || documents?.criminalHistoryVerification);
