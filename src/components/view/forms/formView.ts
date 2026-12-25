import { Component } from '../../base/Component';
import type { IEvents } from '../../base/Events';
import { ensureElement } from '../../../utils/utils';

type FormViewData<T extends object> = T & {
    valid: boolean;
    errors: Partial<Record<keyof T, string>>;
};

export abstract class FormView<T extends object> extends Component<FormViewData<T>> {
    protected formElement: HTMLFormElement;
    protected submitButton: HTMLButtonElement;
    protected errorsElement: HTMLElement;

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

            if (this.submitButton.disabled) return;

            this.events.emit(this.submitEvent);
        });
    }

    set valid(value: boolean) {
        this.submitButton.disabled = !value;
    }

    set errors(value: Partial<Record<keyof T, string>>) {
        this.errorsElement.textContent = Object.values(value)
            .filter(Boolean)
            .join(', ');
    }
}