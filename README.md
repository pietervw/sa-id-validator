# sa-id-validator

Validate South African ID numbers in JavaScript and Python: format, date of birth, gender, citizenship and the Luhn check digit. Zero dependencies, MIT licence.

| Language | Package | Install |
|---|---|---|
| JavaScript / TypeScript | [`checkid-sa-id-validator` on npm](https://www.npmjs.com/package/checkid-sa-id-validator) | `npm install checkid-sa-id-validator` |
| Python | [`sa-id-validator` on PyPI](https://pypi.org/project/sa-id-validator/) | `pip install sa-id-validator` |

See [js/README.md](js/README.md) and [python/README.md](python/README.md) for usage.

## Structure only, not a lookup

These libraries read the structure of the 13 digits. A number can pass every check and still not belong to anyone. To confirm that an ID number and name match the Home Affairs record, use a verification service such as the [CheckID ID Verification API](https://checkid.co.za/business).

## Try the CheckID API with a free test key

You can try the CheckID API before you pay for anything:

1. [Create a free CheckID account](https://checkid.co.za/sign-up). No card needed.
2. Open the [developer guide](https://checkid.co.za/api-documentation/developers-guide) while signed in. It shows a free test key.
3. Call the API with the test key. It costs nothing and uses no credits. Validation calls return real results for the [published test ID numbers](https://checkid.co.za/sa-id-validator-test-cases). Paid checks such as ID verification return a fixed sample report for their published test input ([paid checks docs](https://checkid.co.za/api-documentation/paid-checks)). Any other number is declined, so a test key never checks a real person.

Switch to a live key when you're ready to check real ID numbers.

## Test numbers and the rules

- [SA ID validator test cases](https://checkid.co.za/sa-id-validator-test-cases): valid and invalid numbers for your own tests
- [How the SA ID checksum works](https://checkid.co.za/articles/sa-id-checksum-explained): the Luhn step by step
- [Free SA ID number checker](https://checkid.co.za): check one number in the browser

Maintained by [CheckID](https://checkid.co.za).
