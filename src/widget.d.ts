export interface WidgetOptions {
 tool?: string
 lang?: string
 theme?: 'light' | 'dark' | 'auto'
 color?: string
 brand?: '1' | '0'
 width?: string | number
 height?: string | number
}
export function widgetOptions(input?: WidgetOptions): Record<keyof WidgetOptions, string>
export function widgetURL(input?: WidgetOptions): string
export function defineCalculator(): void
export function fitWidget(frame: HTMLIFrameElement, origin: string): () => void
