export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface RegisterWatchInput {
	/** realestate(부동산) 또는 corporation(법인) */
	target_type: string;
	/** 감시 일수(기본 30, 최소 2) */
	duration_days?: number;
	/** 부동산 고유번호 19자리(부동산일 때 필수) */
	lot_no?: string;
	/** 소유자 성명(부동산일 때 필수) */
	owner_name?: string;
	/** 법인 사업자등록번호 10자리(법인일 때 둘 중 하나 필수) */
	corp_biz_no?: string;
	/** 법인등록번호 13자리(법인일 때 둘 중 하나 필수) */
	corp_reg_no?: string;
	/** 알림 채널(등록 후 변경 불가, 끄기만 가능) */
	notify_channel?: string;
	/** 같은 요청의 중복 등록을 막는 키 */
	idempotency_key?: string;
}
/** 감시 대상 등록(부동산 또는 법인) */
export function registerWatch(input: RegisterWatchInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetWatchStatusInput {
	/** 등록 응답의 target_id 입니다. */
	target_id: string;
}
/** 감시 대상 1건 상태·변동 확인 */
export function getWatchStatus(input: GetWatchStatusInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetWatchChangesInput {
	/** 특정 대상만 볼 때 지정 */
	target_id?: string;
}
/** 변동이 감지된 대상 내역 조회 */
export function getWatchChanges(input: GetWatchChangesInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ListWatchesInput {
}
/** 내 감시 대상 전체 목록 */
export function listWatches(input: ListWatchesInput, options?: ApickOptions): Promise<ApickResponse>;

export interface SetWatchNotifyInput {
	/** 등록 응답의 target_id 입니다. */
	target_id: string;
	/** 알림 채널(끄기는 N) */
	notify_channel: string;
}
/** 알림 끄기(감시 알림 설정 변경) */
export function setWatchNotify(input: SetWatchNotifyInput, options?: ApickOptions): Promise<ApickResponse>;

export interface TerminateWatchInput {
	/** 등록 응답의 target_id 입니다. */
	target_id: string;
}
/** 감시 종료(종료한 대상은 다시 시작 불가) */
export function terminateWatch(input: TerminateWatchInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	registerWatch(input: RegisterWatchInput, options?: ApickOptions): Promise<ApickResponse>;
	getWatchStatus(input: GetWatchStatusInput, options?: ApickOptions): Promise<ApickResponse>;
	getWatchChanges(input: GetWatchChangesInput, options?: ApickOptions): Promise<ApickResponse>;
	listWatches(input: ListWatchesInput, options?: ApickOptions): Promise<ApickResponse>;
	setWatchNotify(input: SetWatchNotifyInput, options?: ApickOptions): Promise<ApickResponse>;
	terminateWatch(input: TerminateWatchInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof registerWatch;
export default main;
