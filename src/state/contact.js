import { create } from "zustand";
/** Contact: what the world and the interface tell each other. */
export const useContact = create(() => ({ entered: false }));
/** Where the words are (CSS px, centre and half size), and how much the picture gives way there: written by the interface, read by the world. */
export const contactDom = { quiet: [] };
