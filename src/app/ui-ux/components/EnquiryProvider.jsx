"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Modal from "@/components/Modal";

const EnquiryContext = createContext(null);

export default function EnquiryProvider({ children }) {
    const [open, setOpen] = useState(false);
    const dialog = useRef(null);
    const trigger = useRef(null);
    const close = useCallback(() => setOpen(false), []);
    const openEnquiry = useCallback((event) => {
        trigger.current = event.currentTarget;
        setOpen(true);
    }, []);

    useEffect(() => {
        if (!open) return;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        dialog.current?.querySelector("input")?.focus({ preventScroll: true });

        function onKeyDown(event) {
            if (event.key === "Escape") close();
            if (event.key !== "Tab") return;
            const controls = Array.from(dialog.current.querySelectorAll(
                'button:not(:disabled), input:not(:disabled), textarea:not(:disabled), a[href], [tabindex="0"]'
            )).filter((element) => element.getClientRects().length);
            const first = controls[0];
            const last = controls[controls.length - 1];
            if (!first) return;
            if (event.shiftKey && (document.activeElement === first || !controls.includes(document.activeElement))) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && (document.activeElement === last || !controls.includes(document.activeElement))) {
                event.preventDefault();
                first.focus();
            }
        }
        document.addEventListener("keydown", onKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener("keydown", onKeyDown);
            trigger.current?.focus({ preventScroll: true });
        };
    }, [open, close]);

    return (
        <EnquiryContext.Provider value={openEnquiry}>
            {children}
            {open && createPortal(
                <div ref={dialog} role="dialog" aria-modal="true" aria-label="Start a project" className="relative z-[10000] font-mont">
                    <Modal isOpen onClose={close} />
                </div>,
                document.body
            )}
        </EnquiryContext.Provider>
    );
}

export function EnquiryButton({ className, children }) {
    const openEnquiry = useContext(EnquiryContext);
    return (
        <button type="button" className={className} data-enquiry aria-haspopup="dialog" onClick={openEnquiry}>
            {children}
        </button>
    );
}
