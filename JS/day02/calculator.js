function start() {
  console.log("과제싫은사람 모여라")
}
function and(a,b) {
  if (a === 1 && b === 1) {
    return 1;
  }
  else {
    return 0;
  }
}

function or(a,b) {
  if (a === 0 && b === 0) {
    return 0;
  }
  else {
    return 1;
  }
}

function not(a) {
  if (a === 1) {
    return 0;
  }
  else {
    return 1;
  }
}

function xor(a, b) {
  const both = and(a, b);
  const notBoth = not(both);
  const atLeastOne = or(a, b);
  return and(atLeastOne, notBoth);
}

function halfAdder(a,b) {
  const sum = xor(a,b);
  const carry = and(a,b);
  return {sum, carry};
}

function fullAdder(a, b, carryIn) {
  const first = halfAdder(a,b);
  const second = halfAdder(first.sum, carryIn);
  const carryOut = or(first.carry, second.carry);
  return { sum: second.sum, carry: carryOut};
}

// 2진수 만들기

function toBits(n) {
  const bits = [0,0,0,0,0,0,0,0];
  for (let i = bits.length - 1; i >= 0; i--){
    bits[i] = n % 2;
    n = Math.trunc(n / 2);
  }
  return bits;
}

function add8(A, B) {
  const result = [0,0,0,0,0,0,0,0];
  let carry = 0;
  for (let i = A.length - 1; i >= 0; i--){
    const r = fullAdder(A[i], B[i], carry);
    result[i] = r.sum;
    carry = r.carry;
  }
  return result;
}


// 10진수 만들기
function toNumber(bits) {
  let total = 0;
  let place = 1;
  for (let i = bits.length - 1; i >= 0; i--){
    if (bits[i] === 1){
      total += place
    }
    place *= 2
  }
  return total
}

function not8(bits) {
  const result = [0,0,0,0,0,0,0,0];
  for (let i = bits.length -1; i >= 0; i--) {
    result[i] = not(bits[i])
  }
  return result;
}

function sub8(A, B) {
  const flipped = not8(B);
  const negB = add8(flipped, toBits(1))
  return add8(A, negB)
}

function shiftLeft(bits) {
  const result = [0,0,0,0,0,0,0,0];
  for (let i = 0; i < bits.length - 1; i++) {
    result[i] = bits[i + 1];
  }
  return result;
}

function mul8(A, B) {
  let result = toBits(0);
  let shifted = A;
  for (let i = B.length - 1; i >= 0; i--) {
    if (B[i] === 1) {
            result = add8(result, shifted)
    }
    shifted = shiftLeft(shifted);
  }
  return result;
}

function gte8(A,B) {
  for (let i = 0; i < A.length; i++) {
    if (A[i] !== B[i]) {
      return A[i] === 1;
    }
  }
  return true
}
/*
return A[i] === 1;
여기는 아래 함수를 축약한거다.
if (A[i] === 1) {
  return true;
  } else {
    return flase;
  }
*/

function div8(A,B) {
  if (gte8(toBits(0), B)) {
    return null;
    }
  let quotient = toBits(0);
  let remainder = A;
  while (gte8(remainder, B)) {
    remainder = sub8(remainder, B);
    quotient = add8(quotient, toBits(1));
  }
  return {quotient, remainder}
}

function parse(expr) {
  const s = expr.replaceAll(" ","");
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === "+" || ch === "-" || ch === "*" || ch ==="/") {
      return {
        a: Number(s.slice(0,i)),
        op: s[i],
        b: Number(s.slice(i+1))
      };
    }
  }
  return null;
}

function calc(expr) {
  const p = parse(expr);
  if (p === null) return "식을 이해하지 못했어요";

  const A = toBits(p.a);
  const B = toBits(p.b);

  if (p.op === "+") return toNumber(add8(A,B));
  if (p.op === "-") return toNumber(sub8(A,B));
  if (p.op === "*") return toNumber(mul8(A,B));
  if (p.op === "/") {
    const r = div8(A,B);
    if (r === null) return "0으로 나눌 수 없어요";
    return `${toNumber(r.quotient)} 나머지 ${toNumber(r.remainder)}`;
  }
}

console.log(calc("200+100"));  // ?
console.log(calc("3-5"));      // ?
console.log(calc("hello"));    // ?
