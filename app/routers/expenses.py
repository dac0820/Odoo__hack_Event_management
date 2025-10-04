
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from .. import crud, schemas, security, models
from ..database import get_db
from fastapi.security import OAuth2PasswordBearer
from typing import List

router = APIRouter()

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/login")

def get_current_user(db: Session = Depends(get_db), token: str = Depends(oauth2_scheme)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    email = security.verify_token(token, credentials_exception)
    user = crud.get_user_by_email(db, email=email)
    if user is None:
        raise credentials_exception
    return user

def get_current_manager(current_user: models.User = Depends(get_current_user)):
    if current_user.role not in [models.RoleEnum.Manager, models.RoleEnum.Finance_Manager, models.RoleEnum.Admin, models.RoleEnum.Director]:
        raise HTTPException(status_code=403, detail="Not authorized")
    return current_user

def get_current_finance_manager(current_user: models.User = Depends(get_current_user)):
    if current_user.role != models.RoleEnum.Finance_Manager:
        raise HTTPException(status_code=403, detail="Not authorized")
    return current_user

@router.post("/expenses", response_model=schemas.Expense)
def create_expense(
    expense: schemas.ExpenseCreate, 
    db: Session = Depends(get_db), 
    current_user: models.User = Depends(get_current_user)
):
    return crud.create_expense(db=db, expense=expense, employee_id=current_user.user_id)

@router.get("/expenses/my-expenses", response_model=List[schemas.Expense])
def read_user_expenses(
    db: Session = Depends(get_db), 
    current_user: models.User = Depends(get_current_user)
):
    return crud.get_expenses_by_user(db=db, user_id=current_user.user_id)

@router.get("/expenses/pending-approvals", response_model=List[schemas.Expense])
def read_pending_expenses(
    db: Session = Depends(get_db), 
    current_user: models.User = Depends(get_current_manager)
):
    return crud.get_pending_expenses(db=db)

@router.put("/expenses/{expense_id}/approve", response_model=schemas.Expense)
def approve_expense(
    expense_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_manager)
):
    db_expense = crud.approve_expense(db=db, expense_id=expense_id, approver_id=current_user.user_id)
    if db_expense is None:
        raise HTTPException(status_code=404, detail="Expense not found or you are not the current approver")
    return db_expense

@router.put("/expenses/{expense_id}/reject", response_model=schemas.Expense)
def reject_expense(
    expense_id: int,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_manager)
):
    return crud.reject_expense(db=db, expense_id=expense_id)
