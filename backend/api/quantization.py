import numpy as np
from fastapi import APIRouter, File, HTTPException, UploadFile
from fastapi.responses import Response

from sections.session07_quantization import quantize_image
from services.image_service import decode_image, encode_image

router = APIRouter(prefix="/api/quantization", tags=["Section 07 - Quantization"])


@router.post("/{bits}")
async def process_quantization(bits: int, file: UploadFile = File(...)):
    try:
        if bits not in (1, 2, 3, 4, 5):
            raise ValueError("Quantization bits must be between 1 and 5.")
        image = decode_image(await file.read())
        result = quantize_image(image, bits)
        return Response(content=encode_image(result), media_type="image/png")
    except ValueError as error:
        raise HTTPException(status_code=400, detail=str(error)) from error

@router.post("/info/levels")
async def quantization_info(file: UploadFile = File(...)):
    try:
        image = decode_image(await file.read())
        maximum = int(image.max())
        return {"maximum": maximum, "levels": {str(bits): np.linspace(0, maximum, 2 ** bits).astype(int).tolist() for bits in range(1, 6)}}
    except ValueError as error:
        raise HTTPException(status_code=400, detail=str(error)) from error
