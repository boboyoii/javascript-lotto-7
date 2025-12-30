import Lotto from '../model/Lotto.js';
import LottoMachine from '../model/LottoMachine.js';
import {
  inputBonusNumber,
  inputPurchaseAmount,
  inputWinningNumber,
} from '../view/inputView.js';
import { lottosPrint, winningStatPrint } from '../view/outputView.js';
import validator from '../utils/validator.js';

class LottoController {
  lottoMachine;
  lottos;

  constructor() {
    this.lottoMachine = new LottoMachine();
  }

  async run() {
    const amount = await inputPurchaseAmount();
    this.lottoMachine.setCount(amount);
    this.lottos = this.lottoMachine.issue();

    const lottos = this.lottos.map((lotto) => lotto.toString());
    lottosPrint(lottos);

    const winningNumbers = await inputWinningNumber();
    const winningLotto = new Lotto(winningNumbers);

    const bonusNumber = await inputBonusNumber();
    validator.validBonusNumber(bonusNumber, winningLotto.getNumbers());

    const winningStat = this.calculateWinningStat(winningLotto, bonusNumber);
    winningStatPrint(winningStat);
  }

  calculateWinningStat(winning, bonus) {
    const winningStat = Array(5).fill(0);
    for (const lotto of this.lottos) {
      const winningCount = lotto.winningCount(winning.getNumbers());
      const hasBonus = lotto.hasBonus(bonus);

      if (winningCount === 6) winningStat[0] += 1;
      else if (winningCount === 5 && hasBonus) winningStat[1] += 1;
      else if (winningCount === 5) winningStat[2] += 1;
      else if (winningCount === 4) winningStat[3] += 1;
      else if (winningCount === 3) winningStat[4] += 1;
    }

    return winningStat;
  }
}

export default LottoController;
