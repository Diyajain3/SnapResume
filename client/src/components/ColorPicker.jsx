import React, { useEffect, useRef, useState } from "react";
import { Check, Palette } from "lucide-react";

const colors = [
  { name: "Navy", value: "#1A3E72" },
  { name: "Charcoal", value: "#333333" },
  { name: "Slate", value: "#708090" },
  { name: "Olive", value: "#556B2F" },
  { name: "Burgundy", value: "#800020" },
  { name: "Teal", value: "#008080" },
  { name: "Slate Blue", value: "#483D8B" },
  { name: "Dark Gray", value: "#2F4F4F" },
  { name: "Black", value: "#000000" },
  { name: "White", value: "#ffffff" },
];

const ColorPicker = ({ selectedColor, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handlePointerDown = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className="relative inline-block">
      {/* Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="true"
        className="flex items-center gap-2 border border-gray-300 px-2 py-1.5 rounded-md bg-purple-100 shadow-sm hover:bg-gray-50 text-gray-700"
      >
        <Palette size={16} className="text-purple-600" />
        <span className="font-medium">Color</span>
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 max-w-[calc(100vw-2rem)] bg-white rounded-md border border-gray-200 shadow-lg p-3 grid grid-cols-5 gap-3 z-30">
          {colors.map((color) => {
            const isSelected = selectedColor?.toLowerCase() === color.value.toLowerCase();
            const isLight = color.value.toLowerCase() === "#ffffff";

            return (
              <div
                key={color.value}
                role="button"
                tabIndex={0}
                className="flex flex-col items-center cursor-pointer group"
                onClick={() => {
                  onChange(color.value);
                  setIsOpen(false);
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onChange(color.value);
                    setIsOpen(false);
                  }
                }}
              >
                {/* Color Circle */}
                <div
                  className={`w-10 h-10 rounded-full border-2 transition-colors flex items-center justify-center ${
                    isLight
                      ? "border-gray-300 group-hover:border-gray-500"
                      : "border-transparent group-hover:border-black/25"
                  }`}
                  style={{ backgroundColor: color.value }}
                >
                  {isSelected && (
                    <Check className={`w-5 h-5 ${isLight ? "text-gray-900" : "text-white"}`} />
                  )}
                </div>

                {/* Color Name */}
                <p className="text-xs text-gray-600 mt-1 text-center">
                  {color.name}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ColorPicker;
