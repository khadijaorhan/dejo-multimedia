from fastapi import (
    APIRouter,
    File,
    Form,
    HTTPException,
    UploadFile,
)

from fastapi.responses import Response

from sections.session04 import (
    grayscale,
    binary_threshold,
    resize_image,
    rotate_image,
    image_properties,
    pixel_information,
    display_image,
)

from services.image_service import (
    decode_image,
    encode_image,
)


router = APIRouter(
    prefix="/api/process",
    tags=["Image Processing"]
)


async def read_image(file: UploadFile):
    image_bytes = await file.read()
    return decode_image(image_bytes)


def image_response(image):
    result_bytes = encode_image(image)

    return Response(
        content=result_bytes,
        media_type="image/png"
    )


@router.post("/grayscale")
async def process_grayscale(
    file: UploadFile = File(...)
):
    try:
        image = await read_image(file)
        result = grayscale(image)
        return image_response(result)

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )


@router.post("/binary")
async def process_binary(
    file: UploadFile = File(...),
    threshold: int = Form(127)
):
    try:
        if not 0 <= threshold <= 255:
            raise ValueError(
                "Threshold must be between 0 and 255."
            )

        image = await read_image(file)

        result = binary_threshold(
            image,
            threshold
        )

        return image_response(result)

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )


@router.post("/resize")
async def process_resize(
    file: UploadFile = File(...),
    width: int = Form(...),
    height: int = Form(...)
):
    try:
        if not 1 <= width <= 10000:
            raise ValueError(
                "Width must be between 1 and 10000."
            )

        if not 1 <= height <= 10000:
            raise ValueError(
                "Height must be between 1 and 10000."
            )

        if width * height > 25000000:
            raise ValueError(
                "Maximum output size is 25 million pixels."
            )

        image = await read_image(file)

        result = resize_image(
            image,
            width,
            height
        )

        return image_response(result)

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )


@router.post("/rotate")
async def process_rotate(
    file: UploadFile = File(...),
    direction: str = Form("clockwise")
):
    try:
        image = await read_image(file)

        result = rotate_image(
            image,
            direction
        )

        return image_response(result)

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )


@router.post("/properties")
async def process_properties(
    file: UploadFile = File(...)
):
    try:
        image = await read_image(file)
        return image_properties(image)

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )


@router.post("/pixel")
async def process_pixel(
    file: UploadFile = File(...),
    x: int = Form(...),
    y: int = Form(...)
):
    try:
        image = await read_image(file)

        return pixel_information(
            image,
            x,
            y
        )

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )


@router.post("/display")
async def process_display(
    file: UploadFile = File(...)
):
    try:
        image = await read_image(file)
        result = display_image(image)

        return image_response(result)

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )