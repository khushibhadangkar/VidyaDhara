import pytest
import time
from unittest.mock import patch, MagicMock

from ai_engine.pii_sanitizer import (
    sanitize_and_verify_prompt,
    verify_no_unmasked_pii,
    InMemoryTokenVault,
    BLOCKED_PII_RESPONSE
)
from ai_engine.gemini_client import generate

def test_phone_redaction():
    text = "Call me at +91 9876543210 or 98765 43210 or 09876543210."
    sanitized = sanitize_and_verify_prompt(text)
    assert "[PHONE_REDACTED]" in sanitized
    assert "9876543210" not in sanitized
    assert "98765 43210" not in sanitized
    assert "09876543210" not in sanitized

def test_aadhaar_redaction():
    text = "My Aadhaar is 1234-5678-9012 and also 123456789012."
    sanitized = sanitize_and_verify_prompt(text)
    assert "[UIDAI_REDACTED]" in sanitized
    assert "1234-5678-9012" not in sanitized
    assert "123456789012" not in sanitized

def test_pan_redaction():
    text = "My PAN is ABCDE1234F."
    sanitized = sanitize_and_verify_prompt(text)
    assert "[PAN_REDACTED]" in sanitized
    assert "ABCDE1234F" not in sanitized

def test_email_redaction():
    text = "Contact officer@mospi.gov.in for details."
    sanitized = sanitize_and_verify_prompt(text)
    assert "[EMAIL_REDACTED]" in sanitized
    assert "officer@mospi.gov.in" not in sanitized

def test_pin_redaction():
    text = "My address has PIN: 110001 and pincode 400001."
    sanitized = sanitize_and_verify_prompt(text)
    assert "PIN: [PIN_REDACTED]" in sanitized
    assert "pincode [PIN_REDACTED]" in sanitized
    assert "110001" not in sanitized
    assert "400001" not in sanitized

def test_multiple_pii_combined():
    text = "Name: John, Email: test@example.com, Phone: 9876543210, PAN: XXXXX9999X."
    sanitized = sanitize_and_verify_prompt(text)
    assert "[EMAIL_REDACTED]" in sanitized
    assert "[PHONE_REDACTED]" in sanitized
    assert "[PAN_REDACTED]" in sanitized
    assert "test@example.com" not in sanitized
    assert "9876543210" not in sanitized
    assert "XXXXX9999X" not in sanitized

def test_no_original_values_in_sanitized():
    text = "Phone 9999988888, Email a@b.com"
    sanitized = sanitize_and_verify_prompt(text)
    assert "9999988888" not in sanitized
    assert "a@b.com" not in sanitized

def test_token_vault_ttl():
    vault = InMemoryTokenVault(ttl=0.1) # 100ms TTL
    token = vault.store("secret_data")
    assert vault.get(token) == "secret_data"
    
    # Store again and wait for expiry
    token2 = vault.store("secret_data_2")
    time.sleep(0.15)
    assert vault.get(token2) is None

def test_second_safety_check_blocks_unmasked():
    # If we somehow bypass redaction but the checker catches it
    # We can mock the regex substitution or just test the verify function
    assert verify_no_unmasked_pii("Clean text") is True
    assert verify_no_unmasked_pii("Text with a@b.com") is False
    assert verify_no_unmasked_pii("Text with 9876543210") is False

def test_normal_prompts_pass_cleanly():
    text = "Explain the impact of the Union Budget on rural development."
    sanitized = sanitize_and_verify_prompt(text)
    assert sanitized == text
    assert sanitized != BLOCKED_PII_RESPONSE

@patch("ai_engine.gemini_client._call_gemini_sdk")
def test_gemini_client_integration(mock_sdk):
    # Test that gemini_client.generate properly blocks PII and doesn't call SDK
    # We will pass a system prompt with PII and verify it blocks.
    
    # Clean prompt
    mock_sdk.return_value = "Mock response"
    resp, model = generate("Hello", system="You are an assistant.")
    assert resp == "Mock response"
    assert mock_sdk.called
    
    # PII prompt
    mock_sdk.reset_mock()
    resp, model = generate("Hello 9876543210", system="You are an assistant.")
    # The PII will be sanitized, so it will actually succeed and call SDK with sanitized prompt!
import pytest
import time
from unittest.mock import patch, MagicMock

from ai_engine.pii_sanitizer import (
    sanitize_and_verify_prompt,
    verify_no_unmasked_pii,
    InMemoryTokenVault,
    BLOCKED_PII_RESPONSE
)
from ai_engine.gemini_client import generate

def test_phone_redaction():
    text = "Call me at +91 9876543210 or 98765 43210 or 09876543210."
    sanitized = sanitize_and_verify_prompt(text)
    assert "[PHONE_REDACTED]" in sanitized
    assert "9876543210" not in sanitized
    assert "98765 43210" not in sanitized
    assert "09876543210" not in sanitized

def test_aadhaar_redaction():
    text = "My Aadhaar is 1234-5678-9012 and also 123456789012."
    sanitized = sanitize_and_verify_prompt(text)
    assert "[UIDAI_REDACTED]" in sanitized
    assert "1234-5678-9012" not in sanitized
    assert "123456789012" not in sanitized

def test_pan_redaction():
    text = "My PAN is ABCDE1234F."
    sanitized = sanitize_and_verify_prompt(text)
    assert "[PAN_REDACTED]" in sanitized
    assert "ABCDE1234F" not in sanitized

def test_email_redaction():
    text = "Contact officer@mospi.gov.in for details."
    sanitized = sanitize_and_verify_prompt(text)
    assert "[EMAIL_REDACTED]" in sanitized
    assert "officer@mospi.gov.in" not in sanitized

def test_pin_redaction():
    text = "My address has PIN: 110001 and pincode 400001."
    sanitized = sanitize_and_verify_prompt(text)
    assert "PIN: [PIN_REDACTED]" in sanitized
    assert "pincode [PIN_REDACTED]" in sanitized
    assert "110001" not in sanitized
    assert "400001" not in sanitized

def test_multiple_pii_combined():
    text = "Name: John, Email: test@example.com, Phone: 9876543210, PAN: XXXXX9999X."
    sanitized = sanitize_and_verify_prompt(text)
    assert "[EMAIL_REDACTED]" in sanitized
    assert "[PHONE_REDACTED]" in sanitized
    assert "[PAN_REDACTED]" in sanitized
    assert "test@example.com" not in sanitized
    assert "9876543210" not in sanitized
    assert "XXXXX9999X" not in sanitized

def test_no_original_values_in_sanitized():
    text = "Phone 9999988888, Email a@b.com"
    sanitized = sanitize_and_verify_prompt(text)
    assert "9999988888" not in sanitized
    assert "a@b.com" not in sanitized

def test_token_vault_ttl():
    vault = InMemoryTokenVault(ttl=0.1) # 100ms TTL
    token = vault.store("secret_data")
    assert vault.get(token) == "secret_data"
    
    # Store again and wait for expiry
    token2 = vault.store("secret_data_2")
    time.sleep(0.15)
    assert vault.get(token2) is None

def test_second_safety_check_blocks_unmasked():
    # If we somehow bypass redaction but the checker catches it
    # We can mock the regex substitution or just test the verify function
    assert verify_no_unmasked_pii("Clean text") is True
    assert verify_no_unmasked_pii("Text with a@b.com") is False
    assert verify_no_unmasked_pii("Text with 9876543210") is False

def test_normal_prompts_pass_cleanly():
    text = "Explain the impact of the Union Budget on rural development."
    sanitized = sanitize_and_verify_prompt(text)
    assert sanitized == text
    assert sanitized != BLOCKED_PII_RESPONSE

@patch("ai_engine.gemini_client._call_gemini_sdk")
def test_gemini_client_integration(mock_sdk):
    # Test that gemini_client.generate properly blocks PII and doesn't call SDK
    # We will pass a system prompt with PII and verify it blocks.
    
    # Clean prompt
    mock_sdk.return_value = "Mock response"
    resp, model = generate("Hello", system="You are an assistant.")
    assert resp == "Mock response"
    assert mock_sdk.called
    
    # PII prompt
    mock_sdk.reset_mock()
    resp, model = generate("Hello 9876543210", system="You are an assistant.")
    # The PII will be sanitized, so it will actually succeed and call SDK with sanitized prompt!
    # Let's verify the SDK was called with the redacted text.
    assert mock_sdk.called
    call_args = mock_sdk.call_args[0]
    assert "[PHONE_REDACTED]" in call_args[0]
    assert "9876543210" not in call_args[0]
    
    # What if the verify fails? We can mock verify_no_unmasked_pii to return False
    from ai_engine.gemini_client import GeminiResponseError
    with patch("ai_engine.gemini_client.sanitize_and_verify_prompt") as mock_sanitize:
        mock_sanitize.return_value = BLOCKED_PII_RESPONSE
        with pytest.raises(GeminiResponseError) as exc_info:
            generate("Some prompt")
        assert "PII violation" in str(exc_info.value)
