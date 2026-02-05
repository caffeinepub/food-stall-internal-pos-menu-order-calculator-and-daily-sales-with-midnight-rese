import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface SalesDay {
    date: string;
    orders: Array<Order>;
    totalSales: number;
}
export interface MenuItem {
    name: string;
    price: number;
}
export type Time = bigint;
export interface Order {
    total: number;
    timestamp: Time;
    items: Array<OrderItem>;
}
export interface OrderItem {
    menuItem: MenuItem;
    quantity: bigint;
}
export interface backendInterface {
    addMenuItem(name: string, price: number): Promise<void>;
    createOrder(items: Array<[string, bigint]>): Promise<number>;
    deleteMenuItem(name: string): Promise<void>;
    endDay(): Promise<void>;
    getDailySales(): Promise<{
        orders: Array<Order>;
        totalSales: number;
    }>;
    getMenu(): Promise<Array<MenuItem>>;
    getSalesHistory(): Promise<Array<SalesDay>>;
    setCurrentDay(day: string): Promise<void>;
    updateMenuItem(name: string, price: number): Promise<void>;
}
