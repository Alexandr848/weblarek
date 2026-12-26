import { Component } from "../../base/Component";
import { ensureElement } from "../../../utils/utils";
import type { IEvents } from "../../base/Events";

interface IBasketViewData {
    items: HTMLElement[];
    price: number;
    disabled: boolean;
}

export class BasketView extends Component<IBasketViewData> {
    private listElement: HTMLElement;
    private priceElement: HTMLElement;
    private orderButton: HTMLButtonElement;

    constructor(container: HTMLElement, private readonly events: IEvents) {
        super(container);
        this.listElement = ensureElement<HTMLElement>('.basket__list', this.container);
        this.priceElement = ensureElement<HTMLElement>('.basket__price', this.container);
        this.orderButton = ensureElement<HTMLButtonElement>('.basket__button', this.container);
        
        this.orderButton.addEventListener('click', () => {
            this.events.emit('order:clicked');
        })
    }

    set items(items: HTMLElement[]) {
        this.listElement.innerHTML = '';
        items.forEach(item => {
            this.listElement.appendChild(item);
        })
    }

    set price(value: number) {
        this.priceElement.textContent = `${value} синапсов`
    }

    set disabled(value: boolean) {
        this.orderButton.disabled = value;
    }
}