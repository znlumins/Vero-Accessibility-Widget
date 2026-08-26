import template from "./readingGuide.html";
import css from "./readingGuide.css";

export default function readingGuide(enable=false) {
    let guide = document.querySelector('.vero-rg-container');

    if(enable) {
        if(!guide) {
            guide = document.createElement("div");
            guide.classList.add('vero-rg-container');
            guide.innerHTML = `<style>${css}</style>${template}`;

            const rgTop: HTMLElement = guide.querySelector('.vero-rg-top');
            const rgBottom: HTMLElement = guide.querySelector('.vero-rg-bottom');
            const margin = 20;

            window.__vero__onScrollReadableGuide = (event) => {
                rgTop.style.height = `${event.clientY - margin}px`;
                rgBottom.style.height = `${window.innerHeight - event.clientY - (margin * 2)}px`;
            }

            document.addEventListener('mousemove', window.__vero__onScrollReadableGuide, { passive: false });
            
            document.body.appendChild(guide);
        }
    } else {
        guide?.remove();

        if(window.__vero__onScrollReadableGuide) {
            document.removeEventListener('mousemove', window.__vero__onScrollReadableGuide);
            delete window.__vero__onScrollReadableGuide;
        }
    }
}