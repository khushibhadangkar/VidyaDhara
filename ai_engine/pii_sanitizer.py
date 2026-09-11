import re
import time
import threading
import uuid

BLOCKED_PII_RESPONSE = "INTEGRITY_VIOLATION_PII_DETECTED"

# Deterministic Regex Patterns
EMAIL_REGEX = re.compile(r'\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,7}\b')
AADHAAR_REGEX = re.compile(r'\b\d{4}[-\s]\d{4}[-\s]\d{4}\b|\b\d{12}\b')
PAN_REGEX = re.compile(r'\b[A-Za-z]{5}[0-9]{4}[A-Za-z]\b')
PHONE_REGEX = re.compile(r'\b(?:\+91[\s-]?|0)?[6-9]\d{4}[\s-]?\d{5}\b')
PIN_REGEX = re.compile(r'\b(?:PIN|pincode|postal\s*code)[\s:]*([1-9][0-9]{5})\b', re.IGNORECASE)

class InMemoryTokenVault:
    def __init__(self, ttl: int = 30):
        self._vault = {}
        self._ttl = ttl
        self._lock = threading.Lock()

    def store(self, original_value: str) -> str:
        self.cleanup()
        token = str(uuid.uuid4())
        with self._lock:
            self._vault[token] = {
                "original_value": original_value,
                "expiry": time.time() + self._ttl
            }
        return token

    def get(self, token: str) -> str | None:
        self.cleanup()
        with self._lock:
            entry = self._vault.get(token)
            if entry:
                if time.time() <= entry["expiry"]:
                    val = entry["original_value"]
                    del self._vault[token]
                    return val
                else:
                    del self._vault[token]
            return None

    def cleanup(self):
        now = time.time()
        with self._lock:
            expired = [k for k, v in self._vault.items() if now > v["expiry"]]
            for k in expired:
                del self._vault[k]

vault = InMemoryTokenVault(ttl=30)

def verify_no_unmasked_pii(text: str) -> bool:
    """Returns False if unmasked PII is found, True if safe."""
    if EMAIL_REGEX.search(text): return False
    if AADHAAR_REGEX.search(text): return False
    if PAN_REGEX.search(text): return False
    if PHONE_REGEX.search(text): return False
    if PIN_REGEX.search(text): return False
    return True

def sanitize_and_verify_prompt(text: str) -> str:
    """Sanitizes text, checks safety.
    Returns sanitized text, or INTEGRITY_VIOLATION_PII_DETECTED if unmasked PII remains.
    """
    if not text:
        return text

    sanitized = text

    # We must replace matches.
    # To do this safely, we use re.sub or finditer. finditer in reverse is best.
    
    for match in reversed(list(EMAIL_REGEX.finditer(sanitized))):
        vault.store(match.group(0))
        sanitized = sanitized[:match.start()] + "[EMAIL_REDACTED]" + sanitized[match.end():]

    for match in reversed(list(AADHAAR_REGEX.finditer(sanitized))):
        vault.store(match.group(0))
        sanitized = sanitized[:match.start()] + "[UIDAI_REDACTED]" + sanitized[match.end():]

    for match in reversed(list(PAN_REGEX.finditer(sanitized))):
        vault.store(match.group(0))
        sanitized = sanitized[:match.start()] + "[PAN_REDACTED]" + sanitized[match.end():]

    for match in reversed(list(PHONE_REGEX.finditer(sanitized))):
        vault.store(match.group(0))
        sanitized = sanitized[:match.start()] + "[PHONE_REDACTED]" + sanitized[match.end():]

    for match in reversed(list(PIN_REGEX.finditer(sanitized))):
        vault.store(match.group(1))
        sanitized = sanitized[:match.start(1)] + "[PIN_REDACTED]" + sanitized[match.end(1):]

    if not verify_no_unmasked_pii(sanitized):
        return BLOCKED_PII_RESPONSE

    return sanitized
