import { ProductCard } from "./ProductCard";
import type { IProduct } from "../../../types";
import { ensureElement } from "../../../utils/utils";

type IBasketCard = Pick<IProduct, 'title' | 'price'> & {
    index: number;
};

export class ProductCardBasket extends ProductCard<IBasketCard> {
    private indexElement: HTMLElement;
    private deleteButtonElement: HTMLButtonElement;

    constructor(container: HTMLElement, onRemove: () => void) {
        super(container);
        this.indexElement = ensureElement<HTMLElement>('.basket__item-index', this.container);
        this.deleteButtonElement = ensureElement<HTMLButtonElement>('.basket__item-delete', this.container);

        this.deleteButtonElement.addEventListener('click', () => onRemove());
    }

    set index(value: number) {
        this.indexElement.textContent = String(value);
    }
}