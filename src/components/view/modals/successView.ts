import { Component } from '../../base/Component';
import { ensureElement } from '../../../utils/utils';
import type { IEvents } from '../../base/Events';

interface ISuccessViewData {
    total: number;
}

export class SuccessView extends Component<ISuccessViewData> {
    private descriptionElement: HTMLElement;
    private closeButton: HTMLButtonElement;

    constructor(container: HTMLElement, events: IEvents) {
        super(container);

        this.descriptionElement = ensureElement<HTMLElement>(
            '.order-success__description',
            this.container
        );
        this.closeButton = ensureElement<HTMLButtonElement>(
            '.order-success__close',
            this.container
        );

        this.closeButton.addEventListener('click', () => {
            events.emit('success:close-clicked');
        });
    }

    set total(value: number) {
        this.descriptionElement.textContent = `Списано ${value} синапсов`;
    }
}