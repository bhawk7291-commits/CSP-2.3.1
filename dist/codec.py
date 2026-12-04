"""The CyphPlus letter and symbol codec."""

from string import ascii_uppercase

ALPHABET = "abcdefghijklmnopqrstuvwxyz"
SYMBOLS = "αβγδεζηθικλμνξοπρστυφχψω★◆"
LOWERCASE = str.maketrans(ascii_uppercase, ALPHABET)


def _keyword_shifts(keyword):
    keyword = keyword.translate(LOWERCASE)
    if not keyword or any(letter not in ALPHABET for letter in keyword):
        raise ValueError("Use a keyword with one or more English letters (A–Z).")
    return [ALPHABET.index(letter) for letter in keyword]


def encode(message, keyword):
    """Convert English letters to CyphPlus symbols."""
    shifts = _keyword_shifts(keyword)
    if any(char in SYMBOLS for char in message):
        raise ValueError("Plaintext contains a reserved CyphPlus symbol.")

    result = []
    key_index = 0
    for char in message.translate(LOWERCASE):
        if char in ALPHABET:
            letter_index = ALPHABET.index(char)
            shift = shifts[key_index % len(shifts)]
            result.append(SYMBOLS[(letter_index + shift) % 26])
            key_index += 1
        else:
            result.append(char)
    return "".join(result)


def decode(message, keyword):
    """Convert CyphPlus symbols back to lowercase English letters."""
    shifts = _keyword_shifts(keyword)
    result = []
    key_index = 0
    for char in message.translate(LOWERCASE):
        if char in SYMBOLS:
            symbol_index = SYMBOLS.index(char)
            shift = shifts[key_index % len(shifts)]
            result.append(ALPHABET[(symbol_index - shift) % 26])
            key_index += 1
        else:
            result.append(char)
    return "".join(result)
