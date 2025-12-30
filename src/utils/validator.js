import { ERROR_MESSAGE } from '../constants/message.js';

const validator = {
  isThousandUnit(amount) {
    if (Number(amount) % 1000 !== 0)
      throw new Error(ERROR_MESSAGE.NOT_THOUSAND_UNIT);
  },
  validLottoLength(numbers) {
    if (numbers.length !== 6)
      throw new Error(ERROR_MESSAGE.INVALID_LOTTO_LENGTH);
  },
};

export default validator;
