from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from api.processing import router as processing_router
from api.quantization import router as quantization_router
from api.histogram import router as histogram_router
from api.color_models import router as color_models_router
from api.auth import router as auth_router
from api.my_gallery import router as gallery_router, initialize_gallery_database
from api.community import router as community_router

# Section 08
from api.dct import router as dct_router

# Section 09
from api.wavelet import router as wavelet_router

from auth.database import initialize_database


@asynccontextmanager
async def lifespan(app: FastAPI):
    initialize_database()
    initialize_gallery_database()
    yield


app = FastAPI(
    title='Dejo Image Processing API',
    version='1.0.0',
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origin_regex=r'(http://(localhost|127\.0\.0\.1):517[0-9]|https://.*\.vercel\.app)',
    allow_credentials=True,
    allow_methods=['*'],
    allow_headers=['*'],
)

# Existing sections
app.include_router(processing_router)
app.include_router(quantization_router)
app.include_router(histogram_router)
app.include_router(color_models_router)

# Authentication and community
app.include_router(auth_router)
app.include_router(gallery_router)
app.include_router(community_router)

# New sections
app.include_router(dct_router)
app.include_router(wavelet_router)


@app.get('/')
def home():
    return {'message': 'Dejo API is running'}
