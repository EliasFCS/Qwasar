function my_levenshtein(param_1, param_2) {
    if (param_1.length !== param_2.length) {
      return -1;
    }
    let compte = 0
    
    for(let i = 0; i < param_1.length; i++) {
        if (param_1[i] !== param_2[i]) {
          compte++;
        }
    }
    return compte;
}