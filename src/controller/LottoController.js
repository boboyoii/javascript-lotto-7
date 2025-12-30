import Lotto from '../model/Lotto.js';
import LottoMachine from '../model/LottoMachine.js';
import { inputPurchaseAmount, inputWinningNumber } from '../view/inputView.js';
import { lottosPrint } from '../view/outputView.js';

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
    const winningLotto = new Lotto(winningNumbers.split(','));
  }
}

export default LottoController;
