import lib from './index.cjs';

export const registerWatch = lib.registerWatch;
export const getWatchStatus = lib.getWatchStatus;
export const getWatchChanges = lib.getWatchChanges;
export const listWatches = lib.listWatches;
export const setWatchNotify = lib.setWatchNotify;
export const terminateWatch = lib.terminateWatch;
export const createClient = lib.createClient;
export const ApickError = lib.ApickError;
export default lib.default;
