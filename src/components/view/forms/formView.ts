import { Component } from '../../base/Component';
import type { IEvents } from '../../base/Events';
import { ensureElement } from '../../../utils/utils';

export abstract class FormView<T extends object> extends Component<T> {
    protected formElement: HTMLFormElement;
    protected submitButton: HTMLButtonElement;
    protected errorsElement: HTMLElement;

    private isValid = false;

    constructor(
        container: HTMLElement,
        protected readonly events: IEvents,
        private readonly submitEvent: string
    ) {
        super(container);

        if (container instanceof HTMLFormElement) {
            this.formElement = container;
        } else {
            this.formElement = ensureElement<HTMLFormElement>(
                'form',
                this.container
            );
        }
        this.submitButton = ensureElement<HTMLButtonElement>(
            'button[type="submit"]',
            this.formElement
        );
        this.errorsElement = ensureElement<HTMLElement>(
            '.form__errors',
            this.container
        );

        this.formElement.addEventListener('submit', (event) => {
            event.preventDefault();

            if (!this.isValid) return;

            this.events.emit(this.submitEvent, this.getFormData());
        });
    }

    setValid(value: boolean): void {
        this.isValid = value;
        this.submitButton.disabled = !value;
    }

    setErrors(errors: Partial<Record<keyof T, string>>): void {
        this.errorsElement.textContent = Object.values(errors)
            .filter(Boolean)
            .join(', ');
    }

    protected abstract getFormData(): T;
}