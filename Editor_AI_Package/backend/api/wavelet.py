import base64
import cv2

from fastapi import APIRouter, File, UploadFile, HTTPException

from services.image_service import decode_image

from sections.session09_wavelet import (
    wavelet_transform,
    wavelet_multilevel,
    haar_transform
)


router = APIRouter(
    prefix="/api/wavelet",
    tags=["Section 09 - Wavelet"]
)


def image_to_base64(image):
    success, encoded = cv2.imencode(".png", image)

    if not success:
        raise ValueError("Could not encode image.")

    return base64.b64encode(encoded.tobytes()).decode("utf-8")


def coefficient_to_base64(coefficient):
    normalized = cv2.normalize(
        coefficient,
        None,
        0,
        255,
        cv2.NORM_MINMAX
    )

    return image_to_base64(normalized.astype("uint8"))


@router.post("/dwt")
async def process_dwt(file: UploadFile = File(...)):
    try:
        image_bytes = await file.read()
        image = decode_image(image_bytes)

        result = wavelet_transform(image)

        return {
            "original": image_to_base64(result["original"]),
            "approximation": coefficient_to_base64(result["cA"]),
            "horizontal": coefficient_to_base64(result["cH"]),
            "vertical": coefficient_to_base64(result["cV"]),
            "diagonal": coefficient_to_base64(result["cD"]),
            "reconstructed": image_to_base64(
                result["reconstructed"]
            )
        }

    except ValueError as error:
        raise HTTPException(status_code=400, detail=str(error))

    except Exception as error:
        raise HTTPException(status_code=500, detail=str(error))


@router.post("/multilevel")
async def process_multilevel(file: UploadFile = File(...)):
    try:
        image_bytes = await file.read()
        image = decode_image(image_bytes)

        result = wavelet_multilevel(image)

        approximation = result["approximation"]
        cH, cV, cD = result["details"]

        return {
            "approximation": coefficient_to_base64(approximation),
            "horizontal": coefficient_to_base64(cH),
            "vertical": coefficient_to_base64(cV),
            "diagonal": coefficient_to_base64(cD),
            "reconstructed": image_to_base64(
                result["reconstructed"]
            )
        }

    except ValueError as error:
        raise HTTPException(status_code=400, detail=str(error))

    except Exception as error:
        raise HTTPException(status_code=500, detail=str(error))


@router.post("/haar")
async def process_haar(file: UploadFile = File(...)):
    try:
        image_bytes = await file.read()
        image = decode_image(image_bytes)

        result = haar_transform(image)

        return {
            "original": image_to_base64(result["original"]),
            "approximation": coefficient_to_base64(result["cA"]),
            "horizontal": coefficient_to_base64(result["cH"]),
            "vertical": coefficient_to_base64(result["cV"]),
            "diagonal": coefficient_to_base64(result["cD"])
        }

    except ValueError as error:
        raise HTTPException(status_code=400, detail=str(error))

    except Exception as error:
        raise HTTPException(status_code=500, detail=str(error))