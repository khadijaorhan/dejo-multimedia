# ============================================================================
# Dejo - Section 05 Histogram API
# Instructor: Eng. Muhammad Ali Abdul Kareem
# ============================================================================

from fastapi import APIRouter, UploadFile, File, HTTPException
from fastapi.responses import Response

from sections.session05_histogram import (
    interactive_histogram,
    process_histogram,
    read_images,
    verify_pixel_count,
)


router = APIRouter(
    prefix="/api/histogram",
    tags=["Histogram"]
)


# ============================================================================
# 1. GENERATE HISTOGRAM
# ============================================================================

@router.post("/{operation}")
async def generate_histogram(
    operation: str,
    file: UploadFile = File(...)
):
    allowed_operations = {
        "matplotlib",
        "manual",
        "grayscale",
        "color",
        "masked",
        "16bins",
        "top_half",
    }

    if operation not in allowed_operations:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported histogram operation: {operation}"
        )

    try:
        image_bytes = await file.read()

        histogram_png = process_histogram(
            image_bytes,
            operation
        )

        return Response(
            content=histogram_png,
            media_type="image/png"
        )

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )


# ============================================================================
# 2. VERIFY HISTOGRAM PIXEL COUNT
# ============================================================================

@router.post("/verify/pixels")
async def verify_histogram_pixels(
    file: UploadFile = File(...)
):
    try:
        image_bytes = await file.read()

        gray, _ = read_images(image_bytes)

        return verify_pixel_count(gray)

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

@router.post("/mask/interactive")
async def interactive_mask(x: int, y: int, width: int, height: int, file: UploadFile = File(...)):
    try:
        return Response(content=interactive_histogram(await file.read(), x, y, width, height), media_type="image/png")
    except ValueError as error:
        raise HTTPException(status_code=400, detail=str(error)) from error
