import type {SortProps, UserProfile} from "chums-types";
import type {CustomerTypeCount, PaceCustomerRow, PaceDivisionRow} from "chums-types/sales";

export interface Month {
    value: string;
    name: string;
}

export interface PaceArgs {
    year: string;
    month: string;
    ARDivisionNo?: string;
    Segment?: string;
    CustomerNo?: string;
    refresh?: boolean | number;
}

export interface DivisionKey {
    ARDivisionNo: string;
}

export interface SegmentKey {
    ARDivisionNo: string;
    Segment: string | null;
}

export interface CustomerKey {
    ARDivisionNo: string;
    CustomerNo: string;
}

export interface Division extends DivisionKey {
    ARDivisionDesc: string;
}

export interface SlowPaceResponse<T = SlowDivisionPaceRow> {
    invoiced?: T[];
    currentInvoiced?: T[];
    timestamp: string;
    error?: string;
}

export interface SlowPace<T = unknown> {
    [key: string]: T;
}

export interface SlowPacePayload<T = unknown> {
    invoiced: T[],
    timestamp: string;
}

export interface PaceRow {
    InvoiceTotal: string | number;
    PrevOpenOrderTotal: string | number;
    OpenOrderTotal: string | number;
    HeldOrderTotal: string | number;
    Pace: string | number;
    budget?: string | number;
    goal?: string | number;
}

export interface SlowPaceRow {
    InvoiceTotal: string | number;
}

export type Status = 'idle' | 'loading' | 'fulfilled' | 'rejected';

export interface PaceState<S = unknown> {
    year: string | null;
    month: string | null;
    status: Status
    error: string|null,
    updated: string | null,
    sort: SortProps<S>
}


export interface ExpandablePaceRow extends PaceDivisionRow {
    expanded?: boolean;
}
export interface DivisionPaceRow extends DivisionKey, PaceRow {
    ARDivisionDesc: string;
    expanded?: boolean;
}

export interface SlowDivisionPaceRow extends DivisionKey, SlowPaceRow {
}

export interface DivisionPaceResponse {
    pace: PaceDivisionRow[];
    timestamp: string;
}

export interface CustomerPaceResponse {
    pace: PaceCustomerRow[];
    timestamp: string;
}

export interface SegmentPaceRow extends SegmentKey, PaceRow {
    Description: string | null;
}

export interface SlowSegmentPaceRow extends SegmentKey, SlowPaceRow {
}

export interface SegmentPaceResponse {
    pace: SegmentPaceRow[];
    timestamp: string;
    error?: string;
}


export interface Segment {
    CustomerType: string | null;
    ReportAsType: string | null
    Description: string | null;
    customerCount: number;
}

export interface SegmentList {
    [key: string]: CustomerTypeCount;
}

export interface CustomerPaceRow extends CustomerKey, PaceRow {
    CustomerName: string;
    Segment: string | null;
}

export interface SlowCustomerPaceRow extends CustomerKey, SlowPaceRow {
    CustomerName: string;
    Segment: string | null;
}

export interface UserValidationResponse {
    valid?: boolean;
    profile?: UserProfile;
    roles?: boolean;
    loaded: string;
}

export interface CustomerFilter {
    arDivisionNo?: string | null;
    segment?: string | null;
}

export type PaceType = 'fast' | 'slow';

export interface PaceResponse<T = unknown> {
    pace: T[];
}

export interface LocalPaceResponse<T = unknown> extends PaceResponse<T> {
    timestamp: string;
}
