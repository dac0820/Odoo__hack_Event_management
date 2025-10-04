
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from .. import crud, schemas, models
from ..database import get_db
from .expenses import get_current_user, get_current_manager
from typing import List, Optional

router = APIRouter()

def get_current_finance_manager(current_user: models.User = Depends(get_current_user)):
    if current_user.role != models.RoleEnum.Finance_Manager:
        raise HTTPException(status_code=403, detail="Not authorized")
    return current_user

@router.get("/salaries", response_model=List[schemas.Salary])
def read_salaries(
    db: Session = Depends(get_db), 
    current_user: models.User = Depends(get_current_finance_manager)
):
    return crud.get_salaries(db=db)

@router.post("/salaries/permanent", response_model=schemas.Salary)
def create_permanent_salary(
    salary: schemas.SalaryCreate, 
    db: Session = Depends(get_db), 
    current_user: models.User = Depends(get_current_finance_manager)
):
    user = crud.get_user_by_id(db, salary.user_id)
    if not user or user.employee_type != models.EmployeeTypeEnum.Permanent:
        raise HTTPException(status_code=400, detail="User is not a permanent employee")
    return crud.create_salary(db=db, salary=salary)

@router.put("/salaries/contract/{salary_id}", response_model=schemas.Salary)
def update_contract_salary(
    salary_id: int, 
    salary: schemas.SalaryUpdate, 
    db: Session = Depends(get_db), 
    current_user: models.User = Depends(get_current_finance_manager)
):
    db_salary = crud.get_salary_by_id(db, salary_id)
    if not db_salary:
        raise HTTPException(status_code=404, detail="Salary not found")
    user = crud.get_user_by_id(db, db_salary.user_id)
    if not user or user.employee_type != models.EmployeeTypeEnum.Contract_based:
        raise HTTPException(status_code=400, detail="User is not a contract-based employee")
    return crud.update_salary(db=db, salary_id=salary_id, salary=salary)

@router.put("/salaries/intern/{salary_id}", response_model=schemas.Salary)
def update_intern_salary(
    salary_id: int, 
    salary: schemas.SalaryUpdate, 
    db: Session = Depends(get_db), 
    current_user: models.User = Depends(get_current_manager)
):
    db_salary = crud.get_salary_by_id(db, salary_id)
    if not db_salary:
        raise HTTPException(status_code=404, detail="Salary not found")
    user = crud.get_user_by_id(db, db_salary.user_id)
    if not user or user.employee_type != models.EmployeeTypeEnum.Intern:
        raise HTTPException(status_code=400, detail="User is not an intern")
    return crud.update_salary(db=db, salary_id=salary_id, salary=salary)

@router.get("/analytics", response_model=List[schemas.FinancialRecord])
def get_analytics(
    db: Session = Depends(get_db), 
    current_user: models.User = Depends(get_current_finance_manager),
    day: Optional[int] = None,
    month: Optional[int] = None,
    quarter: Optional[int] = None,
    year: Optional[int] = None
):
    return crud.get_financial_records(db=db, day=day, month=month, quarter=quarter, year=year)
