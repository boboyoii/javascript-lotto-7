import Lotto from '../model/Lotto.js';
import LottoMachine from '../model/LottoMachine.js';
import {
  inputBonusNumber,
  inputPurchaseAmount,
  inputWinningNumber,
} from '../view/inputView.js';
import { lottosPrint } from '../view/outputView.js';
import validator from '../utils/validator.js';

class LottoController {
  lottoMachine;
  lottos;
  winningNumbers;
  bonusNumber;

  constructor() {
    this.lottoMachine = new LottoMachine();
  }

  async run() {
    const amount = await inputPurchaseAmount();
    this.lottoMachine.setCount(amount);
    this.lottos = this.lottoMachine.issue();

    const lottos = this.lottos.map((lotto) => lotto.toString());
    lottosPrint(lottos);

    this.winningNumbers = await inputWinningNumber();
    this.winningNumbers = new Lotto(this.winningNumbers);

    this.bonusNumber = await inputBonusNumber();
    validator.validBonusNumber(
      this.bonusNumber,
      this.winningNumbers.getNumbers()
    );
  }
}

export default LottoController;
