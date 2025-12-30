import validator from '../utils/validator.js';

class LottoMachine {
  count;

  constructor(amount) {
    validator.isThousandUnit(amount);
    this.count = Number(amount) / 1000;
  }
}

export default LottoMachine;
