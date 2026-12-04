/*! iziToast v1.6.0 | by Marcelo Dolza */

declare namespace iziToast {
  type IziToastPosition =
    | "bottomRight"
    | "bottomLeft"
    | "topRight"
    | "topLeft"
    | "topCenter"
    | "bottomCenter"
    | "center";
  type IziToastTransitionIn =
    | "bounceInLeft"
    | "bounceInRight"
    | "bounceInUp"
    | "bounceInDown"
    | "fadeIn"
    | "fadeInDown"
    | "fadeInUp"
    | "fadeInLeft"
    | "fadeInRight"
    | "flipInX";
  type IziToastTransitionOut =
    | "fadeOut"
    | "fadeOutUp"
    | "fadeOutDown"
    | "fadeOutLeft"
    | "fadeOutRight"
    | "flipOutX";

  interface IziToastSelectOption {
    text: string;
    value: string;
  }

  interface IziToastInput {
    type:
      | "select"
      | "checkbox"
      | "color"
      | "date"
      | "datetime-local"
      | "email"
      | "month"
      | "number"
      | "password"
      | "radio"
      | "range"
      | "search"
      | "tel"
      | "text"
      | "time"
      | "url"
      | "week";
    id?: string;
    class?: string;
    name?: string;
    placeholder?: string;
    min?: string | number;
    max?: string | number;
    minlength?: number;
    maxlength?: number;
    disabled?: boolean;
    readonly?: boolean;
    required?: boolean;
    size?: number;
    multiple?: boolean;
    value?: string | number;
    label?: string;
    for?: string;
    options?: IziToastSelectOption[];
  }

  interface IziToastElements {
    toast: HTMLDivElement;
    buttons: HTMLDivElement;
    inputs?: NodeListOf<ChildNode>;
    currentButton?: HTMLButtonElement;
    currentInput?: HTMLInputElement | HTMLSelectElement;
  }

  interface IziToastSettings {
    /**
     * Id of the toast
     */
    id?: string | number;
    /**
     * The class that will be applied to the toast. It may be used as a reference.
     */
    class?: string;
    /**
     * Title of the toast.
     */
    title?: string;
    /**
     * Title color.
     */
    titleColor?: string;
    /**
     * Title fontSize.
     */
    titleSize?: string | number;
    /**
     * Title lineHeight.
     */
    titleLineHeight?: string | number;
    /**
     * Message of notification.
     */
    message?: string;
    /**
     * Message color.
     */
    messageColor?: string;
    /**
     * Message fontSize.
     */
    messageSize?: string | number;
    /**
     * Message lineHeight.
     */
    messageLineHeight?: string | number;
    /**
     * Background color of the Toast
     */
    backgroundColor?: string;
    /**
     * It can be light or dark or set another class. Create and use like this ".iziToast-theme-name"
     * Default value: light
     */
    theme?: "light" | "dark" | (string & {});
    /**
     * It can be #hexadecimal, pre-defined themes like blue, red, green and yellow or set another class. Create and use like this ".iziToast-color-name"
     */
    color?: "blue" | "red" | "green" | "yellow" | "orange" | (string & {});
    /**
     * Icon class (font-icon of your choice, Icomoon, Fontawesome etc.).
     */
    icon?: string;
    /**
     * Icon text (font-icon using text, Material Icons, etc.).
     */
    iconText?: string;
    /**
     * Icon color.
     */
    iconColor?: string;
    /**
     * Icon URL.
     */
    iconUrl?: string;
    /**
     * Cover image.
     */
    image?: string;
    /**
     * Width of cover image.
     * Default value: 50
     */
    imageWidth?: number;
    /**
     * Sets maxWidth of toast.
     */
    maxWidth?: number | string;
    /**
     * The z-index CSS attribute of the toast
     * Default value: null
     */
    zindex?: number;
    /**
     * It can be 1 or 2, or use another layout, creating the class like this: ".iziToast-layout3"
     * Default value: 1
     */
    layout?: number;
    /**
     * Applies a balloon like toast.
     * Default value: false
     */
    balloon?: boolean;
    /**
     * Show "x" close button.
     * Default value: true
     */
    close?: boolean;
    /**
     * Allows to close toast using the Esc key.
     * Default value: false
     */
    closeOnEscape?: boolean;
    /**
     * Allows to close toast by clicking itself.
     * Default value: false
     */
    closeOnClick?: boolean;
    /**
     * RTL option
     * Default value: false
     */
    rtl?: boolean;
    /**
     * Where it will be shown.
     * Default value: bottomRight
     */
    position?: IziToastPosition;
    /**
     * Fixed place where you want to show the toasts.
     */
    target?: string | HTMLElement;
    /**
     * Add toast to first position.
     * Default value: true
     */
    targetFirst?: boolean;
    /**
     * Waits until the toast is closed so you can open it (Use 1 or 'once').
     * Replaces the toast that was already open (Use 2 or 'replace').
     * Default value: 0
     */
    displayMode?: 0 | 1 | 2 | "once" | "replace";
    /**
     * Amount in milliseconds to close the toast or false to disable.
     * Default value: 5000
     */
    timeout?: number | false;
    /**
     * Drag feature used to close the toast.
     * Default value: true
     */
    drag?: boolean;
    /**
     * Pause the toast timeout while the cursor is on it.
     * Default value: true
     */
    pauseOnHover?: boolean;
    /**
     * Reset the toast timeout while the cursor is on it.
     * Default value: false
     */
    resetOnHover?: boolean;
    /**
     * Enable timeout progress bar.
     * Default value: true
     */
    progressBar?: boolean;
    /**
     * Progress bar color.
     */
    progressBarColor?: string;
    /**
     * Animation Easing of progress bar.
     * Default value: linear
     */
    progressBarEasing?: string;
    /**
     * Enables display the Overlay layer on the page.
     * Default value: false
     */
    overlay?: boolean;
    /**
     * Allows to close toast clicking on the Overlay.
     * Default value: false
     */
    overlayClose?: boolean;
    /**
     * Overlay background color.
     * Default value: rgba(0, 0, 0, 0.6)
     */
    overlayColor?: string;
    /**
     * Enable animations of elements in the toast.
     * Default value: true
     */
    animateInside?: boolean;
    /**
     * Array of buttons.
     * The first parameter is the button text
     * The second parameter is click event callback
     * The last parameter is a boolean that defines whether there will be focus or not.
     */
    buttons?: [
      string,
      ((
        instance: IziToast,
        settings: IziToastActiveSettings,
        elements: IziToastElements,
        event: MouseEvent,
      ) => void)?,
      boolean?,
    ][];
    /**
     * Array of inputs.
     * The first parameter is the input definition
     * The second and third parameters is event type and event callback
     * The last parameter is a boolean that defines whether there will be focus or not.
     */
    inputs?: [
      IziToastInput,
      string?,
      ((
        instance: IziToast,
        settings: IziToastActiveSettings,
        elements: IziToastElements,
        event: Event,
      ) => void)?,
      boolean?,
    ][];
    /**
     * Default toast open animation.
     * Default value: 'fadeInUp'
     */
    transitionIn?: IziToastTransitionIn | (string & {});
    /**
     * Default toast close animation.
     * Default value: 'fadeOut'
     */
    transitionOut?: IziToastTransitionOut | (string & {});
    /**
     * Default toast opening mobile transition.
     * Default value: 'fadeInUp'
     */
    transitionInMobile?: IziToastTransitionIn | (string & {});
    /**
     * Default toast closing mobile transition.
     * Default value: 'fadeOutDown'
     */
    transitionOutMobile?: IziToastTransitionOut | (string & {});
    /**
     * Callback function triggered when opening the toast.
     * @param settings Settings of opening toast.
     * @param toast Toast DOM element.
     */
    onOpening?: (
      instance: IziToast,
      settings: IziToastActiveSettings,
      toast: HTMLDivElement,
    ) => void;
    /**
     * Callback function triggered when opened the toast.
     * @param settings Settings of opening toast.
     * @param toast Toast DOM element.
     */
    onOpened?: (
      instance: IziToast,
      settings: IziToastActiveSettings,
      toast: HTMLDivElement,
    ) => void;
    /**
     * Callback function triggered when closing the toast.
     * @param settings Settings of closing toast.
     * @param toast Toast DOM element.
     * @param closedBy Closed by info set by hide method.
     */
    onClosing?: (
      instance: IziToast,
      settings: IziToastActiveSettings,
      toast: HTMLDivElement,
      closedBy: string | null,
    ) => void;
    /**
     * Callback function triggered when closed the toast.
     * @param settings Settings of closing toast.
     * @param toast Toast DOM element.
     * @param closedBy Closed by info set by hide method. (default: drag | timeout | button | overlay | esc | toast)
     */
    onClosed?: (
      instance: IziToast,
      settings: IziToastActiveSettings,
      toast: HTMLDivElement,
      closedBy: string | null,
    ) => void;
    /**
     * Callback function triggered when the toast is clicked.
     * @param settings Settings of closing toast.
     * @param toast Toast DOM element.
     * @param event Click event.
     */
    onClick?: (
      instance: IziToast,
      settings: IziToastActiveSettings,
      toast: HTMLDivElement,
      event: MouseEvent,
    ) => void;
  }

  interface IziToastActiveSettings extends IziToastSettings {
    /**
     * Unique reference of the toast. Use it with getSettings and setSetting.
     */
    readonly ref: number;
    /**
     * What closed the toast (drag | timeout | button | overlay | esc | toast | replaced | custom value), or null while it is open.
     */
    readonly closedBy?: string | null;
    /**
     * Toast type when created by info, success, warning, error or question.
     */
    readonly type?: "info" | "success" | "warning" | "error" | "question";
  }

  interface IziToastProgress {
    pause(): void;
    reset(): void;
    resume(): void;
    start(): void;
  }

  interface IziToast {
    /**
     * Sets default values.
     * @param settings Settings to set as default.
     */
    settings(settings?: IziToastSettings): void;
    /**
     * Destroys all toasts.
     */
    destroy(): void;
    /**
     * Sets a toast setting option
     * @param ref Toast ref value.
     * @param option Toast option name.
     * @param value New value for option.
     */
    setSetting<K extends keyof IziToastActiveSettings>(
      ref: string | number,
      option: K,
      value: IziToastActiveSettings[K],
    ): void;
    /**
     * Gets the toast settings.
     * @returns Returns an option or the whole settings object
     * @param ref Toast ref.
     * @param option Toast option.
     */
    getSettings(ref: string | number): IziToastActiveSettings | undefined;
    getSettings<K extends keyof IziToastActiveSettings>(
      ref: string | number,
      option: K,
    ): IziToastActiveSettings[K] | undefined;
    /**
     * Opens the toast.
     * @returns Returns the toast element, or false if it can not be opened.
     */
    show(settings: IziToastSettings): HTMLDivElement | false;
    /**
     * Closes the specific toast.
     * @param settings Settings for this toast.
     * @param toast Toast element or selector to hide.
     * @param closedBy Custom closed by info to use in other functions.
     */
    hide(
      settings: IziToastSettings | null,
      toast: HTMLElement | string,
      closedBy?: string,
    ): void;
    /**
     * Control progress bar time.
     * @param settings Settings for this toast.
     * @param toast Toast element
     * @param callback Callback function triggered when invoke IziToastProgress
     */
    progress(
      settings: IziToastSettings | null,
      toast: HTMLElement,
      callback?: () => void,
    ): IziToastProgress;
    /**
     * Shows an info toast.
     * @param settings Settings for this toast.
     */
    info(settings: IziToastSettings): HTMLDivElement | false;
    /**
     * Shows an error toast.
     * @param settings Settings for this toast.
     */
    error(settings: IziToastSettings): HTMLDivElement | false;
    /**
     * Shows a warning toast.
     * @param settings Settings for this toast.
     */
    warning(settings: IziToastSettings): HTMLDivElement | false;
    /**
     * Shows a success toast.
     * @param settings Settings for this toast.
     */
    success(settings: IziToastSettings): HTMLDivElement | false;
    /**
     * Shows a question toast.
     * @param settings Settings for this toast.
     */
    question(settings: IziToastSettings): HTMLDivElement | false;
  }
}

declare const iziToast: iziToast.IziToast;

declare global {
  interface DocumentEventMap {
    "iziToast-opening": CustomEvent<iziToast.IziToastActiveSettings>;
    "iziToast-opened": CustomEvent<iziToast.IziToastActiveSettings>;
    "iziToast-closing": CustomEvent<iziToast.IziToastActiveSettings>;
    "iziToast-closed": CustomEvent<iziToast.IziToastActiveSettings>;
  }
}

export = iziToast;
export as namespace iziToast;
