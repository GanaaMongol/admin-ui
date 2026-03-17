import React from "react";

import { FiChevronDown, FiChevronUp } from "react-icons/fi";

export const AccountToggle = () => {
    return (
        <div className="border-b mb-4 pb-4 border-stone-300">
            <button className="flex p-0.5 hover:bg-stone-200 rounded transition-colors relative gap-2 w-full items-center">
                <img
                    src="https://api.dicebear.com/9.x/bottts/svg"
                    alt="avatar"
                    className="size-8 rounded shrink-0 bg-violet-500"
                />
                <div className="text-start">
                    <span className="text-sm font-bold block">Ganaa Mongol</span>
                    <span className="text-xs block text-stone-500">ganaa7@gmail.com</span>
                </div>
                <FiChevronDown className="absolute right-2 top-1/2" />
                <FiChevronUp className="absolute right-2 top-1/2" />
            </button>
        </div>
    );
};
