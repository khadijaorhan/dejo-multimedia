import cv2
import numpy as np


def grayscale(image: np.ndarray) -> np.ndarray:
    """Convert BGR image to grayscale."""
    return cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)


def binary_threshold(
    image: np.ndarray,
    threshold: int = 127
) -> np.ndarray:
    """Convert image to binary using a selected threshold."""
    gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)

    _, binary = cv2.threshold(
        gray,
        threshold,
        255,
        cv2.THRESH_BINARY
    )

    return binary


def resize_image(
    image: np.ndarray,
    width: int,
    height: int
) -> np.ndarray:
    """Resize image using user-selected dimensions."""
    if width <= 0 or height <= 0:
        raise ValueError("Width and height must be positive.")

    return cv2.resize(image, (width, height))


def rotate_image(
    image: np.ndarray,
    direction: str
) -> np.ndarray:
    """Rotate image using OpenCV rotation constants."""
    rotations = {
        "clockwise": cv2.ROTATE_90_CLOCKWISE,
        "180": cv2.ROTATE_180,
        "counterclockwise": cv2.ROTATE_90_COUNTERCLOCKWISE,
    }

    if direction not in rotations:
        raise ValueError("Invalid rotation direction.")

    return cv2.rotate(image, rotations[direction])


def image_properties(image: np.ndarray) -> dict:
    """Return image dimensions, shape and first pixel information."""
    height, width = image.shape[:2]
    channels = image.shape[2] if image.ndim == 3 else 1

    result = {
        "shape": list(image.shape),
        "width": width,
        "height": height,
        "channels": channels,
        "dtype": str(image.dtype),
        "size": int(image.size),
    }

    if channels >= 3:
        b, g, r = image[0, 0][:3]

        result["first_pixel"] = {
            "blue": int(b),
            "green": int(g),
            "red": int(r),
        }
    else:
        result["first_pixel"] = {
            "value": int(image[0, 0])
        }

    return result


def pixel_information(
    image: np.ndarray,
    x: int,
    y: int
) -> dict:
    """Return BGR values of a selected pixel."""
    height, width = image.shape[:2]

    if x < 0 or x >= width or y < 0 or y >= height:
        raise ValueError("Pixel coordinates are outside the image.")

    pixel = image[y, x]

    if image.ndim == 2:
        return {
            "x": x,
            "y": y,
            "value": int(pixel),
        }

    b, g, r = pixel[:3]

    return {
        "x": x,
        "y": y,
        "blue": int(b),
        "green": int(g),
        "red": int(r),
    }


def display_image(image: np.ndarray) -> np.ndarray:
    """
    Return the original image for display in the web editor.

    React displays the returned PNG instead of using
    matplotlib.pyplot.show().
    """
    return image