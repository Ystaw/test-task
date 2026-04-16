import React from "react";

export default function Loader() {
    return (
        <div className="flex justify-center items-center mt-20">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-gray-800"></div>
        </div>
    )
}