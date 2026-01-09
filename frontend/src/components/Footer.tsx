"use client";

import { useEffect, useState } from "react";

export default function Footer() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    return (
        <footer className="border-t bg-gray-50">
            <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                <p className="text-center text-gray-500 text-sm">
                    &copy; {mounted ? new Date().getFullYear() : ""} RecetasApp. Todos los derechos reservados.
                </p>
            </div>
        </footer>
    );
}
