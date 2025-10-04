from passlib.context import CryptContext
from jose import JWTError, jwt
from datetime import datetime, timedelta
from typing import Optional

SECRET_KEY = "your-secret-key"  # Replace with a strong, secret key
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

# SWITCHED TO PBKDF2_SHA256: 
# This scheme is generally more flexible with password length than bcrypt, 
# solving the "password cannot be longer than 72 bytes" ValueError during runtime checks.
pwd_context = CryptContext(schemes=["pbkdf2_sha256"], deprecated="auto")

# NOTE: The _truncate_password function is now technically optional for PBKDF2, 
# but we keep it to maintain a reasonable upper limit on input password size 
# and prevent potential database storage issues or extreme slowdowns.
def _truncate_password(password: str) -> str:
    """
    Truncates a password string to a maximum of 128 characters/bytes (for safety/performance).
    For PBKDF2, the limit is much higher (often 256 bytes), but 128 bytes is a safe practical limit.
    """
    password_bytes = password.encode('utf-8')
    # Using 128 bytes as a general safety cap, much higher than bcrypt's 72 bytes
    if len(password_bytes) > 128: 
        password_bytes = password_bytes[:128]
        return password_bytes.decode('utf-8', errors='ignore')
    return password


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """
    Verifies a plain password against a hashed password, applying truncation logic.
    """
    # Truncate the input password before verification to match the expected format
    truncated_password = _truncate_password(plain_password)
    return pwd_context.verify(truncated_password, hashed_password)


def get_password_hash(password: str) -> str:
    """
    Hashes the password after applying truncation logic.
    """
    # Truncate the password before hashing
    truncated_password = _truncate_password(password)
    return pwd_context.hash(truncated_password)

def create_access_token(data: dict, expires_delta: Optional[timedelta] = None):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        # Changed default expire time to 15 minutes as per original code
        expire = datetime.utcnow() + timedelta(minutes=15) 
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

def verify_token(token: str, credentials_exception):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        email: str = payload.get("sub")
        if email is None:
            raise credentials_exception
        return email
    except JWTError:
        raise credentials_exception
