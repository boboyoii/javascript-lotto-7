import LottoMachine from '../model/LottoMachine.js';
import { inputPurchaseAmount } from '../view/inputView.js';

class LottoController {
  lottoMachine;
  lottos;

  async run() {
    const amount = await inputPurchaseAmount();
    this.lottoMachine = new LottoMachine(amount);
  }
}

export default LottoController;
