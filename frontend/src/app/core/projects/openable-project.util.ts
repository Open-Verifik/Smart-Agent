/** Shown when the signed-in account can't open a project, in every product. */
export const PROJECT_NOT_IN_ACCOUNT_KEY = 'smartAccessProjects.detail.notInThisAccount';

/**
 * The server answers a project this account can't open with an empty object, not an error.
 * Only a project with an id is a project.
 */
export const openableProject = <T extends { _id?: string }>(data: T | null | undefined): T | null =>
    data?._id ? data : null;
