// @ts-ignore
import template from "./widget.html";
import css from "./widget.css";
import { openMenu } from "../menu/menu";
import translateWidget from "../menu/translateWidget";

import {
    pluginConfig
} from "@/globals/pluginConfig";
import { userSettings, saveUserSettings } from "@/globals/userSettings";

export let $widget: HTMLElement;

const DRAG_THRESHOLD = 5;

export function renderWidget() {
    $widget = document.createElement("div");
    $widget.classList.add("vero-container");
    $widget.innerHTML = `<style>${css}</style>${template}`;

    const $btn: HTMLElement = $widget.querySelector(".vero-menu-btn");
    $btn.setAttribute("draggable", "false");
    Object.assign($btn.style, getButtonStyle());

    let dragged = false;

    $btn?.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();

        if (dragged) {
            dragged = false;
            return;
        }

        openMenu();
    });

    makeDraggable($btn, (hasDragged) => {
        dragged = hasDragged;
    });

    translateWidget();

    document.body.appendChild($widget);

    return $widget;
}

function makeDraggable($btn: HTMLElement, onDragEnd: (dragged: boolean) => void) {
    let isPointerDown = false;
    let moved = false;
    let startX = 0;
    let startY = 0;
    let startLeft = 0;
    let startTop = 0;

    $btn.addEventListener("pointerdown", (event: PointerEvent) => {
        if (event.button !== 0 && event.pointerType === "mouse") return;

        isPointerDown = true;
        moved = false;

        const rect = $btn.getBoundingClientRect();
        startLeft = rect.left;
        startTop = rect.top;
        startX = event.clientX;
        startY = event.clientY;

        $btn.setPointerCapture(event.pointerId);
    });

    $btn.addEventListener("pointermove", (event: PointerEvent) => {
        if (!isPointerDown) return;

        const dx = event.clientX - startX;
        const dy = event.clientY - startY;

        if (!moved && Math.hypot(dx, dy) < DRAG_THRESHOLD) return;

        if (!moved) {
            moved = true;
            $btn.classList.add("vero-dragging");
        }

        const rect = $btn.getBoundingClientRect();
        const maxLeft = window.innerWidth - rect.width;
        const maxTop = window.innerHeight - rect.height;

        const left = Math.min(Math.max(startLeft + dx, 0), maxLeft);
        const top = Math.min(Math.max(startTop + dy, 0), maxTop);

        Object.assign($btn.style, {
            left: `${left}px`,
            top: `${top}px`,
            right: "auto",
            bottom: "auto"
        });
    });

    const endDrag = (event: PointerEvent) => {
        if (!isPointerDown) return;
        isPointerDown = false;
        $btn.classList.remove("vero-dragging");

        if (moved) {
            const rect = $btn.getBoundingClientRect();
            userSettings.position = { left: rect.left, top: rect.top };
            saveUserSettings();
        }

        onDragEnd(moved);

        if ($btn.hasPointerCapture(event.pointerId)) {
            $btn.releasePointerCapture(event.pointerId);
        }
    };

    $btn.addEventListener("pointerup", endDrag);
    $btn.addEventListener("pointercancel", endDrag);
}

function getButtonStyle() {
    const {
        position = "bottom-left",
        offset = [20, 20],
        size = 58
    } = pluginConfig;

    const saved = userSettings.position;
    if (saved && typeof saved.left === "number" && typeof saved.top === "number") {
        const maxLeft = Math.max(window.innerWidth - size, 0);
        const maxTop = Math.max(window.innerHeight - size, 0);

        return {
            left: `${Math.min(Math.max(saved.left, 0), maxLeft)}px`,
            top: `${Math.min(Math.max(saved.top, 0), maxTop)}px`,
            right: "auto",
            bottom: "auto"
        };
    }

    const [offsetX = 20, offsetY = 25] = offset;

    const half = size / 2;
    const centerY = `calc(50% - ${half}px - ${offsetY}px)`;
    const centerX = `calc(50% - ${half}px - ${offsetX}px)`;

    switch (position) {
        case "bottom-right":
            return {
                bottom: `${offsetY}px`,
                right: `${offsetX}px`,
                left: "auto"
            };
        case "top-left":
            return {
                top: `${offsetY}px`,
                left: `${offsetX}px`,
                bottom: "auto"
            };
        case "top-right":
            return {
                top: `${offsetY}px`,
                right: `${offsetX}px`,
                left: "auto",
                bottom: "auto"
            };
        case "center-left":
            return {
                left: `${offsetX}px`,
                bottom: centerY
            };
        case "center-right":
            return {
                right: `${offsetX}px`,
                left: "auto",
                bottom: centerY
            };
        case "bottom-center":
            return {
                bottom: `${offsetY}px`,
                left: centerX
            };
        case "top-center":
            return {
                top: `${offsetY}px`,
                bottom: "auto",
                left: centerX
            };
        default: // "bottom-left"
            return {
                bottom: `${offsetY}px`,
                left: `${offsetX}px`
            };
    }
}
