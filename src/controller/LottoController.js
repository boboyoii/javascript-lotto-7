import Lotto from '../model/Lotto.js';
import LottoMachine from '../model/LottoMachine.js';
import {
  inputBonusNumber,
  inputPurchaseAmount,
  inputWinningNumber,
} from '../view/inputView.js';
import {
  lottosPrint,
  rateOfReturnPrint,
  winningStatPrint,
} from '../view/outputView.js';
import validator from '../utils/validator.js';
import retry from '../utils/retry.js';

class LottoController {
  lottoMachine;
  lottos;

  constructor() {
    this.lottoMachine = new LottoMachine();
  }

  async run() {
    await retry(() => this.#inputAmount());

    this.lottos = this.lottoMachine.issue();
    lottosPrint(this.lottos.map((lotto) => lotto.toString()));

    const winningLotto = await retry(() => this.#inputWinningNumber());
    const bonusNumber = await retry(() => this.#inputBonusNumber(winningLotto));

    const winningStat = this.calculateWinningStat(winningLotto, bonusNumber);
    winningStatPrint(winningStat);

    const rateOfReturn = this.calculateRateOfReturn(winningStat);
    rateOfReturnPrint(
      rateOfReturn.toLocaleString('ko-KR', {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      })
    );
  }

  async #inputAmount() {
    const amount = await inputPurchaseAmount();
    this.lottoMachine.setCount(amount);
  }

  async #inputWinningNumber() {
    const winningNumbers = await inputWinningNumber();
    return new Lotto(winningNumbers);
  }

  async #inputBonusNumber(winningLotto) {
    const bonusNumber = await inputBonusNumber();
    validator.validBonusNumber(bonusNumber, winningLotto.getNumbers());

    return bonusNumber;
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

  calculateRateOfReturn(winningStat) {
    const prize = [2000000000, 30000000, 1500000, 50000, 5000];
    let totalPrize = 0;
    winningStat.forEach((count, rank) => (totalPrize += count * prize[rank]));

    return (totalPrize / this.lottoMachine.getAmount()) * 100;
  }
}

export default LottoController;
