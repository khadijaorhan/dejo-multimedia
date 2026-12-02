# ============================================================================
# Course: Multimedia Systems & Programming
# Session: 05 - Image Histogram with Python & OpenCV
# Instructor: Eng. Muhammad Ali Abdul Kareem — Sinai University
#
# Dejo Integration
# ============================================================================

import cv2
import numpy as np
import matplotlib

matplotlib.use("Agg")

import matplotlib.pyplot as plt
from io import BytesIO


# ============================================================================
# 1. READ IMAGES (GRAYSCALE & COLOR)
# ============================================================================

def read_images(image_bytes):
    image_array = np.frombuffer(image_bytes, dtype=np.uint8)

    gray = cv2.imdecode(image_array, cv2.IMREAD_GRAYSCALE)
    img = cv2.imdecode(image_array, cv2.IMREAD_COLOR)

    if gray is None or img is None:
        raise ValueError("Unable to read the uploaded image.")

    return gray, img


# ============================================================================
# HELPER: CONVERT MATPLOTLIB FIGURE TO PNG
# ============================================================================

def figure_to_png():
    buffer = BytesIO()

    plt.tight_layout()
    plt.savefig(buffer, format="png", dpi=120)

    plt.close()
    buffer.seek(0)

    return buffer.getvalue()


# ============================================================================
# 2. HISTOGRAM WITH PLT.HIST (MATPLOTLIB)
# ============================================================================

def matplotlib_histogram(gray):
    plt.figure(figsize=(9, 5))

    plt.hist(
        gray.ravel(),
        bins=256,
        range=(0, 256)
    )

    plt.title("plt.hist")
    plt.xlabel("Pixel intensity (0-255)")
    plt.ylabel("Number of pixels")

    return figure_to_png()


# ============================================================================
# 3. MANUAL COUNTING WITH NP.ZEROS
# ============================================================================

def manual_histogram(gray):
    hist_manual = np.zeros(256, dtype=int)

    for row in gray:
        for pixel in row:
            hist_manual[pixel] += 1

    plt.figure(figsize=(9, 5))

    plt.plot(hist_manual)

    plt.title("Manual Counting Histogram")
    plt.xlabel("Pixel intensity")
    plt.ylabel("Number of pixels")

    return figure_to_png()


# ============================================================================
# 4. HISTOGRAM WITH CV2.CALCHIST (GRAYSCALE)
# ============================================================================

def grayscale_histogram(gray):
    hist = cv2.calcHist(
        [gray],
        [0],
        None,
        [256],
        [0, 256]
    )

    plt.figure(figsize=(9, 5))

    plt.plot(hist)
    plt.xlim([0, 256])

    plt.title("calcHist (gray)")
    plt.xlabel("Pixel intensity")
    plt.ylabel("Number of pixels")

    return figure_to_png()


# ============================================================================
# 5. COLOR HISTOGRAM (BGR CHANNELS)
# ============================================================================

def color_histogram(img):
    plt.figure(figsize=(9, 5))

    for i, col in enumerate(("b", "g", "r")):
        hist = cv2.calcHist(
            [img],
            [i],
            None,
            [256],
            [0, 256]
        )

        plt.plot(hist, color=col)

    plt.xlim([0, 256])

    plt.title("calcHist (color)")
    plt.xlabel("Pixel intensity")
    plt.ylabel("Number of pixels")

    return figure_to_png()


# ============================================================================
# 6. HISTOGRAM MASKING (SPECIFIC REGIONS)
# ============================================================================

def masked_histogram(gray):
    mask = np.zeros(gray.shape, np.uint8)

    mask[50:150, 50:150] = 255

    hist_masked = cv2.calcHist(
        [gray],
        [0],
        mask,
        [256],
        [0, 256]
    )

    plt.figure(figsize=(9, 5))

    plt.plot(hist_masked)

    plt.title("Masked Region Histogram")
    plt.xlabel("Pixel intensity")
    plt.ylabel("Number of pixels")

    return figure_to_png()


# ============================================================================
# 7. STUDENT PRACTICE TASKS
# ============================================================================

# Task 1: 16-bin histogram

def histogram_16_bins(gray):
    hist16 = cv2.calcHist(
        [gray],
        [0],
        None,
        [16],
        [0, 256]
    )

    plt.figure(figsize=(9, 5))

    plt.plot(hist16)

    plt.title("16-Bin Histogram")
    plt.xlabel("Bin")
    plt.ylabel("Number of pixels")

    return figure_to_png()


# Task 2: Verify total count equals total pixels

def verify_pixel_count(gray):
    hist_all = cv2.calcHist(
        [gray],
        [0],
        None,
        [256],
        [0, 256]
    )

    total_histogram_pixels = int(hist_all.sum())
    total_image_pixels = gray.shape[0] * gray.shape[1]

    return {
        "histogram_pixels": total_histogram_pixels,
        "image_pixels": total_image_pixels,
        "match": total_histogram_pixels == total_image_pixels
    }


# Task 3: Histogram of top half with a mask

def top_half_histogram(gray):
    mask_top = np.zeros(gray.shape, np.uint8)

    mask_top[:gray.shape[0] // 2, :] = 255

    top_hist = cv2.calcHist(
        [gray],
        [0],
        mask_top,
        [256],
        [0, 256]
    )

    plt.figure(figsize=(9, 5))

    plt.plot(top_hist)

    plt.title("Top Half Histogram")
    plt.xlabel("Pixel intensity")
    plt.ylabel("Number of pixels")

    return figure_to_png()


# ============================================================================
# 8. SELECT HISTOGRAM OPERATION
# ============================================================================

def process_histogram(image_bytes, operation):
    gray, img = read_images(image_bytes)

    operations = {
        "matplotlib": lambda: matplotlib_histogram(gray),
        "manual": lambda: manual_histogram(gray),
        "grayscale": lambda: grayscale_histogram(gray),
        "color": lambda: color_histogram(img),
        "masked": lambda: masked_histogram(gray),
        "16bins": lambda: histogram_16_bins(gray),
        "top_half": lambda: top_half_histogram(gray)
    }

    if operation not in operations:
        raise ValueError(f"Unsupported histogram operation: {operation}")

    return operations[operation]()

def interactive_histogram(image_bytes, x, y, width, height):
    gray, _ = read_images(image_bytes)
    if min(x, y) < 0 or min(width, height) < 1 or x + width > gray.shape[1] or y + height > gray.shape[0]:
        raise ValueError("Invalid mask region.")
    mask = np.zeros(gray.shape, np.uint8)
    mask[y:y+height, x:x+width] = 255
    hist = cv2.calcHist([gray], [0], mask, [256], [0, 256])
    plt.figure(figsize=(9, 5))
    plt.plot(hist)
    plt.title(f"Selected region: {width} x {height} pixels")
    plt.xlabel("Pixel intensity")
    plt.ylabel("Number of pixels")
    return figure_to_png()
