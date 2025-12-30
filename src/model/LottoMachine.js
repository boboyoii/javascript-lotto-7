import validator from '../utils/validator.js';
import Lotto from './Lotto.js';

class LottoMachine {
  count;

  setCount(amount) {
    validator.isThousandUnit(amount);
    this.count = Number(amount) / 1000;
  }
}

export default LottoMachine;
