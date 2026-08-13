export function hitung(angka1, angka2, operator) {
  switch (operator) {
    case '+':
      return angka1 + angka2;
    case '-':
      return angka1 - angka2;
    case '*':
      return angka1 * angka2;
    case '/':
      if (angka2 === 0) {
        return 'Error: Pembagian dengan nol tidak diperbolehkan!';
      }
      return angka1 / angka2;
    case '%':
      return angka1 % angka2;
    case '**':
      return angka1 ** angka2;
    default:
      return 'Operator tidak valid!';
  }
}