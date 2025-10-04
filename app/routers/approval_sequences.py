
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

@router.post("/approval-sequences", response_model=schemas.ApprovalSequence)
def create_approval_sequence(
    sequence: schemas.ApprovalSequenceCreate, 
    db: Session = Depends(get_db), 
    current_user: models.User = Depends(get_current_admin)
):
    return crud.create_approval_sequence(db=db, sequence=sequence)

@router.get("/approval-sequences", response_model=List[schemas.ApprovalSequence])
def read_approval_sequences(
    skip: int = 0, 
    limit: int = 100, 
    db: Session = Depends(get_db), 
    current_user: models.User = Depends(get_current_admin)
):
    return crud.get_approval_sequences(db=db, skip=skip, limit=limit)

@router.get("/approval-sequences/{sequence_id}", response_model=schemas.ApprovalSequence)
def read_approval_sequence(
    sequence_id: int, 
    db: Session = Depends(get_db), 
    current_user: models.User = Depends(get_current_admin)
):
    db_sequence = crud.get_approval_sequence(db, sequence_id=sequence_id)
    if db_sequence is None:
        raise HTTPException(status_code=404, detail="Sequence not found")
    return db_sequence

@router.put("/approval-sequences/{sequence_id}", response_model=schemas.ApprovalSequence)
def update_approval_sequence(
    sequence_id: int, 
    sequence: schemas.ApprovalSequenceBase, 
    db: Session = Depends(get_db), 
    current_user: models.User = Depends(get_current_admin)
):
    return crud.update_approval_sequence(db=db, sequence_id=sequence_id, sequence=sequence)

@router.delete("/approval-sequences/{sequence_id}", response_model=schemas.ApprovalSequence)
def delete_approval_sequence(
    sequence_id: int, 
    db: Session = Depends(get_db), 
    current_user: models.User = Depends(get_current_admin)
):
    return crud.delete_approval_sequence(db=db, sequence_id=sequence_id)
