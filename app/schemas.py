
from pydantic import BaseModel, constr
from .models import RoleEnum, EmployeeTypeEnum, ExpenseStatusEnum, FinancialRecordTypeEnum, ApprovalRuleTypeEnum
from datetime import date
from typing import Optional, List

class UserBase(BaseModel):
    email: str
    name: str

class UserCreate(UserBase):
    password: constr(max_length=72)
    role: RoleEnum
    employee_type: EmployeeTypeEnum
    manager_id: Optional[int] = None

class User(UserBase):
    user_id: int
    role: RoleEnum
    employee_type: EmployeeTypeEnum

    class Config:
        orm_mode = True

class UserRoleUpdate(BaseModel):
    role: RoleEnum

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: str | None = None

class ApprovalFlowBase(BaseModel):
    approver_id: int
    step_number: int
    status: ExpenseStatusEnum

class ApprovalFlow(ApprovalFlowBase):
    flow_id: int
    expense_id: int

    class Config:
        orm_mode = True

class ExpenseBase(BaseModel):
    amount: float
    currency: str
    category: str
    description: str

class ExpenseCreate(ExpenseBase):
    pass

class Expense(ExpenseBase):
    expense_id: int
    employee_id: int
    date: date
    status: ExpenseStatusEnum
    approval_flows: List[ApprovalFlow] = []

    class Config:
        orm_mode = True

class SalaryBase(BaseModel):
    amount: float
    payment_frequency: str
    start_date: date
    end_date: date | None = None

class SalaryCreate(SalaryBase):
    user_id: int

class SalaryUpdate(SalaryBase):
    pass

class Salary(SalaryBase):
    salary_id: int
    user_id: int

    class Config:
        orm_mode = True

class FinancialRecordBase(BaseModel):
    type: FinancialRecordTypeEnum
    amount: float
    date: date
    category: str

class FinancialRecordCreate(FinancialRecordBase):
    pass

class FinancialRecord(FinancialRecordBase):
    record_id: int

    class Config:
        orm_mode = True

class ApprovalRuleBase(BaseModel):
    name: str
    rule_type: ApprovalRuleTypeEnum
    value: str

class ApprovalRuleCreate(ApprovalRuleBase):
    company_id: int

class ApprovalRule(ApprovalRuleBase):
    rule_id: int
    company_id: int

    class Config:
        orm_mode = True

class ApprovalSequenceBase(BaseModel):
    user_id: int
    approver_id: int
    step_number: int

class ApprovalSequenceCreate(ApprovalSequenceBase):
    pass

class ApprovalSequence(ApprovalSequenceBase):
    sequence_id: int

    class Config:
        orm_mode = True

class CompanyRoleBase(BaseModel):
    company_id: int
    user_id: int
    role: str

class CompanyRoleCreate(CompanyRoleBase):
    pass

class CompanyRole(CompanyRoleBase):
    company_role_id: int

    class Config:
        orm_mode = True
