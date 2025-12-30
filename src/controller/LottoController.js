import LottoMachine from '../model/LottoMachine.js';
import { inputPurchaseAmount } from '../view/inputView.js';

class LottoController {
  lottoMachine;
  lottos;

  constructor() {
    this.lottoMachine = new LottoMachine();
  }

  async run() {
    const amount = await inputPurchaseAmount();
    this.lottoMachine.setCount(amount);
  }
}

export default LottoController;
