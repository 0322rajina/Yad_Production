import React, { useRef, useState } from "react";
import domtoimage from "dom-to-image-more";
import helpFrame2 from "../../../assets/imgs/HelpForm.jpeg";
const toNepaliNumber = (value) => {
    const nepaliDigits = "०१२३४५६७८९";

    return String(value).replace(/[0-9]/g, (digit) => nepaliDigits[Number(digit)]);
};

const HelpPost = () => {
    const cardRef = useRef(null);

    const [name, setName] = useState("");
    const [position, setPosition] = useState("");
    const [amount, setAmount] = useState("");
    const [imagePreview, setImagePreview] = useState(null);

    // Upload Photo as Base64
    const handleImageUpload = (e) => {
        const file = e.target.files?.[0];

        if (!file) return;

        const reader = new FileReader();

        reader.onload = () => {
            setImagePreview(reader.result);
        };

        reader.onerror = () => {
            alert("Failed to load image.");
        };

        reader.readAsDataURL(file);
    };

    // Export JPG - 1920 x 1920
    const downloadImage = async () => {
        if (!cardRef.current) return;

        try {
            await document.fonts.ready;

            const card = cardRef.current;
            const cardWidth = card.getBoundingClientRect().width;

            // Wait for images to load
            const images = card.querySelectorAll("img");

            await Promise.all(
                Array.from(images).map((img) => {
                    if (img.complete && img.naturalWidth > 0) {
                        return Promise.resolve();
                    }

                    return new Promise((resolve, reject) => {
                        img.onload = resolve;
                        img.onerror = reject;
                    });
                })
            );

            const dataUrl = await domtoimage.toJpeg(card, {
                quality: 1,
                bgcolor: "#ffffff",
                scale: 1920 / cardWidth,
                cacheBust: true,
            });

            const link = document.createElement("a");

            link.download = `digital-partners-${name || "graphic"}.jpg`;
            link.href = dataUrl;
            link.click();

        } catch (error) {
            console.error("Export failed:", error);
            alert("Export failed. Please check console.");
        }
    };

    return (
        <div className="min-h-screen p-6">

            {/* NEPALI FONT */}
            <style>
                {`
                    @import url('https://fonts.googleapis.com/css2?family=Khand:wght@400;500;600;700&display=swap');

                    .nepali-font {

                    font-family: "khand", sans-serif;
                        
                        
                    }
                `}
            </style>

            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 lg:grid-cols-2">

                {/* INPUT SECTION */}
                <div className="rounded-xl p-6 shadow-lg">

                    <h2 className="mb-6 text-3xl font-bold">
                        Fill Details
                    </h2>

                    {/* NAME */}
                    <div className="mb-5">
                        <label className="mb-2 block font-semibold">
                            Name
                        </label>

                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter name"
                            className="w-full rounded-lg border p-3 outline-none focus:border-blue-600"
                        />
                    </div>

                    {/* POSITION */}
                    <div className="mb-5">
                        <label className="mb-2 block font-semibold">
                            Position
                        </label>

                        <input
                            type="text"
                            value={position}
                            onChange={(e) => setPosition(e.target.value)}
                            placeholder="Enter position"
                            className="w-full rounded-lg border p-3 outline-none focus:border-blue-600"
                        />
                    </div>

                    {/* AMOUNT */}
                    <div className="mb-5">
                        <label className="mb-2 block font-semibold">
                            Amount
                        </label>

                        <input
                            type="text"
                            inputMode="decimal"
                            value={amount}
                            onChange={(e) => setAmount(toNepaliNumber(e.target.value))}
                            placeholder="Enter amount"
                            className="nepali-font w-full rounded-lg border p-3 outline-none focus:border-blue-600"
                            lang="ne"
                        />
                    </div>

                    {/* PHOTO */}
                    <div className="mb-6">
                        <label className="mb-2 block font-semibold">
                            Photo
                        </label>

                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="w-full rounded-lg border p-3"
                        />
                    </div>

                    {/* EXPORT BUTTON */}
                    <button
                        onClick={downloadImage}
                        className="w-full rounded-lg bg-blue-700 p-4 font-bold text-white transition hover:bg-blue-800"
                    >
                        Export as JPG
                    </button>

                </div>

                {/* GRAPHIC PREVIEW */}
                <div className="w-full">

                    <div className="overflow-hidden rounded-lg border bg-white shadow-lg">

                        {/* POSTER */}
                        <div
                            ref={cardRef}
                            className="relative mx-auto aspect-square w-full overflow-hidden bg-cover bg-center"
                            style={{
                                backgroundImage: `url("${helpFrame2}")`,
                                backgroundSize: "100% 100%",
                                backgroundRepeat: "no-repeat",
                                backgroundPosition: "center",
                                containerType: "inline-size",
                            }}
                        >

                            {/* PHOTO */}
                            {imagePreview && (
                                <img
                                    src={imagePreview}
                                    alt=""
                                    className="absolute left-[2.2%] top-[21.25%] h-[31.45%] w-[42.5%] object-cover border-2 border-solid border-white rounded-sm"
                                />
                            )}

                            {/* NAME - KHAND BOLD */}
                            <div className="nepali-font absolute left-[2.2%] top-[52.95%] flex h-[6.1%] w-[42.5%] items-center justify-center overflow-hidden px-[1%] text-center text-[3.5cqw] font-bold text-white">
                                {name}
                            </div>

                            {/* POSITION - KHAND MEDIUM */}
                            <div className="nepali-font absolute left-[2.2%] top-[59.4%] flex h-[4.4%] w-[42.5%] items-center justify-center overflow-hidden px-[1%] text-center text-[2.7cqw] font-medium text-white">
                                {position}
                            </div>

                            {/* AMOUNT - NEPALI DIGITS */}
                            <div className="  absolute left-[54.2%] top-[42.8%] flex h-[5.3%] w-[33.3%] items-center justify-center overflow-hidden text-center text-[3.4cqw] font-semibold text-white">
                                {amount && `रु ${toNepaliNumber(amount)}`}
                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default HelpPost;