import { Component } from '../../base/Component';
import type { IProduct } from '../../../types';
import type { IEvents } from '../../base/Events';
import { ensureElement } from '../../../utils/utils';
import { CDN_URL, categoryMap } from '../../../utils/constants';

type CategoryKey = keyof typeof categoryMap;

export class ProductCardPreview extends Component<IProduct> {
    private titleElement: HTMLElement;
    private categoryElement: HTMLElement;
    private priceElement: HTMLElement;
    private descriptionElement: HTMLElement;
    private imageElement: HTMLImageElement;
    private buttonAddBasket: HTMLButtonElement;
    private productId = '';
    private isInBasket = false;

    constructor(container: HTMLElement, private readonly events: IEvents) {
        super(container);
        this.titleElement = ensureElement<HTMLElement>('.card__title', this.container);
        this.categoryElement = ensureElement<HTMLElement>('.card__category', this.container);
        this.priceElement = ensureElement<HTMLElement>('.card__price', this.container);
        this.descriptionElement = ensureElement<HTMLElement>('.card__text', this.container);
        this.imageElement = ensureElement<HTMLImageElement>('.card__image', this.container);
        this.buttonAddBasket = ensureElement<HTMLButtonElement>('.card__button', this.container);

        this.buttonAddBasket.addEventListener('click', () => {
        if (this.isInBasket) {
            this.events.emit('basket:remove', { id: this.productId });
        } else {
            this.events.emit('basket:add', { id: this.productId });
        }
    });
    }

    set id(value: string) {
        this.productId = value;
    }

    set title(value: string) {
        this.titleElement.textContent = value;
    }

    set category(value: string) {
        this.categoryElement.textContent = value;

        for (const key in categoryMap) {
            this.categoryElement.classList.toggle(
                categoryMap[key as CategoryKey],
                key === value
            );
        }
    }

    set description(value: string) {
        this.descriptionElement.textContent = value;
    }

    set image(value: string) {
        this.imageElement.src = `${CDN_URL}${value}`;
    }

    set price(value: number | null) {
        this.priceElement.textContent = value === null ? 'Бесценно' : `${value} синапсов`;
        this.buttonAddBasket.disabled = value === null;
    }

    setInBasket(value: boolean): void {
    this.isInBasket = value;
    this.buttonAddBasket.textContent = value
        ? 'Удалить из корзины'
        : 'В корзину';
}
}