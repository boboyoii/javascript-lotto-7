import { inputPurchaseAmount } from './view/inputView.js';

class App {
  async run() {
    const purchaseAmount = await inputPurchaseAmount();
  }
}

export default App;
