const fibs = (n) => {
    const res = [0, 1];
    if (n <= 1) return [0];
    else if (n === 2) {
        return res;
    }

    for (let i = 2; i < n; i++) {
        res.push(res[i - 2] + res[i - 1]);
    }
    return res;
};

const fibRec = (n) => {
    if (n <= 1) return [0];
    if (n === 2) return [0, 1];

    const prev = fibRec(n - 1);
    prev.push(prev[n - 2] + prev[n - 3]);
    return prev;

}

for (let i = 1; i <= 10; i++) {
    console.log(fibRec(i));
}
