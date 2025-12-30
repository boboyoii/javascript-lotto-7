import validator from '../utils/validator.js';

class Lotto {
  #numbers;

  constructor(numbers) {
    this.#validate(numbers);
    this.#numbers = numbers;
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
}

export default Lotto;
