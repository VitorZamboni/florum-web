import { useState, type ReactNode } from "react";
import "./style.css";

interface ConfirmPopoverProps {
    message: string;
    onConfirm: () => void;
    children: ReactNode;
}

export function ConfirmPopover({ message, onConfirm, children }: ConfirmPopoverProps) {
    const [open, setOpen] = useState(false);

    const handleConfirm = () => {
        setOpen(false);
        onConfirm();
    };

    return (
        <div className="confirm-popover" onClick={(e) => e.preventDefault()}>
            <div onClick={() => setOpen((prev) => !prev)}>{children}</div>
            {open && (
                <div className="confirm-popover-box">
                    <p className="confirm-popover-text">{message}</p>
                    <div className="confirm-popover-actions">
                        <button className="confirm-popover-btn confirm" onClick={handleConfirm}>
                            Sim
                        </button>
                        <button className="confirm-popover-btn cancel" onClick={() => setOpen(false)}>
                            Cancelar
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
