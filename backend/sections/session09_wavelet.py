import cv2
import numpy as np
import pywt


def wavelet_transform(image: np.ndarray):
    if image is None or image.size == 0:
        raise ValueError("Invalid image.")

    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)

    c = pywt.dwt2(gray, "db5")
    cA = c[0]
    cH, cV, cD = c[1]

    reconstructed = pywt.idwt2(c, "db5")

    reconstructed = np.clip(
        reconstructed[:gray.shape[0], :gray.shape[1]],
        0,
        255
    ).astype(np.uint8)

    return {
        "original": gray,
        "cA": cA,
        "cH": cH,
        "cV": cV,
        "cD": cD,
        "reconstructed": reconstructed
    }


def wavelet_multilevel(image: np.ndarray):
    if image is None or image.size == 0:
        raise ValueError("Invalid image.")

    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)

    coeffs = pywt.wavedec2(gray, "db5", level=3)

    reconstructed = pywt.waverec2(coeffs, "db5")

    reconstructed = np.clip(
        reconstructed[:gray.shape[0], :gray.shape[1]],
        0,
        255
    ).astype(np.uint8)

    cA3 = coeffs[0]
    cH3, cV3, cD3 = coeffs[1]

    return {
        "coefficients": coeffs,
        "approximation": cA3,
        "details": (cH3, cV3, cD3),
        "reconstructed": reconstructed
    }


def haar_transform(image: np.ndarray):
    if image is None or image.size == 0:
        raise ValueError("Invalid image.")

    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)

    cA, (cH, cV, cD) = pywt.dwt2(gray, "haar")

    return {
        "original": gray,
        "cA": cA,
        "cH": cH,
        "cV": cV,
        "cD": cD
    }