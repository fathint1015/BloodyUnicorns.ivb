import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ContactInput {
    name: string;
    email: string;
    message: string;
    brandCompany: string;
    phone: string;
}
export interface ContactMessage {
    id: ContactId;
    name: string;
    email: string;
    message: string;
    timestamp: bigint;
    brandCompany: string;
    phone: string;
}
export type ContactId = bigint;
export interface backendInterface {
    getContacts(): Promise<Array<ContactMessage>>;
    submitContact(input: ContactInput): Promise<ContactMessage>;
}
