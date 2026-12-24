import type { IEvents } from './base/Events';
import type { IProduct } from '../types';

export class Basket {
    private selectedProducts: IProduct[] = [];

    constructor(private readonly events: IEvents) {}

    getProductsInBasket(): IProduct[] {
        return [...this.selectedProducts];
    }

    addProductInArrBasket(product: IProduct): void {
        if (product.price === null || this.checkAvailabilityProductInBasket(product.id)) {
            return;
        }

        this.selectedProducts.push(product);
        this.emitChanged();
    }

    delProductInArrBasket(id: string): void {
        const products = this.selectedProducts.filter(product => product.id !== id);
        if (products.length === this.selectedProducts.length) {
            return;
        }

        this.selectedProducts = products;
        this.emitChanged();
    }

    clearBasket(): void {
        if (this.selectedProducts.length === 0) {
            return;
        }

        this.selectedProducts = [];
        this.emitChanged();
    }

    getPriceProducts(): number {
        return this.selectedProducts.reduce((total, product) => total + (product.price ?? 0), 0);
    }

    getColProducts(): number {
        return this.selectedProducts.length;
    }

    checkAvailabilityProductInBasket(productId: string): boolean {
        return this.selectedProducts.some((product) => product.id === productId);
    }

    private emitChanged(): void {
        this.events.emit('basket:changed', {
            products: this.getProductsInBasket(),
            count: this.getColProducts(),
            total: this.getPriceProducts()
        });
    }
}