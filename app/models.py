
import enum
from sqlalchemy import create_engine, Column, Integer, String, Float, Date, Enum, ForeignKey
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import relationship
from .database import Base

class RoleEnum(str, enum.Enum):
    Admin = "Admin"
    Finance_Manager = "Finance Manager"
    Manager = "Manager"
    Employee = "Employee"
    Director = "Director"

class EmployeeTypeEnum(str, enum.Enum):
    Permanent = "Permanent"
    Contract_based = "Contract-based"
    Intern = "Intern"

class ExpenseStatusEnum(str, enum.Enum):
    Pending = "Pending"
    Approved = "Approved"
    Rejected = "Rejected"

class FinancialRecordTypeEnum(str, enum.Enum):
    Income = "Income"
    Expense = "Expense"

class ApprovalRuleTypeEnum(str, enum.Enum):
    Percentage = "Percentage"
    SpecificApprover = "SpecificApprover"
    Hybrid = "Hybrid"

class User(Base):
    __tablename__ = "users"
    user_id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    role = Column(Enum(RoleEnum))
    employee_type = Column(Enum(EmployeeTypeEnum))
    manager_id = Column(Integer, ForeignKey("users.user_id"))
    expenses = relationship("Expense", back_populates="owner")
    salaries = relationship("Salary", back_populates="employee")
    managed_users = relationship("User", back_populates="manager")
    manager = relationship("User", remote_side=[user_id], back_populates="managed_users")

class Company(Base):
    __tablename__ = "companies"
    company_id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    default_currency = Column(String, default="USD")
    approval_rules = relationship("ApprovalRule", back_populates="company")
    company_roles = relationship("CompanyRole", back_populates="company")

class Expense(Base):
    __tablename__ = "expenses"
    expense_id = Column(Integer, primary_key=True, index=True)
    employee_id = Column(Integer, ForeignKey("users.user_id"))
    amount = Column(Float)
    currency = Column(String)
    category = Column(String)
    description = Column(String)
    date = Column(Date)
    status = Column(Enum(ExpenseStatusEnum), default=ExpenseStatusEnum.Pending)
    owner = relationship("User", back_populates="expenses")
    approval_flows = relationship("ApprovalFlow", back_populates="expense")

class ApprovalFlow(Base):
    __tablename__ = "approval_flows"
    flow_id = Column(Integer, primary_key=True, index=True)
    expense_id = Column(Integer, ForeignKey("expenses.expense_id"))
    approver_id = Column(Integer, ForeignKey("users.user_id"))
    step_number = Column(Integer)
    status = Column(Enum(ExpenseStatusEnum), default=ExpenseStatusEnum.Pending)
    expense = relationship("Expense", back_populates="approval_flows")
    approver = relationship("User")

class Salary(Base):
    __tablename__ = "salaries"
    salary_id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.user_id"))
    amount = Column(Float)
    payment_frequency = Column(String)
    start_date = Column(Date)
    end_date = Column(Date, nullable=True)
    employee = relationship("User", back_populates="salaries")

class FinancialRecord(Base):
    __tablename__ = "financial_records"
    record_id = Column(Integer, primary_key=True, index=True)
    type = Column(Enum(FinancialRecordTypeEnum))
    amount = Column(Float)
    date = Column(Date)
    category = Column(String)

class ApprovalRule(Base):
    __tablename__ = "approval_rules"
    rule_id = Column(Integer, primary_key=True, index=True)
    company_id = Column(Integer, ForeignKey("companies.company_id"))
    name = Column(String)
    rule_type = Column(Enum(ApprovalRuleTypeEnum))
    value = Column(String)
    company = relationship("Company", back_populates="approval_rules")

class ApprovalSequence(Base):
    __tablename__ = "approval_sequences"
    sequence_id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.user_id"))
    approver_id = Column(Integer, ForeignKey("users.user_id"))
    step_number = Column(Integer)

class CompanyRole(Base):
    __tablename__ = "company_roles"
    company_role_id = Column(Integer, primary_key=True, index=True)
    company_id = Column(Integer, ForeignKey("companies.company_id"))
    user_id = Column(Integer, ForeignKey("users.user_id"))
    role = Column(String)
    company = relationship("Company", back_populates="company_roles")
