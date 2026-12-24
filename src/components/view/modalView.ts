import { Component } from "../base/Component";
import { ensureElement } from "../../utils/utils";
import type { IEvents } from "../base/Events";

export class ModalView extends Component<{}> {
    private contentElement: HTMLElement;
    private closeButtonElement: HTMLButtonElement;
    
    constructor(container: HTMLElement, private readonly events: IEvents) {
        super(container);
        this.contentElement = ensureElement<HTMLElement>(".modal__content", this.container);
        this.closeButtonElement = ensureElement<HTMLButtonElement>(".modal__close", this.container);

        this.closeButtonElement.addEventListener('click', () => this.close());
    }

    setContent(content: HTMLElement): void {
    this.contentElement.replaceChildren(content);
    }

    open(): void {
        this.container.classList.add('modal_active');
    }

    close(): void {
        this.container.classList.remove('modal_active');
        this.contentElement.replaceChildren();
        this.events.emit('modal:close');
    }
}