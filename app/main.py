
from fastapi import FastAPI, Depends
from .database import engine, get_db
from . import models
from .routers import auth, expenses, admin, finance, approval_rules, approval_sequences, users, company_roles
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

models.Base.metadata.create_all(bind=engine)

app = FastAPI()

# CORS
origins = ["*"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, tags=["Authentication"])
app.include_router(expenses.router, prefix="/api", tags=["Expenses"])
app.include_router(admin.router, prefix="/api/admin", tags=["Admin"])
app.include_router(finance.router, prefix="/api/finance", tags=["Finance"])
app.include_router(approval_rules.router, prefix="/api/admin", tags=["Approval Rules"])
app.include_router(approval_sequences.router, prefix="/api/admin", tags=["Approval Sequences"])
app.include_router(users.router, prefix="/api", tags=["Users"])
app.include_router(company_roles.router, prefix="/api/admin", tags=["Company Roles"])

@app.get("/")
def read_root():
    return {"message": "Welcome to the Expense Management System"}

@app.get("/db-test")
def db_test(db: Session = Depends(get_db)):
    try:
        db.execute('SELECT 1')
        return {"message": "Database connection successful"}
    except Exception as e:
        return {"message": f"Database connection failed: {e}"}
