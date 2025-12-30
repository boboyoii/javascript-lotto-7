import validator from '../utils/validator.js';

class Lotto {
  #numbers;

  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = numbers.map(Number).sort((a, b) => a - b);
  }

  #validate(numbers) {
    validator.validLottoLength(numbers);
    validator.validLottoRange(numbers);
    validator.isPositiveInteger(numbers);
    validator.hasNotDuplication(numbers);
  }

  winningCount(winning) {
    const entire = [...winning, ...this.#numbers];
    return entire.length - new Set(entire).size;
  }

  hasBonus(bonus) {
    return this.#numbers.includes(bonus);
  }

  toString() {
    return `[${this.#numbers.join(', ')}]`;
  }

  getNumbers() {
    return this.#numbers;
  }
}

export default Lotto;
