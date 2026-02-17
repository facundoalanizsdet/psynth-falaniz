# Bug Report - Psynth QA Assessment

## Bug 1: Product Images Fail to Load for Problem User

**Severity:** High
**User(s) affected:** `problem_user`
**Environment:** Desktop Chrome (Latest), Windows 10/11

### Steps to Reproduce
1. Navigate to https://www.saucedemo.com/
2. Login with username `problem_user` and password `secret_sauce`.
3. Observe the product images on the inventory page.

### Expected Result
All product images should display the correct product photo corresponding to the item name.

### Actual Result
Multiple product images (e.g., "Sauce Labs Backpack", "Sauce Labs Bike Light") are broken and display the default "Dog" image (src=`/static/media/sl-404.168b1cce.jpg`).

### Evidence
![Broken Images](./tests/assets/screenshots/bug_broken_images.png)

### Notes
This appears to be a specific behavior for this user persona where image assets are mapped incorrectly to a 404 image.

---

## Bug 2: Last Name Field Cannot Be Edited During Checkout

**Severity:** Critical
**User(s) affected:** `problem_user`
**Environment:** Desktop Chrome (Latest), Windows 10/11

### Steps to Reproduce
1. Login as `problem_user`.
2. Add any item to the cart (e.g., "Sauce Labs Backpack").
3. Click on the shopping cart icon.
4. Click "Checkout".
5. Enter a First Name in the "First Name" field.
6. Attempt to enter a Last Name in the "Last Name" field.

### Expected Result
The user should be able to type their last name into the input field.

### Actual Result
The Last Name field accepts input, but immediately overwrites it or fails to register the value correctly upon submission, resulting in an "Error: Last Name is required" message when clicking "Continue". (Note: In some versions of the demo, typing in Last Name overwrites First Name).

### Evidence
![Checkout Error](./tests/assets/screenshots/bug_checkout_error.png)

### Notes
This prevents the user from completing the checkout flow entirely, blocking a critical conversion path.
