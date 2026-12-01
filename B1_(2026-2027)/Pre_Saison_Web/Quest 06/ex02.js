function my_downcase(str) {
    let newStr = "";
    for(let i = 0; i < str.length; i++) {
        let code = str.charCodeAt(i);
        if(code >= 65 && code <= 90) {
            code += 32;
        } newStr += String.fromCharCode(code);
    } return newStr;
};