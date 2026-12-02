import base64
import cv2

from fastapi import APIRouter, File, UploadFile, Form, HTTPException
from services.image_service import decode_image
from sections.session08_dct import dct_transform


router = APIRouter(
    prefix="/api/dct",
    tags=["Section 08 - DCT"]
)


def image_to_base64(image):
    success, encoded = cv2.imencode(".png", image)

    if not success:
        raise ValueError("Could not encode image.")

    return base64.b64encode(encoded.tobytes()).decode("utf-8")


@router.post("/process")
async def process_dct(
    file: UploadFile = File(...),
    threshold: float = Form(10)
):
    try:
        image_bytes = await file.read()
        image = decode_image(image_bytes)

        result = dct_transform(image, threshold)

        return {
            "original": image_to_base64(result["original"]),
            "dct_visualization": image_to_base64(
                result["dct_visualization"]
            ),
            "reconstructed": image_to_base64(
                result["reconstructed"]
            ),
            "zeros_before": result["zeros_before"],
            "zeros_after": result["zeros_after"],
            "width": result["width"],
            "height": result["height"],
            "threshold": threshold
        }

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=str(error)
        )