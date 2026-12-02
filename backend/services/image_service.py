import cv2
import numpy as np


def decode_image(image_bytes: bytes) -> np.ndarray:
    image_array = np.frombuffer(image_bytes, dtype=np.uint8)

    image = cv2.imdecode(
        image_array,
        cv2.IMREAD_COLOR
    )

    if image is None:
        raise ValueError("Invalid image file.")

    return image


def encode_image(image: np.ndarray) -> bytes:
    success, encoded_image = cv2.imencode(
        ".png",
        image
    )

    if not success:
        raise ValueError("Failed to encode image.")

    return encoded_image.tobytes()