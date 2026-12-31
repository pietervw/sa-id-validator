# checkid-sa-id-validator

Validate South African ID numbers in JavaScript or TypeScript. Zero dependencies, works in Node 18+ and the browser.

```js
import { validateSaId, isValidSaId } from 'checkid-sa-id-validator';

validateSaId('8001015009087');
// { valid: true, reason: null, dateOfBirth: '1980-01-01', age: 46, gender: 'male', citizenship: 'citizen' }

validateSaId('8001015009088').reason; // 'checksum'
isValidSaId('800101 5009 087');       // true (spaces and dashes are ignored)
```

## What it checks

1. 13 digits
2. A real date of birth in the first six digits (leap years included; a date later this year is read as a century ago)
3. Citizenship digit: 0 citizen, 1 permanent resident, 2 refugee
4. The Luhn check digit

`reason` is `format`, `date_of_birth`, `citizenship` or `checksum` when a number fails.

## What it does not check

A number can pass every check and still not belong to anyone. This library only reads the structure of the number. To confirm that an ID number and name match the Home Affairs record, use a verification service such as the [CheckID ID Verification API](https://checkid.co.za/business).

You can try that API before you pay: a [free CheckID account](https://checkid.co.za/sign-up) (no card needed) gets a free test key in the [developer guide](https://checkid.co.za/api-documentation/developers-guide). Test calls cost nothing. Validation calls answer only for the [published test ID numbers](https://checkid.co.za/sa-id-validator-test-cases), and paid checks return a sample report for their own [test inputs](https://checkid.co.za/api-documentation/paid-checks). Anything else is declined.

## Test numbers

[CheckID's SA ID test cases](https://checkid.co.za/sa-id-validator-test-cases) list valid and invalid numbers for your own tests. The same rules are explained step by step in [how the SA ID checksum works](https://checkid.co.za/articles/sa-id-checksum-explained).

## Licence

MIT
