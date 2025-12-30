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
  validLottoRange(numbers) {
    if (numbers.some((number) => Number(number) < 1 || Number(number) > 45))
      throw new Error(ERROR_MESSAGE.OUT_OF_RANGE_NUMBER);
  },
  isPositiveInteger(numbers) {
    if (numbers.some((number) => !Number.isInteger(Number(number))))
      throw new Error(ERROR_MESSAGE.NOT_POSITIVE_INTEGER);
  },
  hasNotDuplication(numbers) {
    const uniqueNumber = new Set(numbers);
    if (uniqueNumber.size !== numbers.length)
      throw new Error(ERROR_MESSAGE.HAS_DUPLICATION);
  },
  validBonusNumber(bonus, winning) {
    validator.isPositiveInteger([bonus]);
    validator.validLottoRange([bonus]);
    if (winning.includes(bonus)) throw new Error(ERROR_MESSAGE.HAS_DUPLICATION);
  },
};

export default validator;
