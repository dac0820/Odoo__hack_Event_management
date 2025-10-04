
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from .. import crud, schemas, models
from ..database import get_db
from .expenses import get_current_user
from typing import List

router = APIRouter()

def get_current_admin(current_user: models.User = Depends(get_current_user)):
    if current_user.role != models.RoleEnum.Admin:
        raise HTTPException(status_code=403, detail="Not authorized")
    return current_user

@router.post("/company-roles", response_model=schemas.CompanyRole)
def create_company_role(
    company_role: schemas.CompanyRoleCreate, 
    db: Session = Depends(get_db), 
    current_user: models.User = Depends(get_current_admin)
):
    return crud.create_company_role(db=db, company_role=company_role)

@router.get("/company-roles", response_model=List[schemas.CompanyRole])
def read_company_roles(
    skip: int = 0, 
    limit: int = 100, 
    db: Session = Depends(get_db), 
    current_user: models.User = Depends(get_current_admin)
):
    return crud.get_company_roles(db=db, skip=skip, limit=limit)

@router.get("/company-roles/{company_role_id}", response_model=schemas.CompanyRole)
def read_company_role(
    company_role_id: int, 
    db: Session = Depends(get_db), 
    current_user: models.User = Depends(get_current_admin)
):
    db_company_role = crud.get_company_role(db, company_role_id=company_role_id)
    if db_company_role is None:
        raise HTTPException(status_code=404, detail="Company role not found")
    return db_company_role

@router.put("/company-roles/{company_role_id}", response_model=schemas.CompanyRole)
def update_company_role(
    company_role_id: int, 
    company_role: schemas.CompanyRoleBase, 
    db: Session = Depends(get_db), 
    current_user: models.User = Depends(get_current_admin)
):
    return crud.update_company_role(db=db, company_role_id=company_role_id, company_role=company_role)

@router.delete("/company-roles/{company_role_id}", response_model=schemas.CompanyRole)
def delete_company_role(
    company_role_id: int, 
    db: Session = Depends(get_db), 
    current_user: models.User = Depends(get_current_admin)
):
    return crud.delete_company_role(db=db, company_role_id=company_role_id)
