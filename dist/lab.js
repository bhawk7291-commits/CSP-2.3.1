const byId = (id) => document.getElementById(id);
const message = byId("rsa-message");
const encrypt = byId("encrypt");
const decrypt = byId("decrypt");
const ciphertext = byId("ciphertext");
const recovered = byId("recovered");
const status = byId("rsa-status");
const binaryMessage = byId("binary-message");
const binaryOutput = byId("binary-output");
const encoder = new TextEncoder();
const rsa = { name: "RSA-OAEP", hash: "SHA-256" };
let keys;
let encrypted;

encrypt.addEventListener("click", async () => {
  const plaintext = encoder.encode(message.value);
  ciphertext.value = "";
  recovered.value = "";
  encrypted = undefined;
  decrypt.disabled = true;
  if (!plaintext.length || plaintext.length > 190) {
    status.textContent = "Enter a message between 1 and 190 UTF-8 bytes.";
    return;
  }
  if (!globalThis.crypto?.subtle) {
    status.textContent = "Public-key encryption needs HTTPS or localhost.";
    return;
  }
  encrypt.disabled = true;
  message.readOnly = true;
  status.textContent = "Encrypting…";
  try {
    keys ??= await crypto.subtle.generateKey({
      ...rsa,
      modulusLength: 2048,
      publicExponent: new Uint8Array([1, 0, 1]),
    }, false, ["encrypt", "decrypt"]);
    encrypted = await crypto.subtle.encrypt(rsa, keys.publicKey, plaintext);
    ciphertext.value = btoa(String.fromCharCode(...new Uint8Array(encrypted)));
    status.textContent = "Encrypted with the public key.";
  } catch {
    status.textContent = "The public-key encryption could not be completed.";
  } finally {
    encrypt.disabled = false;
    decrypt.disabled = !encrypted;
    message.readOnly = false;
  }
});

decrypt.addEventListener("click", async () => {
  if (!encrypted) return;
  decrypt.disabled = true;
  encrypt.disabled = true;
  message.readOnly = true;
  try {
    const plaintext = await crypto.subtle.decrypt(rsa, keys.privateKey, encrypted);
    recovered.value = new TextDecoder().decode(plaintext);
    status.textContent = "Decrypted with the private key.";
  } catch {
    status.textContent = "The private-key decryption could not be completed.";
  } finally {
    decrypt.disabled = false;
    encrypt.disabled = false;
    message.readOnly = false;
  }
});

message.addEventListener("input", () => {
  encrypted = undefined;
  ciphertext.value = "";
  recovered.value = "";
  decrypt.disabled = true;
  status.textContent = "";
});

binaryMessage.addEventListener("input", () => { binaryOutput.value = ""; });
byId("binary-run").addEventListener("click", () => {
  binaryOutput.value = Array.from(encoder.encode(binaryMessage.value),
    (byte) => byte.toString(2).padStart(8, "0")).join(" ");
});
