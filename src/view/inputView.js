import { Console } from '@woowacourse/mission-utils';
import { PROGRESS_MESSAGE } from '../constants/message.js';

export async function inputPurchaseAmount() {
  return await Console.readLineAsync(PROGRESS_MESSAGE.INPUT_PURCHASE_AMOUNT);
}
