"use client";

import React, { useState, useRef, useEffect } from "react";

export default function Home() {
  const [images, setImages] = useState<File[]>([]);
  const [style, setStyle] = useState<"circular" | "grid" | "panorama">(
    "circular"
  );
  const [processedImages, setProcessedImages] = useState<HTMLImageElement[]>(
    []
  );
  const [canvasGenerated, setCanvasGenerated] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [titleText, setTitleText] = useState<string>("");
  const [subtitleText, setSubtitleText] = useState<string>("");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setImages(files);
      loadImages(files);
    }
  };

  const loadImages = async (files: File[]) => {
    setIsLoading(true);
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
    } finally {
      setIsLoading(false);
    }
  };

  const generateStrip = () => {
    if (!canvasRef.current || processedImages.length === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const margin = 20;

    let canvasWidth: number;
    let canvasHeight: number;

    switch (style) {
      case "circular":
        // Python script equivalent: 3:4 portrait aspect ratio (1200x1600)
        const W = 1200;
        const H = 1600;
        canvasWidth = W;
        canvasHeight = H;
        canvas.width = canvasWidth;
        canvas.height = canvasHeight;

        // Black background like Python script
        ctx.fillStyle = "black";
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);

        // Python script parameters
        const moonSize = 180; // final moon diameter (same as Python)
        const cx = W / 2; // center x
        const cy = H / 2; // center y
        const radius = Math.min(W, H) / 2 - moonSize - 50; // leave margins (same as Python)
        const n = processedImages.length;

        // Place moons evenly around the circle (same as Python logic)
        processedImages.forEach((img, index) => {
          // Python: angle = 2 * math.pi * i / n - math.pi/2  (start at top)
          const angle = (2 * Math.PI * index) / n - Math.PI / 2;

          // Python: x = cx + radius * math.cos(angle) - moon_size // 2
          const x = cx + radius * Math.cos(angle) - moonSize / 2;
          const y = cy + radius * Math.sin(angle) - moonSize / 2;

          // Draw circular clipped image (no glow effects, clean like Python output)
          ctx.save();
          ctx.beginPath();
          ctx.arc(
            x + moonSize / 2,
            y + moonSize / 2,
            moonSize / 2,
            0,
            2 * Math.PI
          );
          ctx.clip();

          // Python equivalent: crop to square before drawing
          // def crop_to_square(img): side = min(w, h), crop center
          const imgWidth = img.naturalWidth || img.width;
          const imgHeight = img.naturalHeight || img.height;
          const side = Math.min(imgWidth, imgHeight);
          const left = (imgWidth - side) / 2;
          const top = (imgHeight - side) / 2;

          // Draw only the square center portion of the image
          ctx.drawImage(
            img,
            left,
            top,
            side,
            side, // source: square crop from center
            x,
            y,
            moonSize,
            moonSize // destination: moon circle
          );
          ctx.restore();
        });
        break;

      case "grid":
        // Grid layout like in reference image 2
        const gridImageSize = 100; // Smaller size for grid
        const cols = Math.ceil(Math.sqrt(processedImages.length));
        const rows = Math.ceil(processedImages.length / cols);
        // Add bottom margin when text is present
        const gridBottomMargin = titleText || subtitleText ? 120 : margin * 2;
        canvasWidth = cols * (gridImageSize + margin * 2) + margin * 2;
        canvasHeight =
          rows * (gridImageSize + margin * 2) + margin * 2 + gridBottomMargin;

        canvas.width = canvasWidth;
        canvas.height = canvasHeight;

        // Pure black background like in reference
        ctx.fillStyle = "#000000";
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);

        processedImages.forEach((img, index) => {
          const col = index % cols;
          const row = Math.floor(index / cols);
          const x = margin * 2 + col * (gridImageSize + margin * 2);
          const y = margin * 2 + row * (gridImageSize + margin * 2);

          // Draw the moon image (circular crop with square cropping like Python)
          ctx.save();
          ctx.beginPath();
          ctx.arc(
            x + gridImageSize / 2,
            y + gridImageSize / 2,
            gridImageSize / 2,
            0,
            2 * Math.PI
          );
          ctx.clip();

          // Square crop like Python script
          const imgWidth = img.naturalWidth || img.width;
          const imgHeight = img.naturalHeight || img.height;
          const side = Math.min(imgWidth, imgHeight);
          const left = (imgWidth - side) / 2;
          const top = (imgHeight - side) / 2;

          ctx.drawImage(
            img,
            left,
            top,
            side,
            side, // source: square crop from center
            x,
            y,
            gridImageSize,
            gridImageSize // destination
          );
          ctx.restore();
        });
        break;

      case "panorama":
        // Horizontal panorama like in reference image 3
        const panoImageSize = 80; // Smaller circular moons for panorama
        // Add bottom margin when text is present
        const panoBottomMargin = titleText || subtitleText ? 120 : margin;
        canvasWidth =
          processedImages.length * (panoImageSize + margin) + margin;
        canvasHeight = panoImageSize + 2 * margin + panoBottomMargin;

        canvas.width = canvasWidth;
        canvas.height = canvasHeight;

        // Pure black background like in reference
        ctx.fillStyle = "#000000";
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);

        processedImages.forEach((img, index) => {
          const x = margin + index * (panoImageSize + margin);
          const y = margin;

          // Draw circular moon images with square cropping like Python
          ctx.save();
          ctx.beginPath();
          ctx.arc(
            x + panoImageSize / 2,
            y + panoImageSize / 2,
            panoImageSize / 2,
            0,
            2 * Math.PI
          );
          ctx.clip();

          // Square crop like Python script
          const imgWidth = img.naturalWidth || img.width;
          const imgHeight = img.naturalHeight || img.height;
          const side = Math.min(imgWidth, imgHeight);
          const left = (imgWidth - side) / 2;
          const top = (imgHeight - side) / 2;

          ctx.drawImage(
            img,
            left,
            top,
            side,
            side, // source: square crop from center
            x,
            y,
            panoImageSize,
            panoImageSize // destination
          );
          ctx.restore();
        });
        break;
    }

    // Add text overlay if provided (like in reference image)
    if (titleText || subtitleText) {
      ctx.save();
      ctx.textAlign = "center";
      ctx.fillStyle = "white";

      // Calculate responsive font sizes based on layout style
      let titleFontSize, subtitleFontSize;

      if (style === "circular") {
        // Fixed sizes for circular layout (large canvas)
        titleFontSize = 48;
        subtitleFontSize = 24;
      } else {
        // Responsive sizes for grid and panorama (smaller canvases)
        titleFontSize = Math.min(canvasWidth * 0.04, 36);
        subtitleFontSize = Math.min(canvasWidth * 0.02, 18);
      }

      // Better positioning from bottom
      const textBottomMargin = 60;
      const titleY = canvasHeight - textBottomMargin;

      if (titleText) {
        // Main title with better typography
        ctx.font = `bold ${titleFontSize}px "Helvetica Neue", Arial, sans-serif`;
        ctx.letterSpacing = `${titleFontSize * 0.15}px`; // Proportional letter spacing
        ctx.fillText(titleText, canvasWidth / 2, titleY);
      }

      if (subtitleText) {
        // Subtitle with refined spacing
        ctx.font = `normal ${subtitleFontSize}px "Helvetica Neue", Arial, sans-serif`;
        ctx.letterSpacing = `${subtitleFontSize * 0.2}px`; // Proportional letter spacing
        const subtitleY = titleText ? titleY + titleFontSize * 0.8 : titleY;
        ctx.fillText(subtitleText, canvasWidth / 2, subtitleY);
      }

      ctx.restore();
    }

    setCanvasGenerated(true);
  };

  const downloadImage = () => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const link = document.createElement("a");
    link.download = `lunar-composition-${style}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  useEffect(() => {
    if (processedImages.length > 0) {
      generateStrip();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [processedImages, style, titleText, subtitleText]);

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-800 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          {/* Stars */}
          <div className="absolute top-10 left-10 w-2 h-2 bg-white rounded-full animate-twinkle"></div>
          <div className="absolute top-20 right-20 w-1 h-1 bg-blue-300 rounded-full animate-ping"></div>
          <div className="absolute bottom-32 left-16 w-1.5 h-1.5 bg-purple-300 rounded-full animate-twinkle"></div>
          <div className="absolute bottom-16 right-32 w-1 h-1 bg-cyan-300 rounded-full animate-ping"></div>
          <div className="absolute top-1/3 left-1/4 w-1 h-1 bg-white rounded-full animate-twinkle"></div>
          <div className="absolute top-2/3 right-1/4 w-1.5 h-1.5 bg-blue-200 rounded-full animate-ping"></div>
          <div className="absolute top-1/2 left-10 w-1 h-1 bg-purple-200 rounded-full animate-twinkle"></div>
          <div className="absolute top-32 left-1/3 w-1.5 h-1.5 bg-cyan-200 rounded-full animate-ping"></div>
          <div className="absolute bottom-40 right-20 w-1 h-1 bg-white rounded-full animate-twinkle"></div>
          <div className="absolute top-16 right-1/3 w-1 h-1 bg-blue-400 rounded-full animate-ping"></div>

          {/* Floating particles */}
          <div className="absolute top-1/4 right-1/5 w-3 h-3 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full opacity-20 animate-float"></div>
          <div
            className="absolute bottom-1/4 left-1/5 w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full opacity-30 animate-float"
            style={{ animationDelay: "1s" }}
          ></div>
          <div
            className="absolute top-3/4 right-1/3 w-4 h-4 bg-gradient-to-r from-violet-400 to-purple-500 rounded-full opacity-15 animate-float"
            style={{ animationDelay: "2s" }}
          ></div>
        </div>

        {/* Main Content */}
        <main className="relative z-10 flex flex-col items-center justify-center min-h-screen p-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent mb-4 tracking-tight animate-fade-in">
              LUNAR
            </h1>
            <h2 className="text-2xl md:text-3xl font-light text-gray-300 mb-6 tracking-wider animate-fade-in animation-delay-200">
              Composition Studio
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed animate-fade-in animation-delay-400">
              Transform your lunar photography into stunning artistic
              compositions with advanced framing and celestial aesthetics.
            </p>
          </div>

          {/* Control Panel */}
          <div className="bg-gray-900/50 backdrop-blur-lg border border-gray-700/50 rounded-2xl p-8 mb-8 shadow-2xl max-w-2xl w-full animate-slide-up relative overflow-hidden">
            {/* Glowing border effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-blue-500/20 rounded-2xl opacity-50 animate-glow"></div>
            <div className="relative z-10">
              <div className="space-y-6">
                {/* File Upload */}
                <div className="space-y-3">
                  <label className="flex items-center text-sm font-medium text-gray-300 uppercase tracking-wide">
                    <span className="mr-2">🚀</span>
                    Upload Lunar Images
                  </label>
                  <div className="relative group">
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImageUpload}
                      className="hidden"
                      id="file-upload"
                    />
                    <label
                      htmlFor="file-upload"
                      className="flex items-center justify-center w-full h-16 border-2 border-dashed border-gray-600 rounded-xl cursor-pointer transition-all duration-300 hover:border-cyan-400 hover:bg-cyan-400/5 group-hover:shadow-lg group-hover:shadow-cyan-400/20 relative overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="text-center relative z-10">
                        <svg
                          className="mx-auto h-8 w-8 text-gray-400 group-hover:text-cyan-400 transition-colors"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                          />
                        </svg>
                        <p className="mt-2 text-sm text-gray-400 group-hover:text-cyan-400 transition-colors">
                          Drop files here or click to browse
                        </p>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Style Selection */}
                <div className="space-y-3">
                  <label className="flex items-center text-sm font-medium text-gray-300 uppercase tracking-wide">
                    <span className="mr-2">✨</span>
                    Composition Style
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      {
                        value: "circular",
                        label: "Orbital",
                        icon: "🌙",
                        desc: "Circular arrangement",
                      },
                      {
                        value: "grid",
                        label: "Matrix",
                        icon: "⬜",
                        desc: "Grid layout",
                      },
                      {
                        value: "panorama",
                        label: "Linear",
                        icon: "📐",
                        desc: "Horizontal strip",
                      },
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() =>
                          setStyle(
                            option.value as "circular" | "grid" | "panorama"
                          )
                        }
                        className={`p-4 rounded-xl border transition-all duration-300 group relative overflow-hidden ${
                          style === option.value
                            ? "border-cyan-400 bg-cyan-400/10 text-cyan-400 shadow-lg shadow-cyan-400/20"
                            : "border-gray-600 bg-gray-800/50 text-gray-400 hover:border-gray-500 hover:bg-gray-700/50"
                        }`}
                      >
                        <div
                          className={`absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                            style === option.value ? "opacity-50" : ""
                          }`}
                        ></div>
                        <div className="relative z-10">
                          <div className="text-2xl mb-2 transform group-hover:scale-110 transition-transform duration-300">
                            {option.icon}
                          </div>
                          <div className="text-sm font-medium">
                            {option.label}
                          </div>
                          <div className="text-xs opacity-70 mt-1">
                            {option.desc}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Text Overlay (Optional) */}
                <div className="space-y-3">
                  <label className="flex items-center text-sm font-medium text-gray-300 uppercase tracking-wide">
                    <span className="mr-2">✍️</span>
                    Text Overlay (Optional)
                  </label>
                  <div className="space-y-3">
                    {/* Title Text */}
                    <div>
                      <label className="block text-xs text-gray-400 mb-2">
                        Title Text
                      </label>
                      <input
                        type="text"
                        value={titleText}
                        onChange={(e) => setTitleText(e.target.value)}
                        placeholder="e.g., LUNAR ECLIPSE"
                        className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 focus:bg-gray-800/70 transition-all duration-300"
                      />
                    </div>

                    {/* Subtitle Text */}
                    <div>
                      <label className="block text-xs text-gray-400 mb-2">
                        Subtitle Text
                      </label>
                      <input
                        type="text"
                        value={subtitleText}
                        onChange={(e) => setSubtitleText(e.target.value)}
                        placeholder="e.g., SEPT 8, 2025"
                        className="w-full px-4 py-3 bg-gray-800/50 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 focus:bg-gray-800/70 transition-all duration-300"
                      />
                    </div>
                  </div>
                </div>

                {/* Status */}
                {(images.length > 0 || isLoading) && (
                  <div className="flex items-center justify-between bg-gray-800/50 rounded-lg p-4 animate-fade-in border border-gray-700/30">
                    <div className="flex items-center space-x-3">
                      {isLoading ? (
                        <>
                          <div className="w-3 h-3 bg-yellow-400 rounded-full animate-ping"></div>
                          <span className="text-sm text-gray-300">
                            Processing images...
                          </span>
                          <div className="flex space-x-1">
                            <div className="w-1 h-1 bg-cyan-400 rounded-full animate-bounce"></div>
                            <div
                              className="w-1 h-1 bg-cyan-400 rounded-full animate-bounce"
                              style={{ animationDelay: "0.1s" }}
                            ></div>
                            <div
                              className="w-1 h-1 bg-cyan-400 rounded-full animate-bounce"
                              style={{ animationDelay: "0.2s" }}
                            ></div>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                          <span className="text-sm text-gray-300">
                            {images.length} image
                            {images.length !== 1 ? "s" : ""} loaded
                          </span>
                          <div className="text-xs text-gray-500">
                            • Ready for composition
                          </div>
                        </>
                      )}
                    </div>
                    {canvasGenerated && !isLoading && (
                      <button
                        onClick={downloadImage}
                        className="px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl relative overflow-hidden group"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <span className="relative z-10 flex items-center">
                          <svg
                            className="w-4 h-4 mr-2"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                            />
                          </svg>
                          Download
                        </span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Canvas Preview */}
          {processedImages.length > 0 && (
            <div className="bg-gray-900/50 backdrop-blur-lg border border-gray-700/50 rounded-2xl p-6 shadow-2xl animate-fade-in">
              <h3 className="text-lg font-semibold text-gray-300 mb-4 text-center uppercase tracking-wide">
                Composition Preview
              </h3>
              <div className="relative">
                <canvas
                  ref={canvasRef}
                  className="border border-gray-600 rounded-xl max-w-full h-auto shadow-2xl"
                  style={{
                    maxHeight: "500px",
                    filter: "drop-shadow(0 0 20px rgba(100, 255, 218, 0.3))",
                  }}
                />
              </div>
            </div>
          )}

          {/* Welcome Message */}
          {images.length === 0 && (
            <div className="text-center text-gray-400 animate-fade-in max-w-lg">
              <div className="text-6xl mb-6">🌙</div>
              <p className="text-lg leading-relaxed">
                Begin your lunar journey by uploading moon images above. Create
                stunning compositions with orbital, matrix, or linear
                arrangements.
              </p>
            </div>
          )}
        </main>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }

        .animate-slide-up {
          animation: slide-up 1s ease-out 0.3s both;
        }

        .animation-delay-200 {
          animation-delay: 0.2s;
        }

        .animation-delay-400 {
          animation-delay: 0.4s;
        }
      `}</style>
    </>
  );
}
