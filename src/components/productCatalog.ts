import type { IEvents } from './base/Events';
import type { IProduct } from '../types';

export class ProductCatalog {
    private products: IProduct[] = [];
    private selectedProduct: IProduct | null = null;

    constructor(private readonly events: IEvents) {}

    saveArrProducts(products: IProduct[]): void {
        this.products = [...products];
        this.events.emit('catalog:changed', { products: this.getArrProducts() });
    }

    getArrProducts(): IProduct[] {
        return [...this.products];
    }

    getProductById(id: string): IProduct | null {
        const product = this.products.find((product) => product.id === id);
        return product || null;
    }

    saveProductForDetailed(product: IProduct): void {
        this.selectedProduct = product;
        this.events.emit('product:selected', { product });
    }

    getProductForDetailed(): IProduct | null {
        return this.selectedProduct;
    }

    
}