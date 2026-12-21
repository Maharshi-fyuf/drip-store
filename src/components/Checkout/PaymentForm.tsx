"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle, CreditCard } from "lucide-react";

export default function PaymentForm() {
    const [complete, setComplete] = useState(false);

    return (
        <div className="w-full max-w-md mx-auto p-6 bg-neutral-900 rounded-2xl border border-neutral-800 shadow-xl">
            <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                <CreditCard aria-hidden="true" className="text-blue-500" /> Demo payment
            </h3>
            <p className="text-sm text-neutral-400">
                No card details are needed. No money will be charged.
            </p>

            <div role="status" aria-live="polite">
                {complete && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex items-center gap-3 py-5 text-green-400"
                    >
                        <CheckCircle aria-hidden="true" className="shrink-0" />
                        <span>Simulation complete. No payment was processed.</span>
                    </motion.div>
                )}
            </div>
            <button
                type="button"
                onClick={() => setComplete(!complete)}
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-lg mt-4 transition-colors shadow-lg shadow-blue-900/20"
            >
                {complete ? "Reset demo" : "Simulate checkout"}
            </button>
        </div>
    );
}
