"use client";

import React, { useState, useRef, useEffect } from "react";

export default function MoonStripPage() {
  const [images, setImages] = useState<File[]>([]);
  const [style, setStyle] = useState<"circular" | "grid" | "panorama">(
    "circular"
  );
  const [processedImages, setProcessedImages] = useState<HTMLImageElement[]>(
    []
  );
  const [canvasGenerated, setCanvasGenerated] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setImages(files);
      loadImages(files);
    }
  };

  const loadImages = async (files: File[]) => {
    const imagePromises = files.map((file) => {
      return new Promise<HTMLImageElement>((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = URL.createObjectURL(file);
      });
    });

    try {
      const loadedImages = await Promise.all(imagePromises);
      setProcessedImages(loadedImages);
      setCanvasGenerated(false);
    } catch (error) {
      console.error("Error loading images:", error);
    }
  };

  const generateStrip = () => {
    if (!canvasRef.current || processedImages.length === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const margin = 20;
    const imageSize = 150;

    let canvasWidth: number;
    let canvasHeight: number;

    switch (style) {
      case "circular":
        // 3:4 aspect ratio for circular strip
        canvasWidth = 600;
        canvasHeight = 800;
        canvas.width = canvasWidth;
        canvas.height = canvasHeight;

        // Clear canvas with white background
        ctx.fillStyle = "white";
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);

        // Arrange images in a circular pattern
        const centerX = canvasWidth / 2;
        const centerY = canvasHeight / 2;
        const radius = Math.min(canvasWidth, canvasHeight) / 3;

        processedImages.forEach((img, index) => {
          const angle = (index / processedImages.length) * 2 * Math.PI;
          const x = centerX + Math.cos(angle) * radius - imageSize / 2;
          const y = centerY + Math.sin(angle) * radius - imageSize / 2;

          // Draw circular clipped image
          ctx.save();
          ctx.beginPath();
          ctx.arc(
            x + imageSize / 2,
            y + imageSize / 2,
            imageSize / 2,
            0,
            2 * Math.PI
          );
          ctx.clip();
          ctx.drawImage(img, x, y, imageSize, imageSize);
          ctx.restore();
        });
        break;

      case "grid":
        // 3:4 aspect ratio grid
        const cols = Math.ceil(Math.sqrt(processedImages.length));
        const rows = Math.ceil(processedImages.length / cols);
        canvasWidth = cols * (imageSize + margin) + margin;
        canvasHeight = Math.max(
          (canvasWidth * 4) / 3,
          rows * (imageSize + margin) + margin
        );

        canvas.width = canvasWidth;
        canvas.height = canvasHeight;

        ctx.fillStyle = "white";
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);

        processedImages.forEach((img, index) => {
          const col = index % cols;
          const row = Math.floor(index / cols);
          const x = margin + col * (imageSize + margin);
          const y = margin + row * (imageSize + margin);

          ctx.drawImage(img, x, y, imageSize, imageSize);
        });
        break;

      case "panorama":
        // Horizontal panorama
        canvasWidth = processedImages.length * (imageSize + margin) + margin;
        canvasHeight = imageSize + 2 * margin;

        canvas.width = canvasWidth;
        canvas.height = canvasHeight;

        ctx.fillStyle = "white";
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);

        processedImages.forEach((img, index) => {
          const x = margin + index * (imageSize + margin);
          const y = margin;

          ctx.drawImage(img, x, y, imageSize, imageSize);
        });
        break;
    }

    setCanvasGenerated(true);
  };

  const downloadImage = () => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const link = document.createElement("a");
    link.download = `moon-strip-${style}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  useEffect(() => {
    if (processedImages.length > 0) {
      generateStrip();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [processedImages, style]);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8 bg-gray-50">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Moon Image Strip Generator
      </h1>

      <div className="bg-white p-6 rounded-lg shadow-md mb-6">
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Upload Moon Images
          </label>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageUpload}
            className="block w-full text-sm text-gray-500
                     file:mr-4 file:py-2 file:px-4
                     file:rounded-full file:border-0
                     file:text-sm file:font-semibold
                     file:bg-blue-50 file:text-blue-700
                     hover:file:bg-blue-100"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Output Style
          </label>
          <select
            value={style}
            onChange={(e) =>
              setStyle(e.target.value as "circular" | "grid" | "panorama")
            }
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="circular">Circular Strip (3:4)</option>
            <option value="grid">3:4 Panorama Grid Strip</option>
            <option value="panorama">Panorama</option>
          </select>
        </div>

        {images.length > 0 && (
          <div className="text-sm text-gray-600 mb-4">
            {images.length} image(s) uploaded
          </div>
        )}

        {canvasGenerated && (
          <button
            onClick={downloadImage}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-200"
          >
            Download Strip Image
          </button>
        )}
      </div>

      {processedImages.length > 0 && (
        <div className="bg-white p-4 rounded-lg shadow-md">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Preview</h3>
          <canvas
            ref={canvasRef}
            className="border border-gray-300 max-w-full h-auto"
            style={{ maxHeight: "400px" }}
          />
        </div>
      )}

      {images.length === 0 && (
        <div className="text-gray-500 text-center">
          <p>Upload moon images and select a style to generate your strip.</p>
        </div>
      )}
    </main>
  );
}
