import { Component } from "../../base/Component";
import { ensureElement } from "../../../utils/utils";

interface IBasketViewData {
    items: HTMLElement[];
    price: number;
}

export class BasketView extends Component<IBasketViewData> {
    private listElement: HTMLElement;
    private priceElement: HTMLElement;
    private orderButton: HTMLButtonElement;

    constructor(container: HTMLElement) {
        super(container);
        this.listElement = ensureElement<HTMLElement>('.basket__list', this.container);
        this.priceElement = ensureElement<HTMLElement>('.basket__price', this.container);
        this.orderButton = ensureElement<HTMLButtonElement>('.basket__button', this.container);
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

    setDisabled(value: boolean): void {
        this.orderButton.disabled = value;
    }
}