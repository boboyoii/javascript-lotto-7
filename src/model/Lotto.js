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

  toString() {
    return `[${this.#numbers.join(', ')}]`;
  }

  getNumbers() {
    return this.#numbers;
  }
}

export default Lotto;
