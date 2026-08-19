export const generateSecrets = () => {
    const originalText = "CIPHER500";

    const bytes = new Uint8Array(originalText.length);
    crypto.getRandomValues(bytes);
    const passKeyHashes: string[] = [];
    bytes.forEach((b) => passKeyHashes.push(b.toString(16).padStart(2, "0")));
    
    const passKey = passKeyHashes.join("").toUpperCase().slice(0, originalText.length);

    const hash = `0x0${Math.floor(Math.abs(Math.random() * 1000 * 100 / 23 + (2 ** 2 - 56)))}`;
  
    return {
      passKey,
      hash,
      timeStamp: new Date().toISOString(),
    };
};