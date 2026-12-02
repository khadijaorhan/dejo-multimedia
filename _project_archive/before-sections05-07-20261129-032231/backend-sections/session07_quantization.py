"""Section 07: instructor's NumPy image quantization algorithm."""
import cv2
import numpy as np


def quantize_image(bgr_image: np.ndarray, bits: int) -> np.ndarray:
    if bits not in (1, 2, 3, 4, 5):
        raise ValueError("Quantization bits must be between 1 and 5.")
    if bgr_image is None or bgr_image.size == 0:
        raise ValueError("Invalid image file.")

    # The instructor converts OpenCV BGR input to RGB before quantization.
    image = cv2.cvtColor(bgr_image, cv2.COLOR_BGR2RGB)
    bins = np.linspace(0, image.max(), 2 ** bits)
    digitization = np.digitize(image, bins)
    quantized = np.vectorize(bins.tolist().__getitem__)(digitization - 1).astype(int)

    # PNG encoding in the existing Dejo image service expects BGR uint8.
    return cv2.cvtColor(quantized.astype(np.uint8), cv2.COLOR_RGB2BGR)
