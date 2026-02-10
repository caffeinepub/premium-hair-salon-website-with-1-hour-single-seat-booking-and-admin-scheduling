import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Service {
    id: bigint;
    name: string;
    price: bigint;
}
export type Time = bigint;
export interface Appointment {
    id: bigint;
    service: Service;
    customerName: string;
    contactInfo: string;
    isBlockedSlot: boolean;
    timeSlot: Time;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addService(name: string, price: bigint): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    blockTimeSlot(timeSlot: Time): Promise<void>;
    cancelAppointment(appointmentId: bigint): Promise<void>;
    createAppointment(timeSlot: Time, serviceId: bigint, customerName: string, contactInfo: string): Promise<bigint>;
    getAllAppointments(): Promise<Array<Appointment>>;
    getAvailableSlots(date: bigint): Promise<Array<Time>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getServices(): Promise<Array<Service>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
}
