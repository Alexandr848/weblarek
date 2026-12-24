import { Component } from "../../base/Component";
import type { IProduct } from "../../../types";
import type { IEvents } from "../../base/Events";
import { ensureElement } from "../../../utils/utils";

type IBasketCard = IProduct & { index: number };

export class ProductCardBasket extends Component<IBasketCard> {
    private indexElement: HTMLElement;
    private titleElement: HTMLElement;
    private priceElement: HTMLElement;
    private deleteButtonElement: HTMLButtonElement;
    private productId = '';

    constructor(container: HTMLElement, private readonly events: IEvents) {
        super(container);
        this.indexElement = ensureElement<HTMLElement>('.basket__item-index', this.container);
        this.titleElement = ensureElement<HTMLElement>('.card__title', this.container);
        this.priceElement = ensureElement<HTMLElement>('.card__price', this.container);
        this.deleteButtonElement = ensureElement<HTMLButtonElement>('.basket__item-delete', this.container);

        this.deleteButtonElement.addEventListener('click', () => {
            this.events.emit('basket:remove', { id: this.productId });
        });
    }

    set id(value: string) {
        this.productId = value;
    }

    set index(value: number) {
        this.indexElement.textContent = String(value);
    }
    set title(value: string) {
        this.titleElement.textContent = value;
    }
    set price(value: number | null) {
        this.priceElement.textContent = value === null ? 'Бесценно' : `${value} синапсов`;
    }
}