import { ImageModalProps } from "@/helpers/typeDef";
import { X } from "lucide-react";
import { useState } from "react";

const ImageModal: React.FC<ImageModalProps> = ({
    imageUrl,
    altText,
    onClose,
    onNext,
    onPrev,
    showNavigation = false
}) => {
    const [zoomLevel, setZoomLevel] = useState(1);

    const handleZoom = () => {
        setZoomLevel(zoomLevel === 1 ? 2 : 1);
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90"
            onClick={onClose}
        >
            <div
                className="relative max-w-4xl w-full p-4"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100 z-10"
                >
                    <X className="h-6 w-6 text-gray-800" />
                </button>

                <div className="flex flex-col items-center">
                    <img
                        src={imageUrl}
                        alt={altText}
                        className="max-h-[80vh] max-w-full mx-auto object-contain rounded-lg cursor-zoom-in"
                        style={{ transform: `scale(${zoomLevel})` }}
                        onClick={handleZoom}
                    />
                </div>
            </div>
        </div>
    );
};

export default ImageModal;