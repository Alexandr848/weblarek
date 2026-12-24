import { Component } from '../../base/Component';
import type { IProduct } from '../../../types';
import type { IEvents } from '../../base/Events';
import { ensureElement } from '../../../utils/utils';
import { CDN_URL, categoryMap } from '../../../utils/constants';

type CategoryKey = keyof typeof categoryMap;
export type TCardCatalog = Pick<IProduct, 'image' | 'category'>;

export class ProductCardCatalog extends Component<IProduct> {
    private titleElement: HTMLElement;
    private priceElement: HTMLElement;
    private imageElement: HTMLImageElement;
    private categoryElement: HTMLElement;
    private productId = '';

    constructor(container: HTMLElement, private readonly events: IEvents) {
        super(container);
        this.titleElement = ensureElement<HTMLElement>('.card__title', this.container);
        this.priceElement = ensureElement<HTMLElement>('.card__price', this.container);
        this.imageElement = ensureElement<HTMLImageElement>('.card__image', this.container);
        this.categoryElement = ensureElement<HTMLElement>('.card__category', this.container);

        this.container.addEventListener('click', () => {
            this.events.emit('card:select', { id: this.productId });
        });
    }

    set id(value: string) {
        this.productId = value;
    }

    set title(value: string) {
        this.titleElement.textContent = String(value);
    }

    set price(value: number | null) {
        this.priceElement.textContent  = value === null ? 'Бесценно' : `${value} синапсов`;     
    }

    set image(value: string) {
        this.imageElement.src = `${CDN_URL}${value}`;
    }

    set category(value: CategoryKey) {
        this.categoryElement.textContent = value;

        for (const key in categoryMap) {
            this.categoryElement.classList.toggle(
                categoryMap[key as CategoryKey], 
                key === value);
        }
    }
}