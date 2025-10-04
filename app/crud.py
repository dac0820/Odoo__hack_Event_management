
from sqlalchemy.orm import Session, joinedload
from . import models, schemas
from .security import get_password_hash
from datetime import date
from typing import Optional

def get_user_by_email(db: Session, email: str):
    return db.query(models.User).filter(models.User.email == email).first()

def get_user_by_id(db: Session, user_id: int):
    return db.query(models.User).filter(models.User.user_id == user_id).first()

def get_users(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.User).offset(skip).limit(limit).all()

def create_user(db: Session, user: schemas.UserCreate):
    hashed_password = get_password_hash(user.password)
    db_user = models.User(
        email=user.email,
        name=user.name,
        hashed_password=hashed_password,
        role=user.role,
        employee_type=user.employee_type,
        manager_id=user.manager_id
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

def delete_user(db: Session, user_id: int):
    db_user = get_user_by_id(db, user_id)
    if db_user:
        db.delete(db_user)
        db.commit()
    return db_user

def update_user(db: Session, user_id: int, user: schemas.UserCreate):
    db_user = get_user_by_id(db, user_id)
    if db_user:
        update_data = user.dict(exclude_unset=True)
        if 'password' in update_data:
            update_data['hashed_password'] = get_password_hash(update_data['password'])
            del update_data['password']
        for key, value in update_data.items():
            setattr(db_user, key, value)
        db.commit()
        db.refresh(db_user)
    return db_user

def create_expense(db: Session, expense: schemas.ExpenseCreate, employee_id: int):
    db_expense = models.Expense(
        **expense.dict(), 
        employee_id=employee_id, 
        date=date.today()
    )
    db.add(db_expense)
    db.commit()
    db.refresh(db_expense)

    user = get_user_by_id(db, employee_id)
    if user and user.manager_id:
        approval_flow = models.ApprovalFlow(
            expense_id=db_expense.expense_id,
            approver_id=user.manager_id,
            step_number=1,
            status=models.ExpenseStatusEnum.Pending
        )
        db.add(approval_flow)
        db.commit()

    return db_expense

def get_expenses_by_user(db: Session, user_id: int):
    expenses = db.query(models.Expense).filter(models.Expense.employee_id == user_id).options(joinedload(models.Expense.approval_flows).joinedload(models.ApprovalFlow.approver)).all()
    return expenses

def get_pending_expenses(db: Session):
    return db.query(models.Expense).filter(models.Expense.status == models.ExpenseStatusEnum.Pending).all()

def get_expense_by_id(db: Session, expense_id: int):
    return db.query(models.Expense).filter(models.Expense.expense_id == expense_id).first()

def approve_expense(db: Session, expense_id: int, approver_id: int):
    approval_flow = db.query(models.ApprovalFlow).filter(
        models.ApprovalFlow.expense_id == expense_id, 
        models.ApprovalFlow.approver_id == approver_id,
        models.ApprovalFlow.status == models.ExpenseStatusEnum.Pending
    ).first()

    if not approval_flow:
        return None

    approval_flow.status = models.ExpenseStatusEnum.Approved
    db.commit()

    approver = get_user_by_id(db, approver_id)

    if approver.role == models.RoleEnum.Manager:
        finance_manager = db.query(models.CompanyRole).filter(models.CompanyRole.role == 'Finance Manager').first()
        if finance_manager:
            new_approval_flow = models.ApprovalFlow(
                expense_id=expense_id,
                approver_id=finance_manager.user_id,
                step_number=approval_flow.step_number + 1,
                status=models.ExpenseStatusEnum.Pending
            )
            db.add(new_approval_flow)
            db.commit()
        else:
            db_expense = get_expense_by_id(db, expense_id)
            db_expense.status = models.ExpenseStatusEnum.Approved
            db.commit()
    elif approver.role == models.RoleEnum.Finance_Manager:
        director = db.query(models.CompanyRole).filter(models.CompanyRole.role == 'Director').first()
        if director:
            new_approval_flow = models.ApprovalFlow(
                expense_id=expense_id,
                approver_id=director.user_id,
                step_number=approval_flow.step_number + 1,
                status=models.ExpenseStatusEnum.Pending
            )
            db.add(new_approval_flow)
            db.commit()
        else:
            db_expense = get_expense_by_id(db, expense_id)
            db_expense.status = models.ExpenseStatusEnum.Approved
            db.commit()
    elif approver.role == models.RoleEnum.Director:
        db_expense = get_expense_by_id(db, expense_id)
        db_expense.status = models.ExpenseStatusEnum.Approved
        db.commit()

    return get_expense_by_id(db, expense_id)

def reject_expense(db: Session, expense_id: int):
    db_expense = get_expense_by_id(db, expense_id)
    if db_expense:
        db_expense.status = models.ExpenseStatusEnum.Rejected
        db.commit()
        db.refresh(db_expense)
    return db_expense

def update_user_role(db: Session, user_id: int, role: models.RoleEnum):
    db_user = get_user_by_id(db, user_id)
    if db_user:
        db_user.role = role
        db.commit()
        db.refresh(db_user)
    return db_user

def get_salaries(db: Session):
    return db.query(models.Salary).all()

def create_salary(db: Session, salary: schemas.SalaryCreate):
    db_salary = models.Salary(**salary.dict())
    db.add(db_salary)
    db.commit()
    db.refresh(db_salary)
    return db_salary

def get_salary_by_id(db: Session, salary_id: int):
    return db.query(models.Salary).filter(models.Salary.salary_id == salary_id).first()

def update_salary(db: Session, salary_id: int, salary: schemas.SalaryBase):
    db_salary = get_salary_by_id(db, salary_id)
    if db_salary:
        for key, value in salary.dict().items():
            setattr(db_salary, key, value)
        db.commit()
        db.refresh(db_salary)
    return db_salary

def get_financial_records(db: Session, day: Optional[int] = None, month: Optional[int] = None, quarter: Optional[int] = None, year: Optional[int] = None):
    query = db.query(models.FinancialRecord)
    if day:
        query = query.filter(models.FinancialRecord.date.day == day)
    if month:
        query = query.filter(models.FinancialRecord.date.month == month)
    if year:
        query = query.filter(models.FinancialRecord.date.year == year)
    if quarter:
        if quarter == 1:
            query = query.filter(models.FinancialRecord.date.month.in_([1, 2, 3]))
        elif quarter == 2:
            query = query.filter(models.FinancialRecord.date.month.in_([4, 5, 6]))
        elif quarter == 3:
            query = query.filter(models.FinancialRecord.date.month.in_([7, 8, 9]))
        elif quarter == 4:
            query = query.filter(models.FinancialRecord.date.month.in_([10, 11, 12]))
    return query.all()

def get_approval_rule(db: Session, rule_id: int):
    return db.query(models.ApprovalRule).filter(models.ApprovalRule.rule_id == rule_id).first()

def get_approval_rules(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.ApprovalRule).offset(skip).limit(limit).all()

def create_approval_rule(db: Session, rule: schemas.ApprovalRuleCreate):
    db_rule = models.ApprovalRule(**rule.dict())
    db.add(db_rule)
    db.commit()
    db.refresh(db_rule)
    return db_rule

def update_approval_rule(db: Session, rule_id: int, rule: schemas.ApprovalRuleBase):
    db_rule = get_approval_rule(db, rule_id)
    if db_rule:
        for key, value in rule.dict().items():
            setattr(db_rule, key, value)
        db.commit()
        db.refresh(db_rule)
    return db_rule

def delete_approval_rule(db: Session, rule_id: int):
    db_rule = get_approval_rule(db, rule_id)
    if db_rule:
        db.delete(db_rule)
        db.commit()
    return db_rule

def get_approval_sequence(db: Session, sequence_id: int):
    return db.query(models.ApprovalSequence).filter(models.ApprovalSequence.sequence_id == sequence_id).first()

def get_approval_sequences(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.ApprovalSequence).offset(skip).limit(limit).all()

def create_approval_sequence(db: Session, sequence: schemas.ApprovalSequenceCreate):
    db_sequence = models.ApprovalSequence(**sequence.dict())
    db.add(db_sequence)
    db.commit()
    db.refresh(db_sequence)
    return db_sequence

def update_approval_sequence(db: Session, sequence_id: int, sequence: schemas.ApprovalSequenceBase):
    db_sequence = get_approval_sequence(db, sequence_id)
    if db_sequence:
        for key, value in sequence.dict().items():
            setattr(db_sequence, key, value)
        db.commit()
        db.refresh(db_sequence)
    return db_sequence

def delete_approval_sequence(db: Session, sequence_id: int):
    db_sequence = get_approval_sequence(db, sequence_id)
    if db_sequence:
        db.delete(db_sequence)
        db.commit()
    return db_sequence

def get_company_role(db: Session, company_role_id: int):
    return db.query(models.CompanyRole).filter(models.CompanyRole.company_role_id == company_role_id).first()

def get_company_roles(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.CompanyRole).offset(skip).limit(limit).all()

def create_company_role(db: Session, company_role: schemas.CompanyRoleCreate):
    db_company_role = models.CompanyRole(**company_role.dict())
    db.add(db_company_role)
    db.commit()
    db.refresh(db_company_role)
    return db_company_role

def update_company_role(db: Session, company_role_id: int, company_role: schemas.CompanyRoleBase):
    db_company_role = get_company_role(db, company_role_id)
    if db_company_role:
        for key, value in company_role.dict().items():
            setattr(db_company_role, key, value)
        db.commit()
        db.refresh(db_company_role)
    return db_company_role

def delete_company_role(db: Session, company_role_id: int):
    db_company_role = get_company_role(db, company_role_id)
    if db_company_role:
        db.delete(db_company_role)
        db.commit()
    return db_company_role
