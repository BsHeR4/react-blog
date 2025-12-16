/**
 * @type CardMode
 * @description Defines the allowed string literals for the blog card layout modes
 * 'vertical': Image on top, content below
 * 'horizontal': Image next to content, but in mobile it's act like vertical
 * 'horizontal-vertical': In mobile and tables screen it's act like vertical,
 *  but in desktop screen it's act like horizontal
 */
export type CardMode = "vertical" | "horizontal" | "horizontal-vertical"