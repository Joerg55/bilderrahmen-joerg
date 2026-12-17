
from fastapi import APIRouter

from app.services import fotos

router = APIRouter()


@router.get("/fotos", response_model=list[str])
async def get_fotos():
    return fotos.get_fotos()
