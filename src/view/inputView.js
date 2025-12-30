import { Console } from '@woowacourse/mission-utils';
import { PROGRESS_MESSAGE } from '../constants/message.js';

export async function inputPurchaseAmount() {
  return await Console.readLineAsync(PROGRESS_MESSAGE.INPUT_PURCHASE_AMOUNT);
}

export async function inputWinningNumber() {
  const winningNumber = await Console.readLineAsync(
    PROGRESS_MESSAGE.INPUT_WINNING_NUMBER
  );
  return winningNumber.split(',');
}

export async function inputBonusNumber() {
  const bonusNumber = await Console.readLineAsync(
    PROGRESS_MESSAGE.INPUT_BONUS_NUMBER
  );
  return Number(bonusNumber);
}
