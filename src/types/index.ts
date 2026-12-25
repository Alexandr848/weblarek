export type ApiPostMethods = 'POST' | 'PUT' | 'DELETE';
export type TPayment = 'cash' | 'card' | null;

export interface IApi {
    get<T extends object>(uri: string): Promise<T>;
    post<T extends object>(uri: string, data: object, method?: ApiPostMethods): Promise<T>;
}
export interface IProduct {
    id: string;
    title: string;
    image: string;
    category: string;
    price: number | null;
    description: string;
}

export interface IBuyer {
    payment: TPayment;
    address: string;
    email: string;
    phone: string;
} 

export type OrderFormData = Pick<IBuyer, 'payment' | 'address'>;

export type ContactsFormData = Pick<IBuyer, 'email' | 'phone'>;

export type BuyerChangeEvent =
    | { field: 'payment'; value: IBuyer['payment'] }
    | { field: 'address' | 'email' | 'phone'; value: string };

export interface ProductResponse { 
    total: number; 
    items: IProduct[]; 
}

export interface OrderRequest { 
    payment: TPayment;
    email: string;
    phone: string;
    address: string;
    total: number;
    items: string[]
}

export interface OrderResponse { 
    id: string; 
    total: number }

export interface ValidationData {
    isValid: boolean;
    errors: Partial<Record<keyof IBuyer, string>>;
}
