function modPow(base, exp, modulus) {
    let result = 1;
    base = base % modulus;
    while (exp > 0) {
        if (exp % 2 === 1) {
            result = (result * base) % modulus;
        }
        exp = Math.floor(exp / 2);
        base = (base * base) % modulus;
    }
    return result;
}

// Function to convert character to number
function charToNum(char) {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    return alphabet.indexOf(char);
}

// Function to convert number to character
function numToChar(num) {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (num >= 0 && num < alphabet.length) {
        return alphabet[num];
    }
    throw new Error('Invalid number for character conversion');
}

// Function to encrypt the message
function encrypt() {
    const message = document.getElementById('input-text').value.toUpperCase(); // Convert message to uppercase
    const { n, e } = getRSAParams();
    
    if (!message || isNaN(n) || isNaN(e)) {
        alert('Please enter a message and valid p, q, and e values');
        return;
    }

    const encryptedMessage = encryptMessage(message, e, n);
    document.getElementById('output-text').textContent = encryptedMessage;
}

// Function to encrypt the message
function encryptMessage(message, e, n) {
    const pairs = message.match(/.{1,2}/g) || []; // Convert message to pairs
    return pairs.map(pair => {
        const num = pair.split('').map(charToNum).map(n => n.toString().padStart(2, '0')).join('');
        const encryptedNum = modPow(parseInt(num), e, n);
        return encryptedNum;
    }).join(' ');
}

// Function to decrypt the message
function decrypt() {
    const encryptedMessage = document.getElementById('input-text').value.trim();
    const { n, d } = getRSAParams();

    if (!encryptedMessage || isNaN(n) || isNaN(d)) {
        alert('Please ensure there is an encrypted message and valid p, q, and e values');
        return;
    }

    let decryptedMessage = '';

    const encryptedPairs = encryptedMessage.split(' ').filter(code => code !== '');
    for (const encryptedPair of encryptedPairs) {
        const decryptedCharCode = modPow(parseInt(encryptedPair), d, n); // Decrypt the pair
        const decryptedStr = decryptedCharCode.toString().padStart(4, '0'); // Ensure padding
        const firstChar = String.fromCharCode(parseInt(decryptedStr.slice(0, 2)) + 65); // Convert first part to letter
        const secondChar = decryptedStr.slice(2, 4) !== '00' ? String.fromCharCode(parseInt(decryptedStr.slice(2, 4)) + 65) : ''; // Convert second part to letter if not '00'
        decryptedMessage += firstChar + secondChar;
    }

    document.getElementById('output-text').textContent = decryptedMessage.trim();
}

// Function to get RSA parameters from input fields
function getRSAParams() {
    const p = parseInt(document.getElementById('pValue').value);
    const q = parseInt(document.getElementById('qValue').value);
    const e = parseInt(document.getElementById('eValue').value);
    const n = p * q;
    const phi = (p - 1) * (q - 1);
    
    let d;
    try {
        d = modInverse(e, phi);
    } catch (error) {
        alert(error.message);
        return { n, d };
    }

    return { n, d, e };
}

// Function to compute the modular inverse using the extended Euclidean algorithm
function modInverse(e, phi) {
    let [a, b, u] = [0, phi, 1];
    while (e > 0) {
        const q = Math.floor(b / e);
        [e, a, b, u] = [b % e, u, e, a - q * u];
    }
    if (b === 1) return a + phi;
    throw new Error('Modular inverse does not exist');
}

// Function to reset the input and output fields
function reset() {
    document.getElementById('input-text').value = '';
    document.getElementById('output-text').textContent = '';
}