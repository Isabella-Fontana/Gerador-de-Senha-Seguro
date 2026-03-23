function gerarSenha(passwordLength = 15) {
  
    var chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()_+[]{}|;:,.<>?";
   
    var password = "";

    var array = new Uint8Array(passwordLength);
  
    window.crypto.getRandomValues(array);
  
    for (var i = 0; i <passwordLength; i++) {
      password += chars[array[i] % chars.length];

    }
  
    document.getElementById("senha").value = password;
   
  }
  