import cv2
import numpy as np
from fastapi import APIRouter, UploadFile, File, HTTPException
from fastapi.responses import Response

from sections.session06_color_models import (
    process_color_model,
    read_image,
    reconstruct_rgb,
    rgb_to_cmyk,
)


router = APIRouter(
    prefix="/api/color-models",
    tags=["Section 06 - Color Models"],
)


# ============================================================
# IMAGE OPERATIONS
# ============================================================

@router.post("/{operation}")
async def process_color_model_image(
    operation: str,
    file: UploadFile = File(...),
):
    allowed_operations = {
        "cmy",
        "cmy_split",
        "cmy_merge",
        "cmyk_combined",
        "cmyk",
        "reconstruct",
    }

    if operation not in allowed_operations:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported color model operation: {operation}",
        )

    try:
        image_bytes = await file.read()

        result = process_color_model(
            image_bytes,
            operation,
        )

        return Response(
            content=result,
            media_type="image/png",
        )

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error),
        )


# ============================================================
# SINGLE-PIXEL RGB TO CMYK CONVERTER
# ============================================================

@router.get("/pixel/convert")
def convert_single_pixel(
    r: int,
    g: int,
    b: int,
):
    values = {
        "r": r,
        "g": g,
        "b": b,
    }

    for channel, value in values.items():
        if not 0 <= value <= 255:
            raise HTTPException(
                status_code=400,
                detail=f"{channel.upper()} must be between 0 and 255.",
            )

    c, m, y, k = rgb_to_cmyk(
        r,
        g,
        b,
    )

    return {
        "rgb": {
            "r": r,
            "g": g,
            "b": b,
        },
        "cmyk": {
            "c": c,
            "m": m,
            "y": y,
            "k": k,
        },
    }

@router.post("/info/accuracy")
async def reconstruction_accuracy(file: UploadFile = File(...)):
    try:
        image = read_image(await file.read())
        original = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
        diff = np.abs(original.astype(np.int16) - reconstruct_rgb(image).astype(np.int16))
        return {"mae": float(diff.mean()), "max_error": int(diff.max()), "exact_pixels": int(np.all(diff == 0, axis=2).sum()), "pixels": int(image.shape[0] * image.shape[1])}
    except ValueError as error:
        raise HTTPException(status_code=400, detail=str(error)) from error