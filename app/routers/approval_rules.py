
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

@router.post("/approval-rules", response_model=schemas.ApprovalRule)
def create_approval_rule(
    rule: schemas.ApprovalRuleCreate, 
    db: Session = Depends(get_db), 
    current_user: models.User = Depends(get_current_admin)
):
    return crud.create_approval_rule(db=db, rule=rule)

@router.get("/approval-rules", response_model=List[schemas.ApprovalRule])
def read_approval_rules(
    skip: int = 0, 
    limit: int = 100, 
    db: Session = Depends(get_db), 
    current_user: models.User = Depends(get_current_admin)
):
    return crud.get_approval_rules(db=db, skip=skip, limit=limit)

@router.get("/approval-rules/{rule_id}", response_model=schemas.ApprovalRule)
def read_approval_rule(
    rule_id: int, 
    db: Session = Depends(get_db), 
    current_user: models.User = Depends(get_current_admin)
):
    db_rule = crud.get_approval_rule(db, rule_id=rule_id)
    if db_rule is None:
        raise HTTPException(status_code=404, detail="Rule not found")
    return db_rule

@router.put("/approval-rules/{rule_id}", response_model=schemas.ApprovalRule)
def update_approval_rule(
    rule_id: int, 
    rule: schemas.ApprovalRuleBase, 
    db: Session = Depends(get_db), 
    current_user: models.User = Depends(get_current_admin)
):
    return crud.update_approval_rule(db=db, rule_id=rule_id, rule=rule)

@router.delete("/approval-rules/{rule_id}", response_model=schemas.ApprovalRule)
def delete_approval_rule(
    rule_id: int, 
    db: Session = Depends(get_db), 
    current_user: models.User = Depends(get_current_admin)
):
    return crud.delete_approval_rule(db=db, rule_id=rule_id)
