'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	registerWatch: { path: "/rest/registry_watch", method: "POST" },
	getWatchStatus: { path: "/rest/registry_watch/status", method: "POST" },
	getWatchChanges: { path: "/rest/registry_watch/changed", method: "POST" },
	listWatches: { path: "/rest/registry_watch/list", method: "POST" },
	setWatchNotify: { path: "/rest/registry_watch/notify", method: "POST" },
	terminateWatch: { path: "/rest/registry_watch/terminate", method: "POST" },
};

/** 감시 대상 등록(부동산 또는 법인) */
function registerWatch(input, options) {
	return request(OPS.registerWatch, input, options);
}

/** 감시 대상 1건 상태·변동 확인 */
function getWatchStatus(input, options) {
	return request(OPS.getWatchStatus, input, options);
}

/** 변동이 감지된 대상 내역 조회 */
function getWatchChanges(input, options) {
	return request(OPS.getWatchChanges, input, options);
}

/** 내 감시 대상 전체 목록 */
function listWatches(input, options) {
	return request(OPS.listWatches, input, options);
}

/** 알림 끄기(감시 알림 설정 변경) */
function setWatchNotify(input, options) {
	return request(OPS.setWatchNotify, input, options);
}

/** 감시 종료(종료한 대상은 다시 시작 불가) */
function terminateWatch(input, options) {
	return request(OPS.terminateWatch, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		registerWatch: bind(registerWatch),
		getWatchStatus: bind(getWatchStatus),
		getWatchChanges: bind(getWatchChanges),
		listWatches: bind(listWatches),
		setWatchNotify: bind(setWatchNotify),
		terminateWatch: bind(terminateWatch),
	};
}

module.exports = registerWatch;
module.exports.default = registerWatch;
Object.assign(module.exports, { registerWatch, getWatchStatus, getWatchChanges, listWatches, setWatchNotify, terminateWatch, createClient, ApickError });
