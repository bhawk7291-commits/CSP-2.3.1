# CyphPlus evidence guide

**AP CSP 2.1.2 · Encryption: Keep It Confidential**

Use this guide with your teacher's numbered lesson and submission form. Record the input, action, result, and evidence as you complete each step. The rubric calls out steps 1, 7, 11, 13, and 26, plus screenshots for the assigned work and your Canva link.

## Steps 1–13 · Encrypt and decrypt

- **Step 1 evidence:** [Record the exact instruction, what you did, and your screenshot or sample.]
- **Step 7 evidence:** [Record the exact instruction, what you did, and your screenshot or sample.]
- **Step 11 evidence:** [Record the exact instruction, what you did, and your screenshot or sample.]
- **Step 13 evidence:** [Record the exact instruction, what you did, and your screenshot or sample.]

**Reproducible CyphPlus example**

1. In Encode mode, select **Load example**. Verify the input is `cat!` and the keyword is `jet`.
2. Select **Encode message**. The Python codec returns `μεν!` and the count is three letters. Capture your result if it applies to the lesson step.
3. Switch to Decode. Both message fields clear. Re-enter the ciphertext or select **Load example** in Decode mode. Use the same keyword and select **Decode message**. The result is `cat!`.
4. In the project folder, run `python3 dist/main.py` for the local checks. See `encode-annotations.md` for the index math and a line-by-line explanation.

## Steps 14–22 · Asymmetric encryption

In the practice lab, enter a short message and select **Encrypt with public key**. Then select **Decrypt with private key** and compare the recovered message. Capture the actual ciphertext and recovered text. RSA-OAEP uses randomness, so a second encryption of the same message can give different ciphertext. Keep the steps in your teacher's order and describe which key performed each action.

If your teacher directs you to use the binary alternative, enter the assigned message under **Binary representation** and capture the displayed bits. For example, `cat!` is `01100011 01100001 01110100 00100001` in UTF-8. Binary is a representation, and the bits require no key to read.

## Steps 23–29 · Certificate authorities

Complete the teacher-led certificate exchange with your assigned team. Record which identity and public key were checked, who vouched for the binding, and which evidence shows the result. In ordinary public-key systems the certificate binds the identity to a public key. The matching private key performs decryption.

**Step 26 evidence:** [Copy the exact prompt from the lesson, describe the check you performed, and attach your actual result.]

**Canva link:** [Paste your submission link.]

## Conclusion questions

The rubric asks for at least three complete, clear sentences per answer. Use a claim, a specific comparison or example, and an explanation in your own words.

1. **Which encryption type gives the most functionality and security for confidentiality and verification?** Distinguish symmetric key sharing from public/private key use. Explain the difference between encrypting for confidentiality and signing for verification. Consider how real protocols combine techniques.
2. **Why are substitution ciphers uncommon for data security?** Explain how patterns can survive substitution. Use a specific example from your work and explain how repeated keys or limited key choices help an attacker.
3. **How do certificate authorities enhance verification?** Describe what a CA checks and signs, how a recipient checks the chain, and what that says about identity and trust.

## Vocabulary for your TEMP chart

Use the following prompts to check your understanding. Add every course-marked or looked-up term and put each explanation in your own words.

| Term | Definition to check against your notes |
| --- | --- |
| Plaintext / ciphertext | Plaintext is the readable input. Ciphertext is the output of encryption. |
| Substitution cipher | A rule maps letters or other units to replacement symbols. |
| Symmetric encryption | Both parties use a shared secret key. |
| Asymmetric encryption | A public key and a matching private key play different roles in cryptographic operations. |
| Digital signature | A private key signs data. A corresponding public key checks the signature and helps detect changes. |
| Certificate authority (CA) | A trusted issuer that signs certificates binding public keys to verified identities or domains. |
| Certificate chain | A series of signed certificates that leads to a trusted root. |
| Confidentiality | Keeping message content accessible only to its intended recipients. |
| Binary / UTF-8 | Binary uses two values. UTF-8 maps text to bytes that can be displayed as bits. |
| Modulo | The remainder operation used to wrap a letter index back into the range 0–25. |

## Five personal observations

Write at least five things you actually noticed. For each one, name the exact input or step, what happened, and why it mattered to you. Use these prompts only if they match what you did.

1. What did you predict would happen to punctuation? What did your run show?
2. What happened when you switched modes or tried a different keyword?
3. What surprised you about two public-key encryptions of the same message?
4. What did the binary groups help you see about the message?
5. What did you have to verify or ask your partner about during the certificate exercise?

## Evidence log

Fill the rows in lesson order. Bold numbers mark the steps singled out in the assignment. Insert the screenshots in the submission form and cite them here by filename or caption.

| Step | What you did and what it showed | Screenshot or sample |
| --- | --- | --- |
| **1** | | |
| 2 | | |
| 3 | | |
| 4 | | |
| 5 | | |
| 6 | | |
| **7** | | |
| 8 | | |
| 9 | | |
| 10 | | |
| **11** | | |
| 12 | | |
| **13** | | |
| 14 | | |
| 15 | | |
| 16 | | |
| 17 | | |
| 18 | | |
| 19 | | |
| 20 | | |
| 21 | | |
| 22 | | |
| 23 | | |
| 24 | | |
| 25 | | |
| **26** | | |
| 27 | | |
| 28 | | |
| 29 | | |
