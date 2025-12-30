import { Random } from '@woowacourse/mission-utils';
import validator from '../utils/validator.js';
import Lotto from './Lotto.js';

class LottoMachine {
  count;

  setCount(amount) {
    validator.isThousandUnit(amount);
    this.count = Number(amount) / 1000;
  }

  getAmount() {
    return this.count * 1000;
  }

  issue() {
    const tickets = [];
    for (let i = 0; i < this.count; i++) {
      const ticket = new Lotto(Random.pickUniqueNumbersInRange(1, 45, 6));
      tickets.push(ticket);
    }

    return tickets;
  }
}

export default LottoMachine;
