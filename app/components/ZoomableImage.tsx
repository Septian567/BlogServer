"use client";

import Image from "next/image";
import Zoom from "react-medium-image-zoom";
import "react-medium-image-zoom/dist/styles.css";

interface ZoomableImageProps
{
    src: string;
    alt: string;
    width?: number;
    height?: number;
}

export default function ZoomableImage( {
    src,
    alt,
    width = 1200,
    height = 700,
}: ZoomableImageProps )
{
    return (
        <Zoom>
            <Image
                src={ src }
                alt={ alt }
                width={ width }
                height={ height }
                className="w-full h-auto rounded-lg border cursor-zoom-in"
            />
        </Zoom>
    );
}