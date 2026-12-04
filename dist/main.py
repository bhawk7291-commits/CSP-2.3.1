"""Run the CyphPlus checks with python3 main.py."""

import unittest
from string import ascii_letters, digits, punctuation, whitespace

from codec import ALPHABET, SYMBOLS, decode, encode


class CyphPlusTests(unittest.TestCase):
    def test_requested_example(self):
        self.assertEqual(encode("cat!", "jet"), "μεν!")
        self.assertEqual(decode("μεν!", "jet"), "cat!")

    def test_exact_symbol_mapping(self):
        self.assertEqual(encode(ALPHABET, "a"), SYMBOLS)
        self.assertEqual(decode(SYMBOLS, "a"), ALPHABET)

    def test_skip_and_repeat_keyword(self):
        self.assertEqual(encode("C 2A,\tT!C\n", "JET"), "μ 2ε,\tν!μ\n")
        self.assertEqual(decode("μ 2ε,\tν!μ\n", "JET"), "c 2a,\tt!c\n")

    def test_round_trip(self):
        message = ascii_letters + digits + punctuation + whitespace + " café"
        self.assertEqual(decode(encode(message, "sky"), "sky"), message.lower())

    def test_empty_message(self):
        self.assertEqual(encode("", "a"), "")
        self.assertEqual(decode("", "a"), "")

    def test_invalid_keywords(self):
        for function in (encode, decode):
            for key in ("", "   ", " jet", "j3t", "j-t", "κ", "é", "K"):
                with self.subTest(function=function.__name__, key=key):
                    with self.assertRaises(ValueError):
                        function("cat", key)

    def test_reserved_plaintext_symbols(self):
        for symbol in SYMBOLS:
            with self.subTest(symbol=symbol):
                with self.assertRaises(ValueError):
                    encode(f"cat {symbol}!", "jet")


if __name__ == "__main__":
    unittest.main(verbosity=2)
