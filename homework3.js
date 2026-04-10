function pow(a, b) {
    var isNegative = b < 0;
    if(isNegative) {
        b = b * -1;
    }
    var result = 1;
    for(let i = 1; i <= b; i++) {
    result = result * a;       
    }
    
    if(isNegative) {
        return 1 / result;
    } else {
        return result;
    }
}