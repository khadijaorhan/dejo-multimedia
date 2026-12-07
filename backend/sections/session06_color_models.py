import cv2
import numpy as np
import matplotlib

matplotlib.use("Agg")

import matplotlib.pyplot as plt

from io import BytesIO


# ============================================================
# 1. READ IMAGE
# ============================================================

def read_image(image_bytes: bytes):
    image_array = np.frombuffer(image_bytes, dtype=np.uint8)

    bgr_image = cv2.imdecode(image_array, cv2.IMREAD_COLOR)

    if bgr_image is None:
        raise ValueError("Invalid image. Please upload a valid image file.")

    return bgr_image


# ============================================================
# 2. CONVERT MATPLOTLIB FIGURE TO PNG
# ============================================================

def figure_to_png(fig):
    buffer = BytesIO()

    fig.savefig(
        buffer,
        format="png",
        bbox_inches="tight",
        dpi=120
    )

    plt.close(fig)

    buffer.seek(0)

    return buffer.getvalue()


# ============================================================
# 3. CMY COLOR MODEL
# Instructor formulas:
# C = 1 - R
# M = 1 - G
# Y = 1 - B
# ============================================================

def convert_to_cmy(bgr_image):
    bgr_normalized = bgr_image / 255.0

    B, G, R = cv2.split(bgr_normalized)

    C = 1.0 - R
    M = 1.0 - G
    Y = 1.0 - B

    cmy_image = cv2.merge([C, M, Y])

    cmy_uint8 = np.round(
        cmy_image * 255.0
    ).astype(np.uint8)

    return cmy_uint8


# ============================================================
# 3A. CMY SPLIT DISPLAY
# Uses the instructor's exact CMY equations and cv2.split.
# The output is a display figure, not a new conversion algorithm.
# ============================================================

def generate_cmy_separations(bgr_image):
    cmy_uint8 = convert_to_cmy(bgr_image)
    c, m, y = cv2.split(cmy_uint8)

    fig, axes = plt.subplots(1, 3, figsize=(12, 3.5))
    for ax, (label, channel) in zip(
        axes,
        [("Cyan (C)", c), ("Magenta (M)", m), ("Yellow (Y)", y)],
    ):
        ax.imshow(channel, cmap="gray_r", vmin=0, vmax=255)
        ax.set_title(label)
        ax.axis("off")
    fig.suptitle("CMY Split Channels (Darker = More Ink)")
    fig.tight_layout()
    return figure_to_png(fig)


# ============================================================
# 4. CMYK COLOR MODEL
# Instructor formulas:
# K = 1 - max(R, G, B)
# C = (1 - R - K) / (1 - K + eps)
# M = (1 - G - K) / (1 - K + eps)
# Y = (1 - B - K) / (1 - K + eps)
# ============================================================

def convert_to_cmyk(bgr_image):
    rgb_image = cv2.cvtColor(
        bgr_image,
        cv2.COLOR_BGR2RGB
    )

    rgb_normalized = rgb_image / 255.0

    r, g, b = cv2.split(rgb_normalized)

    k = 1.0 - np.maximum(
        np.maximum(r, g),
        b
    )

    eps = 1e-10

    c = (1.0 - r - k) / (1.0 - k + eps)
    m = (1.0 - g - k) / (1.0 - k + eps)
    y = (1.0 - b - k) / (1.0 - k + eps)

    cmyk_image = cv2.merge([c, m, y, k])

    cmyk_uint8 = np.round(
        cmyk_image * 255.0
    ).astype(np.uint8)

    return cmyk_image, cmyk_uint8


# ============================================================
# 4A. COMBINED CMYK (PREVIEW TRAP)
# Display the 4-channel CMYK image directly (Matplotlib reads it
# as RGBA, where K is treated as Alpha)
# ============================================================

def generate_combined_cmyk(bgr_image):
    _, cmyk_uint8 = convert_to_cmyk(bgr_image)

    fig, ax = plt.subplots(figsize=(6, 5))
    ax.imshow(cmyk_uint8)
    ax.set_title("CMYK Image (4-Channel — Preview Trap)")
    ax.axis("off")
    fig.tight_layout()

    return figure_to_png(fig)


# ============================================================
# 5. CMYK INK SEPARATIONS
# ============================================================

def generate_cmyk_separations(bgr_image):
    cmyk_image, _ = convert_to_cmyk(bgr_image)

    c, m, y, k = cv2.split(cmyk_image)

    fig, axes = plt.subplots(
        1,
        4,
        figsize=(14, 3.5)
    )

    channels = [
        ("Cyan (C)", c),
        ("Magenta (M)", m),
        ("Yellow (Y)", y),
        ("Black (K)", k)
    ]

    for ax, (title, channel) in zip(axes, channels):
        ax.imshow(
            channel,
            cmap="gray_r",
            vmin=0,
            vmax=1
        )

        ax.set_title(
            title,
            fontsize=12,
            fontweight="bold"
        )

        ax.axis("off")

    fig.suptitle(
        "CMYK Individual Ink Separations (Darker = More Ink)",
        fontsize=14
    )

    fig.tight_layout()

    return figure_to_png(fig)


# ============================================================
# 6. RECONSTRUCT RGB FROM CMYK
# Instructor formula:
# RGB = 255 * (1 - CMY) * (1 - K)
# ============================================================

def reconstruct_rgb(bgr_image):
    cmyk_image, _ = convert_to_cmyk(bgr_image)

    reconstructed_rgb = (
        255.0
        * (1.0 - cmyk_image[..., :3])
        * (1.0 - cmyk_image[..., 3:])
    )

    reconstructed_rgb = np.round(
        reconstructed_rgb
    ).astype(np.uint8)

    return reconstructed_rgb


# ============================================================
# 7. SINGLE PIXEL RGB TO CMYK
# Exact instructor algorithm
# ============================================================

def rgb_to_cmyk(r, g, b):
    rn = r / 255.0
    gn = g / 255.0
    bn = b / 255.0

    k_val = 1.0 - max(rn, gn, bn)

    denominator = 1.0 - k_val + 1e-10

    c_val = (1.0 - rn - k_val) / denominator
    m_val = (1.0 - gn - k_val) / denominator
    y_val = (1.0 - bn - k_val) / denominator

    return c_val, m_val, y_val, k_val


# ============================================================
# 8. ENCODE IMAGE AS PNG
# ============================================================

def encode_png(image):
    success, encoded = cv2.imencode(
        ".png",
        image
    )

    if not success:
        raise ValueError("Failed to encode the processed image.")

    return encoded.tobytes()


# ============================================================
# 9. PROCESS SECTION 06 OPERATIONS
# ============================================================

def process_color_model(image_bytes: bytes, operation: str):
    bgr_image = read_image(image_bytes)

    if operation == "cmy_split":
        return generate_cmy_separations(bgr_image)

    if operation in ("cmy", "cmy_merge"):
        cmy_image = convert_to_cmy(bgr_image)

        # cmy_image stores channels as C, M, Y.
        # These are displayed as RGB for the CMY negative preview.
        # OpenCV PNG encoding expects BGR channel order.
        cmy_bgr = cv2.cvtColor(
            cmy_image,
            cv2.COLOR_RGB2BGR
        )

        return encode_png(cmy_bgr)

    if operation == "cmyk_combined":
        return generate_combined_cmyk(bgr_image)

    if operation == "cmyk":
        return generate_cmyk_separations(bgr_image)

    if operation == "reconstruct":
        reconstructed_rgb = reconstruct_rgb(bgr_image)

        reconstructed_bgr = cv2.cvtColor(
            reconstructed_rgb,
            cv2.COLOR_RGB2BGR
        )

        return encode_png(reconstructed_bgr)

    raise ValueError(
        f"Unsupported Section 06 operation: {operation}"
    )