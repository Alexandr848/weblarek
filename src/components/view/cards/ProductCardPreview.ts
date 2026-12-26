import type { IProduct } from '../../../types';
import type { IEvents } from '../../base/Events';
import { ensureElement } from '../../../utils/utils';
import { CDN_URL, categoryMap } from '../../../utils/constants';
import { ProductCard } from './ProductCard';

type CategoryKey = keyof typeof categoryMap;
type PreviewCardData = Pick<
    IProduct,
    'title' | 'price' | 'image' | 'category' | 'description'
> & {
    buttonDisabled: boolean;
    buttonText: string;
};

export class ProductCardPreview extends ProductCard<PreviewCardData> {
    private categoryElement: HTMLElement;
    private descriptionElement: HTMLElement;
    private imageElement: HTMLImageElement;
    private buttonAddBasket: HTMLButtonElement;

    constructor(container: HTMLElement, private readonly events: IEvents) {
        super(container);
        this.categoryElement = ensureElement<HTMLElement>('.card__category', this.container);
        this.descriptionElement = ensureElement<HTMLElement>('.card__text', this.container);
        this.imageElement = ensureElement<HTMLImageElement>('.card__image', this.container);
        this.buttonAddBasket = ensureElement<HTMLButtonElement>('.card__button', this.container);

        this.buttonAddBasket.addEventListener('click', () => {
            this.events.emit('preview:buttonClicked');
        });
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

    set buttonDisabled(value: boolean) {
        this.buttonAddBasket.disabled = value;
    }

    set buttonText(value: string) {
        this.buttonAddBasket.textContent = value;
    }
}