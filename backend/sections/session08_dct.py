import cv2
import numpy as np


def dct_transform(image: np.ndarray, threshold: float = 10):
    if image is None or image.size == 0:
        raise ValueError("Invalid image.")

    if threshold < 0:
        raise ValueError("Threshold cannot be negative.")

    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)

    height, width = gray.shape

    height = (height // 8) * 8
    width = (width // 8) * 8

    if height < 8 or width < 8:
        raise ValueError("Image dimensions must be at least 8x8.")

    gray = gray[:height, :width]

    shifted = np.float32(gray) - 128

    dct_image = np.zeros_like(shifted)
    reconstructed = np.zeros_like(shifted)

    total_zeros_before = 0
    total_zeros_after = 0

    for y in range(0, height, 8):
        for x in range(0, width, 8):

            block = shifted[y:y + 8, x:x + 8]

            dct = cv2.dct(block)

            total_zeros_before += np.sum(dct == 0)

            dct_small = dct.copy()
            dct_small[np.abs(dct_small) < threshold] = 0

            total_zeros_after += np.sum(dct_small == 0)

            dct_image[y:y + 8, x:x + 8] = dct_small

            idct = cv2.idct(dct_small)

            reconstructed[y:y + 8, x:x + 8] = idct

    reconstructed = np.clip(
        reconstructed + 128, 0, 255
    ).astype(np.uint8)

    visualization = np.log(np.abs(dct_image) + 1)

    visualization = cv2.normalize(
        visualization, None, 0, 255, cv2.NORM_MINMAX
    ).astype(np.uint8)

    return {
        "original": gray,
        "dct_visualization": visualization,
        "reconstructed": reconstructed,
        "zeros_before": int(total_zeros_before),
        "zeros_after": int(total_zeros_after),
        "width": width,
        "height": height
    }