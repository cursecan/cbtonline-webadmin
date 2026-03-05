import { useState } from "react";


export const useModal = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [name, setName] = useState(null);

    const open = (name) => {
        setName(name);
        setIsOpen(true);
    };

    const close = () => {
        setIsOpen(false);
        setName(null);
    };

    return {
        isOpen,
        name,
        open,
        close
    };
}