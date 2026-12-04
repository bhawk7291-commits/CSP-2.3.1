# CyphPlus encode annotations

Line numbers refer to `codec.py`. The table covers every line of `encode`, including its blank line.

| Line | Code | What it does |
| --- | --- | --- |
| 17 | `def encode(message, keyword):` | Defines the function with the plaintext and keyword as inputs. |
| 18 | `"""Convert English letters to CyphPlus symbols."""` | Describes the function in its docstring. |
| 19 | `shifts = _keyword_shifts(keyword)` | Lowercases ASCII letters in the keyword, validates that the keyword contains only English letters and is nonempty, and converts the letters to indexes from 0 to 25. |
| 20 | `if any(char in SYMBOLS for char in message):` | Tests whether any character in the plaintext belongs to the reserved symbol alphabet. |
| 21 | `raise ValueError("Plaintext contains a reserved CyphPlus symbol.")` | Stops encoding and reports the invalid plaintext. |
| 22 | *Blank line* | Visually separates validation from the encoding loop. |
| 23 | `result = []` | Creates a list for the output characters. |
| 24 | `key_index = 0` | Starts at the first keyword position. |
| 25 | `for char in message.translate(LOWERCASE):` | Converts uppercase English letters to lowercase and visits each character in order. |
| 26 | `if char in ALPHABET:` | Checks whether the current character is an English letter. |
| 27 | `letter_index = ALPHABET.index(char)` | Finds the letter’s zero-based index in the English alphabet. |
| 28 | `shift = shifts[key_index % len(shifts)]` | Selects the current keyword index, using the remainder to cycle back to the start of the keyword. |
| 29 | `result.append(SYMBOLS[(letter_index + shift) % 26])` | Adds the two indexes, wraps the sum into the range 0–25, and appends the symbol at that position. |
| 30 | `key_index += 1` | Advances the keyword by one position after encoding a letter. |
| 31 | `else:` | Handles characters outside the English alphabet. |
| 32 | `result.append(char)` | Copies the character as-is and keeps the keyword position. |
| 33 | `return "".join(result)` | Joins the output characters into a single string. |

For `cat!` and `jet`, the index sums are `2 + 9 = 11`, `0 + 4 = 4`, and `19 + 19 = 38 ≡ 12 (mod 26)`. These select `μ`, `ε`, and `ν`. The exclamation mark is copied, producing `μεν!`.
